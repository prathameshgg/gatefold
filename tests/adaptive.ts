import { test } from "node:test";
import assert from "node:assert/strict";
import { runnerImport } from "vite";
import { type Question, type Progress } from "../src/model.ts";
import type { Entry } from "../src/trends.ts";
import { dayMs } from "../src/planner.ts";
import { revisionTopics, recallPrompt } from "../src/adaptive.ts";
const {
  module: { practiceOnly: entries },
} = await runnerImport<{ practiceOnly: Entry[] }>("./src/examBank.ts");
const questions = new Map(entries.map((e) => [e.q.id, e.q as Question]));
const id = "dbms-2010-CS-18";
function plan(responses: string[], today = 1, mastered: string[] = []) {
  const p: Progress = {
    version: 1,
    subject: "dbms",
    positions: {},
    mastered,
    history: responses.map((response, i) => ({
      id,
      time: (i + 1) * dayMs,
      response,
    })),
  };
  return revisionTopics(entries, questions, [p], today);
}
test("diagnostics cover every distinct scored slot without claiming weakness", () => {
  const topics = plan([]);
  assert.equal(new Set(topics.map((t) => t.first.subject)).size, 15);
  assert.ok(
    topics.every(
      (t) => t.category === "New" && t.ids.length > 0 && t.ids.length <= 3,
    ),
  );
  assert.equal(
    topics.flatMap((t) => t.row.items).length,
    new Set(entries.map((e) => e.slot)).size,
  );
});
test("retry a repeated mistake alongside unseen questions in the same topic", () => {
  const t = plan(["A", "A"], 2)[0];
  assert.equal(t.category, "Retry");
  assert.equal(t.focus?.repeats, 2);
  assert.equal(t.tried, 1);
  assert.equal(t.ids[0], id);
  assert.ok(t.fresh > 0);
  assert.ok(t.ids.every((i) => t.row.items.some((e) => e.q.id === i)));
  assert.equal(
    plan(["A"], 1, [id]).some((t) => t.category === "Retry"),
    false,
  );
});
test("recall intervals grow with correct days and reset after a miss", () => {
  for (const [i, delay] of [1, 3, 7, 14, 14].entries()) {
    const answers = Array(i + 1).fill("B");
    const due = i + 1 + delay;
    assert.equal(plan(answers, due - 1).find((t) => t.tried)?.next, due);
    assert.equal(plan(answers, due)[0].category, "Due");
  }
  const t = plan(["B", "B", "A", "B"], 4).find((t) => t.tried)!;
  assert.equal(t.next, 5);
  assert.equal(t.recovered, 1);
});
test("answer-specific prompts distinguish omissions, extra choices and numerical bounds", () => {
  const q = questions.get(id)!;
  const msq = { ...q, type: "MSQ" as const, answer: "AC" };
  assert.match(recallPrompt(msq, "A", 1), /left out/);
  assert.match(recallPrompt(msq, "ACD", 1), /too many/);
  assert.match(
    recallPrompt({ ...q, type: "NAT", ranges: [[3, 4]] }, "5", 1),
    /exceeded/,
  );
});
