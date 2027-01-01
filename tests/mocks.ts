import { test } from "node:test";
import assert from "node:assert/strict";
import {
  papers,
  advance,
  begin,
  results,
  stats,
  duration,
  state,
} from "../src/mocks/engine.ts";
import { score } from "../src/model.ts";
import { runnerImport } from "vite";
import type { Question } from "../src/model.ts";
test("three distinct CS papers meet the blueprint and do not reuse bank stems", async () => {
  const {
    module: { subjects },
  } = await runnerImport<{
    subjects: { id: string; chapters: unknown[]; bank: Question[] }[];
  }>("./src/content/index.ts");
  const norm = (s: string) => s.toLowerCase().replace(/\s+/g, "");
  const stems = new Set(
    subjects.flatMap((s) => s.bank.map((q) => norm(q.text))),
  );
  assert.equal(papers.length, 3);
  for (const p of papers) {
    assert.equal(p.length, 65);
    assert.equal(new Set(p.map((q) => q.subject)).size, 15);
    assert.equal(p.filter((q) => q.marks === 1).length, 30);
    assert.equal(p.filter((q) => q.marks === 2).length, 35);
    assert.ok(p.slice(0, 10).every((q) => q.subject === "ga"));
    assert.equal(
      p.filter((q) => q.subject === "ga").reduce((a, q) => a + q.marks, 0),
      15,
    );
    assert.equal(
      p
        .filter((q) => ["dm", "la", "ps", "calc"].includes(q.subject))
        .reduce((a, q) => a + q.marks, 0),
      13,
    );
    for (const q of p) {
      assert.ok(!stems.has(norm(q.text)));
      stems.add(norm(q.text));
      assert.ok(
        subjects.find((s) => s.id === q.subject)?.chapters[q.chapter - 1],
      );
      assert.ok(q.pitfall.length > 20);
      assert.ok(q.why.length >= 2 && q.tip.length > 15);
      assert.equal(new Set(q.options).size, q.type === "NAT" ? 0 : 4);
      assert.equal(score(q, q.answer), q.marks);
      assert.equal(score(q, ""), 0);
      if (q.type === "NAT") {
        assert.equal(score(q, String(+q.answer + 1)), 0);
        continue;
      }
      for (let i = 1; i < 16; i++) {
        const a = [..."ABCD"].filter((_, j) => i & (1 << j)).join("");
        if (q.type === "MCQ" && a.length > 1) continue;
        assert.equal(
          score(q, a),
          a === q.answer ? q.marks : q.type === "MCQ" ? -q.marks / 3 : 0,
        );
      }
    }
  }
});
test("clock caps, blank flags, elapsed time, manual lock and exact net scoring", () => {
  for (let i = 0; i < 3; i++) {
    let r = begin(i, 1000);
    assert.equal(state(papers[i][0], r.cells[0]), 1);
    assert.equal(state(papers[i][1], r.cells[1]), 0);
    r = advance(r, { flag: true, goto: 1 }, 2000);
    assert.equal(state(papers[i][0], r.cells[0]), 3);
    assert.equal(r.cells[0].ms, 1000);
    const end = advance(r, { answer: "B" }, duration + 1000);
    assert.equal(end.end, duration + 1000);
    assert.equal(end.cells[1].answer, "");
    assert.equal(stats(results(end)).blank, 65);
    for (const [j, q] of papers[i].entries()) {
      r = advance(r, { goto: j }, 3000 + j);
      r = advance(r, { answer: q.answer, flag: true }, 3000 + j);
      assert.equal(state(q, r.cells[j]), 4);
    }
    assert.equal(stats(results(r)).net, 100);
    for (const j of [0, 5]) {
      const old = papers[i][j].answer;
      r = advance(r, { goto: j }, 5000);
      r = advance(r, { answer: old === "A" ? "B" : "A" }, 6000);
    }
    r = advance(r, { finish: true }, 7000);
    assert.equal(stats(results(r)).net, 96);
    assert.equal(stats(results(r)).penalty, 1);
    assert.equal(advance(r, { answer: "" }, 8000), r);
  }
});
function mergeCost(a: number[]) {
  let s = 0;
  while (a.length > 1) {
    a.sort((x, y) => x - y);
    const n = a.shift()! + a.shift()!;
    s += n;
    a.push(n);
  }
  return s;
}
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));
const choose = (n: number, k: number) => fact(n) / fact(k) / fact(n - k);
test("numerical answers independently recalculated in printed NAT order", () => {
  const values = [
    [
      4 * 3 + 9 * 2,
      3 - 5 + 4,
      2 ** (25 - 21),
      3 * 2,
      fact(6) / 8,
      9 - 13.5 + 6,
      60 + 4 + 9 + 12,
      4 * 5,
      2 + 8 + 3,
      Math.max(15 + 6 + 9, 19 + 11, 6 + 9 + 11),
      mergeCost([2, 3, 7, 8, 14]),
      choose(8, 4) / 5,
      2 + 3,
      2 + Math.ceil((600 - 262) / 256),
      800 + Math.ceil(800 / 60),
      Math.ceil(Math.log2(38)),
      3 * 2 + 1 + 2 + 1 + 4 * 2,
    ],
    [
      27 - 8,
      15 - 1 - 4,
      choose(9, 2),
      choose(5, 3) + 1,
      (100 + 60 + 180) / 100,
      (50 * 64) / 20,
      [40, 25, 30, 27].length,
      5 - (5 - 6 + 3),
      70 - 30 - 40 + 18,
      2 + 1,
      100 * (1 - (101 - 85) / 160),
      4 + 3 + 6 + 2 - 3,
      98 - 47 + 98 - 11,
      1 + 6 + Math.floor(83 / 3),
      27 + 2 + 2,
      (2 * 1480) / 8,
      5 * 35,
    ],
    [
      (12 * 8) / 3,
      Math.max(1, 2, 3, 2, 3, 4, 3, 2, 1, 2, 1),
      9 - 2 - 3,
      choose(3, 2) * choose(6, 3),
      3 - 1,
      Math.floor((3 * 260 * 3) / (900 - 3 * 260)) + 1,
      512 * (5 + 4 + 6 + 9),
      1 + 21 - 9,
      choose(6, 3) * 4,
      mergeCost([3, 4, 5, 6, 8, 10]),
      choose(5, 2),
      7 * 5 + 3 * 2,
      2 ** (40 - 12 - 15) + 1,
      Math.ceil((42 + 127) / 50),
      (100 * 6.4) / 8,
      8 - 6,
      1 + 8 / 0.2,
    ],
  ];
  for (const [i, p] of papers.entries())
    assert.deepEqual(
      p.filter((q) => q.type === "NAT").map((q) => +q.answer),
      values[i],
    );
});
