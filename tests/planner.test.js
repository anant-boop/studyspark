"use strict";
const assert = require("node:assert");
const planner = require("../js/planner.js");

const today = "2026-12-29";
const subjects = [
  { name: "Data Structures", difficulty: 5, examDate: "2027-01-20" },
  { name: "English", difficulty: 2, examDate: "2027-01-25" },
];

// Harder subject gets more minutes, and the total is preserved.
const split = planner.allocateMinutes(subjects, 180, today);
assert.strictEqual(split.reduce((a, s) => a + s.minutes, 0), 180);
assert.ok(split[0].minutes > split[1].minutes, "harder subject should get more time");

// Plan starts today, uses spaced repetition, never schedules after an exam.
const plan = planner.buildPlan(subjects, 3, today);
assert.strictEqual(plan[0].date, today);
assert.ok(plan.some((d) => d.sessions.some((s) => s.type === "Revision 1")));
plan.forEach((day) =>
  day.sessions.forEach((s) => assert.ok(day.date <= s.examDate, "session after exam"))
);

// Nearer exam gets priority over an equal-difficulty subject.
const urgent = planner.allocateMinutes(
  [
    { name: "Tomorrow", difficulty: 3, examDate: "2026-12-30" },
    { name: "NextMonth", difficulty: 3, examDate: "2027-01-29" },
  ],
  120,
  today
);
assert.ok(urgent[0].minutes > urgent[1].minutes);

// Progress + streak helpers.
assert.strictEqual(planner.completionPercent([{ done: true }, { done: false }]), 50);
assert.strictEqual(planner.completionPercent([]), 0);
assert.strictEqual(
  planner.currentStreak(["2026-12-27", "2026-12-28", "2026-12-29"], today),
  3
);
assert.strictEqual(planner.currentStreak(["2026-12-20"], today), 0);

console.log("All StudySpark planner tests passed ✅");
