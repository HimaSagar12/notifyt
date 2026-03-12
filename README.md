# notifyt

#first chatgpt prompt
Good idea. When you’re moving work between machines (or regenerating code with AI), the most valuable thing is a clear product prompt + spec.
Below is a clean “idea + build prompt” document you can save in Google Keep / Notion and reuse anywhere.


---

Project: YouTube Notification / Feed Organizer Extension

Core Idea

A Chrome extension that organizes YouTube content into meaningful clusters so users don’t have to deal with chaotic feeds or 99+ notifications.

Instead of a messy feed:

Random video
Random video
Random video
Random video

The extension shows structured groups:

Tech (8)
Finance (3)
Learning (5)
Entertainment (12)

Users can expand each category and see videos inside.

Goal:

Make YouTube organized and intentional instead of chaotic.


---

Problem Statement

Heavy YouTube users often:

Subscribe to 100–500 channels

Receive 99+ notifications

Lose time scrolling the feed

Miss important videos from favorite creators


Current YouTube UX does not support:

grouping subscriptions

prioritizing creators

structured feeds

focused consumption



---

Product Vision

Turn YouTube into something like:

Inbox for YouTube

Where videos are categorized automatically.

Example UI:

📚 Learning
  - MIT Lecture
  - 3Blue1Brown
  - Fireship

💻 Tech
  - MKBHD
  - Linus Tech Tips

💰 Finance
  - Graham Stephan
  - Zerodha Varsity


---

MVP Feature Set

1️⃣ Subscription Categorization

Users assign channels to categories.

Example:

Tech
Finance
Learning
Entertainment


---

2️⃣ Clustered Video Feed

Instead of one long feed:

Tech (6 new videos)
Finance (2)
Learning (4)

User clicks → expands videos.


---

3️⃣ Creator Priority

Users can mark important creators:

⭐ Favorite Creators

Their videos always appear first.


---

4️⃣ Clean YouTube Mode

Optional feature:

Hide:

Shorts
Recommended videos
Trending

Show only:

Subscriptions
Categories
Favorites


---

Possible Future Features

AI Categorization

Automatically detect video topics:

Python tutorial → Coding
Stock market news → Finance
Physics lecture → Education


---

Smart Digest

Daily summary:

Today's videos:

Tech (7)
Finance (3)
Learning (2)


---

Watch Priority System

Sort videos by:

importance
topic
creator


---

Target Users

Primary users:

Developers
Students
Researchers
Productivity enthusiasts
Heavy YouTube consumers

People who:

subscribe to 100+ channels
want structured content


---

Chrome Extension Architecture

Folder structure:

youtube-organizer-extension/

manifest.json
content.js
background.js
popup.html
popup.js
styles.css
icons/


---

Core Technical Tasks

1️⃣ Detect YouTube page

Run extension on:

youtube.com
youtube.com/feed/subscriptions


---

2️⃣ Extract video data

From DOM:

channel name
video title
thumbnail
video URL


---

3️⃣ Map channels → categories

Example data:

{
 "MKBHD": "Tech",
 "Linus Tech Tips": "Tech",
 "Graham Stephan": "Finance",
 "3Blue1Brown": "Learning"
}

Store using:

chrome.storage.local


---

4️⃣ Build grouped UI

Display grouped videos:

Tech (5)
Finance (2)
Learning (4)

Expandable lists.


---

Basic Manifest Example

Manifest V3.

Permissions:

storage
activeTab
scripting

Run on:

youtube.com


---

Expected Code Size

Approximate lines:

manifest.json      ~40
content script     ~200
popup UI           ~150
logic              ~200
styles             ~80

Total:

600–700 lines


---

Monetization Possibilities

Free plan:

Basic grouping
Manual categories

Pro plan:

AI auto-categorization
Unlimited categories
Smart digest
Creator priority

Possible pricing:

$3–5/month


---

Product Positioning

Possible tagline:

Make YouTube Organized.

or

Inbox for YouTube Videos.

or

Never miss important videos again.


---

MVP Development Strategy

Build in this order:

Step 1

Parse subscription feed

Step 2

Group videos by category

Step 3

Render grouped UI

Step 4

Save channel-category mapping


---

Validation Goal

Initial success metrics:

100 installs
30 active users
10 positive reviews

Then iterate.


---

Personal Development Workflow

Since office machine blocks extensions:

Workflow:

Office Laptop
    ↓
Design + prompts + architecture
    ↓
Push notes / repo
    ↓
Personal Laptop
    ↓
Load extension via chrome://extensions
    ↓
Test on YouTube


---

Minimal AI Code Prompt

If generating code with AI:

Create a Chrome extension (Manifest V3) that runs on YouTube.

Features:
- Extract videos from the subscriptions feed
- Detect channel name
- Group videos by predefined categories
- Render grouped UI in a popup panel

Tech:
Vanilla JavaScript
chrome.storage
content scripts
simple HTML/CSS UI


---

If you want, next I can also write a very detailed step-by-step build roadmap (like a 7-day plan) so you can realistically finish the first working version quickly.
