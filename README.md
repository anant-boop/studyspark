# ⚡ StudySpark — Smart Study Planner for College Students

> Padhai ka plan, bina tension ke.

StudySpark is a free, no-sign-up study planner built as a college coding
project. A student enters their subjects, exam dates, difficulty level and
available study hours per day — StudySpark generates a day-by-day timetable
based on **spaced repetition** (learn today, revise after 1, 3, 7 and 14
days), with harder subjects and nearer exams automatically getting more
minutes.

**Live demo:** enable GitHub Pages for this repository
(Settings → Pages → Deploy from branch → `main` / root) and your demo will
be live at `https://<your-username>.github.io/studyspark/`.

## ✨ Features

- 📚 Add subjects with exam date + difficulty (1–5)
- 🧠 Spaced-repetition timetable (1 / 3 / 7 / 14 day revision gaps)
- ⚖️ Smart minute allocation — difficulty × exam urgency weighting
- ⏱️ Built-in Pomodoro focus timer (25 min focus)
- ✅ Daily task checklist with progress bar
- 🔥 Study streak tracking
- 💬 Daily motivational quote
- ⬇️ Export the full plan as a `.txt` file
- 🌙 Dark / light mode
- 💾 Everything saved in the browser (`localStorage`) — no backend, no sign-up, works offline after first load
- 📱 Fully responsive, mobile-first layout

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| Structure | HTML5 (semantic) |
| Styling | CSS3 (custom properties, grid, responsive design) |
| Logic | Vanilla JavaScript (ES6), no frameworks, no build step |
| Storage | Browser `localStorage` |
| Tests | Node.js built-in `assert` |
| Hosting | GitHub Pages (static) |

## 📁 Project structure

```
studyspark/
├── index.html            # Page structure
├── css/
│   └── style.css         # All styling + dark mode
├── js/
│   ├── planner.js        # Pure planning engine (testable, no DOM)
│   └── app.js            # UI layer: rendering, events, timer, storage
├── tests/
│   └── planner.test.js   # Unit tests for the planner engine
├── docs/
│   ├── VIVA_AND_REPORT.md
│   └── GITHUB_UPLOAD_AND_FREE_SUBSCRIPTION.md
├── AGENTS.md             # Instructions for AI coding agents
└── README.md
```

## ▶️ How to run

**Option 1 — just open it:** download/clone the repo and open `index.html`
in any browser. No installation needed.

**Option 2 — local server (recommended):**

```bash
git clone https://github.com/<your-username>/studyspark.git
cd studyspark
npx serve .        # or: python3 -m http.server 8000
```

Then open the URL shown in the terminal.

**Run the tests:**

```bash
node tests/planner.test.js
# All StudySpark planner tests passed ✅
```

## 🧮 How the algorithm works

1. **Weight** each subject: `weight = difficulty × (1 + 14 / daysLeftForExam)`.
   A harder subject, or an exam that is closer, gets a bigger weight.
2. **Allocate** the day's total minutes in proportion to the weights,
   rounded to the nearest 5 minutes, with rounding drift corrected so the
   total always matches the hours the student entered.
3. **Schedule** a "Learn" session today and "Revision" sessions after
   1, 3, 7 and 14 days — never after that subject's exam date.

The engine (`js/planner.js`) is written as pure functions with no DOM
access, so it can be unit-tested in Node and reused anywhere.

## 🎓 College project notes

- Problem statement, objectives, modules, and viva questions with answers:
  see [`docs/VIVA_AND_REPORT.md`](docs/VIVA_AND_REPORT.md).
- Step-by-step GitHub upload guide (Hinglish) and an honest guide to free
  student subscriptions: see
  [`docs/GITHUB_UPLOAD_AND_FREE_SUBSCRIPTION.md`](docs/GITHUB_UPLOAD_AND_FREE_SUBSCRIPTION.md).

## 🔮 Future scope

- User accounts + cloud sync
- Syllabus/topic-level planning instead of subject-level
- AI-generated revision questions from uploaded notes
- Reminder notifications before each session
- Hindi / Hinglish language toggle

## 📄 License

MIT — free to use, learn from, and build upon. See `LICENSE`.

---

Made with ❤️ for students who start late but finish strong.
