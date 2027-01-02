import { topicId, type MockRevision } from "./mocks/revision.ts";
import { matchSet, type Progress, type Question } from "./model.ts";
import { reviewStates } from "./review.ts";
import { rank, type Entry } from "./trends.ts";

// Shared PYQs can appear in multiple subjects. Use one timeline per exam slot.
export function revisionTopics(
  entries: Entry[],
  questions: Map<string, Question>,
  data: Progress[],
  today: number,
  mocks?: MockRevision,
  boosts?: ReadonlyMap<string, number>,
) {
  const states = reviewStates(entries, questions, data);
  const used = new Set<string>();
  const unique = entries.filter((e) => {
    const state = states.get(e.slot);
    if (used.has(e.slot) || (state && state.q.id !== e.q.id)) return false;
    used.add(e.slot);
    return true;
  });
  return rank(unique, "Topics", "marks")
    .rows.map((row) => {
      const first = row.items[0];
      const seen = row.items.flatMap((e) => states.get(e.slot) ?? []);
      const retry = seen
        .filter((s) => !s.right && !s.mastered)
        .sort((a, b) => b.errors - a.errors || b.time - a.time);
      const due = seen
        .filter((s) => s.due <= today)
        .sort((a, b) => a.due - b.due);
      const fresh = row.items
        .filter((e) => !states.has(e.slot))
        .map((e) => e.q.id);
      const missed = seen.filter((s) => s.miss);
      const focus = retry[0] ?? due[0];
      const next = Math.min(...seen.map((s) => s.due));
      const right = seen.filter((s) => s.right).length;
      const concept = topicId(first.subject, row.name);
      const mockMisses = mocks?.weak.get(concept) ?? 0;
      const category =
        retry.length || mockMisses
          ? "Retry"
          : due.length
            ? "Due"
            : seen.length
              ? "Reviewed"
              : "New";
      const priority =
        (retry.length || mockMisses ? 100 : due.length ? 50 : 0) +
        Math.min(5, mockMisses) * 3 +
        (10 * retry.length) / (seen.length + 1) +
        Math.min(
          6,
          retry.reduce((n, s) => n + s.errors - 1, 0),
        ) +
        Math.min(5, due.length) +
        Math.log2(1 + row.marks) +
        Math.max(1, ...row.items.map((e) => boosts?.get(e.q.id) ?? 1)) -
        1;
      // Reserve room for transfer to an unseen PYQ when there is one.
      const tasks = [...retry, ...due]
        .slice(0, fresh.length ? 2 : 3)
        .map((s) => s.q.id);
      const ids = [...tasks, ...fresh].slice(0, 3);
      return {
        row,
        first,
        category,
        mockMisses,
        priority,
        ids,
        retries: Math.min(tasks.length, retry.length),
        review: Math.max(0, tasks.length - retry.length),
        fresh: ids.length - tasks.length,
        focus,
        next,
        missed: missed.length,
        recovered: missed.filter((s) => s.right).length,
        tried: seen.length,
        right,
        open: retry.length,
      };
    })
    .sort((a, b) => b.priority - a.priority);
}

export function recallPrompt(q: Question, response: string, repeats: number) {
  if (q.type === "MSQ") {
    const expected = matchSet(q, response);
    const extra = [...response].some((x) => !expected.includes(x));
    const missing = [...expected].some((x) => !response.includes(x));
    if (extra && missing)
      return "You included a false choice and missed a valid one. Write a true or false verdict for every option before selecting any.";
    if (extra)
      return "You selected too many options. Try to disprove each selected statement with a counterexample.";
    return "You left out a valid choice. Check every remaining statement even after finding a correct one.";
  }
  if (q.type === "NAT") {
    if (q.ranges?.every(([a]) => +response < a))
      return "Your estimate was below the accepted range. Rebuild the expression and check for omitted terms before rounding.";
    if (q.ranges?.every(([, b]) => +response > b))
      return "Your estimate exceeded the accepted range. Check units and bounds, then recompute without rounding intermediate values.";
    return "Compare your result with each allowed range and check the precision requested.";
  }
  return repeats > 1
    ? "You chose " +
        response +
        " repeatedly. Write the assumption behind that choice and test it against the question."
    : "Before looking at the key, explain why option " +
        response +
        " seemed plausible. Which condition would rule it out?";
}
