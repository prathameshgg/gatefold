import { topicId, type MockRevision } from "./mocks/revision.ts";
import type { Progress, Question } from "./model.ts";
import { rank, type Entry } from "./trends.ts";

import { dayMs, indiaDay, nextReview, reviewStates } from "./review.ts";
export { indiaDay, dayMs } from "./review.ts";
export const examDates = ["2027-02-06", "2027-02-07"];
export function examDay(date: string) {
  return Date.parse(date + "T00:00:00Z") / dayMs;
}

export function buildPlan(
  entries: Entry[],
  questions: Map<string, Question>,
  progress: Progress[],
  today: number,
  exam: number,
  limit: number,
  mocks?: MockRevision,
  boosts?: ReadonlyMap<string, number>,
) {
  const days = Math.max(0, exam - today);
  const latest = reviewStates(entries, questions, progress);
  const results = [...latest.values()];
  const mockDone = mocks?.done ?? 0;
  const mockQueue = (mocks?.items ?? []).map((item) => ({
    item,
    due: item.done ? Math.max(today + 1, item.due) : item.due,
    streak: item.streak,
  }));
  const done =
    mockDone + results.filter((r) => indiaDay(r.time) === today).length;
  const right = results.filter((r) => r.right).length;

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
    const misses = tried.filter((t) => !t.right && !t.mastered);
    const repeat = Math.min(
      3,
      misses.reduce((sum, t) => sum + t.errors - 1, 0),
    );
    const weight = row.marks + 0.16 * (chapterWeight.get(items[0]?.q.id) ?? 0);
    const concept = topicId(row.items[0].subject, row.name);
    const mockMisses = mocks?.weak.get(concept) ?? 0;
    const priority =
      (1 + Math.min(3, mockMisses) * 0.5) *
      weight *
      (1 + 2 * weakness) *
      (row.quadrant < 2 ? 1.3 : 1) *
      (1 + repeat * 0.2);
    return {
      name: row.name,
      key: row.key,
      marks: row.marks,
      quadrant: row.quadrant,
      accuracy,
      concept,
      mockMisses,
      weak: misses.length > 0 || mockMisses > 0,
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
    due: number;
    streak: number;
  };
  const bySlot = new Map<string, Task>();
  for (const topic of candidates) {
    for (const entry of topic.items) {
      const last = latest.get(entry.slot);
      // A shared exam question uses the subject where it was last answered.
      if (last && last.q.id !== entry.q.id) continue;
      const kind = !last
        ? "Practice"
        : last.right || last.mastered
          ? "Review"
          : "Retry";
      const priority =
        (boosts?.get(entry.q.id) ?? 1) *
        topic.priority *
        (kind === "Retry" ? 1 + Math.min(4, last!.errors) * 0.5 : 1);
      const existing = bySlot.get(entry.slot);
      if (!existing || existing.priority < priority)
        bySlot.set(entry.slot, {
          entry,
          topic,
          priority,
          kind,
          due: last?.due ?? Infinity,
          streak: last?.streak ?? 0,
        });
    }
  }
  const tasks = [...bySlot.values()];
  const retries = tasks.filter((t) => t.kind === "Retry").length;
  const unseen = tasks.length - latest.size;
  const completed = { Retry: 0, Review: 0, Practice: 0 };
  for (const r of results) {
    if (indiaDay(r.time) !== today) continue;
    completed[
      !r.previous ? "Practice" : r.previous.right ? "Review" : "Retry"
    ]++;
  }
  // Estimate the workload at the start of today so a completed review
  // doesn't increase the target partway through the day.
  const outstanding =
    unseen +
    results.filter((r) => !r.right && !r.mastered && indiaDay(r.time) !== today)
      .length +
    completed.Retry +
    completed.Practice;
  const reviewShare = (left: number) => 0.2 + 0.15 * Math.max(0, 1 - left / 14);
  const mockPending = mockQueue.filter(
    (m) => !m.item.right && !m.item.done,
  ).length;
  const needed = days
    ? Math.ceil((outstanding + mockPending + mockDone) / days)
    : 0;
  const dueToday = tasks.filter((t) => t.due <= today).length;
  const auto = Math.ceil(
    Math.max(
      needed / (1 - reviewShare(days)),
      (dueToday + completed.Review) / Math.min(7, days || 1),
    ),
  );
  const daily = days ? limit || Math.max(10, Math.min(50, auto)) : 0;
  // In Auto, protect a first pass when it fits alongside daily reviews.
  let reviewBudget = daily * days - outstanding;
  const protectCoverage = !limit && reviewBudget >= days;
  const pending = new Set(tasks.filter((t) => t.kind !== "Review"));
  type Block = {
    topic: Topic;
    first: Entry;
    kind: Task["kind"];
    ids: string[];
  };
  const schedule = Array.from({ length: days }, (_, offset) => {
    const date = today + offset;
    const left = days - offset;
    const urgency = Math.max(0, 1 - left / 14);
    let capacity = Math.max(0, daily - (offset === 0 ? done : 0));
    const blocks: Block[] = [];
    const mockLimit = Math.max(1, Math.round(daily * 0.2));
    // Keep overdue recall moving even with a backlog of uncorrected papers.
    const mockSlots = Math.max(
      0,
      Math.min(capacity, mockLimit - (offset ? 0 : mockDone)),
    );
    const ready = mockQueue
      .filter((m) => m.due <= date)
      .sort(
        (a, b) =>
          b.item.priority +
            Math.min(30, date - b.due) * 2 -
            (a.item.priority + Math.min(30, date - a.due) * 2) || a.due - b.due,
      );
    const selected = ready.slice(0, mockSlots);
    const recall = ready
      .filter((m) => m.streak > 0)
      .sort((a, b) => a.due - b.due)[0];
    if (
      recall &&
      selected.length &&
      !selected.some((m) => m.streak) &&
      (mockSlots > 1 || recall.due < date)
    )
      selected[selected.length - 1] = recall;
    const mockTasks = selected.map((m) => ({
      ...m.item,
      spaced: m.streak > 0,
    }));
    capacity -= selected.length;
    for (const m of selected) m.due = nextReview(date, ++m.streak);
    const concepts = new Set(mockTasks.map((m) => m.key));
    if (!offset)
      for (const m of mocks?.items ?? []) if (m.done) concepts.add(m.key);
    const queues: Record<Task["kind"], Task[]> = {
      Retry: [],
      Practice: [],
      Review: [],
    };
    const counts = new Map<string, number>();
    const retryTopics = new Set<string>();
    function countTask(t: Task) {
      for (const key of [t.topic.key, t.entry.subject])
        counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    for (const task of tasks) {
      const last = latest.get(task.entry.slot);
      if (!offset && last && indiaDay(last.time) === today) {
        if (last.previous && !last.previous.right)
          retryTopics.add(task.topic.key);
        countTask(task);
        continue;
      }
      if (task.kind !== "Review" || task.due <= date)
        queues[task.kind].push(task);
    }
    const score = (t: Task) =>
      t.priority * (t.topic.quadrant % 2 === 0 ? 1.05 + urgency * 0.55 : 1.12);
    const ranked = (a: Task, b: Task) =>
      score(b) - score(a) || b.entry.q.year - a.entry.q.year;
    queues.Retry.sort(ranked);
    queues.Practice.sort(ranked);
    queues.Review.sort((a, b) => a.due - b.due || ranked(a, b));
    const groups = new Map<string, Block[]>();
    const mix = { Retry: 0, Review: 0, Practice: 0 };
    function take(kind: Task["kind"], quota: number) {
      let slots = Math.min(capacity, quota);
      if (slots <= 0) return;
      const deferred: Task[] = [];
      const queue = queues[kind];
      let i = 0;
      function add(t: Task) {
        const { entry, topic } = t;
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
        countTask(t);
        pending.delete(t);
        mix[kind]++;
        if (kind === "Retry") retryTopics.add(topic.key);
        // The forecast assumes success. Actual answers rebuild the timeline.
        t.kind = "Review";
        t.due = nextReview(date, ++t.streak);
        capacity--;
        slots--;
      }
      while (slots && i < queue.length) {
        const t = queue[i++];
        if (
          (counts.get(t.topic.key) ?? 0) >= 5 ||
          (counts.get(t.entry.subject) ?? 0) >= 10
        )
          deferred.push(t);
        else add(t);
      }
      let j = 0;
      while (slots && j < deferred.length) add(deferred[j++]);
      queues[kind] = deferred.slice(j).concat(queue.slice(i));
    }
    // Reserve retries and due reviews before filling the remaining slots.
    const share = Math.round(daily * reviewShare(left));
    take("Retry", share - (offset ? 0 : completed.Retry));
    const reviews = protectCoverage
      ? Math.min(share, Math.floor(reviewBudget / left))
      : share;
    take("Review", reviews - (offset ? 0 : completed.Review));
    // Check transfer on one unseen question from a selected weak topic.
    const transfer = queues.Practice.findIndex((t) =>
      retryTopics.has(t.topic.key),
    );
    if (transfer > 0)
      queues.Practice.unshift(...queues.Practice.splice(transfer, 1));
    // Pair mock recall with an unseen PYQ in the same concept, within the cap.
    for (const concept of [...concepts].reverse()) {
      const idx = queues.Practice.findIndex((t) => t.topic.concept === concept);
      if (idx > 0) queues.Practice.unshift(...queues.Practice.splice(idx, 1));
    }
    take("Practice", capacity);
    take("Retry", capacity);
    take("Review", capacity);
    reviewBudget -=
      mockTasks.length + mix.Review + (offset ? 0 : completed.Review);
    return {
      date,
      blocks,
      mix,
      mockTasks,
      count: mockTasks.length + mix.Retry + mix.Review + mix.Practice,
    };
  });
  return {
    days,
    done,
    daily,
    needed,
    gap: pending.size + mockQueue.filter((m) => !m.streak).length,
    mockPending,
    unseen,
    retries,
    attempted: latest.size,
    right,
    schedule,
  };
}
