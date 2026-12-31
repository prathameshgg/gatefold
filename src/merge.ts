import type { Attempt, Progress } from "./model.ts";

const union = (a: string[], b: string[]) => [...new Set([...a, ...b])].sort();
const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

// Legacy backups have no event IDs. Preserve the larger multiplicity of identical
// attempts across devices, including genuine repeats inside a single backup.
function attempts(a: Attempt[], b: Attempt[]) {
  const events = new Map<string, Attempt>();
  for (const list of [a, b]) {
    const counts = new Map<string, number>();
    for (const event of list) {
      const base = JSON.stringify([
        event.time,
        event.id,
        event.response,
        event.uid,
      ]);
      const count = counts.get(base) ?? 0;
      counts.set(base, count + 1);
      events.set(base + ":" + count, event);
    }
  }
  return [...events]
    .sort(([k, x], [l, y]) => x.time - y.time || compare(k, l))
    .map(([, event]) => event);
}

export function merge(a: Progress, b: Progress): Progress {
  if (a.subject !== b.subject) throw Error("Different subjects");
  const updates: Record<string, number> = {};
  const positions: Record<string, string> = {};
  const mastered: string[] = [];
  const clock = (p: Progress, key: string, exists: boolean) =>
    p.updates?.[key] ?? (exists ? (p.history.at(-1)?.time ?? 1) : 0);
  function pick(key: string, x?: string, y?: string) {
    const left = clock(a, key, !!x),
      right = clock(b, key, !!y);
    updates[key] = Math.max(left, right);
    return left === right
      ? (x ?? "") > (y ?? "")
        ? x
        : y
      : left > right
        ? x
        : y;
  }
  for (const mode of union(
    Object.keys(a.positions),
    Object.keys(b.positions),
  )) {
    positions[mode] = pick("p:" + mode, a.positions[mode], b.positions[mode])!;
  }
  const marks = (p: Progress) => [
    ...p.mastered,
    ...Object.keys(p.updates ?? {})
      .filter((k) => k.startsWith("m:"))
      .map((k) => k.slice(2)),
  ];
  for (const id of union(marks(a), marks(b))) {
    if (
      pick(
        "m:" + id,
        a.mastered.includes(id) ? id : undefined,
        b.mastered.includes(id) ? id : undefined,
      )
    )
      mastered.push(id);
  }
  const lastMode = pick("lastMode", a.lastMode, b.lastMode);
  return {
    version: 1,
    subject: a.subject,
    history: attempts(a.history, b.history),
    positions,
    mastered,
    ...(lastMode ? { lastMode } : {}),
    updates,
  };
}
