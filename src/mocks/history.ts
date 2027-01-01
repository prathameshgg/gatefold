import { valid } from "../model.ts";
import {
  duration,
  papers,
  type Run,
  type Cell,
  type Correction,
} from "./engine.ts";

export const mockKey = "mock-sittings:v1";
export const mocksChanged = "gatefold-mocks-synced";
// Existing offline attempts predate UUIDs and use their original start time.
export const runId = (r: Run) => r.id ?? r.paper + "-" + r.start;
const natural = (n: number) => Number.isSafeInteger(n) && n >= 0;
function checkedCell(c: Cell, stamp: number): Cell {
  if (
    typeof c.answer !== "string" ||
    typeof c.flag !== "boolean" ||
    typeof c.seen !== "boolean" ||
    !natural(c.ms) ||
    c.ms > duration ||
    !natural(c.changes) ||
    !natural(c.answered ?? 0) ||
    (c.answered ?? 0) > stamp ||
    !natural(c.marked ?? 0) ||
    (c.marked ?? 0) > stamp
  )
    throw Error("Invalid mock answer");
  return {
    answer: c.answer,
    seen: c.seen,
    flag: c.flag,
    ms: c.ms,
    changes: c.changes,
    answered: c.answered ?? (c.answer ? stamp : 0),
    marked: c.marked ?? (c.flag ? stamp : 0),
  };
}
function corrections(r: Run, other: Correction[] = []) {
  if (r.corrections !== undefined && !Array.isArray(r.corrections))
    throw Error("Invalid mock corrections");
  const events = new Map<string, Correction>();
  for (const { index, response, time } of [
    ...(r.corrections ?? []),
    ...other,
  ]) {
    if (
      !r.end ||
      !natural(index) ||
      !papers[r.paper][index] ||
      !natural(time) ||
      time < r.end ||
      typeof response !== "string" ||
      !valid(papers[r.paper][index], response)
    )
      throw Error("Invalid mock correction");
    const event = { index, response, time };
    events.set(JSON.stringify(event), event);
  }
  return events.size
    ? {
        corrections: [...events.values()].sort(
          (a, b) =>
            a.time - b.time ||
            a.index - b.index ||
            a.response.localeCompare(b.response),
        ),
      }
    : {};
}
// Rebuild in a fixed order because JSONB object key order differs from local JSON.
export function decodeRuns(data: unknown): Run[] {
  if (!Array.isArray(data)) throw Error("Invalid mock history");
  return data.map((r: Run) => {
    if (
      !natural(r.paper) ||
      !papers[r.paper] ||
      !natural(r.start) ||
      !natural(r.stamp) ||
      r.stamp < r.start ||
      r.stamp > r.start + duration ||
      !natural(r.end) ||
      (r.end !== 0 && r.end !== r.stamp) ||
      !natural(r.index) ||
      !Array.isArray(r.cells) ||
      r.cells.length !== papers[r.paper].length ||
      !r.cells[r.index] ||
      typeof r.summary !== "boolean" ||
      (r.id !== undefined &&
        (typeof r.id !== "string" ||
          !/^([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/.test(
            r.id,
          )))
    )
      throw Error("Invalid mock attempt");
    return {
      id: r.id,
      paper: r.paper,
      start: r.start,
      end: r.end,
      stamp: r.stamp,
      index: r.index,
      summary: r.summary,
      cells: r.cells.map((c) => checkedCell(c, r.stamp)),
      ...corrections(r),
    };
  });
}

function mergeRun(a: Run, b: Run): Run {
  if (a.start !== b.start || a.paper !== b.paper)
    throw Error("Conflicting mock identity");
  // Manual submissions are immutable. A timeout may be recorded by a stale
  // device before an offline device uploads its last pre-deadline answers.
  const locked = (r: Run) => !!r.end && r.end < r.start + duration;
  if (locked(a) || locked(b)) {
    if (!locked(a)) return b;
    if (!locked(b)) return a;
    if (a.end !== b.end) return a.end < b.end ? a : b;
    return JSON.stringify(a.cells) >= JSON.stringify(b.cells) ? a : b;
  }
  const newer =
    a.stamp !== b.stamp
      ? a.stamp > b.stamp
      : a.end !== b.end
        ? a.end > b.end
        : a.index !== b.index
          ? a.index > b.index
          : a.summary;
  return {
    ...(newer ? a : b),
    cells: a.cells.map((x, i) => {
      const y = b.cells[i];
      const answer =
        (x.answered ?? 0) === (y.answered ?? 0)
          ? x.answer >= y.answer
            ? x
            : y
          : (x.answered ?? 0) > (y.answered ?? 0)
            ? x
            : y;
      const flag =
        (x.marked ?? 0) === (y.marked ?? 0)
          ? x.flag || y.flag
          : (x.marked ?? 0) > (y.marked ?? 0)
            ? x.flag
            : y.flag;
      return {
        ...answer,
        seen: x.seen || y.seen,
        flag,
        ms: Math.max(x.ms, y.ms),
        changes: Math.max(x.changes, y.changes),
        marked: Math.max(x.marked ?? 0, y.marked ?? 0),
      };
    }),
  };
}
export function mergeRuns(here: Run[], there: Run[]) {
  const all = new Map<string, Run>();
  for (const r of [...here, ...there]) {
    const id = runId(r),
      prior = all.get(id);
    const merged = prior ? mergeRun(prior, r) : r;
    all.set(
      id,
      prior && merged.end
        ? {
            ...merged,
            ...corrections(merged, [
              ...(prior.corrections ?? []),
              ...(r.corrections ?? []),
            ]),
          }
        : merged,
    );
  }
  return [...all.values()].sort(
    (a, b) =>
      Number(!!a.end) - Number(!!b.end) ||
      b.start - a.start ||
      runId(a).localeCompare(runId(b)),
  );
}
