import { scoped } from "../account.ts";

export const expectedChanged = "gatefold-expected-changed";
export type Submission = {
  id: string;
  response: string;
  time: number;
  uid: string;
};
const prefix = scoped("expected:");
const legacy = "v1:";
const current = "v2:";

function decode(value: unknown): Submission {
  if (!value || typeof value !== "object") throw Error();
  const { id, response, time, uid } = value as Submission;
  if (
    typeof id !== "string" ||
    !/^(CS-\d{4}(-S\d+)?-Q\d+|daily-\d+|mock-\d+-\d+)$/.test(id) ||
    typeof response !== "string" ||
    !Number.isSafeInteger(time) ||
    time < 0 ||
    typeof uid !== "string" ||
    (time === 0 ? uid !== "" : !/^[a-f0-9-]{36}$/i.test(uid))
  )
    throw Error();
  return { id, response, time, uid };
}
// Old clients stored a single response without an attempt ID or timestamp.
// Equal legacy answers coalesce, but distinct answers and new retries survive.
function identity(entry: Submission) {
  return JSON.stringify([entry.id, entry.response, entry.time, entry.uid]);
}
export function mergeExpected(...sources: unknown[]) {
  const unique = new Map<string, Submission>();
  for (const source of sources) {
    if (!Array.isArray(source)) throw Error();
    for (const item of source) {
      const entry = decode(item);
      unique.set(identity(entry), entry);
    }
  }
  return [...unique.values()].sort(
    (a, b) => a.time - b.time || (identity(a) < identity(b) ? -1 : 1),
  );
}
export function readExpected(guest = false) {
  const base = guest ? "gatefold:expected:" : prefix;
  const entries: Submission[] = [];
  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith(base)) continue;
    const suffix = key.slice(base.length);
    const raw = localStorage.getItem(key);
    if (raw === null) continue;
    if (suffix.startsWith(legacy))
      entries.push({
        id: suffix.slice(legacy.length),
        response: raw,
        time: 0,
        uid: "",
      });
    if (suffix.startsWith(current)) entries.push(JSON.parse(raw));
  }
  return mergeExpected(entries);
}
// Append separate keys so a sync running in another tab cannot replace new work.
function append(entry: Submission) {
  localStorage.setItem(
    prefix + current + crypto.randomUUID(),
    JSON.stringify(entry),
  );
}
export function saveExpected(id: string, response: string) {
  append(decode({ id, response, time: Date.now(), uid: crypto.randomUUID() }));
  window.dispatchEvent(new Event(expectedChanged));
}
export function reconcileExpected(remote: unknown) {
  const cloud = mergeExpected(remote);
  const here = readExpected();
  const merged = mergeExpected(here, cloud);
  const known = new Set(here.map(identity));
  if (merged.length > known.size) {
    for (const entry of merged) if (!known.has(identity(entry))) append(entry);
    window.dispatchEvent(new Event(expectedChanged));
  }
  return { merged, dirty: merged.length !== cloud.length };
}
