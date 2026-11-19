# Stillwater

A calm new tab page for Chrome, built as my replica of the Momentum Dash browser extension. The name, icon, design and code are my own.

![Stillwater new tab page with clock, greeting, today's focus, to-do list and quote of the day](docs/screenshot.png)

## Purpose

Every time you open a new tab, Stillwater shows a clock, a greeting, your one main focus for the day, a small to-do list, a quote of the day and a 25-minute focus timer. The goal was to rebuild the core of Momentum Dash as a real Chrome extension, using plain HTML, CSS and JavaScript (Manifest V3), with no frameworks, no build step and no API keys.

## Data collection

Stillwater collects **no data**. It has no analytics, makes no network requests and sends nothing anywhere. The only data involved is what you type into it yourself (your name, your focus and your to-dos). The 35 quotes are stored in the extension itself, in `quotes.js`.

## Data persistence

Everything you enter is saved in your own browser with `chrome.storage.local`:

| Key | What it holds |
|---|---|
| `name` | The name shown in the greeting |
| `focus` | Today's focus, whether it is done, and the date (it resets the next day) |
| `todos` | Your to-do items and whether each is ticked |
| `timer` | The running focus timer, so it survives closing the tab |

The data stays on this computer, isn't synced to other devices and isn't encrypted. Removing the extension deletes it.

## User interaction

- **Greeting**: changes with the time of day (Good morning / afternoon / evening). Double-click the name to change it.
- **Main focus**: type your focus for today and press Enter. Tick the box when it's done.
- **To-do list**: click **Todo** in the bottom-right corner to add, tick off and delete items, or clear finished ones.
- **Quote of the day**: shown at the bottom. Hover over it to see who said it.
- **Focus mode**: click **Focus mode** (top right) to start a 25-minute timer with pause, resume and reset. When it ends, a soft chime plays and Chrome shows a notification, even if no new tab is open.
- **Background**: a gradient that changes with the time of day.
- If several new tabs are open, they stay in sync with each other.

## Setup

You need Google Chrome (or another Chromium browser such as Edge or Brave) with Manifest V3 support.

1. Download this repository (green **Code** button → **Download ZIP**, then unzip it) or clone it with Git.
2. Open Chrome and go to `chrome://extensions`.
3. Turn on **Developer mode** (switch in the top right).
4. Click **Load unpacked** and select the folder that contains `manifest.json`.
5. Open a new tab. If Chrome asks whether to keep the changed new tab page, choose **Keep it**.

Nothing needs to be installed and no configuration file is needed.

### Project structure

```
manifest.json   Extension settings (Manifest V3)
newtab.html     The new tab page
styles.css      Layout, background and styling
app.js          Clock, focus, to-dos, quote and timer logic
quotes.js       Local list of quotes
background.js   Service worker that sends the notification when the timer ends
icons/          Extension icons (16, 32, 48 and 128 px)
docs/           Screenshot for this README
```

### Permissions

- `storage` saves your focus, to-dos and timer.
- `alarms` lets the timer finish on time even when the tab is closed.
- `notifications` shows the "Focus session complete" message.

## Limitations and assistance

**Limitations and incomplete features**
- It only works in Chrome and other Chromium browsers, not in Firefox or Safari.
- The focus timer is fixed at 25 minutes and there is no break timer.
- Your data isn't synced between devices and can't be exported.
- There are 35 quotes, all in English. Momentum's photo backgrounds, weather and links are not included.
- The chime only plays while a Stillwater tab is open. The notification works either way.
- It hasn't been published to the Chrome Web Store, so you load it in developer mode.

**Assistance**
- I built this project with **Claude Code** (Anthropic's AI coding assistant, model Claude Opus 5.5), working in my terminal. Claude wrote most of the code from my requirements. I tested it in Chrome before it was committed, and the commits are marked "Co-Authored-By: Claude".
- Claude Code also ran the publication audit for this assignment (see `AUDIT.md`).
- The idea and feature set are inspired by Momentum Dash. No code, images or text were copied from it.
- No tutorials or other external code were used. The quotes are short, attributed quotes and proverbs.

## License

[MIT](LICENSE)
