// Waits for the notification panel to open, then scrapes it
function scrapeNotifications() {
  const items = document.querySelectorAll("ytd-notification-renderer");
  if (!items.length) return [];

  const notifications = [];
  items.forEach((item) => {
    const channelEl = item.querySelector("#channel-name, .channel-name");
    const titleEl = item.querySelector(".message, #message");
    const linkEl = item.querySelector("a#thumbnail, a.yt-simple-endpoint");
    const thumbEl = item.querySelector("img#img");

    notifications.push({
      channel: channelEl?.textContent?.trim() || "Unknown",
      title: titleEl?.textContent?.trim() || "",
      url: linkEl?.href || "",
      thumbnail: thumbEl?.src || "",
    });
  });

  return notifications;
}

// Watch for the notification panel to open
const observer = new MutationObserver(() => {
  const panel = document.querySelector("ytd-multi-page-menu-renderer, tp-yt-iron-dropdown");
  if (!panel) return;

  const notifications = scrapeNotifications();
  if (!notifications.length) return;

  chrome.storage.local.set({ notifications, scrapedAt: Date.now() });
});

observer.observe(document.body, { childList: true, subtree: true });
