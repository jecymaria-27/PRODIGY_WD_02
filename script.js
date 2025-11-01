const display = document.getElementById("timeDisplay");
const startPauseBtn = document.getElementById("startPause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

let startTime = 0;
let elapsed = 0;
let timer = null;
let running = false;

function formatTime(ms) {
  let hours = Math.floor(ms / 3600000);
  let minutes = Math.floor((ms % 3600000) / 60000);
  let seconds = Math.floor((ms % 60000) / 1000);
  let milliseconds = ms % 1000;
  return (
    String(hours).padStart(2, "0") +
    ":" +
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0") +
    "." +
    String(milliseconds).padStart(3, "0")
  );
}

function updateDisplay() {
  const now = Date.now();
  const diff = now - startTime + elapsed;
  display.textContent = formatTime(diff);
}

function startPause() {
  if (!running) {
    startTime = Date.now();
    timer = setInterval(updateDisplay, 10);
    startPauseBtn.textContent = "Pause";
    lapBtn.disabled = false;
    resetBtn.disabled = false;
    running = true;
  } else {
    clearInterval(timer);
    elapsed += Date.now() - startTime;
    startPauseBtn.textContent = "Start";
    running = false;
  }
}

function reset() {
  clearInterval(timer);
  display.textContent = "00:00:00.000";
  startPauseBtn.textContent = "Start";
  elapsed = 0;
  laps.innerHTML = "";
  running = false;
  lapBtn.disabled = true;
  resetBtn.disabled = true;
}

function recordLap() {
  const now = Date.now();
  const diff = now - startTime + elapsed;
  const li = document.createElement("li");
  li.innerHTML = `<span>Lap ${laps.children.length + 1}</span><span>${formatTime(diff)}</span>`;
  laps.prepend(li);
}

startPauseBtn.addEventListener("click", startPause);
resetBtn.addEventListener("click", reset);
lapBtn.addEventListener("click", recordLap);
