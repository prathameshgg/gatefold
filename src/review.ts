import { correct, type Progress, type Question } from "./model.ts";
import type { Entry } from "./trends.ts";

export const dayMs = 86400000;
export function indiaDay(time: number) {
  return Math.floor((time + 330 * 60000) / dayMs);
}
export function nextReview(day: number, streak: number) {
  return day + [1, 3, 7, 14][Math.min(3, streak - 1)];
}

// One chronological record per exam slot, even for PYQs shared by subjects.
export function reviewStates(
  entries: Entry[],
  questions: Map<string, Question>,
  data: Progress[],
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
  return new Map(
    [...timelines].map(([slot, list]) => {
      list.sort((a, b) => a.time - b.time);
      const last = list.at(-1)!;
      const errors = list.filter((a) => !a.right);
      const days = new Set(
        list
          .slice(list.findLastIndex((a) => !a.right) + 1)
          .map((a) => indiaDay(a.time)),
      );
      const previous = list.findLast(
        (a) => indiaDay(a.time) < indiaDay(last.time),
      );
      const due = last.right
        ? nextReview(indiaDay(last.time), days.size)
        : Infinity;
      return [
        slot,
        {
          ...last,
          due,
          streak: days.size,
          previous,
          miss: errors.at(-1),
          errors: errors.length,
          repeats: errors.filter(
            (a) => a.q.id === last.q.id && a.response === last.response,
          ).length,
        },
      ];
    }),
  );
}
