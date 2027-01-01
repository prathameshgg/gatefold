import { test } from "node:test";
import assert from "node:assert/strict";
import { runnerImport } from "vite";
import type { Entry } from "../src/trends.ts";
import type { Question } from "../src/model.ts";
import { advance, begin, papers, results } from "../src/mocks/engine.ts";
import { decodeRuns, mergeRuns } from "../src/mocks/history.ts";
import { mockRevision, relatedTopic } from "../src/mocks/revision.ts";
import { revisionTopics } from "../src/adaptive.ts";
import { buildPlan, dayMs, indiaDay } from "../src/planner.ts";
const {
  module: { practiceOnly: entries },
} = await runnerImport<{ practiceOnly: Entry[] }>("./src/examBank.ts");
const questions = new Map(entries.map((e) => [e.q.id, e.q as Question]));
const now = Date.parse("2027-01-01T08:00Z"),
  today = indiaDay(now);
const index = 61;
const item = papers[1][index];
const active = advance(
  advance(begin(1, now), { goto: index }, now + 1000),
  { answer: "9999" },
  now + 2000,
);
const run = advance(active, { finish: true }, now + 3000);
const plan = (m: ReturnType<typeof mockRevision>) =>
  buildPlan(entries, questions, [], today, today + 30, 5, m);
test("All 195 mock questions link to available PYQ concepts in the same subject", () => {
  papers.forEach((paper, n) =>
    paper.forEach((q, i) =>
      assert.ok(
        entries.some(
          (e) => e.subject === q.subject && e.topic === relatedTopic(n, i),
        ),
        n + " " + i,
      ),
    ),
  );
});
test("Only submitted evidence creates a retry and a matching PYQ within the cap", () => {
  assert.equal(mockRevision([active], today).items.length, 0);
  const m = mockRevision([run], today);
  assert.equal(m.items.length, 1);
  assert.equal(m.items[0].topic, "B+ tree capacity & updates");
  const p = plan(m);
  assert.equal(p.done, 0);
  assert.equal(p.attempted, 0);
  assert.equal(p.schedule[0].mockTasks.length, 1);
  assert.equal(p.schedule[0].count, 5);
  assert.equal(p.schedule[0].blocks[0].first.topic, m.items[0].topic);
  const t = revisionTopics(entries, questions, [], today, m)[0];
  assert.equal(t.row.name, m.items[0].topic);
  assert.equal(t.category, "Retry");
  assert.deepEqual(
    p.schedule.filter((d) => d.mockTasks.length).map((d) => d.date - today),
    [0, 1, 4, 11, 25],
  );
});
test("Synced corrections preserve scores, count once per day and respect retakes", () => {
  const a = {
    ...run,
    corrections: [{ index, response: "9998", time: now + 4000 }],
  };
  const b = {
    ...run,
    corrections: [{ index, response: item.answer, time: now + 5000 }],
  };
  const merged = mergeRuns(decodeRuns([a]), decodeRuns([b]));
  assert.equal(mergeRuns(merged, [b])[0].corrections?.length, 2);
  assert.deepEqual(results(merged[0]), results(decodeRuns([run])[0]));
  const retry = mockRevision([a], today);
  assert.equal(retry.items[0].due, today + 1);
  assert.equal(retry.items[0].mistakes, 2);
  const m = mockRevision(merged, today);
  assert.equal(m.weak.size, 0);
  assert.equal(m.done, 1);
  assert.equal(plan(m).schedule[0].count, 4);
  assert.equal(plan(m).schedule[0].mockTasks.length, 0);
  const next = {
    ...merged[0],
    corrections: [
      ...merged[0].corrections!,
      { index, response: item.answer, time: now + dayMs },
    ],
  };
  assert.equal(mockRevision([next], today + 1).items[0].due, today + 4);
  const retake = advance(
    advance(active, { answer: item.answer }, now + 6000),
    { finish: true },
    now + 7000,
  );
  assert.equal(mockRevision([run, retake], today).items.length, 0);
});
