import { test } from "node:test";
import assert from "node:assert/strict";
import { mergeSettings, parseSettings } from "../src/plannerSettings.ts";
test("planner edits merge independently including explicit Auto", () => {
  const a = {
    pace: { value: "0", time: 12 },
    date: { value: "CS1", time: 11 },
  };
  const b = {
    pace: { value: "20", time: 10 },
    date: { value: "CS2", time: 13 },
  };
  for (const [x, y] of [
    [a, b],
    [b, a],
  ])
    assert.deepEqual(mergeSettings(x, y), { date: b.date, pace: a.pace });
});
test("missing defaults and tied legacy settings keep the committed choice", () => {
  const stored = { pace: { value: "30", time: 0 } };
  assert.deepEqual(mergeSettings({}, stored), stored);
  assert.deepEqual(
    mergeSettings({ pace: { value: "10", time: 0 } }, stored),
    stored,
  );
});
test("reject malformed remote planner data", () => {
  for (const settings of [
    null,
    [],
    { date: { value: "CS4", time: 1 } },
    { pace: { value: "9", time: 1 } },
    { pace: { value: "5", time: -1 } },
  ])
    assert.throws(() =>
      parseSettings(JSON.stringify({ version: 1, settings })),
    );
});
