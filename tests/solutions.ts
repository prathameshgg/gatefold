import { test } from "node:test";
import assert from "node:assert/strict";
import { runnerImport } from "vite";
import type { Entry } from "../src/trends.ts";
import type { Exercise } from "../src/solutions.ts";
import { terms } from "../src/solutionTerms.ts";
import expanded from "../src/content/workedSteps.json" with { type: "json" };
const {
  module: { entries },
} = await runnerImport<{ entries: Entry[] }>("./src/examBank.ts");
const {
  module: { solution },
} =
  await runnerImport<typeof import("../src/solutions.ts")>(
    "./src/solutions.ts",
  );
test("Every PYQ and GA reading has the right slide, a starting action and at least three worked steps", () => {
  const ids = new Set(entries.map((e) => e.q.id));
  for (const id of Object.keys(expanded)) assert.ok(ids.has(id), id);
  assert.equal(ids.size, 1735);
  for (const e of entries) {
    const q = e.q as Exercise;
    const { subject, topic, idea, example, start, steps } = solution(q);
    assert.equal(subject, e.subject);
    assert.equal(topic, e.topic);
    assert.ok(idea && example && start, q.id);
    assert.ok(
      steps.length >= 3 && steps.every((s) => s.trim().length > 0),
      q.id,
    );
    if (!(q.id in expanded)) assert.equal(steps.join(" "), q.why, q.id);
    if (q.type === "NAT") assert.ok(q.ranges?.length, q.id);
    else if (q.type)
      for (const set of q.acceptedSets ?? [q.answer])
        for (const ch of set)
          assert.ok(q.options[ch.charCodeAt(0) - 65]?.trim(), q.id);
    else assert.ok(e.q.studyOnly);
  }
});
test("Glossary uses subject context and does not interpret variable names as words", () => {
  assert.deepEqual(terms("ga", "singular noun, model and modifier"), []);
  assert.ok(terms("toc", "CFG")[0][1].includes("grammar"));
  assert.ok(terms("cd", "CFG of basic blocks")[0][1].includes("flow graph"));
  assert.equal(terms("ps", "P(X ≤ 0.3) ≈ 0.12").length, 2);
});
