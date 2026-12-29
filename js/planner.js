/**
 * StudySpark planner engine
 * Pure functions only: no DOM access here, so the same code can be
 * unit-tested in Node and used directly in the browser.
 */
(function (global) {
  "use strict";

  var REVISION_GAPS = [1, 3, 7, 14]; // spaced-repetition gaps in days

  function toISODate(date) {
    // Format from local components: toISOString() is UTC and can shift
    // the calendar day for timezones ahead of UTC (e.g. IST).
    var d = new Date(date);
    var month = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + month + "-" + day;
  }

  function addDays(isoDate, days) {
    var d = new Date(isoDate + "T00:00:00");
    d.setDate(d.getDate() + days);
    return toISODate(d);
  }

  function daysBetween(fromISO, toISO) {
    var ms = new Date(toISO + "T00:00:00") - new Date(fromISO + "T00:00:00");
    return Math.round(ms / 86400000);
  }

  /**
   * Split the available study minutes between subjects.
   * Harder subjects and nearer exams get a bigger share.
   * subjects: [{ name, difficulty: 1..5, examDate: "YYYY-MM-DD" }]
   */
  function allocateMinutes(subjects, totalMinutes, todayISO) {
    if (!subjects.length || totalMinutes <= 0) return [];

    var weights = subjects.map(function (s) {
      var daysLeft = Math.max(1, daysBetween(todayISO, s.examDate));
      var urgency = 1 + 14 / daysLeft; // exam tomorrow -> much more urgent
      return Math.max(1, s.difficulty) * urgency;
    });
    var weightSum = weights.reduce(function (a, b) { return a + b; }, 0);

    var result = subjects.map(function (s, i) {
      // Round to the nearest 5 minutes so the timetable looks human.
      var raw = (weights[i] / weightSum) * totalMinutes;
      return { name: s.name, minutes: Math.max(15, Math.round(raw / 5) * 5) };
    });

    // Fix rounding drift on the largest block so the total stays exact.
    var drift = totalMinutes - result.reduce(function (a, r) { return a + r.minutes; }, 0);
    if (drift !== 0) {
      var biggest = result.reduce(function (a, r) { return r.minutes > a.minutes ? r : a; });
      biggest.minutes = Math.max(15, biggest.minutes + drift);
    }
    return result;
  }

  /**
   * Build a day-by-day plan from today until the last exam.
   * Each subject is studied on day 0, then revised after 1, 3, 7 and
   * 14 days (spaced repetition), never after its exam date.
   */
  function buildPlan(subjects, hoursPerDay, todayISO) {
    var totalMinutes = Math.round(hoursPerDay * 60);
    var daily = allocateMinutes(subjects, totalMinutes, todayISO);
    var minutesByName = {};
    daily.forEach(function (d) { minutesByName[d.name] = d.minutes; });

    var sessionsByDate = {};
    subjects.forEach(function (s) {
      var offsets = [0].concat(REVISION_GAPS);
      offsets.forEach(function (offset, index) {
        var date = addDays(todayISO, offset);
        if (daysBetween(date, s.examDate) < 0) return; // after the exam
        if (!sessionsByDate[date]) sessionsByDate[date] = [];
        sessionsByDate[date].push({
          subject: s.name,
          type: index === 0 ? "Learn" : "Revision " + index,
          minutes: minutesByName[s.name] || 30,
          examDate: s.examDate,
        });
      });
    });

    return Object.keys(sessionsByDate)
      .sort()
      .map(function (date) {
        return { date: date, sessions: sessionsByDate[date] };
      });
  }

  function completionPercent(tasks) {
    if (!tasks.length) return 0;
    var done = tasks.filter(function (t) { return t.done; }).length;
    return Math.round((done / tasks.length) * 100);
  }

  /**
   * Current streak: consecutive days (ending today or yesterday)
   * present in the list of active dates.
   */
  function currentStreak(activeDates, todayISO) {
    var set = {};
    activeDates.forEach(function (d) { set[d] = true; });
    var cursor = set[todayISO] ? todayISO : addDays(todayISO, -1);
    var streak = 0;
    while (set[cursor]) {
      streak += 1;
      cursor = addDays(cursor, -1);
    }
    return streak;
  }

  var api = {
    REVISION_GAPS: REVISION_GAPS,
    addDays: addDays,
    daysBetween: daysBetween,
    allocateMinutes: allocateMinutes,
    buildPlan: buildPlan,
    completionPercent: completionPercent,
    currentStreak: currentStreak,
  };

  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.StudyPlanner = api;
})(typeof window !== "undefined" ? window : globalThis);
