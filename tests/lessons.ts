import { test } from "node:test";
import assert from "node:assert/strict";
import { runnerImport } from "vite";
import {
  begin,
  deadline,
  slidesFor,
  scheduleLessons,
} from "../src/lessonSchedule.ts";
import { dayMs } from "../src/review.ts";
import type { Entry } from "../src/trends.ts";
import type { Progress } from "../src/model.ts";
import simple from "../src/content/slideNotes.json" with { type: "json" };
import mapping from "../src/content/lessonRows.json" with { type: "json" };
import {
  readingIds,
  mergeSettings,
  parseSettings,
} from "../src/plannerSettings.ts";
const {
  module: { entries },
} = await runnerImport<{ entries: Entry[] }>("./src/examBank.ts");
const {
  module: { subjects },
} = await runnerImport<typeof import("../src/content/index.ts")>(
  "./src/content/index.ts",
);
const rows: Record<string, Record<string, string[]>> = mapping;
test("Every subject choice covers the full bank with notes from the right chapter", () => {
  const all = new Set(entries.map((e) => e.q.id));
  assert.equal(all.size, 1735);
  assert.deepEqual(
    new Set(entries.filter((e) => e.q.studyOnly).map((e) => e.q.id)),
    new Set(readingIds),
  );
  for (const subject of subjects) {
    const plan = scheduleLessons(entries, [], begin, subject.id, new Set());
    assert.equal(plan.schedule.length, 15);
    assert.equal(plan.schedule.at(-1)?.date, deadline - 1);
    assert.equal(plan.schedule[0].blocks.keys().next().value, subject.id);
    const seen = new Set();
    for (const d of plan.schedule) {
      assert.ok([115, 116].includes(d.count));
      for (const [key, items] of d.blocks) {
        let note: Entry | undefined;
        for (const { item, note: isNote } of slidesFor(items)) {
          if (isNote) {
            note = item;
            const chapter = subjects.find((s) => s.id === key)!.chapters[
              item.q.chapter - 1
            ];
            const keys = rows[key][item.topic];
            assert.equal(keys.length, 2);
            for (const name of keys)
              assert.ok(
                chapter.rows.find((r) => r[0] === name)?.[1],
                key + " " + item.topic + " " + name,
              );
          } else {
            assert.equal(note?.topic, item.topic);
            assert.equal(note?.q.chapter, item.q.chapter);
            assert.equal(item.subject, key);
            assert.ok(!seen.has(item.q.id));
            seen.add(item.q.id);
          }
        }
      }
    }
    assert.deepEqual(seen, all);
  }
});
test("Missed days, retries, older attempts, study ahead and Jan 17 cutoff", () => {
  const day = begin + 3;
  const p: Progress = {
    version: 1,
    subject: "dbms",
    positions: {},
    mastered: [],
    history: [],
  };
  for (const [n, d] of [
    [0, begin - 1],
    [1, begin],
    [1, day],
    [2, day],
    [2, day],
  ])
    p.history.push({ id: entries[n].q.id, time: d * dayMs, response: "A" });
  const plan = scheduleLessons(
    entries,
    [p],
    day,
    "os",
    new Set([readingIds[0]]),
  );
  assert.equal(plan.previous, 1);
  assert.equal(plan.done, 1);
  assert.equal(plan.schedule[0].target, Math.ceil(1730 / 12));
  assert.equal(
    plan.schedule.reduce((n, d) => n + d.count, 0),
    1729,
  );
  assert.equal(plan.pending.length, 1732);
  assert.equal(
    scheduleLessons(entries, [p], deadline, "", new Set()).schedule.length,
    0,
  );
  assert.equal(
    scheduleLessons(entries, [], deadline - 1, "", new Set()).schedule[0].count,
    1731,
  );
  const ahead = {
    ...p,
    history: entries
      .slice(0, 130)
      .map((e) => ({ id: e.q.id, time: begin * dayMs, response: "A" })),
  };
  const days = scheduleLessons(entries, [ahead], begin, "", new Set()).schedule;
  assert.equal(days[0].count, 0);
  assert.equal(
    days.reduce((n, d) => n + d.count, 0),
    1601,
  );
});
test("Subject and reading selections merge across devices", () => {
  const settings = {
    priority: { value: begin + ":os", time: 5 },
    [readingIds[0]]: { value: "read", time: 7 },
  };
  const cloud = parseSettings(JSON.stringify({ version: 1, settings }));
  assert.deepEqual(
    mergeSettings({ priority: { value: begin + ":la", time: 2 } }, cloud),
    settings,
  );
});

test("Every slide topic has a short explanation and a solving step", () => {
  const notes: typeof rows = simple;
  for (const [subject, topics] of Object.entries(rows)) {
    assert.deepEqual(
      Object.keys(notes[subject]).sort(),
      Object.keys(topics).sort(),
    );
    for (const [topic, parts] of Object.entries(notes[subject])) {
      assert.equal(parts.length, 2, topic);
      assert.ok(
        parts.every((part) => part.trim().length > 15),
        topic,
      );
      assert.ok(parts.join(" ").split(/\s+/).length <= 85, topic);
    }
  }
});
