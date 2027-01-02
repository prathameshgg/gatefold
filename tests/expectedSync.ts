import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeExpected } from "../src/expected/history.ts";
import archive from "../src/content/expectedArchive.json" with { type: "json" };
const earlier = { id: "CS-2000-Q3", response: "A", time: 0, uid: "" };
test("Expected 30 repeated imports preserve distinct old answers and independent retries", () => {
  const a = [earlier, { ...earlier, time: 10, uid: crypto.randomUUID() }];
  const b = [
    earlier,
    { ...earlier, response: "B" },
    { ...earlier, time: 10, uid: crypto.randomUUID() },
  ];
  const merged = mergeExpected(a, b);
  assert.equal(merged.length, 4);
  assert.deepEqual(mergeExpected(b, a), merged);
  assert.deepEqual(mergeExpected(merged, b, a, merged), merged);
});
test("All archive IDs and written working survive round trips", () => {
  const data = archive.map(({ id }) => ({
    ...earlier,
    id,
    response: "α → β\n2 + 3 = 5",
  }));
  assert.deepEqual(
    mergeExpected(JSON.parse(JSON.stringify(data))),
    mergeExpected(data),
  );
  assert.equal(mergeExpected(data).length, archive.length);
});
test("Reject invalid Expected 30 history before reconciling either copy", () => {
  for (const invalid of [
    null,
    {},
    [null],
    [{ ...earlier, response: 42 }],
    [{ ...earlier, id: "planner" }],
    [{ ...earlier, time: 55 }],
  ]) {
    assert.throws(() => mergeExpected([earlier], invalid));
  }
});
