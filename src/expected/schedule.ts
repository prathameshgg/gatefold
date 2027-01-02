import { practiceOnly } from "../examBank";
import { correct, type Progress, type Question } from "../model";
import { begin, deadline } from "../lessonSchedule";
import { indiaDay, nextReview } from "../review";
import { allExpected, sets, scoring, type Entry } from "./catalog";
import { readExpected, type Submission } from "./history";
import type { MockRevision } from "../mocks/revision";

export const idMap = new Map(allExpected.map((e) => [e.id, e]));
const slots = new Map(
  practiceOnly.filter((e) => idMap.has(e.q.id)).map((e) => [e.slot, e.q.id]),
);
const aliases = new Map(
  practiceOnly.map((e) => [
    e.q.id,
    { id: slots.get(e.slot), q: e.q as Question },
  ]),
);
export function expectedId(id: string) {
  return aliases.get(id)?.id ?? id;
}
const codes = [
  "la",
  "dm",
  "ps",
  "c",
  "ds",
  "ds",
  "daa",
  "daa",
  "daa",
  "os",
  "os",
  "os",
  "coa",
  "coa",
  "coa",
  "cn",
  "cn",
  "cn",
  "toc",
  "toc",
  "toc",
  "dbms",
  "dbms",
  "dbms",
  "cd",
  "cd",
  "cd",
  "dl",
  "dl",
  "dl",
];
type Evidence = { time: number; right: boolean | null; mastered?: boolean };
export function expectedSchedule(
  data: Progress[],
  records: Submission[],
  today: number,
  mocks?: MockRevision,
  scope = "",
) {
  const logs = new Map<string, Evidence[]>();
  function add(id: string, entry: Evidence) {
    const history = logs.get(id) ?? [];
    history.push(entry);
    logs.set(id, history);
  }
  for (const p of data) {
    const mastered = new Set(p.mastered);
    for (const a of p.history) {
      const bank = aliases.get(a.id);
      if (bank?.id)
        add(bank.id, {
          time: a.time,
          right: correct(bank.q, a.response),
          mastered: mastered.has(a.id),
        });
    }
  }
  for (const r of records) {
    const item = idMap.get(r.id);
    if (!item || item.local) continue;
    const q = scoring(item);
    add(r.id, { time: r.time, right: q ? correct(q, r.response) : null });
  }
  const mockErrors = new Map<number, number>();
  const corrections = new Map<number, { id: string; topic: string }>();
  for (const item of mocks?.items ?? []) {
    const group = idMap.get(item.id)?.group;
    if (group && !item.right && (!scope || item.row.q.subject === scope)) {
      mockErrors.set(group, (mockErrors.get(group) ?? 0) + item.mistakes);
      if (!corrections.has(group))
        corrections.set(group, { id: item.id, topic: item.topic });
    }
  }
  let done = 0,
    reviewed = 0,
    total = 0;
  const boosts = new Map<string, number>();
  const groups = sets
    .map((set) => {
      const fresh: Entry[] = [],
        retry: Entry[] = [],
        due: Entry[] = [];
      const completed = [0, 0];
      let right = 0,
        graded = 0,
        errors = 0,
        weight = 0;
      const items = [...set.bank, ...set.mock].filter(
        (e) =>
          !scope ||
          (e.local?.id.split("-")[0] ??
            e.mock?.subject ??
            codes[e.group - 1]) === scope,
      );
      total += items.length;
      for (const e of items) {
        if (e.year) weight += e.local?.marks ?? 1;
        const list = logs.get(e.id);
        if (!list) {
          fresh.push(e);
          continue;
        }
        list.sort((a, b) => a.time - b.time);
        const last = list.at(-1)!,
          day = indiaDay(last.time);
        if (indiaDay(list[0].time) === today) {
          done++;
          completed[Number(!!e.mock)]++;
        } else if (day === today) reviewed++;
        if (last.right !== null) graded++;
        if (last.right) right++;
        if (last.right === false && !last.mastered) {
          retry.push(e);
          errors += list.filter((a) => a.right === false).length;
        } else if (!last.mastered) {
          // A written solution is coverage, never evidence of a correct answer.
          const streak = new Set(
            list
              .slice(list.findLastIndex((a) => a.right === false) + 1)
              .map((a) => indiaDay(a.time)),
          ).size;
          if (nextReview(day, streak) <= today) due.push(e);
        }
      }
      const misses = mockErrors.get(set.group) ?? 0;
      const score =
        (errors + misses ? 100 : 0) +
        Math.min(10, errors + misses) * 3 +
        (20 * retry.length) / (graded + 1) +
        Math.log2(1 + weight);
      const boost =
        (today < deadline ? 2 : 1) * (1 + Math.min(3, errors + misses) * 0.5);
      for (const e of items) if (e.local) boosts.set(e.id, boost);
      return {
        completed,
        group: set.group,
        name: set.name,
        subject: set.subject,
        fresh,
        retry,
        due,
        right,
        graded,
        misses,
        correction: corrections.get(set.group),
        score,
        count: items.length,
      };
    })
    .filter((g) => g.count)
    .sort((a, b) => b.score - a.score || a.group - b.group);
  // Rotate through short topic blocks. Reserve mock material for the end.
  const pending: Entry[] = [];
  for (const mock of [false, true]) {
    // Keep slots already filled today in the rotation. Otherwise the first
    // topic keeps replacing every completed block with more of itself.
    const lists = groups.map((g) => ({
      offset: g.completed[Number(mock)],
      items: g.fresh.filter((e) => !!e.mock === mock),
    }));
    for (let i = 0; lists.some((l) => l.offset + l.items.length > i); i += 12)
      for (const { offset, items } of lists) {
        if (i + 12 > offset)
          pending.push(
            ...items.slice(Math.max(0, i - offset), i + 12 - offset),
          );
      }
  }
  const days = Math.max(0, deadline - Math.max(today, begin));
  const schedule = [];
  let pos = 0;
  for (let i = 0; i < days; i++) {
    const finished = i === 0 ? done : 0;
    const target = Math.ceil((pending.length - pos + finished) / (days - i));
    const items = pending.slice(pos, pos + Math.max(0, target - finished));
    schedule.push({ date: deadline - days + i, target, items });
    pos += items.length;
  }
  const retry = groups.flatMap((g) => g.retry);
  const due = groups.flatMap((g) => g.due);
  const ready = retry.filter(
    (e) => indiaDay(logs.get(e.id)!.at(-1)!.time) < today,
  );
  const budget = Math.max(0, 10 - reviewed);
  const reviews = [...ready.slice(0, 7), ...due, ...ready.slice(7)].slice(
    0,
    budget,
  );
  return {
    logs,
    groups,
    days,
    schedule,
    done,
    total,
    pending,
    retry,
    due,
    reviews,
    reviewed,
    boosts,
  };
}
export type ExpectedSchedule = ReturnType<typeof expectedSchedule>;
export function loadExpected(
  data: Progress[],
  today: number,
  mocks: MockRevision,
  errors: string[],
  scope = "",
) {
  try {
    return expectedSchedule(data, readExpected(), today, mocks, scope);
  } catch {
    errors.push("Expected 30");
    return null;
  }
}
export type Origin = "planner" | "revision";
export function taskLink(e: Entry, from: Origin, items: Entry[] = [e]) {
  const owner = e.local?.id.split("-")[0];
  return (
    (owner ? "?subject=" + owner : "") +
    "#expected/" +
    from +
    "/" +
    items
      .slice(0, 12)
      .map((q) => q.id)
      .join(",") +
    "/" +
    e.id
  );
}
