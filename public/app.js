let startTime = null;
let raceStopped = false;
let finishers = [];
let raceTimerInterval = null;
let undoStack = [];
let pendingBib = null;

// UI elements
const startBtn = document.getElementById("startButton");
const stopBtn = document.getElementById("stopButton");
const recordBtn = document.getElementById("recordButton");
const uploadBtn = document.getElementById("uploadButton");
const clearBtn = document.getElementById("clearButton");
const undoBtn = document.getElementById("undoButton");
const syncBadge = document.getElementById("syncBadge");
const list = document.getElementById("finishList");
const statusIndicator = document.getElementById("statusIndicator"); // NEW

function loadState() {
  const stored = localStorage.getItem("finishers");
  const storedTime = localStorage.getItem("startTime");
  const storedStopped = localStorage.getItem("raceStopped");
  const storedUndo = localStorage.getItem("undoStack");
  finishers = stored ? JSON.parse(stored) : [];
  startTime = storedTime ? parseInt(storedTime) : null;
  raceStopped = storedStopped === "true";
  undoStack = storedUndo ? JSON.parse(storedUndo) : [];
}

function saveState() {
  localStorage.setItem("finishers", JSON.stringify(finishers));
  localStorage.setItem("startTime", startTime);
  localStorage.setItem("raceStopped", raceStopped);
  localStorage.setItem("undoStack", JSON.stringify(undoStack));
}

function renderFinishers() {
  list.innerHTML = "";
  finishers.forEach((runner) => {
    const li = document.createElement("li");
    li.textContent = `Bib ${runner.bib} - Time: ${runner.time}s`;
    list.appendChild(li);
  });
  syncBadgeUpdate();
  updateStatusIndicator(); // NEW
}

function stopRaceTimerDisplay() {
  clearInterval(raceTimerInterval);
  const timerDisplay = document.getElementById("raceTimerDisplay");
  timerDisplay.textContent = "Race time: --:--:--";
}

loadState();
renderFinishers();
checkRaceStoppedUI();
autoStopIfExpired();
if (startTime && !raceStopped) {
  startRaceTimerDisplay(startTime);
}

startBtn.addEventListener("click", () => {
  if (startTime && finishers.length > 0 && !confirm("⚠️ A previous race exists. Starting a new race will permanently delete those results. Continue?")) {
    return;
  }
  clearInterval(raceTimerInterval);
  startTime = Date.now();
  raceStopped = false;
  finishers = [];
  undoStack = [];
  saveState();
  renderFinishers();
  checkRaceStoppedUI();
  alert("Race started!");
  startRaceTimerDisplay(startTime);
});

stopBtn.addEventListener("click", () => {
  if (!startTime) return alert("Race hasn't started yet.");
  const confirmStop = confirm("⚠️ Are you sure you want to stop the race? Additional finishers can not be recorded after.");
  if (!confirmStop) return;
  raceStopped = true;
  saveState();
  checkRaceStoppedUI();
  alert("Race stopped. No more finishers can be recorded.");
  stopRaceTimerDisplay();
});

recordBtn.addEventListener("click", () => {
  if (!startTime) return alert("Start the race first.");
  if (raceStopped) return alert("Race has ended. No more entries allowed.");

  const now = Date.now();
  const elapsed = ((now - startTime) / 1000).toFixed(2);
  pendingBib = prompt("Enter runner's bib number. Note⚠️: The time recorded is the precise moment you clicked the button.");
  if (!pendingBib) return;
  const existing = finishers.find((f) => f.bib === pendingBib);
  if (existing) {
    const update = confirm("This bib has already been recorded. Overwrite?");
    if (!update) return;
    finishers = finishers.filter((f) => f.bib !== pendingBib);
  }
  undoStack.push([...finishers]);
  finishers.push({ bib: pendingBib, time: elapsed });
  saveState();
  renderFinishers();
});

undoBtn.addEventListener("click", () => {
  if (undoStack.length === 0) return alert("No action to undo.");
  const confirmUndo = confirm("⚠️ Are you sure you want to undo the last bib entry?");
  if (!confirmUndo) return;
  finishers = undoStack.pop();
  saveState();
  renderFinishers();
});

uploadBtn.addEventListener("click", async () => {
  if (finishers.length === 0) return alert("No results to upload.");
  if (!navigator.onLine) return alert("❌ You are offline. Try again later.");
  try {
    const res = await fetch("/results", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ results: finishers }),
    });
    if (!res.ok) {
      alert("❌ Server error. Try again later.");
      return;
    }
    const data = await res.json();
    if (data.success) {
      localStorage.setItem("offlineUploads", 0);
      alert("✅ Upload successful!");
    } else {
      alert("❌ Upload failed. Server rejected the data.");
    }
  } catch (err) {
    let offlineCount = parseInt(localStorage.getItem("offlineUploads") || "0");
    localStorage.setItem("offlineUploads", offlineCount + 1);
    alert("❌ Upload failed. No internet or server unreachable.");
  }
  syncBadgeUpdate();
});

clearBtn.addEventListener("click", () => {
  if (!confirm("Are you sure you want to clear all results?")) return;
  finishers = [];
  raceStopped = false;
  startTime = null;
  undoStack = [];
  stopRaceTimerDisplay();
  saveState();
  renderFinishers();
  checkRaceStoppedUI();
  alert("Results cleared.");
});

function checkRaceStoppedUI() {
  recordBtn.disabled = raceStopped;
  stopBtn.disabled = raceStopped;
}

function autoStopIfExpired() {
  const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;
  if (startTime && !raceStopped) {
    const now = Date.now();
    if (now - startTime > TWENTY_FOUR_HOURS) {
      raceStopped = true;
      saveState();
      checkRaceStoppedUI();
      alert("⏱️ Race has automatically stopped after 24 hours.");
      stopRaceTimerDisplay();
    }
  }
}

function startRaceTimerDisplay(startTime) {
  const timerDisplay = document.getElementById("raceTimerDisplay");
  function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSeconds % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  }
  clearInterval(raceTimerInterval);
  raceTimerInterval = setInterval(() => {
    if (raceStopped) {
      clearInterval(raceTimerInterval);
      return;
    }
    const now = Date.now();
    const elapsed = now - startTime;
    timerDisplay.textContent = `Race time: ${formatTime(elapsed)}`;
  }, 1000);
}

function syncBadgeUpdate() {
  const offlineCount = parseInt(localStorage.getItem("offlineUploads") || "0");
  if (!syncBadge) return;
  syncBadge.textContent = offlineCount > 0 ? `${offlineCount} pending sync` : "";
  syncBadge.style.display = offlineCount > 0 ? "inline-block" : "none";
}

function updateStatusIndicator() {
  if (!statusIndicator) return;
  const offlineCount = parseInt(localStorage.getItem("offlineUploads") || "0");
  statusIndicator.textContent = navigator.onLine
    ? offlineCount > 0
      ? `📤 ${offlineCount} results pending upload`
      : "🟢 Online— Results can be uploaded"
    : "🔴 Offline mode";
  statusIndicator.style.color = navigator.onLine ? "green" : "red";
}

window.addEventListener("online", () => {
  updateStatusIndicator();
});

window.addEventListener("offline", () => {
  updateStatusIndicator();
});
