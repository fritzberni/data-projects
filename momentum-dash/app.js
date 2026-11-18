// Stillwater new tab dashboard.
// Everything is saved in chrome.storage.local so nothing is lost when the tab closes.

(() => {
  "use strict";

  const FOCUS_MINUTES = 25;
  const FOCUS_MS = FOCUS_MINUTES * 60 * 1000;
  const ALARM_NAME = "stillwater-focus";
  const DEFAULT_NAME = "friend";

  const $ = (id) => document.getElementById(id);
  const store = chrome.storage.local;

  // ---------- Helpers ----------
  const todayKey = (d = new Date()) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  // Days since 1 Jan 1970 in local time, used to pick the quote of the day.
  const dayNumber = (d = new Date()) =>
    Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);

  const pad = (n) => String(n).padStart(2, "0");

  const formatMs = (ms) => {
    const total = Math.max(0, Math.ceil(ms / 1000));
    return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
  };

  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  // ---------- Clock, greeting and background ----------
  const PALETTES = {
    morning: [
      { bg: ["#f6a986", "#e8778e", "#6a6fc4"], orbA: "rgba(255, 220, 160, 0.55)", orbB: "rgba(140, 170, 255, 0.45)" },
      { bg: ["#f7b267", "#e07a5f", "#5b6bb5"], orbA: "rgba(255, 236, 180, 0.5)", orbB: "rgba(200, 120, 180, 0.4)" }
    ],
    afternoon: [
      { bg: ["#2b8ec2", "#2f6db5", "#3a4a9c"], orbA: "rgba(120, 230, 220, 0.45)", orbB: "rgba(255, 210, 150, 0.35)" },
      { bg: ["#1f9e8f", "#2a7aa8", "#34508f"], orbA: "rgba(170, 240, 200, 0.4)", orbB: "rgba(120, 170, 255, 0.4)" }
    ],
    evening: [
      { bg: ["#ee7752", "#9d4c8c", "#3b2d6e"], orbA: "rgba(255, 180, 120, 0.5)", orbB: "rgba(150, 110, 230, 0.45)" },
      { bg: ["#d76d77", "#6a3f8f", "#2c2a5a"], orbA: "rgba(255, 170, 150, 0.45)", orbB: "rgba(100, 140, 240, 0.4)" }
    ],
    night: [
      { bg: ["#16223f", "#1f2d5c", "#2d2357"], orbA: "rgba(90, 120, 220, 0.4)", orbB: "rgba(150, 90, 200, 0.35)" },
      { bg: ["#0f2027", "#203a43", "#2c5364"], orbA: "rgba(80, 180, 200, 0.3)", orbB: "rgba(110, 100, 220, 0.35)" }
    ]
  };

  const periodFor = (hour) => {
    if (hour >= 5 && hour < 12) return "morning";
    if (hour >= 12 && hour < 17) return "afternoon";
    if (hour >= 17 && hour < 22) return "evening";
    return "night";
  };

  const greetingFor = (hour) => {
    if (hour >= 5 && hour < 12) return "Good morning";
    if (hour >= 12 && hour < 17) return "Good afternoon";
    return "Good evening";
  };

  let currentBgKey = "";
  function applyBackground(now) {
    const period = periodFor(now.getHours());
    const options = PALETTES[period];
    const variant = dayNumber(now) % options.length;
    const key = `${period}-${variant}`;
    if (key === currentBgKey) return;
    currentBgKey = key;
    const p = options[variant];
    const root = document.documentElement.style;
    root.setProperty("--bg-1", p.bg[0]);
    root.setProperty("--bg-2", p.bg[1]);
    root.setProperty("--bg-3", p.bg[2]);
    root.setProperty("--orb-a", p.orbA);
    root.setProperty("--orb-b", p.orbB);
  }

  let lastDay = todayKey();
  function tickClock() {
    const now = new Date();
    $("clock").textContent = `${now.getHours()}:${pad(now.getMinutes())}`;
    $("greeting-text").textContent = greetingFor(now.getHours());
    applyBackground(now);

    // If the tab stays open past midnight, refresh the daily parts.
    const today = todayKey(now);
    if (today !== lastDay) {
      lastDay = today;
      showQuote();
      loadFocus();
    }
  }

  // ---------- Name ----------
  function renderName(name) {
    $("name").textContent = name || DEFAULT_NAME;
  }

  function editName() {
    const span = $("name");
    const input = document.createElement("input");
    input.className = "name-input";
    input.value = span.textContent;
    input.maxLength = 30;
    span.replaceWith(input);
    input.focus();
    input.select();

    let finished = false;
    const finish = async (save) => {
      if (finished) return;
      finished = true;
      const value = input.value.trim();
      input.replaceWith(span);
      if (save && value) {
        renderName(value);
        await store.set({ name: value });
      }
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") finish(true);
      if (e.key === "Escape") finish(false);
    });
    input.addEventListener("blur", () => finish(true));
  }

  // ---------- Main focus ----------
  let focus = null; // { text, done, date }

  function renderFocus() {
    const active = focus && focus.text && focus.date === todayKey();
    $("focus-ask").classList.toggle("hidden", !!active);
    $("focus-show").classList.toggle("hidden", !active);
    if (active) {
      $("focus-text").textContent = focus.text;
      $("focus-check").checked = !!focus.done;
      $("focus-show").classList.toggle("done", !!focus.done);
      $("focus-praise").classList.toggle("hidden", !focus.done);
    } else {
      $("focus-input").value = "";
    }
  }

  async function loadFocus() {
    const data = await store.get("focus");
    focus = data.focus || null;
    renderFocus();
  }

  async function saveFocus() {
    await store.set({ focus });
  }

  function setupFocus() {
    $("focus-input").addEventListener("keydown", async (e) => {
      if (e.key !== "Enter") return;
      const text = e.target.value.trim();
      if (!text) return;
      focus = { text, done: false, date: todayKey() };
      renderFocus();
      await saveFocus();
    });

    $("focus-check").addEventListener("change", async (e) => {
      if (!focus) return;
      focus.done = e.target.checked;
      renderFocus();
      await saveFocus();
    });

    $("focus-clear").addEventListener("click", async () => {
      focus = null;
      renderFocus();
      await store.remove("focus");
      $("focus-input").focus();
    });
  }

  // ---------- To-dos ----------
  let todos = []; // [{ id, text, done }]

  function renderTodos() {
    const list = $("todo-list");
    list.textContent = "";
    for (const todo of todos) {
      const li = document.createElement("li");
      li.className = "todo-item" + (todo.done ? " done" : "");

      const check = document.createElement("input");
      check.type = "checkbox";
      check.checked = todo.done;
      check.setAttribute("aria-label", `Mark "${todo.text}" as done`);
      check.addEventListener("change", () => updateTodo(todo.id, { done: check.checked }));

      const text = document.createElement("span");
      text.textContent = todo.text;

      const del = document.createElement("button");
      del.type = "button";
      del.className = "icon-btn";
      del.innerHTML = "&times;";
      del.title = "Delete";
      del.setAttribute("aria-label", `Delete "${todo.text}"`);
      del.addEventListener("click", () => deleteTodo(todo.id));

      li.append(check, text, del);
      list.append(li);
    }

    const open = todos.filter((t) => !t.done).length;
    $("todo-count").textContent = todos.length ? String(open) : "";
    $("todo-empty").classList.toggle("hidden", todos.length > 0);
    $("todo-clear-done").classList.toggle("hidden", !todos.some((t) => t.done));
  }

  async function saveTodos() {
    renderTodos();
    await store.set({ todos });
  }

  function addTodo(text) {
    todos.push({ id: uid(), text, done: false });
    saveTodos();
    const list = $("todo-list");
    list.scrollTop = list.scrollHeight;
  }

  function updateTodo(id, changes) {
    todos = todos.map((t) => (t.id === id ? { ...t, ...changes } : t));
    saveTodos();
  }

  function deleteTodo(id) {
    todos = todos.filter((t) => t.id !== id);
    saveTodos();
  }

  function setTodoPanel(open) {
    $("todo-panel").classList.toggle("hidden", !open);
    $("todo-toggle").setAttribute("aria-expanded", String(open));
    if (open) $("todo-input").focus();
  }

  function setupTodos() {
    $("todo-toggle").addEventListener("click", (e) => {
      e.stopPropagation();
      setTodoPanel($("todo-panel").classList.contains("hidden"));
    });

    $("todo-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("todo-input");
      const text = input.value.trim();
      if (!text) return;
      addTodo(text);
      input.value = "";
    });

    $("todo-clear-done").addEventListener("click", () => {
      todos = todos.filter((t) => !t.done);
      saveTodos();
    });

    // Close the panel when clicking elsewhere or pressing Escape.
    document.addEventListener("click", (e) => {
      const panel = $("todo-panel");
      if (!panel.classList.contains("hidden") && !panel.contains(e.target) && e.target.isConnected) {
        setTodoPanel(false);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setTodoPanel(false);
    });
  }

  // ---------- Quote of the day ----------
  function showQuote() {
    const q = QUOTES[dayNumber() % QUOTES.length];
    $("quote-text").textContent = q.text;
    $("quote-author").textContent = q.author;
  }

  // ---------- Focus timer (Pomodoro) ----------
  // timer = { status: "idle" | "running" | "paused" | "done", durationMs, remainingMs, endAt }
  let timer = { status: "idle", durationMs: FOCUS_MS, remainingMs: FOCUS_MS, endAt: null };
  let chimedFor = null; // endAt value we already played the sound for

  const remainingNow = () =>
    timer.status === "running" ? Math.max(0, timer.endAt - Date.now()) : timer.remainingMs;

  function renderTimer() {
    const remaining = remainingNow();
    $("timer-display").textContent = formatMs(remaining);

    const running = timer.status === "running";
    const done = timer.status === "done" || (running && remaining <= 0);

    $("timer-start").disabled = running;
    $("timer-pause").disabled = !running;
    $("timer-start").textContent = timer.status === "paused" ? "Resume" : done ? "Again" : "Start";

    let status = `${FOCUS_MINUTES} minute focus session`;
    if (running) status = "Focusing. You've got this.";
    if (timer.status === "paused") status = "Paused";
    if (done) status = "Session complete. Time for a short break.";
    $("timer-status").textContent = status;

    const btn = $("focus-mode-btn");
    btn.classList.toggle("running", running && !done);
    btn.classList.toggle("done", done);
    $("focus-mode-label").textContent =
      running && !done ? formatMs(remaining) : timer.status === "paused" ? `Paused ${formatMs(remaining)}` : "Focus mode";

    document.title = running && !done ? `${formatMs(remaining)} · Focus` : "New Tab";

    // Play the chime once, in the tab you are looking at, when time is up.
    if (running && remaining <= 0 && chimedFor !== timer.endAt) {
      chimedFor = timer.endAt;
      if (document.visibilityState === "visible") playChime();
    }
  }

  async function saveTimer() {
    renderTimer();
    await store.set({ timer });
  }

  async function startTimer() {
    const remaining = timer.status === "paused" ? timer.remainingMs : FOCUS_MS;
    const endAt = Date.now() + remaining;
    timer = { status: "running", durationMs: FOCUS_MS, remainingMs: remaining, endAt };
    await chrome.alarms.create(ALARM_NAME, { when: endAt });
    await saveTimer();
  }

  async function pauseTimer() {
    if (timer.status !== "running") return;
    timer = { ...timer, status: "paused", remainingMs: remainingNow(), endAt: null };
    await chrome.alarms.clear(ALARM_NAME);
    await saveTimer();
  }

  async function resetTimer() {
    timer = { status: "idle", durationMs: FOCUS_MS, remainingMs: FOCUS_MS, endAt: null };
    await chrome.alarms.clear(ALARM_NAME);
    await saveTimer();
  }

  function setTimerPanel(open) {
    $("timer-panel").classList.toggle("hidden", !open);
    $("focus-mode-btn").setAttribute("aria-expanded", String(open));
  }

  // A gentle three-note chime made with the Web Audio API (no sound files needed).
  function playChime() {
    try {
      const ctx = new AudioContext();
      const notes = [659.25, 783.99, 1046.5]; // E5, G5, C6
      notes.forEach((freq, i) => {
        const start = ctx.currentTime + i * 0.35;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.25, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.4);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 1.5);
      });
      setTimeout(() => ctx.close(), 3000);
    } catch (err) {
      console.warn("Could not play sound", err);
    }
  }

  function setupTimer() {
    $("focus-mode-btn").addEventListener("click", () => {
      setTimerPanel($("timer-panel").classList.contains("hidden"));
    });
    $("timer-start").addEventListener("click", startTimer);
    $("timer-pause").addEventListener("click", pauseTimer);
    $("timer-reset").addEventListener("click", resetTimer);
    setInterval(renderTimer, 250);
  }

  // ---------- Keep several open tabs in sync ----------
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.focus) { focus = changes.focus.newValue || null; renderFocus(); }
    if (changes.todos) { todos = changes.todos.newValue || []; renderTodos(); }
    if (changes.name) renderName(changes.name.newValue);
    if (changes.timer && changes.timer.newValue) { timer = changes.timer.newValue; renderTimer(); }
  });

  // ---------- Start ----------
  async function init() {
    tickClock();
    setInterval(tickClock, 1000);
    showQuote();

    setupFocus();
    setupTodos();
    setupTimer();
    $("name").addEventListener("dblclick", editName);

    const data = await store.get(["name", "focus", "todos", "timer"]);
    renderName(data.name);
    focus = data.focus || null;
    todos = Array.isArray(data.todos) ? data.todos : [];
    if (data.timer) timer = data.timer;

    // A timer that finished long ago while Chrome was closed: just mark it done quietly.
    if (timer.status === "running" && Date.now() > timer.endAt + 60000) {
      chimedFor = timer.endAt;
      timer = { status: "done", durationMs: FOCUS_MS, remainingMs: 0, endAt: null };
      await store.set({ timer });
    }

    renderFocus();
    renderTodos();
    renderTimer();
    if (timer.status === "running" || timer.status === "paused") setTimerPanel(true);

    if (!$("focus-ask").classList.contains("hidden")) $("focus-input").focus();
  }

  init();
})();
