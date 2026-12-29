# AGENTS.md — StudySpark

Instructions for AI coding agents (Codex, Copilot, Muse, etc.) working
on this repository.

## Project summary

StudySpark is a static, no-backend study planner for college students.
It builds a spaced-repetition timetable from subjects, exam dates,
difficulty and daily study hours. It must keep working by simply opening
`index.html` and on GitHub Pages — no build step, ever.

## Architecture rules

- `js/planner.js` is the pure planning engine. It must NOT touch the DOM,
  `localStorage`, or the network. Pure functions in, data out.
- `js/app.js` is the only UI layer: rendering, events, Pomodoro timer,
  theme, and `localStorage` persistence (keys prefixed `studyspark:`).
- `css/style.css` holds all styling. Use the existing CSS custom
  properties (`--bg`, `--card`, `--text`, `--accent`, …) so dark mode
  keeps working. Do not hard-code colours in components.
- No frameworks, no npm dependencies, no bundlers. Vanilla HTML/CSS/JS only.

## Lifecycle stages (Understand → Automate)

1. **Understand** — read this file and `README.md` before changing code.
2. **Plan** — state the change in one or two lines before editing.
3. **Build** — smallest change that solves the problem; match existing style.
4. **Test** — run `node tests/planner.test.js`; add a test for any new
   planner behaviour.
5. **Review** — re-read your diff; check dark mode and mobile width.
6. **Ship** — commit with a clear message (`feat:`, `fix:`, `docs:`, `test:`).
7. **Measure** — verify the live GitHub Pages demo after pushing.
8. **Automate** — prefer small scripts/docs over manual repeated steps.

## Conventions

- Dates are ISO strings (`YYYY-MM-DD`) everywhere in the engine.
- User-entered text must always pass through `escapeHTML()` before being
  inserted into the page (XSS safety).
- Keep the Hinglish motivational tone in user-facing strings; keep code
  comments and docs in clear English.
- Accessibility: every input needs a label; buttons need visible text.

## Do not

- Do not add a backend, login, or analytics.
- Do not send user data anywhere; everything stays in `localStorage`.
- Do not break the "open index.html and it works" promise.
