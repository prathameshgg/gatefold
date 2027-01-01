import { correct, type Progress, type Question } from "./model.ts";
import { rank, type Entry } from "./trends.ts";

export const dayMs = 86400000;
export const examDates = ["2027-02-06", "2027-02-07"];
export function indiaDay(time: number) {
  return Math.floor((time + 330 * 60000) / dayMs);
}
export function examDay(date: string) {
  return Date.parse(date + "T00:00:00Z") / dayMs;
}
type Result = { time: number; right: boolean; mastered: boolean; id: string };
export function buildPlan(
  entries: Entry[],
  questions: Map<string, Question>,
  progress: Progress[],
  today: number,
  exam: number,
  limit: number,
) {
  const days = Math.max(0, exam - today);
  const lookup = new Map(entries.map((e) => [e.q.id, e.slot]));
  const latest = new Map<string, Result>();
  for (const p of progress) {
    const mastered = new Set(p.mastered);
    for (const a of p.history) {
      const slot = lookup.get(a.id),
        q = questions.get(a.id);
      if (!slot || !q) continue;
      const last = latest.get(slot);
      if (!last || last.time <= a.time)
        latest.set(slot, {
          time: a.time,
          id: a.id,
          right: correct(q, a.response),
          mastered: mastered.has(a.id),
        });
    }
  }
  const results = [...latest.values()];
  const done = results.filter((r) => indiaDay(r.time) === today).length;
  const right = results.filter((r) => r.right).length;
  const urgency = Math.max(0, 1 - days / 14);
  const chapterWeight = new Map<string, number>();
  for (const r of rank(entries, "Chapters", "marks").rows) {
    for (const e of r.items) chapterWeight.set(e.q.id, r.marks);
  }
  const rows = rank(entries, "Topics", "marks").rows;
  const candidates = rows.map((row) => {
    const items = row.items.filter((e) => !e.q.studyOnly);
    const tried = items.flatMap((e) => latest.get(e.slot) ?? []);
    const hits = tried.filter((a) => a.right).length;
    const accuracy = tried.length
      ? Math.round((hits * 100) / tried.length)
      : null;
    // Two neutral observations temper extreme estimates from a single response.
    const weakness = (tried.length - hits + 1) / (tried.length + 2);
    const easy = row.quadrant % 2 === 0;
    const weight = row.marks + 0.16 * (chapterWeight.get(items[0]?.q.id) ?? 0);
    const priority =
      weight *
      (1 + 2 * weakness) *
      (row.quadrant < 2 ? 1.3 : 1) *
      (easy ? 1.05 + urgency * 0.55 : 1.12);
    return {
      name: row.name,
      key: row.key,
      marks: row.marks,
      quadrant: row.quadrant,
      accuracy,
      tried: tried.length,
      priority,
      items,
    };
  });
  type Topic = (typeof candidates)[number];
  type Task = {
    topic: Topic;
    entry: Entry;
    kind: "Retry" | "Practice" | "Review";
    priority: number;
  };
  const bySlot = new Map<string, Task>();
  for (const topic of candidates) {
    for (const entry of topic.items) {
      const last = latest.get(entry.slot);
      // A shared exam question uses the subject where it was last answered.
      if (last && last.id !== entry.q.id) continue;
      const kind = !last
        ? "Practice"
        : last.right || last.mastered
          ? "Review"
          : "Retry";
      const priority = topic.priority * (kind === "Retry" ? 2.25 : 1);
      const existing = bySlot.get(entry.slot);
      if (!existing || existing.priority < priority)
        bySlot.set(entry.slot, { entry, topic, priority, kind });
    }
  }
  const tasks = [...bySlot.values()].sort(
    (a, b) => b.priority - a.priority || b.entry.q.year - a.entry.q.year,
  );
  const retries = tasks.filter((t) => t.kind === "Retry").length;
  const unseen = tasks.length - latest.size;
  const missedToday = results.filter(
    (r) => !r.right && !r.mastered && indiaDay(r.time) === today,
  ).length;
  const needed = days
    ? Math.ceil((unseen + retries + done - missedToday) / days)
    : 0;
  const daily = days ? limit || Math.max(10, Math.min(50, needed)) : 0;
  const touched = new Map(
    [...latest].map(([slot, r]) => [slot, indiaDay(r.time)]),
  );
  const pending = new Set(
    tasks.filter((t) => t.kind !== "Review").map((t) => t.entry.slot),
  );
  type Block = {
    topic: Topic;
    first: Entry;
    kind: Task["kind"];
    ids: string[];
  };
  // Queue each question once before revisiting it. Review older answers first.
  const schedule = Array.from({ length: days }, (_, offset) => {
    const date = today + offset;
    let capacity = offset === 0 ? Math.max(0, daily - done) : daily;
    const blocks: Block[] = [];
    const available = tasks.filter(
      (t) => pending.has(t.entry.slot) && touched.get(t.entry.slot) !== date,
    );
    if (available.length < capacity) {
      available.push(
        ...tasks
          .filter(
            (t) =>
              !pending.has(t.entry.slot) &&
              date - touched.get(t.entry.slot)! >= 3,
          )
          .sort(
            (a, b) =>
              touched.get(a.entry.slot)! - touched.get(b.entry.slot)! ||
              b.priority - a.priority,
          ),
      );
    }
    // Rotate across skills before filling extra slots in a single area.
    const counts = new Map<string, number>();
    function countTask(t: Task) {
      for (const key of [t.topic.key, t.entry.subject])
        counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    if (offset === 0)
      for (const task of tasks)
        if (touched.get(task.entry.slot) === today) countTask(task);
    const firstPass: Task[] = [],
      deferred: Task[] = [];
    for (const task of available) {
      if (firstPass.length >= capacity) break;
      if (
        (counts.get(task.topic.key) ?? 0) >= 5 ||
        (counts.get(task.entry.subject) ?? 0) >= 10
      ) {
        deferred.push(task);
      } else {
        firstPass.push(task);
        countTask(task);
      }
    }
    const groups = new Map<string, Block[]>();
    for (const t of [...firstPass, ...deferred]) {
      if (!capacity) break;
      const { entry, topic } = t;
      const kind = pending.has(entry.slot) ? t.kind : "Review";
      const key = topic.key + kind;
      const siblings = groups.get(key) ?? [];
      let block = siblings.at(-1);
      if (!block || block.ids.length === 5) {
        block = { topic, first: entry, kind, ids: [] };
        siblings.push(block);
        groups.set(key, siblings);
        blocks.push(block);
      }
      block.ids.push(entry.q.id);
      touched.set(entry.slot, date);
      pending.delete(entry.slot);
      capacity--;
    }
    return {
      date,
      blocks,
      count: blocks.reduce((n, b) => n + b.ids.length, 0),
    };
  });
  return {
    days,
    done,
    daily,
    needed,
    gap: pending.size,
    unseen,
    retries,
    attempted: latest.size,
    right,
    schedule,
  };
}
