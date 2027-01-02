import { begin, deadline } from "../lessonSchedule.ts";
import { indiaDay } from "../review.ts";
import type { ExpectedSchedule } from "./schedule.ts";

// Reconstruct each day's opening target using first attempts only.
// A retry can affect accuracy but never increases the coverage counter twice.
export function coverage(plan: ExpectedSchedule, today: number) {
  const days = Array.from({ length: deadline - begin }, (_, i) => ({
    date: begin + i,
    done: 0,
    reviewed: 0,
    target: 0,
    covered: 0,
  }));
  let baseline = 0,
    undated = 0;
  for (const list of plan.logs.values()) {
    const first = indiaDay(list[0].time);
    if (!list[0].time) undated++;
    if (first < begin) baseline++;
    else if (first < deadline) days[first - begin].done++;
    for (const d of new Set(list.map((r) => indiaDay(r.time)))) {
      if (d > first && d >= begin && d < deadline) days[d - begin].reviewed++;
    }
  }
  let covered = baseline;
  for (const d of days) {
    d.target =
      d.date < today
        ? Math.ceil((plan.total - covered) / (deadline - d.date))
        : (plan.schedule.find((s) => s.date === d.date)?.target ?? 0);
    covered += d.done;
    d.covered = covered;
  }
  const remaining = plan.pending.length;
  const progress = plan.total - remaining;
  const elapsed = days.filter((d) => d.date < today);
  const recent = elapsed.slice(-3);
  const pace = recent.length
    ? recent.reduce((sum, d) => sum + d.done, 0) / recent.length
    : null;
  const current = days[today - begin];
  const needed = plan.schedule[0]?.items.length ?? 0;
  // Compare with a fixed Jan 2 baseline. The planner's rolling target by itself
  // would hide missed days. Allow the current day to finish.
  const benchmark =
    baseline +
    Math.ceil(((plan.total - baseline) * elapsed.length) / days.length);
  const gap = Math.max(0, benchmark - progress);
  // Project only the unfilled portion of today, then each full remaining day.
  const shortfall =
    pace === null || !current
      ? null
      : Math.max(
          0,
          remaining -
            Math.floor(
              (plan.days - 1) * pace + Math.max(0, pace - current.done),
            ),
        );
  const byDeadline = days.at(-1)!.covered;
  const state =
    today >= deadline
      ? byDeadline === plan.total
        ? "Finished by 16 Jan"
        : "Deadline passed"
      : !remaining
        ? "Complete"
        : today < begin
          ? "Starts 2 Jan"
          : gap
            ? "Behind pace"
            : !elapsed.length && needed
              ? "First day"
              : needed === 0
                ? "On track · target met"
                : "On track";
  return {
    days,
    baseline,
    undated,
    current,
    remaining,
    progress,
    byDeadline,
    shortfall,
    pace,
    recent: recent.length,
    needed,
    gap,
    state,
  };
}
export function topicSummary(plan: ExpectedSchedule) {
  const rows = plan.groups.map((g) => ({
    ...g,
    covered: g.count - g.fresh.length,
    accuracy: g.graded ? (100 * g.right) / g.graded : null,
    weak: g.retry.length + g.misses > 0,
  }));
  const right = rows.reduce((s, g) => s + g.right, 0);
  const graded = rows.reduce((s, g) => s + g.graded, 0);
  return {
    rows,
    right,
    graded,
    weak: rows.filter((g) => g.weak),
    accuracy: graded ? (100 * right) / graded : null,
  };
}
