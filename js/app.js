"use strict";
/* StudySpark UI layer. All planning maths lives in planner.js (testable). */

const QUOTES = [
  "“Girna haar nahi hai, gir ke ruk jana haar hai.”",
  "“Perfect time ka wait mat karo — shuru karo, time perfect ban jayega.”",
  "“Roz ka 1% better, saal ke end me sabse aage.”",
  "“Comparison chhodo, apni race daudo.”",
  "“Discipline woh hai jo mood na ho tab bhi kaam kare.”",
  "“Chhota step roz, bada result pakka.”",
  "“Exam se daro mat, plan se jeeto.”",
];

const store = {
  read(key, fallback) {
    try { return JSON.parse(localStorage.getItem("studyspark:" + key)) ?? fallback; }
    catch { return fallback; }
  },
  write(key, value) {
    localStorage.setItem("studyspark:" + key, JSON.stringify(value));
  },
};

let subjects = store.read("subjects", []);
let tasks = store.read("tasks", []);
let activeDates = store.read("activeDates", []);
let hoursPerDay = store.read("hoursPerDay", 3);

const $ = (id) => document.getElementById(id);
const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
const escapeHTML = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const prettyDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short",
  });

function saveAll() {
  store.write("subjects", subjects);
  store.write("tasks", tasks);
  store.write("activeDates", activeDates);
  store.write("hoursPerDay", hoursPerDay);
}

function render() {
  // Stats
  $("statSubjects").textContent = subjects.length;
  $("statStreak").textContent = StudyPlanner.currentStreak(activeDates, todayISO());
  const pct = StudyPlanner.completionPercent(tasks);
  $("statProgress").textContent = pct + "%";
  $("progressBar").style.width = pct + "%";

  // Subject list
  $("subjectList").innerHTML = subjects.length
    ? subjects.map((s, i) => `
        <li>
          <span><strong>${escapeHTML(s.name)}</strong>
            <small>Exam ${prettyDate(s.examDate)} · Difficulty ${s.difficulty}/5 ·
            ${StudyPlanner.daysBetween(todayISO(), s.examDate)} days left</small></span>
          <button class="delete-btn" data-delete-subject="${i}" title="Remove">🗑️</button>
        </li>`).join("")
    : "";

  // Timetable
  const plan = StudyPlanner.buildPlan(subjects, hoursPerDay, todayISO());
  $("planOutput").innerHTML = plan.length
    ? plan.map((day) => `
        <div class="plan-day">
          <h3>${day.date === todayISO() ? "📌 Today · " : ""}${prettyDate(day.date)}</h3>
          ${day.sessions.map((s) => `
            <div class="session">
              <span><strong>${escapeHTML(s.subject)}</strong> · ${s.minutes} min</span>
              <span class="badge ${s.type === "Learn" ? "" : "revision"}">${s.type}</span>
            </div>`).join("")}
        </div>`).join("")
    : '<p class="empty">No plan yet — add your first subject, or load the demo data.</p>';

  // Tasks
  $("taskList").innerHTML = tasks.length
    ? tasks.map((t, i) => `
        <li class="${t.done ? "done" : ""}">
          <label><input type="checkbox" data-task="${i}" ${t.done ? "checked" : ""} />
          <span>${escapeHTML(t.text)}</span></label>
          <button class="delete-btn" data-delete-task="${i}" title="Remove">🗑️</button>
        </li>`).join("")
    : '<li class="empty">Aaj ka pehla task add karo 👆</li>';
}

/* ---------- Events ---------- */
$("difficulty").addEventListener("input", (e) => {
  $("difficultyLabel").textContent = e.target.value;
});

$("subjectForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("subjectName").value.trim();
  const examDate = $("examDate").value;
  if (!name || !examDate) return;
  if (examDate < todayISO()) { alert("Exam date past me hai — future ki date choose karo."); return; }
  subjects.push({ name, examDate, difficulty: Number($("difficulty").value) });
  hoursPerDay = Number($("hoursPerDay").value) || 3;
  e.target.reset();
  $("difficultyLabel").textContent = "3";
  $("hoursPerDay").value = hoursPerDay;
  saveAll(); render();
});

$("demoBtn").addEventListener("click", () => {
  const inDays = (n) => StudyPlanner.addDays(todayISO(), n);
  subjects = [
    { name: "Data Structures", difficulty: 5, examDate: inDays(21) },
    { name: "DBMS", difficulty: 4, examDate: inDays(24) },
    { name: "Operating Systems", difficulty: 4, examDate: inDays(27) },
    { name: "English Communication", difficulty: 2, examDate: inDays(30) },
  ];
  tasks = [
    { text: "Revise Trees and Graphs", done: true },
    { text: "Solve 20 DBMS MCQs", done: false },
    { text: "OS: Process scheduling notes", done: false },
  ];
  hoursPerDay = 3;
  $("hoursPerDay").value = 3;
  saveAll(); render();
});

$("exportBtn").addEventListener("click", () => {
  const plan = StudyPlanner.buildPlan(subjects, hoursPerDay, todayISO());
  if (!plan.length) { alert("Pehle ek subject add karo, phir export hoga."); return; }
  const lines = ["⚡ StudySpark — My Study Plan", "=".repeat(34), ""];
  plan.forEach((day) => {
    lines.push(prettyDate(day.date) + " (" + day.date + ")");
    day.sessions.forEach((s) => lines.push(`  • ${s.subject} — ${s.type} — ${s.minutes} min`));
    lines.push("");
  });
  lines.push("Roz ka chhota step, bada result. All the best! 🔥");
  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "studyspark-plan.txt";
  a.click();
  URL.revokeObjectURL(a.href);
});

$("taskForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("taskInput").value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  e.target.reset();
  saveAll(); render();
});

document.addEventListener("click", (e) => {
  const ds = e.target.dataset.deleteSubject;
  const dt = e.target.dataset.deleteTask;
  if (ds !== undefined) { subjects.splice(Number(ds), 1); saveAll(); render(); }
  if (dt !== undefined) { tasks.splice(Number(dt), 1); saveAll(); render(); }
});
document.addEventListener("change", (e) => {
  const i = e.target.dataset.task;
  if (i !== undefined) { tasks[Number(i)].done = e.target.checked; saveAll(); render(); }
});

/* ---------- Pomodoro timer ---------- */
let secondsLeft = 25 * 60;
let timerId = null;
function drawTimer() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  $("timerDisplay").textContent = `${m}:${s}`;
}
$("timerStart").addEventListener("click", () => {
  if (timerId) {
    clearInterval(timerId); timerId = null;
    $("timerStart").textContent = "▶ Start focus";
    return;
  }
  $("timerStart").textContent = "⏸ Pause";
  timerId = setInterval(() => {
    secondsLeft -= 1;
    if (secondsLeft <= 0) {
      clearInterval(timerId); timerId = null;
      secondsLeft = 25 * 60;
      $("timerStart").textContent = "▶ Start focus";
      if (!activeDates.includes(todayISO())) activeDates.push(todayISO());
      saveAll(); render();
      alert("🎉 Focus session complete! 5 minute ka break lo, streak update ho gaya 🔥");
    }
    drawTimer();
  }, 1000);
});
$("timerReset").addEventListener("click", () => {
  clearInterval(timerId); timerId = null;
  secondsLeft = 25 * 60;
  $("timerStart").textContent = "▶ Start focus";
  drawTimer();
});

/* ---------- Theme + daily quote ---------- */
$("themeBtn").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  $("themeBtn").textContent = dark ? "☀️ Light" : "🌙 Dark";
  store.write("theme", dark ? "dark" : "light");
});
if (store.read("theme", "light") === "dark") {
  document.body.classList.add("dark");
  $("themeBtn").textContent = "☀️ Light";
}
$("dailyQuote").textContent = QUOTES[new Date().getDate() % QUOTES.length];
$("hoursPerDay").value = hoursPerDay;
drawTimer();
render();
