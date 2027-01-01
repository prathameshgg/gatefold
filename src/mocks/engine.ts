import one from "./paper1.json" with { type: "json" };
import two from "./paper2.json" with { type: "json" };
import three from "./paper3.json" with { type: "json" };
import { valid, score, type Question } from "../model.ts";

export type Item = Pick<
  Question,
  "type" | "marks" | "text" | "options" | "answer" | "topic" | "ranges"
> & {
  subject: string;
  why: string[];
  tip: string;
  pitfall: string;
  chapter: number;
};
export const papers = [one, two, three].map((bank) =>
  (bank as Item[]).map((q) =>
    q.type === "NAT" ? { ...q, ranges: [[+q.answer, +q.answer]] } : q,
  ),
);
export const duration = 10800000;
export type Cell = {
  answer: string;
  seen: boolean;
  flag: boolean;
  ms: number;
  changes: number;
  answered?: number;
  marked?: number;
};
export type Correction = { index: number; response: string; time: number };
export type Run = {
  corrections?: Correction[];
  id?: string;
  paper: number;
  start: number;
  end: number;
  stamp: number;
  index: number;
  summary: boolean;
  cells: Cell[];
};
export function begin(paper: number, now: number): Run {
  return {
    paper,
    start: now,
    end: 0,
    stamp: now,
    index: 0,
    summary: false,
    cells: papers[paper].map((_, i) => ({
      answer: "",
      seen: !i,
      flag: false,
      ms: 0,
      changes: 0,
    })),
  };
}
export type Action = {
  answer?: string;
  flag?: boolean;
  goto?: number;
  summary?: boolean;
  finish?: boolean;
};
export function advance(r: Run, action: Action, now: number): Run {
  if (r.end) return r;
  const deadline = r.start + duration;
  const stamp = Math.min(deadline, Math.max(now, r.stamp));
  const cells = r.cells.slice();
  const c = (cells[r.index] = { ...cells[r.index] });
  if (!r.summary) c.ms += stamp - r.stamp;
  const result = { ...r, stamp, cells };
  if (stamp >= deadline || action.finish) return { ...result, end: stamp };
  if (action.answer !== undefined) {
    if (
      c.answer &&
      action.answer !== c.answer &&
      papers[r.paper][r.index].type === "MCQ"
    )
      c.changes++;
    c.answer = action.answer;
    c.answered = stamp;
  }
  if (action.flag !== undefined) {
    c.flag = action.flag;
    c.marked = stamp;
  }
  if (action.summary !== undefined) result.summary = action.summary;
  if (action.goto !== undefined && cells[action.goto]) {
    result.index = action.goto;
    cells[action.goto] = { ...cells[action.goto], seen: true };
    result.summary = false;
  }
  return result;
}
export const statuses = [
  "Not visited",
  "Not answered",
  "Answered",
  "Marked for review",
  "Answered and marked for review",
];
export function state(q: Item, c: Cell) {
  const ok = valid(q, c.answer);
  return !c.seen ? 0 : c.flag ? (ok ? 4 : 3) : ok ? 2 : 1;
}
export const clock = (ms: number) =>
  [
    Math.floor(ms / 3600000),
    Math.floor(ms / 60000) % 60,
    Math.floor(ms / 1000) % 60,
  ]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
export const fmt = (n: number) => String(+n.toFixed(2));
export function results(run: Run) {
  return papers[run.paper].map((q, i) => {
    const cell = run.cells[i],
      value = score(q, cell.answer);
    const attempted = valid(q, cell.answer);
    const status = !attempted
      ? "Unattempted"
      : value > 0
        ? "Correct"
        : "Incorrect";
    const budget = (duration * q.marks) / 100;
    let reason = "";
    if (status !== "Correct") {
      if (
        cell.ms > budget * 1.5 ||
        (!attempted && !cell.seen && run.end >= run.start + duration)
      )
        reason = "Time management";
      else if (!attempted) reason = "Unattempted";
      else if (cell.ms < 12000 || cell.changes >= 2)
        reason = "Guesswork or avoidable slip";
      else if (
        q.type === "MSQ" &&
        [...cell.answer].every((v) => q.answer.includes(v))
      )
        reason = "Interpretation";
      else if (q.type === "NAT") reason = "Calculation";
      else if (["ga", "dm", "daa", "c", "ds"].includes(q.subject))
        reason = "Logical reasoning";
      else if (
        /Variance|Eigenvalues|Delay|Pipelines|Addressing|arithmetic|interface|Paging|Cache|Extrema/.test(
          q.topic,
        )
      )
        reason = "Formula or theory";
      else reason = "Conceptual understanding";
    }
    return {
      q,
      cell,
      i,
      value,
      attempted,
      status,
      reason,
      budget,
      topic: q.subject + "/" + q.topic,
    };
  });
}
export type Row = ReturnType<typeof results>[number];
export function stats(rows: Row[]) {
  const count = rows.length,
    attempts = rows.filter((r) => r.attempted).length,
    right = rows.filter((r) => r.value > 0).length;
  const penalty =
    rows.reduce((s, r) => s + Math.round(Math.max(0, -r.value) * 3), 0) / 3;
  const earned = rows.reduce((s, r) => s + Math.max(0, r.value), 0);
  const marks = rows.reduce((s, r) => s + r.q.marks, 0);
  const ms = rows.reduce((s, r) => s + r.cell.ms, 0);
  return {
    count,
    attempts,
    right,
    wrong: attempts - right,
    blank: count - attempts,
    penalty,
    net: earned - penalty,
    marks,
    ms,
    accuracy: attempts ? (right / attempts) * 100 : 0,
    rate: (100 * attempts) / count,
    slow: ms > (duration * marks) / 100 && right < count,
  };
}
export function groups(rows: Row[], key: (r: Row) => string) {
  const map = new Map<string, Row[]>();
  for (const r of rows) {
    const k = key(r);
    if (!map.has(k)) map.set(k, []);
    map.get(k)!.push(r);
  }
  return [...map].map(([name, items]) => ({ name, items, ...stats(items) }));
}
export function diagnose(r: Row) {
  const { q, cell } = r;
  if (!r.attempted)
    return cell.seen
      ? "No valid answer was saved. Try this once without looking at the solution."
      : "This question was never opened. Include it in a first-pass scan.";
  if (r.value > 0)
    return "Check whether your method matches the faster route below.";
  if (q.type === "MSQ") {
    const extra = [...cell.answer].filter((c) => !q.answer.includes(c));
    const absent = [...q.answer].filter((c) => !cell.answer.includes(c));
    return (
      [
        extra.length ? "Extra choices " + extra.join(", ") + "." : "",
        absent.length ? "Missed choices " + absent.join(", ") + "." : "",
      ].join(" ") + " Check each statement independently."
    );
  }
  if (q.type === "NAT")
    return (
      "Your result is " +
      fmt(Math.abs(+cell.answer - +q.answer)) +
      (+cell.answer > +q.answer ? " above" : " below") +
      " the key. Compare the intermediate values below."
    );
  return (
    "Your choice “" +
    q.options[cell.answer.charCodeAt(0) - 65] +
    "” conflicts with the derivation below." +
    (cell.changes
      ? " You changed your selection " + cell.changes + " time(s)."
      : "")
  );
}
