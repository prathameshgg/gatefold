import { runnerImport } from "vite";
import { writeFileSync } from "node:fs";
import { rank, summarize } from "../src/trends.ts";
const {
  module: { entries, practiceOnly },
} = await runnerImport("./src/examBank.ts");
const totals = summarize(entries);
const scored = summarize(practiceOnly);
let report = `# Gatefold · GATE CS exam trends, 2010–2026

[Explore the interactive rankings](https://gatefold.surge.sh/#trends) · [Review topic assignments](src/content/topics.json)

Across ${totals.papers} sessions, the bank covers **${totals.questions} distinct questions worth ${totals.marks} printed marks**. The tables include ${practiceOnly.length} scored entries and ${entries.length - practiceOnly.length} study-only GA questions. Disable the study-only option in the app to see just the scored bank (${scored.questions} distinct questions, ${scored.marks} marks).

A shared question counts once in each applicable subject. Overall totals count each combination of session, section and paper question number once. The rankings describe the Gatefold collection. They do not predict future exams.

Rows are ordered by marks. Equal values share a rank. High weightage means at least the mean for the entire level, rounded up. The two weight columns use independent thresholds. The app recalculates them for a selected subject or chapter.

Difficulty is an editorial estimate. Recall scores 1, routine applications 2, multi-step reasoning 3 and complex proofs or interacting constraints 4. A question-weighted score below 2.5 is easy. Actual difficulty varies by learner.

`;
for (const level of ["Subjects", "Chapters", "Topics"]) {
  const m = rank(entries, level, "marks"),
    q = rank(entries, level, "questions");
  const ranks = new Map(q.rows.map((r) => [r.key, r]));
  report += `## ${level} (${m.rows.length})

High weightage starts at ${m.cutoff} marks or ${q.cutoff} questions for the corresponding ranking.

| Mark rank | Question rank | Group | Marks | Questions | Papers | Mark weight | Question weight | Estimated difficulty |
|---:|---:|---|---:|---:|---:|---|---|---|
`;
  for (const r of m.rows) {
    const count = ranks.get(r.key);
    const title = level === "Subjects" ? r.name : r.context + " · " + r.name;
    report += `| ${r.place} | ${count.place} | ${title.replaceAll("|", "\\|")} | ${r.marks} | ${r.questions} | ${r.papers} | ${r.quadrant < 2 ? "High" : "Low"} | ${count.quadrant < 2 ? "High" : "Low"} | ${r.quadrant % 2 ? "Difficult" : "Easy"} |\n`;
  }
  report += "\n";
}
writeFileSync("TRENDS.md", report.trimEnd() + "\n");
