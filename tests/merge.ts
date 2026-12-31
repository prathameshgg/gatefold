import { test } from "node:test";
import assert from "node:assert/strict";
import { merge } from "../src/merge.ts";
import { restore, type Progress } from "../src/model.ts";
import { readFileSync } from "node:fs";
const bank = JSON.parse(readFileSync("src/content/dbms.json", "utf8"));
const [a, b] = bank.map((q: { id: string }) => q.id);
const old: Progress = {
  version: 1,
  subject: "dbms",
  history: [{ id: a, time: 12, response: "B" }],
  mastered: [a],
  positions: { mixed: a },
  lastMode: "mixed",
};
test("merge preserves repeated legacy events, new simultaneous events and deterministic order", () => {
  const first = {
    ...old,
    history: [
      ...old.history,
      ...old.history,
      { ...old.history[0], time: 20, uid: crypto.randomUUID() },
    ],
  };
  const second = {
    ...old,
    history: [
      ...old.history,
      { ...old.history[0], time: 20, uid: crypto.randomUUID() },
    ],
  };
  const result = merge(first, second);
  assert.equal(result.history.length, 4);
  assert.deepEqual(merge(second, first), result);
  assert.deepEqual(merge(result, first), result);
  assert.deepEqual(merge(result, result), result);
  assert.deepEqual(restore(JSON.stringify(result), bank, "dbms"), result);
  assert.throws(() => merge(first, { ...second, subject: "os" }));
});
test("a later unmark and unrelated offline edits survive stale replicas", () => {
  const x = {
    ...old,
    mastered: [],
    updates: { ["m:" + a]: 25, "p:mixed": 23 },
    positions: { mixed: b },
  };
  const y = {
    ...old,
    mastered: [a, b],
    positions: { mixed: a, "2": b },
    updates: { ["m:" + b]: 33, "p:2": 34 },
  };
  const m = merge(x, y);
  assert.deepEqual(m.mastered, [b]);
  assert.deepEqual(m.positions, { "2": b, mixed: b });
  assert.deepEqual(merge(m, old), m);
  assert.deepEqual(merge(merge(x, y), old), merge(x, merge(y, old)));
});
test("restore rejects corrupted clocks and removes unrelated backup fields", () => {
  const read = (v: unknown) => restore(JSON.stringify(v), bank, "dbms");
  assert.throws(() => read({ ...old, updates: { "m:unknown": 2 } }));
  assert.throws(() => read({ ...old, updates: { "p:mixed": -3 } }));
  assert.deepEqual(read({ ...old, secret: "ignored" }), old);
});
