export type Question = {
  id: string;
  year: number;
  paper: string;
  no: number;
  marks: 1 | 2;
  type: "MCQ" | "MSQ" | "NAT";
  chapter: number;
  topic: string;
  text: string;
  options: string[];
  scan?: string;
  answer: string;
  acceptedSets?: string[];
  ranges?: number[][];
  why: string;
  source: string;
  reference: string;
  key?: string;
};
export type Attempt = { id: string; response: string; time: number };
export type Progress = {
  version: 1;
  subject: string;
  lastMode?: string;
  history: Attempt[];
  mastered: string[];
  positions: Record<string, string>;
};
export function valid(q: Question, s: string) {
  return (
    typeof s === "string" &&
    (q.type === "NAT"
      ? /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(s) && Number.isFinite(+s)
      : /^[A-D]+$/.test(s) &&
        s === Array.from(new Set(s)).sort().join("") &&
        (q.type === "MSQ" || s.length === 1))
  );
}
export function correct(q: Question, s: string) {
  return (
    valid(q, s) &&
    (q.type === "NAT"
      ? q.ranges!.some(([l, h]) => +s >= l && +s <= h)
      : (q.acceptedSets ?? [q.answer]).includes(s))
  );
}
export function score(q: Question, s: string) {
  return !valid(q, s)
    ? 0
    : correct(q, s)
      ? q.marks
      : q.type === "MCQ"
        ? -q.marks / 3
        : 0;
}
export function stats(bank: Question[], history: Attempt[]) {
  const last = new Map(history.map((a) => [a.id, a]));
  let right = 0,
    wrong = 0,
    earned = 0,
    penalty = 0,
    total = 0;
  for (const q of bank) {
    total += q.marks;
    const a = last.get(q.id);
    if (!a) continue;
    const v = score(q, a.response);
    if (v > 0) {
      right++;
      earned += v;
    } else {
      wrong++;
      penalty -= v;
    }
  }
  const done = right + wrong;
  return {
    right,
    wrong,
    done,
    earned,
    penalty,
    total,
    net: earned - penalty,
    left: bank.length - done,
    accuracy: done ? Math.round((100 * right) / done) : 0,
    completion: bank.length ? Math.round((100 * done) / bank.length) : 0,
  };
}
export function restore(
  raw: string,
  bank: Question[],
  subject: string,
): Progress {
  const p = JSON.parse(raw),
    byId = new Map(bank.map((q) => [q.id, q]));
  const known = (id: string) => byId.has(id);
  const positionValid = ([mode, id]: [string, string]) =>
    known(id) &&
    (mode === "mixed" ||
      mode === String(byId.get(id)!.chapter) ||
      mode === "retry" ||
      mode === "retry-" + id);
  if (
    p?.version !== 1 ||
    p.subject !== subject ||
    !Array.isArray(p.history) ||
    !p.history.every(
      (a: Attempt) =>
        known(a.id) &&
        Number.isSafeInteger(a.time) &&
        a.time > 0 &&
        a.time <= 8640000000000000 &&
        valid(byId.get(a.id)!, a.response),
    ) ||
    !Array.isArray(p.mastered) ||
    !p.mastered.every(known) ||
    !p.positions ||
    typeof p.positions !== "object" ||
    Array.isArray(p.positions) ||
    !Object.entries<string>(p.positions).every(positionValid) ||
    (p.lastMode !== undefined &&
      (typeof p.lastMode !== "string" ||
        !Object.hasOwn(p.positions, p.lastMode)))
  )
    throw Error("Invalid backup");
  return p;
}
