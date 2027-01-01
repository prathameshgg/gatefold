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
test("auto pace reserves reviews while covering each unique exam slot and excludes study-only questions", () => {
  const plan = create();
  assert.equal(plan.days, 36);
  assert.equal(plan.daily, 50);
  assert.equal(plan.gap, 0);
  assert.equal(plan.schedule.at(-1)?.date, exam - 1);
  const slots = new Map(entries.map((e) => [e.q.id, e.slot]));
  const seen = new Set();
  for (const day of plan.schedule) {
    assert.ok(day.count <= plan.daily);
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
  const limited = create([], 5);
  const reviews = limited.schedule.reduce((n, d) => n + d.mix.Review, 0);
  assert.ok(reviews > 0);
  assert.equal(limited.gap, 1644 - 36 * 5 + reviews);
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
      .slice(0, 1)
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

test("mixed targets keep retries, due reviews and new questions inside one daily cap", () => {
  const p = history((today - 1) * dayMs);
  const other = bank.get("dbms-2010-CS-19")!;
  p.history.push({
    id: other.id,
    time: (today - 1) * dayMs,
    response: other.answer,
  });
  const day = create([p], 5).schedule[0];
  assert.deepEqual(day.mix, { Retry: 1, Review: 1, Practice: 3 });
  assert.ok(
    day.blocks.some(
      (b) => b.kind === "Practice" && b.topic.key === day.blocks[0].topic.key,
    ),
  );
  p.history.push({ id: other.id, time: today * dayMs, response: other.answer });
  const updated = create([p], 5);
  assert.equal(updated.done, 1);
  assert.deepEqual(updated.schedule[0].mix, {
    Retry: 1,
    Review: 0,
    Practice: 3,
  });
  assert.ok(updated.schedule[0].blocks.every((b) => !b.ids.includes(other.id)));
});
test("forecast uses the same 1, 3, 7 and 14 day intervals as adaptive revision", () => {
  const p = history(today * dayMs, "B");
  p.history.push({ ...p.history[0], time: today * dayMs + 1 });
  const single = entries.filter((e) => e.q.id === id);
  const plan = buildPlan(single, bank, [p], today, exam, 5);
  assert.deepEqual(
    plan.schedule.filter((d) => d.mix.Review).map((d) => d.date - today),
    [1, 4, 11, 25],
  );
  assert.equal(plan.done, 1);
});
test("revision share rises near the exam and misses are never scheduled twice in one day", () => {
  const samples = [...bank.values()]
    .filter((q) => q.type === "MCQ" && q.id.startsWith("dbms-"))
    .slice(0, 20);
  function mix(day: number) {
    const p = history(1);
    p.history = samples.map((q, i) => ({
      id: q.id,
      response: i < 10 ? (q.answer === "A" ? "B" : "A") : q.answer,
      time: (day - 1) * dayMs,
    }));
    return create([p], 10, day).schedule[0].mix;
  }
  assert.deepEqual(mix(today), { Retry: 2, Review: 2, Practice: 6 });
  assert.deepEqual(mix(exam - 1), { Retry: 3, Review: 3, Practice: 4 });
});
