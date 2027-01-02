import type { Entry } from "./trends.ts";
import type { Progress } from "./model.ts";
import { indiaDay, dayMs } from "./review.ts";

export const begin = Date.UTC(2027, 0, 2) / dayMs;
export const deadline = Date.UTC(2027, 0, 17) / dayMs;

// A fresh pass. Keep each subject's version of cross-listed exam questions.
export function scheduleLessons(
  entries: Entry[],
  history: Progress[],
  today: number,
  priority: string,
  read: Set<string>,
) {
  const start = Math.max(begin, today);
  const first = new Map<string, number>();
  for (const p of history)
    for (const a of p.history) {
      const day = indiaDay(a.time);
      if (day >= begin && day < deadline && day <= today)
        first.set(a.id, Math.min(day, first.get(a.id) ?? Infinity));
    }
  let done = 0,
    previous = 0;
  const pending = entries.filter((e) => {
    if (e.q.studyOnly) return !read.has(e.q.id);
    const day = first.get(e.q.id);
    if (day === undefined) return true;
    if (day === today) done++;
    else previous++;
    return false;
  });
  const total = entries.filter((e) => !e.q.studyOnly).length;
  const subjects = Array.from(new Set(pending.map((e) => e.subject)));
  const order = [priority, ...subjects];
  pending.sort(
    (a, b) =>
      order.indexOf(a.subject) - order.indexOf(b.subject) ||
      a.q.chapter - b.q.chapter ||
      a.topic.localeCompare(b.topic) ||
      a.q.year - b.q.year,
  );
  const schedule = [];
  let cursor = 0,
    remaining = total - previous;
  for (let date = start; date < deadline; date++) {
    const target = Math.ceil(remaining / (deadline - date));
    const need = Math.max(0, target - (date === today ? done : 0));
    let count = 0;
    const blocks = new Map<string, Entry[]>();
    while (
      cursor < pending.length &&
      (count < need || pending[cursor].q.studyOnly)
    ) {
      const e = pending[cursor++];
      if (!e.q.studyOnly) count++;
      const group = blocks.get(e.subject) ?? [];
      group.push(e);
      blocks.set(e.subject, group);
    }
    remaining -= count + (date === today ? done : 0);
    schedule.push({ date, target, blocks, count });
  }
  return { schedule, total, previous, done, subjects, pending };
}
export function slidesFor(items: Entry[]) {
  const slides: { note: boolean; item: Entry }[] = [];
  let previous: Entry | undefined;
  for (const item of items) {
    if (
      item.topic !== previous?.topic ||
      item.q.chapter !== previous.q.chapter ||
      item.subject !== previous.subject
    )
      slides.push({ note: true, item });
    slides.push({ note: false, item });
    previous = item;
  }
  return slides;
}
