# StudySpark — Project Report Notes + Viva Questions

## 1. Problem statement
College students struggle to plan revision before exams. They study a topic
once, forget most of it within days (the "forgetting curve"), and panic the
night before the exam. Existing planner apps need sign-up, are paid, or do
not prioritise subjects by difficulty and exam date.

## 2. Objective
Build a free, no-sign-up web application that automatically generates a
day-by-day study timetable using spaced repetition, giving more time to
harder subjects and nearer exams.

## 3. Proposed system / modules
1. **Subject manager** — add/remove subjects with exam date and difficulty.
2. **Planner engine** (`js/planner.js`) — pure functions:
   - `allocateMinutes()` — weighted minute distribution,
   - `buildPlan()` — spaced-repetition scheduling (1/3/7/14 days),
   - `currentStreak()`, `completionPercent()` — progress helpers.
3. **Focus timer** — Pomodoro technique (25 min focus).
4. **Task tracker** — daily checklist with progress bar.
5. **Persistence layer** — `localStorage`, so data survives page reloads
   without any server or database.

## 4. Algorithm (explain this in viva)
- Weight of a subject = `difficulty × (1 + 14 / daysLeftForExam)`.
- Daily minutes are split in proportion to weights, rounded to 5 minutes,
  and rounding drift is corrected on the largest block so the total always
  equals the student's available time.
- Sessions: Learn on day 0, Revision on day +1, +3, +7, +14 — never after
  the exam date.

## 5. Technologies used and why
- **HTML5** — semantic structure (`header`, `main`, `section`, `footer`).
- **CSS3** — custom properties for theming (dark mode), CSS grid for the
  responsive layout, media queries for mobile.
- **Vanilla JavaScript** — no framework, so the project runs anywhere,
  loads instantly, and demonstrates core JS concepts: DOM manipulation,
  events, array methods (`map`, `filter`, `reduce`), modules pattern,
  JSON, and the Web Storage API.
- **Node.js `assert`** — unit tests for the planner engine.

## 6. Advantages
- Free, no sign-up, privacy-friendly (data never leaves the browser).
- Works offline after first load; deployable free on GitHub Pages.
- Scientifically backed revision method (spaced repetition).

## 7. Limitations
- Data is stored in one browser only (no cloud sync).
- Planning is subject-level, not topic/chapter-level.
- No reminders/notifications yet.

## 8. Future scope
Cloud sync with accounts, topic-level planning, AI-generated revision
questions from notes, push reminders, Hindi/Hinglish toggle.

---

## Viva questions (with short answers)

**Q1. What is spaced repetition?**
A learning technique where revision is repeated at increasing intervals
(here 1, 3, 7, 14 days) to fight the forgetting curve and move knowledge
into long-term memory.

**Q2. Why vanilla JavaScript instead of React?**
The app is small and static; vanilla JS keeps it dependency-free, fast,
and runnable by opening one file. It also shows core JS fundamentals
clearly for a college project.

**Q3. How is data stored without a backend?**
Using the browser's `localStorage` Web Storage API. Data is saved as JSON
strings under keys like `studyspark:subjects` and read back on page load.

**Q4. How does the minute allocation work?**
Each subject gets a weight from difficulty and exam urgency. The day's
minutes are divided proportionally, rounded to 5 minutes, and the
rounding difference is adjusted so the total stays exact.

**Q5. What is the Pomodoro technique?**
Study in focused 25-minute blocks separated by short breaks. It improves
concentration and prevents burnout. Completing a block updates the streak.

**Q6. How did you test the project?**
The planner engine is separated from the UI as pure functions, so it is
unit-tested in Node (`node tests/planner.test.js`) — checking allocation
totals, urgency priority, no sessions after exams, streak and progress.

**Q7. How do you prevent XSS from user input?**
All user-entered text passes through an `escapeHTML()` function before
being inserted into the DOM, so typed HTML/script is shown as text.

**Q8. How is dark mode implemented?**
CSS custom properties define colours; toggling a `dark` class on `body`
swaps the variable values. The choice is saved in `localStorage`.

**Q9. How is the site deployed?**
As a static site on GitHub Pages — no server needed because there is no
backend; the browser does all the computation.

**Q10. What would you add next?**
Accounts with cloud sync, topic-level planning, reminders, and
AI-generated practice questions from uploaded notes.
