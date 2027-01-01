import { test } from "node:test";
import assert from "node:assert/strict";
import { runnerImport } from "vite";
import { type Entry } from "../src/trends.ts";
import { type Progress, type Question } from "../src/model.ts";
import { buildPlan, indiaDay, examDay, dayMs } from "../src/planner.ts";
const {
  module: { entries },
} = await runnerImport<{ entries: Entry[] }>("./src/examBank.ts");
const bank = new Map(
  entries.filter((e) => !e.q.studyOnly).map((e) => [e.q.id, e.q as Question]),
);
const today = examDay("2027-01-01"),
  exam = examDay("2027-02-06");
const create = (p: Progress[] = [], limit = 0, day = today) =>
  buildPlan(entries, bank, p, day, exam, limit);
const id = "dbms-2010-CS-18";
function history(time: number, response = "A"): Progress {
  return {
    subject: "dbms",
    version: 1,
    positions: {},
    mastered: [],
    history: [{ id, time, response }],
  };
}
test("IST midnight, last study day and expired sessions", () => {
  assert.equal(indiaDay(Date.parse("2027-01-01T18:29:59Z")), today);
  assert.equal(indiaDay(Date.parse("2027-01-01T18:30Z")), today + 1);
  assert.equal(create([], 0, exam - 1).days, 1);
  assert.equal(create([], 0, exam).schedule.length, 0);
  assert.equal(create([], 0, exam + 1).daily, 0);
});
test("auto pace schedules each unique exam slot and excludes study-only questions", () => {
  const plan = create();
  assert.equal(plan.days, 36);
  assert.equal(plan.daily, 46);
  assert.equal(plan.gap, 0);
  assert.equal(plan.schedule.at(-1)?.date, exam - 1);
  const slots = new Map(entries.map((e) => [e.q.id, e.slot]));
  const seen = new Set();
  for (const day of plan.schedule) {
    assert.ok(day.count <= 46);
    const daily = new Set();
    for (const b of day.blocks) {
      assert.ok(b.ids.length > 0 && b.ids.length <= 5);
      for (const q of b.ids) {
        assert.ok(bank.has(q));
        const slot = slots.get(q);
        assert.ok(!daily.has(slot));
        daily.add(slot);
        if (b.kind !== "Review") {
          assert.ok(!seen.has(slot));
          seen.add(slot);
        }
      }
    }
  }
  assert.equal(seen.size, 1644);
  assert.ok(
    new Set(plan.schedule[0].blocks.map((b) => b.first.subject)).size >= 5,
  );
  assert.equal(create([], 5).gap, 1644 - 36 * 5);
});
test("attempt history changes priority, retry, mastery and today's target", () => {
  const p = history((today - 1) * dayMs);
  const missed = create([p], 100);
  assert.equal(missed.retries, 1);
  const retry = missed.schedule[0].blocks.find((b) => b.ids.includes(id));
  assert.equal(retry?.kind, "Retry");
  assert.equal(retry?.topic.accuracy, 0);
  assert.equal(create([{ ...p, mastered: [id] }]).retries, 0);
  p.history.push({ id, response: "B", time: today * dayMs });
  const fixed = create([p], 5);
  assert.equal(fixed.retries, 0);
  assert.equal(fixed.right, 1);
  assert.equal(fixed.done, 1);
  assert.equal(fixed.schedule[0].count, 4);
  assert.ok(
    fixed.schedule
      .slice(0, 3)
      .every((d) => d.blocks.every((b) => !b.ids.includes(id))),
  );
});
test("shared questions count once across subjects and incorrect answers wait until tomorrow", () => {
  const q = bank.get("ds-2010-CS-36")!;
  const c = bank.get("c-2010-CS-36")!;
  const attempts = [q, c].map((item, i) => ({
    ...history(today * dayMs),
    subject: item.id.split("-")[0],
    history: [
      {
        id: item.id,
        response: item.answer === "A" ? "B" : "A",
        time: today * dayMs + i,
      },
    ],
  }));
  const plan = create(attempts, 10);
  assert.equal(plan.done, 1);
  assert.equal(plan.attempted, 1);
  assert.equal(plan.retries, 1);
  assert.ok(plan.schedule[0].blocks.every((b) => !b.ids.includes(c.id)));
  assert.equal(
    plan.schedule.flatMap((d) => d.blocks).find((b) => b.ids.includes(c.id))
      ?.kind,
    "Retry",
  );
});
