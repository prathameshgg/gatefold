import { test } from "node:test";
import assert from "node:assert/strict";
import { runnerImport } from "vite";
import { begin, deadline } from "../src/lessonSchedule.ts";
import { dayMs } from "../src/review.ts";
import type { Progress } from "../src/model.ts";
const {
  module: { expectedSchedule: plan, idMap, expectedId },
} = await runnerImport<typeof import("../src/expected/schedule.ts")>(
  "./src/expected/schedule.ts",
);
const answer = (id: string, response: string, day = begin) => ({
  id,
  response,
  time: day * dayMs,
  uid: "",
});
test("All 1765 questions fit once through Jan 16 even after missed days", () => {
  for (const day of [begin, begin + 7, deadline - 1]) {
    const p = plan([], [], day);
    const ids = p.schedule.flatMap((d) => d.items).map((e) => e.id);
    assert.equal(ids.length, 1765);
    assert.deepEqual(new Set(ids), new Set(idMap.keys()));
    assert.equal(p.schedule.at(-1)?.date, deadline - 1);
    assert.equal(p.schedule[0].target, Math.ceil(1765 / (deadline - day)));
    assert.equal(
      p.pending.slice(-125).every((e) => !!e.mock),
      true,
    );
  }
  assert.equal(plan([], [], deadline).schedule.length, 0);
});
test("Offline first attempts, retries, review spacing and ungraded written work", () => {
  const wrong = answer("daily-1", "5"),
    right = answer("daily-1", "6", begin + 1);
  const written = [...idMap.values()].find(
    (q) => q.scan?.kind === "descriptive",
  )!;
  const records = [wrong, answer(written.id, "reviewed")];
  const p = plan([], records, begin);
  assert.equal(p.done, 2);
  assert.equal(p.schedule[0].target, 118);
  assert.equal(p.schedule[0].items.length, 116);
  assert.deepEqual(
    p.retry.map((q) => q.id),
    ["daily-1"],
  );
  assert.equal(p.groups[0].group, 1);
  assert.equal(p.pending[0].group, 1);
  assert.equal(p.reviews.length, 0);
  assert.equal(plan([], records, begin + 1).reviews.length, 2);
  const after = plan([], records.concat(right), begin + 1);
  assert.equal(after.done, 0);
  assert.equal(after.reviewed, 1);
  assert.equal(after.retry.length, 0);
  assert.equal(after.schedule[0].target, Math.ceil(1763 / 14));
  assert.ok(
    plan([], records.concat(right), begin + 2).due.some(
      (q) => q.id === wrong.id,
    ),
  );
});
test("Bank history shares coverage and is never counted twice", () => {
  const entry = [...idMap.values()].find((q) => q.local)!;
  const id = entry.id;
  const progress: Progress = {
    subject: id.split("-")[0],
    version: 1,
    positions: {},
    mastered: [],
    history: [1, 2].map((n) => ({
      id,
      time: begin * dayMs + n,
      response: entry.local!.answer,
    })),
  };
  const p = plan([progress], [], begin);
  assert.equal(p.done, 1);
  assert.equal(p.pending.length, 1764);
  assert.ok(!p.pending.some((q) => q.id === expectedId(id)));
});
test("Completing a twelve-question block advances the topic rotation", () => {
  const initial = plan([], [], begin);
  const items = initial.pending.slice(0, 12);
  const records = items
    .filter((e) => !e.local)
    .map((e) => answer(e.id, e.scan?.answer?.[0] ?? "reviewed"));
  const history = items
    .filter((e) => e.local)
    .map((e) => ({ id: e.id, time: begin * dayMs, response: e.local!.answer }));
  const next = plan(
    [{ version: 1, subject: "test", positions: {}, mastered: [], history }],
    records,
    begin,
  );
  assert.equal(next.done, 12);
  assert.notEqual(next.pending[0].group, items[0].group);
});

import { coverage, topicSummary } from "../src/expected/analytics.ts";
test("Expected 30 uses first dates for coverage and latest grades for accuracy", () => {
  const written = [...idMap.values()].find(
    (q) => q.scan?.kind === "descriptive",
  )!;
  const records = [
    answer("daily-1", "5"),
    answer("daily-1", "6", begin + 1),
    answer(written.id, "reviewed"),
    answer("daily-2", "0", 0),
  ];
  const p = plan([], records, begin + 1),
    stats = topicSummary(p),
    c = coverage(p, begin + 1);
  assert.equal(stats.graded, 2);
  assert.equal(stats.accuracy, 50);
  assert.equal(stats.weak.length, 1);
  assert.equal(stats.weak[0].group, 2);
  assert.equal(c.undated, 1);
  assert.equal(c.progress, 3);
  assert.equal(c.days[0].done, 2);
  assert.equal(c.days[1].reviewed, 1);
  assert.equal(c.days[1].done, 0);
  assert.equal(c.current.target, p.schedule[0].target);
  assert.equal(c.needed, p.schedule[0].items.length);
  assert.equal(c.state, "Behind pace");
  assert.equal(c.shortfall, 1765 - 3 - 2 * 14);
});
test("Pace and cutoff distinguish same-day progress from late completions", () => {
  const items = [...idMap.values()].filter((e) => !e.local);
  const records = items.slice(0, 118).map((e) => answer(e.id, "1"));
  const first = coverage(plan([], records, begin), begin);
  assert.equal(first.pace, null);
  assert.equal(first.gap, 0);
  assert.equal(first.needed, 0);
  const day2 = coverage(plan([], records, begin + 1), begin + 1);
  assert.equal(day2.state, "On track");
  assert.equal(day2.shortfall, 0);
  const day5 = coverage(plan([], records, begin + 4), begin + 4);
  assert.equal(day5.pace, 0);
  assert.equal(day5.state, "Behind pace");
  const end = coverage(
    plan([], records.concat(answer(items[118].id, "1", deadline)), deadline),
    deadline,
  );
  assert.equal(end.byDeadline, 118);
  assert.equal(end.progress, 119);
  assert.equal(end.state, "Deadline passed");
});
test("Daily coverage rolls over at midnight India time", () => {
  const midnight = begin * dayMs - 330 * 60000;
  const records = [
    { ...answer("daily-1", "6"), time: midnight - 1 },
    { ...answer("daily-2", "3"), time: midnight },
  ];
  const c = coverage(plan([], records, begin), begin);
  assert.equal(c.baseline, 1);
  assert.equal(c.days[0].done, 1);
  assert.equal(c.progress, 2);
});
