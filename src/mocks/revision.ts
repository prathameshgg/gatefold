import { correct } from "../model.ts";
import { indiaDay, nextReview } from "../review.ts";
import { results, type Run, type Row } from "./engine.ts";
import { runId } from "./history.ts";
import topics from "./relatedTopics.json" with { type: "json" };

export const relatedTopic = (paper: number, index: number) =>
  topics[paper][index];
export const topicId = (subject: string, topic: string) =>
  subject + "/" + topic;

export function mockRevision(runs: Run[], today: number) {
  type Source = { row: Row; run: Run; misses: number };
  const latest = new Map<string, Source>();
  const done = new Set<string>();
  for (const run of runs
    .filter((r) => r.end)
    .sort((a, b) => a.end - b.end || a.start - b.start)) {
    for (const retry of run.corrections ?? [])
      if (indiaDay(retry.time) === today)
        done.add(run.paper + "/" + retry.index);
    for (const row of results(run)) {
      const key = run.paper + "/" + row.i;
      if (row.status === "Correct") {
        latest.delete(key);
        continue;
      }
      // Visiting a question alone is not evidence of a conceptual gap.
      if (!row.attempted && !row.cell.flag && row.cell.ms < 30000) continue;
      latest.set(key, { run, row, misses: (latest.get(key)?.misses ?? 0) + 1 });
    }
  }
  const items = Array.from(latest.values(), ({ run, row, misses }) => {
    const { q, i } = row;
    const topic = relatedTopic(run.paper, i);
    const attempts = (run.corrections ?? []).filter((a) => a.index === i);
    const last = attempts.at(-1);
    const right = !!last && correct(q, last.response);
    const days = new Set<number>();
    for (const a of attempts)
      if (correct(q, a.response)) days.add(indiaDay(a.time));
      else days.clear();
    const streak = days.size;
    const due = last
      ? right
        ? nextReview(indiaDay(last.time), streak)
        : indiaDay(last.time) + 1
      : indiaDay(run.end);
    const mistakes =
      misses + attempts.filter((a) => !correct(q, a.response)).length;
    return {
      id: "mock-" + (run.paper + 1) + "-" + (i + 1),
      source: runId(run),
      paper: run.paper,
      row,
      topic,
      key: topicId(q.subject, topic),
      due,
      streak,
      right,
      last,
      mistakes,
      priority:
        (right ? 0 : row.attempted ? 20 : 5) +
        Math.min(mistakes, 5) * 4 +
        q.marks * 2 +
        (row.cell.ms > row.budget ? 2 : 0),
      done: done.has(run.paper + "/" + i),
    };
  });
  const weak = new Map<string, number>();
  for (const m of items)
    if (!m.right) weak.set(m.key, (weak.get(m.key) ?? 0) + m.mistakes);
  for (const m of items) m.priority += Math.min(8, (weak.get(m.key) ?? 0) * 2);
  items.sort(
    (a, b) =>
      Number(b.due <= today) - Number(a.due <= today) ||
      b.priority - a.priority ||
      a.due - b.due,
  );
  return { items, weak, done: done.size };
}
export type MockRevision = ReturnType<typeof mockRevision>;
export type MockTask = MockRevision["items"][number];
