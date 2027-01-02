import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runnerImport } from "vite";
import { topics, mockGroups } from "../src/expected/topics.ts";
import { drills } from "../src/expected/practice.ts";
import { papers } from "../src/mocks/engine.ts";
import archive from "../src/content/expectedArchive.json" with { type: "json" };
import selected from "../src/content/expectedBank.json" with { type: "json" };
import type { Question } from "../src/model.ts";
test("Expected 30 covers 37 papers and has working solutions, source images and drills", async () => {
  const {
    module: { subjects },
  } = await runnerImport<{ subjects: { bank: Question[] }[] }>(
    "./src/content/index.ts",
  );
  const questions = subjects
    .flatMap((s) => s.bank)
    .filter((q) => Object.hasOwn(selected, q.id));
  assert.equal(questions.length, Object.keys(selected).length);
  const ids = new Set(questions.map((q) => q.id.split("-").slice(1).join("-")));
  assert.equal(ids.size, questions.length);
  const papersSeen = new Set(questions.map((q) => q.year + q.paper));
  for (const row of archive) {
    assert.ok(row.why.trim() && row.text.trim() && row.source && row.images);
    const [, year, session] = row.id.split("-");
    papersSeen.add(
      year + "CS" + (session.startsWith("S") ? "-" + session.slice(1) : ""),
    );
    for (let i = 1; i <= row.images; i++)
      assert.equal(
        readFileSync("public/expected/" + row.id + "-" + i + ".webp").toString(
          "ascii",
          8,
          12,
        ),
        "WEBP",
      );
  }
  assert.equal(papersSeen.size, 37);
  assert.equal(
    [...papersSeen].filter((k) => +k.slice(0, 4) >= 2017).length,
    15,
  );
  assert.equal(
    questions.filter((q) => q.year >= 2017).reduce((n, q) => n + q.marks, 0) +
      5,
    924,
  );
  assert.equal(topics.length, 30);
  for (const t of topics) {
    assert.ok(Object.values(selected).includes(t.group));
    assert.ok(drills.some(([g, , , why]) => g === t.group && why));
  }
  for (const [i, groups] of mockGroups.entries())
    for (const [n, g] of Object.entries(groups)) {
      assert.ok(papers[i][+n - 1].why.length && topics[g - 1]);
    }
});
