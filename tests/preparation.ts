import { test } from "node:test";
import assert from "node:assert/strict";
import { runnerImport } from "vite";
import { preparation, rate } from "../src/preparation.ts";
import { advance, begin, papers, type Run } from "../src/mocks/engine.ts";
import type { Question, Progress } from "../src/model.ts";
import type { Entry } from "../src/trends.ts";
import { dayMs, indiaDay } from "../src/review.ts";
const {
  module: { practiceOnly: entries },
} = await runnerImport<{ practiceOnly: Entry[] }>("./src/examBank.ts");
const bank = new Map(entries.map((e) => [e.q.id, e.q as Question]));
const time = Date.parse("2027-01-02T08:00:00Z");
const progress = (id: string, response: string, day = 0): Progress => ({
  subject: id.split("-")[0],
  version: 1,
  positions: {},
  mastered: [],
  history: [{ id, response, time: time - day * dayMs }],
});
const analyze = (data: Progress[], runs: Run[], scope = "") =>
  preparation(entries, bank, data, runs, indiaDay(time), 7, scope);
const sit = (ago: number, answer: string) => {
  const start = time - ago * dayMs - 10000;
  return advance(
    advance(
      advance(begin(1, start), { goto: 61 }, start + 10),
      { answer },
      start + 200,
    ),
    { finish: true },
    start + 300,
  );
};
const db = "dbms-2010-CS-18",
  key = papers[1][61].answer;
test("Snapshot deduplicates retakes and shared PYQs, excluding live papers and blanks", () => {
  const entry = entries.find((e) => e.q.id === "cn-2015-CS-1-29")!;
  const other = entries.find((e) => e.q.id === "ps-2015-CS-1-29")!;
  assert.equal(entry.slot, other.slot);
  const r = analyze(
    [progress(entry.q.id, "0.8", 4), progress(other.q.id, "0.42")],
    [sit(7, key), sit(0, "9999"), begin(0, time)],
  );
  assert.equal(r.sittings.length, 2);
  assert.equal(r.overall.skipped, 64);
  assert.deepEqual(r.overall.current.both, { right: 1, tried: 2 });
  assert.equal(r.subjects.get(other.subject)!.current.pyq.tried, 1);
  assert.equal(r.subjects.get(entry.subject)!.current.pyq.tried, 0);
  assert.equal(rate(r.overall.previous.mock), 100);
  assert.equal(rate(r.overall.recent.mock), 0);
  assert.equal(rate(r.overall.previous.pyq), null);
});
test("Recovery resolves a shared concept without revising original exam accuracy", () => {
  const r = sit(0, "9999");
  const misses = analyze([progress(db, "A")], [r]);
  assert.equal(misses.weak.length, 1);
  assert.equal(misses.weak[0].pyq[0], db);
  assert.equal(misses.weak[0].mock[0], "mock-2-62");
  const recovery = analyze(
    [progress(db, "A", 1), progress(db, "B")],
    [{ ...r, corrections: [{ index: 61, response: key, time }] }],
  );
  assert.equal(recovery.weak.length, 0);
  assert.equal(recovery.overall.recovered, 1);
  assert.equal(recovery.overall.corrected, 1);
  assert.equal(rate(recovery.overall.current.mock), 0);
  assert.equal(rate(recovery.overall.current.both), 50);
  assert.equal(recovery.sittings[0].net, misses.sittings[0].net);
  assert.equal(rate(recovery.overall.recent.both), 100 / 3);
});
test("Subject filter limits mock marks, accuracy, concept list and trends", () => {
  const r = analyze([progress(db, "A")], [sit(0, key)], "os");
  assert.equal(r.overall.current.both.tried, 0);
  assert.equal(r.periods.at(-1)!.both.tried, 0);
  assert.equal(r.weak.length, 0);
  assert.equal(r.subjects.get("dbms")!.recent.both.tried, 2);
  assert.equal(
    r.sittings[0].marks,
    papers[1]
      .filter((q) => q.subject === "os")
      .reduce((sum, q) => sum + q.marks, 0),
  );
});
