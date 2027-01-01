import { test } from "node:test";
import assert from "node:assert/strict";
import { runnerImport } from "vite";
import { rank, summarize, type Entry } from "../src/trends.ts";
import { readFileSync } from "node:fs";
const {
  module: { entries, practiceOnly },
} = await runnerImport<{ entries: Entry[]; practiceOnly: Entry[] }>(
  "./src/examBank.ts",
);
test("All practice and study entries map once to a single topic and chapter", () => {
  assert.equal(entries.length, 1735);
  const catalog = JSON.parse(readFileSync("src/content/topics.json", "utf8"));
  const ids = new Set(entries.map((e) => e.q.id));
  for (const [subject, topics] of Object.entries<{ questions: string[] }[]>(
    catalog,
  )) {
    for (const g of topics)
      for (const id of g.questions) assert.ok(ids.delete(subject + "-" + id));
  }
  assert.equal(ids.size, 0);
  assert.ok(
    entries.every(
      (e) => e.chapter && e.topic && [1, 2, 3, 4].includes(e.effort),
    ),
  );
  assert.deepEqual(summarize(entries), {
    questions: 1648,
    marks: 2544,
    papers: 27,
  });
  assert.deepEqual(summarize(practiceOnly), {
    questions: 1644,
    marks: 2538,
    papers: 27,
  });
  const marks = new Map();
  for (const e of entries) {
    if (marks.has(e.slot)) assert.equal(marks.get(e.slot), e.q.marks);
    marks.set(e.slot, e.q.marks);
  }
});
test("Weight cutoffs, ties and difficulty quadrants are consistent at each level", () => {
  for (const l of ["Subjects", "Chapters", "Topics"] as const) {
    for (const metric of ["marks", "questions"] as const) {
      const { rows, cutoff } = rank(entries, l, metric);
      assert.equal(
        rows.length,
        { Subjects: 15, Chapters: 135, Topics: 263 }[l],
      );
      assert.equal(
        rows.reduce((n, r) => n + r.questions, 0),
        1735,
      );
      assert.equal(
        rows.reduce((n, r) => n + r.marks, 0),
        2683,
      );
      assert.equal(new Set(rows.map((r) => r.quadrant)).size, 4);
      rows.forEach((r, i) => {
        assert.ok(!i || rows[i - 1][metric] >= r[metric]);
        assert.equal(
          r.place,
          1 + rows.filter((x) => x[metric] > r[metric]).length,
        );
        assert.equal(r.quadrant < 2, r[metric] >= cutoff);
        assert.equal(r.quadrant % 2 === 0, r.effort < 2.5);
      });
    }
  }
});
test("Subject scope recalculates thresholds and keeps original question identities", () => {
  const dbms = entries.filter((e) => e.subject === "dbms");
  const { rows, cutoff } = rank(dbms, "Chapters", "marks");
  assert.equal(cutoff, 24);
  assert.equal(rows[0].name, "Relational Model");
  assert.equal(rows[0].marks, 68);
  assert.equal(rows[0].questions, 40);
  assert.equal(
    rank(dbms, "Topics", "questions").rows[0].name,
    "Serializability & schedule analysis",
  );
});
