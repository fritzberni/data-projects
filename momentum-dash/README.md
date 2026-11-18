# Stillwater

Stillwater is a Chrome extension that replaces the new tab page with a calm, distraction-free productivity dashboard. It is inspired by new-tab dashboards such as Momentum, but the name, icon, design and code are original.

It is built with plain HTML, CSS and JavaScript on Manifest V3. It has no frameworks or build step, needs no API keys and makes no network requests.

## Features

- **Clock and greeting**: a large clock in the center with a greeting that follows the time of day (Good morning / afternoon / evening). Double-click the name to change it.
- **Main focus**: answer "What is your main focus today?" and it is shown as today's focus with a checkbox to mark it done. It resets automatically the next day.
- **To-do list**: click **Todo** in the bottom-right corner to open the list. You can add, tick off and delete items, and clear finished ones.
- **Quote of the day**: a quote at the bottom that changes every day, picked from 35 classic quotes and proverbs stored locally in `quotes.js`. Hover over it to see the author.
- **Focus mode**: a 25-minute Pomodoro timer with start, pause/resume and reset. When it ends, a soft chime plays and a desktop notification appears, even if no new tab is open.
- **Background**: a full-screen animated gradient that changes with the time of day (morning, afternoon, evening and night), with white text that stays readable.
- **Saved automatically**: the focus, to-dos, name and timer state are stored with `chrome.storage.local`, so nothing is lost when you close the tab. Open tabs stay in sync with each other.

## Load it in Chrome

1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode** (top-right switch).
4. Click **Load unpacked** and select the project folder (the one that contains `manifest.json`).
5. Open a new tab. If Chrome asks whether to keep the changed new tab page, choose **Keep it**.

## Project structure

```
manifest.json   Extension settings (Manifest V3)
newtab.html     The new tab page
styles.css      Layout, background and styling
app.js          Clock, focus, to-dos, quote and timer logic
quotes.js       Local list of quotes
background.js   Service worker that sends the notification when the timer ends
icons/          Extension icons (16, 32, 48 and 128 px)
```

## Permissions

- `storage` saves your focus, to-dos and timer.
- `alarms` lets the timer finish on time even when the tab is closed.
- `notifications` shows the "Focus session complete" message.
