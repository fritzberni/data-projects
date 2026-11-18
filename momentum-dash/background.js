// Stillwater background service worker.
// Fires a notification when the focus timer ends, even if no new tab is open.

const ALARM_NAME = "stillwater-focus";

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== ALARM_NAME) return;

  const { timer } = await chrome.storage.local.get("timer");
  // Only notify if the timer is still running (it may have been paused or reset).
  if (!timer || timer.status !== "running") return;

  await chrome.storage.local.set({
    timer: { status: "done", remainingMs: 0, endAt: null, durationMs: timer.durationMs }
  });

  chrome.notifications.create("stillwater-focus-done", {
    type: "basic",
    iconUrl: "icons/icon128.png",
    title: "Focus session complete",
    message: "Nice work. Take a short break, then start another session when you're ready.",
    priority: 2
  });
});
