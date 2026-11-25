// Flow:
//   Show search:
//   1. GET /search/shows?q=NAME          gives a list of matching shows
//   2. Click a match, then three calls run in parallel using the show id:
//        GET /shows/ID?embed=nextepisode   details plus next episode (if any)
//        GET /shows/ID/cast                actors and characters
//        GET /shows/ID/episodes            all episodes
//   Actor search:
//   1. GET /search/people?q=NAME          gives a list of matching people
//   2. Click a person, then GET /people/ID/castcredits?embed[]=show&embed[]=character
//      gives every show they appeared in. Click one to open it like above.
// No API key is needed and TVMaze allows requests from the browser (CORS).
const API = "https://api.tvmaze.com";
const STORAGE_KEY = "tv-episodes-watched";
const CAST_LIMIT = 12;

const searchInput = document.getElementById("search");
const modeSelect = document.getElementById("mode");
const statusEl = document.getElementById("status");
const matchesEl = document.getElementById("matches");
const showEl = document.getElementById("show");

// Counts requests so an old, slow answer never overwrites a newer one.
let requestId = 0;

const PLACEHOLDERS = {
  shows: "Type a show name and press Enter",
  people: "Type an actor name and press Enter",
};

modeSelect.addEventListener("change", () => {
  searchInput.placeholder = PLACEHOLDERS[modeSelect.value];
  searchInput.focus();
});

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const name = searchInput.value.trim();
    if (modeSelect.value === "people") searchPeople(name);
    else searchShows(name);
  }
});

// ---------- small helpers ----------

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.className = isError ? "error" : "";
}

// Builds a DOM element. Children given as strings become text, never HTML.
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "class") node.className = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node[key] = value;
  }
  node.append(...children);
  return node;
}

// The API sends summaries as HTML. We keep only the plain text.
function stripHtml(html) {
  return new DOMParser().parseFromString(html || "", "text/html").body.textContent.trim();
}

async function getJson(path) {
  const response = await fetch(API + path);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${path}`);
  }
  return response.json();
}

// Works for shows and people, both have a name and an optional image.
function poster(item, className) {
  const url = item.image && item.image.medium;
  return url
    ? el("img", { class: className, src: url, alt: `Picture of ${item.name}`, loading: "lazy" })
    : el("div", { class: `${className} placeholder` }, "No image");
}

// A clickable card with a picture and two lines of text.
function card(item, note, onclick) {
  return el(
    "li",
    {},
    el(
      "button",
      { class: "match", type: "button", onclick },
      poster(item, "thumb"),
      el("span", {}, el("strong", {}, item.name), el("br"), note)
    )
  );
}

// ---------- idea 1: search with several matches ----------

async function searchShows(name) {
  if (!name) {
    setStatus("Please type a show name.", true);
    return;
  }

  const myRequest = ++requestId;
  matchesEl.replaceChildren();
  showEl.hidden = true;
  setStatus("Searching...");

  try {
    const results = await getJson(`/search/shows?q=${encodeURIComponent(name)}`);
    if (myRequest !== requestId) return;

    if (results.length === 0) {
      setStatus(`No show found for "${name}".`, true);
      return;
    }
    setStatus(`${results.length} match${results.length === 1 ? "" : "es"}. Pick one:`);
    renderShowList(results.map((result) => ({ show: result.show, note: showNote(result.show) })));
  } catch (error) {
    if (myRequest !== requestId) return;
    setStatus(`Something went wrong: ${error.message}. Please try again.`, true);
  }
}

function showNote(show) {
  const year = show.premiered ? show.premiered.slice(0, 4) : "year unknown";
  const genres = show.genres.join(", ");
  return `${year}${genres ? " · " + genres : ""}`;
}

// items look like { show, note }. Used for search results and for actor credits.
function renderShowList(items, ...extraNodes) {
  matchesEl.hidden = false;
  matchesEl.replaceChildren(
    ...extraNodes,
    ...items.map(({ show, note }) => card(show, note, () => openShow(show.id)))
  );
}

// ---------- idea 6: actor search ----------

async function searchPeople(name) {
  if (!name) {
    setStatus("Please type an actor name.", true);
    return;
  }

  const myRequest = ++requestId;
  matchesEl.replaceChildren();
  showEl.hidden = true;
  setStatus("Searching...");

  try {
    const results = await getJson(`/search/people?q=${encodeURIComponent(name)}`);
    if (myRequest !== requestId) return;

    if (results.length === 0) {
      setStatus(`No person found for "${name}".`, true);
      return;
    }
    setStatus(`${results.length} match${results.length === 1 ? "" : "es"}. Pick one:`);
    renderPeople(results.map((result) => result.person));
  } catch (error) {
    if (myRequest !== requestId) return;
    setStatus(`Something went wrong: ${error.message}. Please try again.`, true);
  }
}

function renderPeople(people) {
  matchesEl.hidden = false;
  matchesEl.replaceChildren(
    ...people.map((person) => {
      const born = person.birthday ? `born ${person.birthday.slice(0, 4)}` : "birth year unknown";
      const country = person.country ? ` · ${person.country.name}` : "";
      return card(person, born + country, () => openPerson(person, people));
    })
  );
}

async function openPerson(person, people) {
  const myRequest = ++requestId;
  setStatus(`Loading shows of ${person.name}...`);

  try {
    const credits = await getJson(`/people/${person.id}/castcredits?embed[]=show&embed[]=character`);
    if (myRequest !== requestId) return;

    // The same show can appear more than once, so we keep one entry per show.
    const byShow = new Map();
    for (const credit of credits) {
      const { show, character } = credit._embedded;
      if (!byShow.has(show.id)) {
        byShow.set(show.id, { show, note: `as ${character.name} · ${showNote(show)}` });
      }
    }

    if (byShow.size === 0) {
      setStatus(`No shows found for ${person.name}.`, true);
      return;
    }

    setStatus(`${person.name} appears in ${byShow.size} show${byShow.size === 1 ? "" : "s"}. Pick one:`);
    const backButton = el(
      "button",
      {
        type: "button",
        class: "back",
        onclick: () => {
          setStatus(`${people.length} match${people.length === 1 ? "" : "es"}. Pick one:`);
          renderPeople(people);
        },
      },
      "← Back to actor results"
    );
    renderShowList([...byShow.values()], el("li", {}, backButton));
  } catch (error) {
    if (myRequest !== requestId) return;
    setStatus(`Could not load the credits: ${error.message}. Please try again.`, true);
  }
}

// ---------- ideas 2, 3, 8: show page ----------

async function openShow(showId) {
  const myRequest = ++requestId;
  matchesEl.hidden = true;
  showEl.hidden = true;
  setStatus("Loading show...");

  try {
    // The three calls do not depend on each other, so they run at the same time.
    const [show, cast, episodes] = await Promise.all([
      getJson(`/shows/${showId}?embed=nextepisode`),
      getJson(`/shows/${showId}/cast`),
      getJson(`/shows/${showId}/episodes`),
    ]);
    if (myRequest !== requestId) return;

    setStatus("");
    renderShow(show, cast, episodes);
  } catch (error) {
    if (myRequest !== requestId) return;
    matchesEl.hidden = false;
    setStatus(`Could not load the show: ${error.message}. Please try again.`, true);
  }
}

function renderShow(show, cast, episodes) {
  const back = el(
    "button",
    {
      type: "button",
      class: "back",
      onclick: () => {
        showEl.hidden = true;
        matchesEl.hidden = false;
        setStatus("Pick a show:");
      },
    },
    "← Back to results"
  );

  showEl.replaceChildren(
    back,
    renderDetails(show),
    renderNextEpisode(show),
    renderCast(cast),
    renderEpisodes(show, episodes)
  );
  showEl.hidden = false;
  window.scrollTo(0, 0);
}

// Idea 2: show details.
function renderDetails(show) {
  const facts = [
    show.premiered ? `Premiered ${show.premiered.slice(0, 4)}` : null,
    show.status,
    show.rating && show.rating.average ? `Rating ${show.rating.average}` : null,
    show.network ? show.network.name : show.webChannel ? show.webChannel.name : null,
    show.genres.length ? show.genres.join(", ") : null,
  ].filter(Boolean);

  const summary = stripHtml(show.summary);

  return el(
    "section",
    { class: "details" },
    poster(show, "poster"),
    el(
      "div",
      {},
      el("h2", {}, show.name),
      el("p", { class: "facts" }, facts.join(" · ")),
      el("p", {}, summary || "No summary available.")
    )
  );
}

// Idea 8: next episode and days until it airs.
function renderNextEpisode(show) {
  const next = show._embedded && show._embedded.nextepisode;
  const box = el("section", { class: "next" });

  if (!next) {
    box.textContent =
      show.status === "Ended"
        ? "This show has ended. No more episodes will air."
        : "No upcoming episode announced yet.";
    return box;
  }

  const airDate = new Date(next.airstamp);
  const days = Math.ceil((airDate - Date.now()) / (24 * 60 * 60 * 1000));
  const when = days <= 0 ? "airs today" : days === 1 ? "airs tomorrow" : `airs in ${days} days`;
  const code = `S${next.season}E${next.number ?? "?"}`;

  box.append(
    el("strong", {}, "Next episode: "),
    `${code} "${next.name}" ${when} (${airDate.toLocaleDateString()})`
  );
  return box;
}

// Idea 3: cast list.
function renderCast(cast) {
  const section = el("section", {}, el("h2", {}, "Cast"));
  if (cast.length === 0) {
    section.append(el("p", {}, "No cast information available."));
    return section;
  }

  const list = el("ul", { class: "cast" });
  for (const entry of cast.slice(0, CAST_LIMIT)) {
    list.append(
      el("li", {}, el("strong", {}, entry.person.name), el("br"), `as ${entry.character.name}`)
    );
  }
  section.append(list);
  if (cast.length > CAST_LIMIT) {
    section.append(el("p", { class: "muted" }, `Showing ${CAST_LIMIT} of ${cast.length} cast members.`));
  }
  return section;
}

// ---------- idea 5: episodes with watched tracker ----------

function loadWatched(showId) {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return new Set(all[showId] || []);
  } catch {
    return new Set();
  }
}

function saveWatched(showId, watched) {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    all[showId] = [...watched];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Storage can be blocked. The tracker then only works until the page closes.
  }
}

// Turns the flat episode list into { seasonNumber: [episodes] }.
function groupBySeason(episodes) {
  const seasons = {};
  for (const episode of episodes) {
    (seasons[episode.season] ??= []).push(episode);
  }
  return seasons;
}

function renderEpisodes(show, episodes) {
  const section = el("section", {}, el("h2", {}, "Episodes"));
  if (episodes.length === 0) {
    section.append(el("p", {}, "No episodes listed for this show."));
    return section;
  }

  const watched = loadWatched(show.id);
  const progress = el("p", { class: "progress" });
  const seasonCounters = [];

  // Recomputes all the "x of y watched" texts from the watched set.
  function refreshCounts() {
    progress.textContent = `${watched.size} of ${episodes.length} episodes watched`;
    for (const { span, ids } of seasonCounters) {
      span.textContent = `${ids.filter((id) => watched.has(id)).length} / ${ids.length} watched`;
    }
  }

  section.append(progress);

  for (const [seasonNumber, seasonEpisodes] of Object.entries(groupBySeason(episodes))) {
    const counter = el("span", { class: "muted" });
    seasonCounters.push({ span: counter, ids: seasonEpisodes.map((episode) => episode.id) });

    const list = el("ul", { class: "episodes" });
    for (const episode of seasonEpisodes) {
      const checkbox = el("input", {
        type: "checkbox",
        checked: watched.has(episode.id),
        onchange: () => {
          if (checkbox.checked) watched.add(episode.id);
          else watched.delete(episode.id);
          saveWatched(show.id, watched);
          refreshCounts();
        },
      });
      // Specials have no episode number, so we show a question mark.
      const code = el("span", { class: "code" }, `E${episode.number ?? "?"}`);
      list.append(el("li", {}, el("label", {}, checkbox, code, episode.name)));
    }

    section.append(el("h3", {}, `Season ${seasonNumber} `, counter), list);
  }

  refreshCounts();
  return section;
}
