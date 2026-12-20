// Pomodoro timer: 25 min focus, 5 min short break, 15 min long break.
// The pure helpers (formatTime, nextMode) are exported for testing with Node.
const DURATIONS = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };

function formatTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const minutes = String(Math.floor(s / 60)).padStart(2, "0");
  const seconds = String(s % 60).padStart(2, "0");
  return minutes + ":" + seconds;
}

// After a focus session comes a short break; every 4th focus session earns a long break.
function nextMode(currentMode, completedFocusSessions) {
  if (currentMode !== "focus") return "focus";
  return completedFocusSessions % 4 === 0 ? "long" : "short";
}

if (typeof module !== "undefined") {
  module.exports = { DURATIONS, formatTime, nextMode };
}

if (typeof document !== "undefined") {
  let mode = "focus";
  let remaining = DURATIONS.focus;
  let timerId = null;
  let completed = 0;

  const timeEl = document.getElementById("time");
  const startBtn = document.getElementById("start");
  const countEl = document.getElementById("count");
  const modeButtons = document.querySelectorAll(".mode");

  function render() {
    timeEl.textContent = formatTime(remaining);
    document.title = formatTime(remaining) + " - Pomodoro";
    countEl.textContent = completed;
    startBtn.textContent = timerId ? "Pause" : "Start";
    modeButtons.forEach(function (b) { b.classList.toggle("active", b.dataset.mode === mode); });
  }

  function stop() {
    clearInterval(timerId);
    timerId = null;
  }

  function setMode(newMode) {
    stop();
    mode = newMode;
    remaining = DURATIONS[mode];
    render();
  }

  function tick() {
    remaining -= 1;
    if (remaining <= 0) {
      stop();
      if (mode === "focus") completed += 1;
      setMode(nextMode(mode, completed));
      return;
    }
    render();
  }

  startBtn.addEventListener("click", function () {
    if (timerId) { stop(); } else { timerId = setInterval(tick, 1000); }
    render();
  });
  document.getElementById("reset").addEventListener("click", function () { setMode(mode); });
  modeButtons.forEach(function (b) {
    b.addEventListener("click", function () { setMode(b.dataset.mode); });
  });
  render();
}
