import { test } from "node:test";
import assert from "node:assert/strict";
import {
  advance,
  begin,
  duration,
  results,
  stats,
} from "../src/mocks/engine.ts";
import { decodeRuns, mergeRuns } from "../src/mocks/history.ts";

test("Mock merge preserves independent attempts, legacy reports and simultaneous starts", () => {
  const legacy = advance(
    advance(begin(0, 100), { answer: "B" }, 200),
    { finish: true },
    300,
  );
  const a = { ...begin(1, 400), id: crypto.randomUUID() },
    b = { ...begin(1, 400), id: crypto.randomUUID() };
  const local = decodeRuns([a, legacy]),
    cloud = decodeRuns([b, legacy]);
  const all = mergeRuns(local, cloud);
  assert.equal(all.length, 3);
  assert.deepEqual(stats(results(all[2])), stats(results(legacy)));
  assert.deepEqual(mergeRuns(cloud, local), all);
  assert.deepEqual(mergeRuns(all, all), all);
  assert.throws(() => decodeRuns([{ ...legacy, cells: [] }]));
  assert.throws(() => decodeRuns([{ ...legacy, stamp: -1 }]));
});
test("Offline edits merge by question and respect clears, flags, deadline and a locked submission", () => {
  const r = advance(begin(2, 1000), { answer: "A", flag: true }, 1200);
  const left = advance(r, { answer: "" }, 1300);
  const right = advance(
    advance(r, { flag: false, goto: 1 }, 1400),
    { answer: "C" },
    1500,
  );
  const [joined] = mergeRuns(decodeRuns([left]), decodeRuns([right]));
  assert.equal(joined.cells[0].answer, "");
  assert.equal(joined.cells[0].flag, false);
  assert.equal(joined.cells[1].answer, "C");
  assert.equal(joined.index, 1);
  const timeout = advance(r, {}, r.start + duration);
  const [expired] = mergeRuns(decodeRuns([timeout]), [joined]);
  assert.equal(expired.end, r.start + duration);
  assert.equal(expired.cells[1].answer, "C");
  const locked = advance(joined, { finish: true }, 1600);
  assert.deepEqual(mergeRuns([expired], [locked]), [locked]);
  assert.deepEqual(mergeRuns([locked], [right]), [locked]);
});
