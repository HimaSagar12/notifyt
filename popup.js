const DEFAULT_CATEGORY = "Uncategorized";

async function getMapping() {
  return new Promise((res) => chrome.storage.local.get("mapping", (d) => res(d.mapping || {})));
}

async function getNotifications() {
  return new Promise((res) => chrome.storage.local.get("notifications", (d) => res(d.notifications || [])));
}

function groupByCategory(notifications, mapping) {
  const groups = {};
  notifications.forEach((n) => {
    const cat = mapping[n.channel] || DEFAULT_CATEGORY;
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(n);
  });
  return groups;
}

function renderGroups(groups, mapping) {
  const container = document.getElementById("groups");
  container.innerHTML = "";

  if (!Object.keys(groups).length) {
    container.innerHTML = `<p class="empty">Open YouTube and click the 🔔 bell first.</p>`;
    return;
  }

  Object.entries(groups).forEach(([cat, videos]) => {
    const section = document.createElement("div");
    section.className = "group";

    const header = document.createElement("div");
    header.className = "group-header";
    header.innerHTML = `<span>${cat}</span><span class="count">${videos.length}</span>`;
    header.onclick = () => list.classList.toggle("hidden");

    const list = document.createElement("div");
    list.className = "group-list hidden";

    videos.forEach((v) => {
      const item = document.createElement("div");
      item.className = "video-item";
      item.innerHTML = `
        <a href="${v.url}" target="_blank">${v.title || v.channel}</a>
        <span class="channel-name">${v.channel}</span>
        <select class="cat-select" data-channel="${v.channel}">
          ${renderCategoryOptions(mapping[v.channel])}
        </select>
      `;
      list.appendChild(item);
    });

    section.appendChild(header);
    section.appendChild(list);
    container.appendChild(section);
  });

  // Save category changes
  document.querySelectorAll(".cat-select").forEach((sel) => {
    sel.addEventListener("change", async (e) => {
      const channel = e.target.dataset.channel;
      const cat = e.target.value;
      const mapping = await getMapping();
      mapping[channel] = cat;
      chrome.storage.local.set({ mapping }, () => init());
    });
  });
}

function renderCategoryOptions(selected) {
  const cats = ["Tech", "Finance", "Learning", "Entertainment", "Uncategorized"];
  return cats.map((c) => `<option ${c === selected ? "selected" : ""}>${c}</option>`).join("");
}

async function init() {
  const [notifications, mapping] = await Promise.all([getNotifications(), getMapping()]);
  const groups = groupByCategory(notifications, mapping);
  renderGroups(groups, mapping);
}

init();
