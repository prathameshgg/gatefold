import { matchSet, correct, type Progress, type Question } from "./model.ts";
import { indiaDay } from "./planner.ts";
import { rank, type Entry } from "./trends.ts";

// Shared PYQs can appear in multiple subjects. Use one timeline per exam slot.
export function revisionTopics(
  entries: Entry[],
  questions: Map<string, Question>,
  data: Progress[],
  today: number,
) {
  const lookup = new Map(entries.map((e) => [e.q.id, e]));
  const timelines = new Map<
    string,
    {
      q: Question;
      time: number;
      right: boolean;
      response: string;
      mastered: boolean;
    }[]
  >();
  for (const p of data) {
    const mastered = new Set(p.mastered);
    for (const a of p.history) {
      const q = questions.get(a.id),
        entry = lookup.get(a.id);
      if (!q || !entry) continue;
      const list = timelines.get(entry.slot) ?? [];
      list.push({
        q,
        time: a.time,
        right: correct(q, a.response),
        response: a.response,
        mastered: mastered.has(a.id),
      });
      timelines.set(entry.slot, list);
    }
  }
  const states = new Map(
    [...timelines].map(([slot, list]) => {
      list.sort((a, b) => a.time - b.time);
      const last = list.at(-1)!;
      const errors = list.filter((a) => !a.right);
      const days = new Set(
        list
          .slice(list.findLastIndex((a) => !a.right) + 1)
          .map((a) => indiaDay(a.time)),
      );
      const interval = [1, 3, 7, 14][Math.max(0, Math.min(3, days.size - 1))];
      const due = last.right ? indiaDay(last.time) + interval : Infinity;
      return [
        slot,
        {
          ...last,
          due,
          miss: errors.at(-1),
          errors: errors.length,
          repeats: errors.filter(
            (a) => a.q.id === last.q.id && a.response === last.response,
          ).length,
        },
      ];
    }),
  );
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
      const category = retry.length
        ? "Retry"
        : due.length
          ? "Due"
          : seen.length
            ? "Reviewed"
            : "New";
      const priority =
        (retry.length ? 100 : due.length ? 50 : 0) +
        (10 * retry.length) / (seen.length + 1) +
        Math.min(
          6,
          retry.reduce((n, s) => n + s.errors - 1, 0),
        ) +
        Math.min(5, due.length) +
        Math.log2(1 + row.marks);
      // Reserve room for transfer to an unseen PYQ when there is one.
      const tasks = [...retry, ...due]
        .slice(0, fresh.length ? 2 : 3)
        .map((s) => s.q.id);
      const ids = [...tasks, ...fresh].slice(0, 3);
      return {
        row,
        first,
        category,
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
