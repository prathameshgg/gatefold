import {
  runId,
  mockKey,
  mocksChanged,
  decodeRuns,
  mergeRuns,
} from "./mocks/history";
import { scoped, account, provider } from "./account.ts";
import { reconcileSettings, localSettings } from "./plannerSettings";
import { subjects } from "./content";
import { restore, type Progress } from "./model";
import { readExpected, reconcileExpected } from "./expected/history";
import { merge } from "./merge";

type Bundle = Record<string, Progress>;
const credential = "gatefold:private-sync";
const snapshot = scoped("before-sync");
const progressKey = (id: string) => scoped(id);
export const changed = "gatefold-synced";
export function connected() {
  try {
    return !!account || !!localStorage.getItem(credential);
  } catch {
    return false;
  }
}
export function original(id: string): Progress | undefined {
  try {
    return JSON.parse(localStorage.getItem(snapshot) ?? "{}")[id];
  } catch {
    return undefined;
  }
}
function local(guest = false): Bundle {
  const result: Bundle = {};
  for (const { id, bank } of subjects) {
    const raw = localStorage.getItem(
      guest ? "gatefold:" + id : progressKey(id),
    );
    if (raw !== null) result[id] = restore(raw, bank, id);
  }
  return result;
}
function decode(text: string): Bundle {
  const file = JSON.parse(text);
  if (
    file?.version !== 1 ||
    !file.subjects ||
    typeof file.subjects !== "object" ||
    Array.isArray(file.subjects)
  )
    throw Error();
  const result: Bundle = {};
  for (const [id, value] of Object.entries(file.subjects)) {
    const subject = subjects.find((s) => s.id === id);
    if (!subject) throw Error();
    result[id] = restore(JSON.stringify(value), subject.bank, id);
  }
  return result;
}
function combine(here: Bundle, there: Bundle) {
  const result: Bundle = {};
  for (const { id } of subjects) {
    const a = here[id],
      b = there[id];
    if (a || b) result[id] = a && b ? merge(a, b) : merge(a ?? b, a ?? b);
  }
  return result;
}
function apply(data: Bundle) {
  for (const [id, p] of Object.entries(data)) {
    const key = progressKey(id),
      raw = JSON.stringify(p);
    if (raw === localStorage.getItem(key)) continue;
    localStorage.setItem(key, raw);
    window.dispatchEvent(new CustomEvent(changed, { detail: p }));
  }
}
class SyncError extends Error {}
function failure(status: number) {
  if (status === 401)
    return new SyncError(
      "Token rejected or expired. Disconnect and connect with a new token.",
    );
  if (status === 403 || status === 429)
    return new SyncError(
      "GitHub denied access or limited requests. Check Contents read and write access.",
    );
  if (status === 404)
    return new SyncError(
      "Check access to your private gatefold-progress repository.",
    );
  return new SyncError(
    "GitHub unavailable. Changes stay on this device until the next sync.",
  );
}
const json = JSON.stringify;
async function exchange(token: string, signal: AbortSignal) {
  const request = (path: string, body?: object) =>
    fetch("https://api.github.com" + path, {
      method: body ? "PUT" : "GET",
      cache: "no-store",
      redirect: "error",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/vnd.github+json",
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? json(body) : undefined,
      signal: AbortSignal.any([signal, AbortSignal.timeout(30000)]),
    });
  async function get(path: string) {
    const res = await request(path);
    if (!res.ok) throw failure(res.status);
    return res.json();
  }
  const { login } = await get("/user");
  if (!/^[a-z0-9-]+$/i.test(login))
    throw new SyncError("Check your GitHub account.");
  const repo = "/repos/" + login + "/gatefold-progress";
  const meta = await get(repo);
  if (meta.private !== true || meta.fork || meta.owner?.login !== login)
    throw new SyncError(
      "Sync requires a private gatefold-progress repository owned by your account.",
    );
  async function syncFile(
    name: string,
    prepare: (raw?: string) => string | undefined,
  ) {
    const path = repo + "/contents/" + name + ".json";
    for (let attempt = 0; attempt < 3; attempt++) {
      if (localStorage.getItem(credential) !== token) return;
      const res = await request(path);
      if (!res.ok && res.status !== 404) throw failure(res.status);
      let raw: string | undefined, sha: string | undefined;
      if (res.ok) {
        let file = await res.json();
        if (file.type !== "file" || !/^[0-9a-f]{40}$/.test(file.sha))
          throw Error();
        sha = file.sha;
        if (file.encoding === "none")
          file = await get(repo + "/git/blobs/" + sha);
        if (file.encoding !== "base64" || !file.content) throw Error();
        raw = atob(file.content);
      }
      // Read localStorage after network waits so in-flight edits join this round.
      signal.throwIfAborted();
      if (localStorage.getItem(credential) !== token) return;
      const content = prepare(raw);
      if (content === undefined) return;
      // All validated identifiers, modes and answer strings are ASCII.
      const write = await request(path, {
        message: "Sync Gatefold " + name,
        content: btoa(content),
        sha,
      });
      if (write.ok) {
        lastWrite = Date.now();
        return;
      }
      if (write.status !== 409 && write.status !== 422)
        throw failure(write.status);
    }
    throw new SyncError(
      "Another device updated Gatefold. Retrying on the next sync.",
    );
  }
  await syncFile("progress", (raw) => {
    const cloud = raw === undefined ? {} : decode(raw);
    const here = local(),
      merged = combine(here, cloud);
    if (localStorage.getItem(snapshot) === null)
      localStorage.setItem(snapshot, json(here));
    apply(merged);
    if (raw !== undefined && json(merged) === json(cloud)) return;

    return json({ version: 1, subjects: merged });
  });
  // Older clients continue to sync progress without overwriting planner choices.
  await syncFile("planner", reconcileSettings);
}

const mockStorage = scoped(mockKey);
export function readMocks(key = mockStorage) {
  return decodeRuns(JSON.parse(localStorage.getItem(key) ?? "[]"));
}
export function recordCorrection(
  source: string,
  index: number,
  response: string,
) {
  const runs = readMocks();
  const run = runs.find((r) => runId(r) === source);
  if (!run?.end) throw Error();
  const time = Math.max(
    Date.now(),
    run.end,
    (run.corrections?.at(-1)?.time ?? 0) + 1,
  );
  (run.corrections ??= []).push({ index, response, time });
  localStorage.setItem(mockStorage, json(decodeRuns(runs)));
  mockEdited();
  window.dispatchEvent(new Event(mocksChanged));
}
function reconcileMocks(remote: unknown) {
  const cloud = decodeRuns(remote);
  const here = readMocks();
  const merged = mergeRuns(here, cloud);
  if (json(here) !== json(merged)) {
    localStorage.setItem(mockStorage, json(merged));
    window.dispatchEvent(new Event(mocksChanged));
  }
  return { merged, dirty: json(merged) !== json(cloud) };
}
export function importGuest() {
  if (!account) throw Error();
  const guest = local(true);
  const merged = combine(local(), guest);
  const settings = localSettings("gatefold:planner:");
  reconcileExpected(readExpected(true));
  reconcileMocks(readMocks("gatefold:" + mockKey));
  reconcileSettings(json({ version: 1, settings }));
  apply(merged);
  edited();
}

async function syncAccount(signal: AbortSignal) {
  if (!provider || !account) throw Error();
  const user = account.id;
  const table = () => provider!.from("gatefold_progress");
  for (let retry = 0; retry < 3; retry++) {
    const { data, error } = await table()
      .select("revision,progress,planner,mocks,expected")
      .eq("user_id", user)
      .abortSignal(signal)
      .maybeSingle();
    if (error)
      throw new SyncError(
        "Could not load this account. Check your connection or sign in again.",
      );
    signal.throwIfAborted();
    const cloud = data ? decode(json(data.progress)) : {};
    const merged = combine(local(), cloud);
    let mocks: ReturnType<typeof reconcileMocks> | undefined;
    try {
      mocks = reconcileMocks(data ? data.mocks : []);
    } catch {
      // Omit the field on PATCH so a damaged cache cannot replace cloud history.
      // Practice and planner sync can still finish independently.
    }
    let expected: ReturnType<typeof reconcileExpected> | undefined;
    try {
      expected = reconcileExpected(data ? data.expected : []);
    } catch {
      // Leave this field untouched if cloud data or the device copy cannot be read.
    }
    function finish() {
      if (!expected)
        throw new SyncError(
          "Expected 30 sync paused. Check device storage and retry. Your existing copies are preserved.",
        );
      if (!mocks)
        throw new SyncError(
          "Mock history could not be read or saved. Check device storage. Practice and planner sync completed.",
        );
    }
    const planner = reconcileSettings(data ? json(data.planner) : undefined);
    apply(merged);
    // JSONB may reorder object keys. Compare decoded, normalized progress.
    if (
      !expected?.dirty &&
      !mocks?.dirty &&
      !planner &&
      json(merged) === json(combine({}, cloud))
    )
      return finish();
    const row = {
      user_id: user,
      ...(expected?.dirty ? { expected: expected.merged } : {}),
      ...(mocks?.dirty ? { mocks: mocks.merged } : {}),
      revision: (data?.revision ?? 0) + 1,
      progress: { version: 1, subjects: merged },
      planner: planner
        ? JSON.parse(planner)
        : (data?.planner ?? { version: 1, settings: {} }),
    };
    const write = data
      ? table().update(row).eq("user_id", user).eq("revision", data.revision)
      : table().insert(row);
    const result = await write.select("revision").abortSignal(signal);
    if (result.error && result.error.code !== "23505")
      throw new SyncError(
        "Could not save to this account. Your device copy will retry.",
      );
    if (result.data?.length) {
      lastWrite = Date.now();
      return finish();
    }
  }
  throw new SyncError("Another device is syncing. Gatefold will retry.");
}
type State = { label: string; detail: string };
let state: State = { label: "Saved locally", detail: "" };
const listeners = new Set<() => void>();
export const status = () => state;
export function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
function show(label: string, detail = "") {
  state = { label, detail };
  for (const cb of listeners) cb();
}
let running: AbortController | undefined;
let timer: number | undefined;
let generation = 0;
let lastWrite = 0;
function schedule(delay: number) {
  clearTimeout(timer);
  timer = window.setTimeout(() => void syncNow(), delay);
}
export function accountEdited() {
  if (!account) return;
  edited();
  schedule(800);
}
export const mockEdited = accountEdited;
export function edited() {
  if (!connected()) return;
  generation++;
  show(
    navigator.onLine ? "Sync pending" : "Offline",
    "Saved on this device. Changes will sync automatically.",
  );
  schedule(Math.max(2500, lastWrite + 30000 - Date.now()));
}
export async function syncNow() {
  if (running || !connected() || !window.isSecureContext) return;
  if (!navigator.onLine) {
    show("Offline", "Saved on this device. Sync resumes when you reconnect.");
    return;
  }
  const token = account ? null : localStorage.getItem(credential);
  const controller = new AbortController(),
    start = generation;
  running = controller;
  show(
    "Syncing…",
    account
      ? "Syncing practice, Expected 30, mocks and planner settings."
      : "Syncing progress and planner settings.",
  );
  try {
    if (account) await syncAccount(controller.signal);
    else if (token) await exchange(token, controller.signal);
    if (controller.signal.aborted) return;
    if (start !== generation) {
      if (account) schedule(800);
      else edited();
    } else
      show(
        "Synced",
        "Last synced at " +
          new Date().toLocaleTimeString() +
          ". Changes sync while Gatefold is open.",
      );
  } catch (e) {
    if (controller.signal.aborted) return;
    show(
      "Sync paused",
      e instanceof SyncError
        ? e.message
        : e instanceof TypeError ||
            (e instanceof DOMException && e.name === "TimeoutError")
          ? "Network unavailable. Your progress stays local and will retry automatically."
          : "Could not validate or store synced data. Check storage space and your backups.",
    );
  } finally {
    if (running === controller) running = undefined;
  }
}
function reset() {
  running?.abort();
  running = undefined;
  clearTimeout(timer);
  lastWrite = 0;
  show("Saved locally");
}
export function disconnect() {
  localStorage.removeItem(credential);
  reset();
}
export function connect(token: string) {
  if (!window.isSecureContext) throw Error("Use HTTPS to connect.");
  if (!/^github_pat_[a-zA-Z0-9_]+$/.test(token))
    throw new Error("Use a fine-grained GitHub token.");
  const here = local();
  if (localStorage.getItem(snapshot) === null)
    localStorage.setItem(snapshot, json(here));
  localStorage.setItem(credential, token);
  reset();
  void syncNow();
}
export function watchSync() {
  const check = () => {
    if (!document.hidden) void syncNow();
  };
  const storage = (e: StorageEvent) => {
    if (e.key === credential || e.key === null) {
      reset();
      check();
    }
  };
  const offline = () => {
    if (connected())
      show(
        "Offline",
        "Practice is saved locally. Sync resumes when you reconnect.",
      );
  };
  const interval = window.setInterval(check, 60000);
  window.addEventListener("storage", storage);
  window.addEventListener("online", check);
  window.addEventListener("offline", offline);
  document.addEventListener("visibilitychange", check);
  check();
  return () => {
    clearInterval(interval);
    window.removeEventListener("storage", storage);
    window.removeEventListener("online", check);
    window.removeEventListener("offline", offline);
    document.removeEventListener("visibilitychange", check);
  };
}
