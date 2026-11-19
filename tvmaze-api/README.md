# TV Episodes: a TVmaze API app

A small web app that uses the free [TVmaze API](https://www.tvmaze.com/api) to search TV shows and actors, show details, cast and the next episode, and keep track of which episodes you have watched.

Group project by yannik-isw, maxxeickhoff-eng and fritzberni. The app is in the [`tv-episodes/`](tv-episodes) folder.

![Show page for Breaking Bad with poster, details and summary](docs/screenshot.png)

<details>
<summary>Search results screenshot</summary>

![Search results for "Breaking Bad" shown as poster cards](docs/screenshot-search.png)

</details>

## Purpose

The assignment was to build a solution that connects to and uses a public API. This app shows how to request data from the TVmaze API, combine the results of several requests and turn the JSON answers into a usable interface. It runs in the browser with plain HTML, CSS and JavaScript, with no server, no build step and no API key.

## Data collection

All data comes live from the TVmaze API (`https://api.tvmaze.com`) while you use the app:

| What you do | Request sent to TVmaze |
|---|---|
| Search a show | `GET /search/shows?q=NAME` |
| Open a show | `GET /shows/ID?embed=nextepisode`, `GET /shows/ID/cast` and `GET /shows/ID/episodes`, all at the same time |
| Search an actor | `GET /search/people?q=NAME` |
| Open an actor | `GET /people/ID/castcredits?embed[]=show&embed[]=character` |

- TVmaze needs no API key and allows requests straight from the browser.
- Your search words are sent to TVmaze, and posters are loaded from TVmaze's image servers.
- The app collects no personal data and has no analytics.

## Data persistence

- TVmaze data is **not stored**. It is fetched fresh each time.
- The episodes you tick as watched are saved in your browser's `localStorage` under the key `tv-episodes-watched`, grouped by show, so they are still there after a reload.
- This data stays in your browser. It is not sent anywhere, not synced between devices, and is lost if you clear your browser data.

## User interaction

1. Choose **Shows** or **Actors** in the drop-down and type a name, then press **Enter**.
2. The matches appear as poster cards. Click one.
   - For a **show** you see the poster, premiere year, status, rating, network, genres and summary, the next episode with "airs in X days" (if one is scheduled), the cast, and all episodes grouped by season.
   - For an **actor** you see every show they appeared in. Click a show to open it.
3. Tick episodes to mark them as watched. The "x of y watched" counters per season and for the whole show update straight away.
4. Click **Back to results** to return to the list.

The page also has a dark mode that follows your system setting.

## Setup

You need a modern web browser (Chrome, Edge, Firefox or Safari) and an internet connection. Nothing needs to be installed, and no API key or configuration file is needed.

1. Download this repository (green **Code** button → **Download ZIP**, then unzip it) or clone it with Git.
2. Open the app:
   - **Any computer:** open `tv-episodes/index.html` in your browser, for example by double-clicking it.
   - **Mac shortcut:** double-click `tv-episodes/start.command`. The first time, macOS may block it. Right-click it, choose **Open**, then **Open** again.
   - **Optional, as a local website:** in a terminal, run `python3 -m http.server 8000` inside `tv-episodes/`, then go to `http://localhost:8000`.

### Project structure

```
tv-episodes/
  index.html      Page structure
  app.js          API requests, search, show page, watched tracker
  style.css       Design, including dark mode
  start.command   Double-click launcher for macOS
docs/             Screenshots for this README
```

## Limitations and assistance

**Limitations and incomplete features**
- The app needs an internet connection, and it depends on TVmaze being available.
- TVmaze limits how many requests can be made in a short time. Very fast repeated searches may fail; the app then shows an error and you can try again.
- Only the first 12 cast members are shown.
- Watched episodes are saved in one browser only. They don't sync between devices and are lost if you clear your browser data.
- "Airs in X days" uses your computer's clock and time zone.
- There are no user accounts, favourites list or notifications for new episodes.

**Assistance**
- This project was built with help from **Claude** (Anthropic's AI assistant, model Claude Sonnet 5.5). Claude wrote large parts of the code from our instructions, and those commits are marked "Co-Authored-By: Claude".
- We first used Claude in the browser and later **Claude Code** in the terminal. Claude Code also ran the publication audit for this assignment (see `AUDIT.md`).
- We used the official [TVmaze API documentation](https://www.tvmaze.com/api). No other tutorials, libraries or external code were used.

## Credits and license

- TV data and images are provided by [TVmaze](https://www.tvmaze.com) under the [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/) license. The app shows this credit at the bottom of the page.
- The code is licensed under the [MIT License](LICENSE).
