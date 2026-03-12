# notifyt — Build Plan

## What it is
A Chrome extension that fixes YouTube's broken notification system.
Instead of "99+" chaos, you get grouped, readable notifications by category.

## The core problem
YouTube shows 99+ notifications with zero structure.
You can't tell what's important, what's from who, or what category it falls under.
notifyt fixes that.

## What it does (MVP only)
- Reads your YouTube notifications when you open the bell panel
- Groups them by channel category (Tech, Learning, Finance, etc.)
- Shows a clean count per group: Tech (6), Learning (3)
- You expand a group to see the actual videos
- You manually assign channels to categories (saved locally)

## What it does NOT do (not in MVP)
- No AI categorization
- No backend
- No accounts
- No monetization logic

## Folder structure
```
notifyt/
  manifest.json       — extension config, permissions, entry points
  content.js          — runs on youtube.com, reads notification DOM
  popup.html          — the extension popup UI
  popup.js            — logic for popup (render groups, manage categories)
  styles.css          — clean minimal styles
  icons/              — extension icons
```

## Build order
1. manifest.json — wire everything up
2. content.js — detect and extract notifications from YouTube DOM
3. popup.html + styles.css — render grouped UI
4. popup.js — grouping logic + chrome.storage for channel→category map

## Key technical decisions
- Manifest V3
- Vanilla JS only, no frameworks
- chrome.storage.local for persisting channel→category mapping
- Content script scrapes the notification panel DOM on youtube.com
- Popup reads stored data and renders grouped view

## Risks
- YouTube DOM changes without warning — selectors may break
- Notifications panel is lazy-loaded, need to handle timing carefully

## Success for MVP
- Works on your own machine
- Notifications are grouped correctly
- You can assign a channel to a category and it persists
