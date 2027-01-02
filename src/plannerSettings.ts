import { scoped } from "./account.ts";
import { examDates } from "./planner.ts";

export const choices = [0, 5, 10, 15, 20, 30, 40, 50, 60, 80, 100];
export const plannerChanged = "gatefold-planner-synced";
export const readingIds = [
  "ga-2010-CS-8",
  "ga-2012-CS-5",
  "ga-2015-CS-1-9",
  "ga-2023-CS-2",
] as const;
const fields = ["date", "pace", "priority", ...readingIds] as const;
export type Field = (typeof fields)[number];
type Setting = { value: string; time: number };
type Settings = Partial<Record<Field, Setting>>;
const prefix = scoped("planner:");
const key = (field: Field) => prefix + "v1:" + field;
function valid(field: Field, value: string) {
  if (field === "priority") return /^\d{5}:[a-z]{1,6}$/.test(value);
  if (field !== "date" && field !== "pace") return value === "read";
  return field === "date"
    ? [...examDates, "CS1", "CS2"].includes(value)
    : choices.some((n) => String(n) === value);
}
function checked(field: Field, entry: Setting): Setting {
  if (
    !entry ||
    !valid(field, entry.value) ||
    !Number.isSafeInteger(entry.time) ||
    entry.time < 0
  )
    throw Error("Invalid planner setting");
  return { value: entry.value, time: entry.time };
}
export function parseSettings(raw: string): Settings {
  const data = JSON.parse(raw);
  if (
    data?.version !== 1 ||
    !data.settings ||
    typeof data.settings !== "object" ||
    Array.isArray(data.settings)
  )
    throw Error("Invalid planner file");
  const result: Settings = {};
  for (const field of fields)
    if (field in data.settings)
      result[field] = checked(field, data.settings[field]);
  return result;
}
export function readSetting(
  field: Field,
  source = prefix,
): Setting | undefined {
  const raw = localStorage.getItem(source + "v1:" + field);
  if (raw !== null) return checked(field, JSON.parse(raw));
  // Leave the original browser preferences intact. Defaults have no vote.
  const value = localStorage.getItem(source + field);
  if (value !== null && valid(field, value)) return { value, time: 0 };
}
export function writeSetting(field: Field, value: string) {
  const time = Math.max(Date.now(), (readSetting(field)?.time ?? 0) + 1);
  localStorage.setItem(
    key(field),
    JSON.stringify(checked(field, { value, time })),
  );
}
export function mergeSettings(local: Settings, remote: Settings) {
  const result: Settings = {};
  for (const field of fields) {
    const a = local[field],
      b = remote[field];
    // The committed choice breaks ties, including two undated legacy values.
    if (a || b) result[field] = a && (!b || a.time > b.time) ? a : b;
  }
  return result;
}
export function localSettings(source = prefix): Settings {
  return Object.fromEntries(fields.map((f) => [f, readSetting(f, source)]));
}
export function reconcileSettings(raw?: string) {
  const remote = raw === undefined ? {} : parseSettings(raw);
  const settings = mergeSettings(localSettings(), remote);
  let changed = false;
  for (const field of fields) {
    const entry = settings[field];
    if (!entry) continue;
    const text = JSON.stringify(entry);
    if (localStorage.getItem(key(field)) !== text) {
      localStorage.setItem(key(field), text);
      changed = true;
    }
  }
  if (changed) window.dispatchEvent(new Event(plannerChanged));
  if (JSON.stringify(settings) !== JSON.stringify(remote))
    return JSON.stringify({ version: 1, settings });
}
