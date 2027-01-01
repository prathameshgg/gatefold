// Two independent browser profiles share an in-memory GitHub Contents API.
// No real token, deployment or personal progress is used in this test.
import { chromium } from "playwright";
import assert from "node:assert/strict";
import bank from "../src/content/dbms.json" with { type: "json" };
const base = process.env.URL || "http://localhost:5173/";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const [id, other] = bank.map((q) => q.id);
const remote = { version: 1, subjects: {} };
let planner,
  revision = 0;
let version = 1,
  conflict = false,
  invalid = false,
  privateRepo = true;
const sha = () => String(version).padStart(40, "0");
const auth = "github_pat_" + "mock";
async function api(route) {
  const req = route.request(),
    path = new URL(req.url()).pathname;
  assert.equal(req.headers().authorization, "Bearer " + auth);
  const reply = (json, status = 200) => route.fulfill({ status, json });
  if (path === "/user") return reply({ login: "student" });
  if (path === "/repos/student/gatefold-progress")
    return reply({ owner: { login: "student" }, private: privateRepo });
  if (path === "/repos/student/gatefold-progress/contents/planner.json") {
    const hash = revision ? String(revision).padStart(40, "0") : undefined;
    if (req.method() === "GET")
      return planner
        ? reply({
            type: "file",
            sha: hash,
            encoding: "base64",
            content: btoa(JSON.stringify(planner)),
          })
        : reply({}, 404);
    const body = req.postDataJSON();
    if (body.sha !== hash) return reply({}, 409);
    const raw = atob(body.content);
    assert.ok(!raw.includes(auth));
    planner = JSON.parse(raw);
    revision++;
    return reply({});
  }
  assert.equal(path, "/repos/student/gatefold-progress/contents/progress.json");
  if (req.method() === "GET")
    return reply({
      type: "file",
      sha: sha(),
      encoding: "base64",
      content: btoa(invalid ? "{}" : JSON.stringify(remote)),
    });
  const body = req.postDataJSON();
  if (conflict) {
    conflict = false;
    remote.subjects.dbms.history.push({ id: other, response: "B", time: 505 });
    version++;
  }
  if (body.sha !== sha()) return reply({}, 409);
  const raw = atob(body.content);
  assert.ok(!raw.includes(auth));
  remote.subjects = JSON.parse(raw).subjects;
  version++;
  return reply({});
}
// Mock routes bypass Chromium’s offline setting. Explicitly fail API calls too.
const disconnected = new Set();
async function network(p, offline) {
  if (offline) disconnected.add(p.context());
  else disconnected.delete(p.context());
  await p.context().setOffline(offline);
  if (!offline)
    await p.evaluate(() => window.dispatchEvent(new Event("online")));
}
async function device(mobile, time) {
  const ctx = await browser.newContext({
    isMobile: mobile,
    serviceWorkers: process.env.OFFLINE ? "allow" : "block",
    hasTouch: mobile,
    viewport: mobile
      ? { width: 360, height: 760 }
      : { width: 1366, height: 800 },
  });
  await ctx.route("https://api.github.com/**", (r) =>
    disconnected.has(ctx) ? r.abort("internetdisconnected") : api(r),
  );
  const p = await ctx.newPage();
  p.setDefaultTimeout(10000);
  await p.goto(base + "#backup");
  if (process.env.OFFLINE)
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
      timeout: 60000,
    });
  await p.evaluate(
    (progress) =>
      localStorage.setItem("gatefold:dbms", JSON.stringify(progress)),
    {
      version: 1,
      subject: "dbms",
      history: [{ id, time, response: "A" }],
      positions: { mixed: id },
      lastMode: "mixed",
      mastered: [],
    },
  );
  await p.evaluate(
    (mobile) =>
      mobile
        ? localStorage.setItem("gatefold:planner:date", "2027-02-07")
        : localStorage.setItem("gatefold:planner:pace", "15"),
    mobile,
  );
  await p.reload();
  await p.locator(".sync summary").click();
  await p.locator(".sync input").fill(auth);
  await p.locator(".sync button").click();
  await synced(p);
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    true,
  );
  assert.equal(
    await p.evaluate(
      () =>
        JSON.parse(localStorage.getItem("gatefold:before-sync")).dbms.history
          .length,
    ),
    1,
  );
  return p;
}
const synced = (p) =>
  p
    .locator(".sync strong")
    .filter({ hasText: /^Synced$/ })
    .waitFor();
const history = (p) =>
  p.evaluate(() => JSON.parse(localStorage.getItem("gatefold:dbms")).history);
try {
  const a = await device(false, 100);
  const b = await device(true, 200);
  assert.equal((await history(b)).length, 2);
  await a.getByText("Sync now", { exact: true }).click();
  await a.waitForFunction(
    () =>
      JSON.parse(localStorage.getItem("gatefold:dbms")).history.length === 2,
  );
  await synced(a);
  assert.deepEqual(planner.settings, {
    date: { value: "2027-02-07", time: 0 },
    pace: { value: "15", time: 0 },
  });
  await network(a, true);
  await network(b, true);
  for (const page of [a, b]) {
    await page.evaluate(() => (location.hash = "planner"));
    const inputs = page.locator(".plan-settings select");
    assert.equal(await inputs.first().inputValue(), "2027-02-07");
    assert.equal(await inputs.last().inputValue(), "15");
    if (page === a) await inputs.first().selectOption("CS2");
    else await inputs.last().selectOption("0");
    if (process.env.OFFLINE) await page.reload();
    assert.equal(
      await inputs.first().inputValue(),
      page === a ? "CS2" : "2027-02-07",
    );
    assert.equal(await inputs.last().inputValue(), page === a ? "15" : "0");
    await page.evaluate(() => (location.hash = "practice"));
    await page.locator(".bottom .link").click();
    await page.locator(".option").nth(1).click();
    await page.locator("form > button").click();
    await page.locator(".review").waitFor();
    if (process.env.OFFLINE) await page.reload();
    await page.evaluate(() => (location.hash = "backup"));
    assert.equal((await history(page)).length, 3);
  }
  assert.equal(remote.subjects.dbms.history.length, 2);
  conflict = true;
  await network(a, false);
  await synced(a);
  assert.equal(remote.subjects.dbms.history.length, 4);
  await network(b, false);
  await synced(b);
  assert.equal(remote.subjects.dbms.history.length, 5);
  await a.reload();
  await synced(a);
  assert.deepEqual(await history(a), await history(b));
  assert.equal(planner.settings.date.value, "CS2");
  assert.equal(planner.settings.pace.value, "0");
  for (const page of [a, b]) {
    await page.evaluate(() => (location.hash = "planner"));
    const inputs = page.locator(".plan-settings select");
    assert.equal(await inputs.first().inputValue(), "CS2");
    assert.equal(await inputs.last().inputValue(), "0");
  }
  assert.equal(
    await a.locator(".plan-summary").innerText(),
    await b.locator(".plan-summary").innerText(),
  );
  await b.locator(".plan-settings select").last().selectOption("30");
  await b.evaluate(() => (location.hash = "backup"));
  await b.getByText("Sync now", { exact: true }).click();
  await synced(b);
  await network(a, false);
  await a.waitForFunction(
    () => document.querySelectorAll(".plan-settings select")[1]?.value === "30",
  );
  await a.evaluate(() => (location.hash = "backup"));
  await synced(a);
  assert.equal(revision, 5);
  const old = version;
  for (const mode of ["private", "invalid"]) {
    privateRepo = mode !== "private";
    invalid = mode === "invalid";
    await a.getByText("Sync now", { exact: true }).click();
    await a.getByText("Sync paused", { exact: true }).last().waitFor();
    assert.equal(version, old);
    assert.equal((await history(a)).length, 5);
  }
  await a.getByText("Disconnect this device").click();
  assert.equal(
    await a.evaluate(() => localStorage.getItem("gatefold:private-sync")),
    null,
  );
  assert.equal((await history(a)).length, 5);
  console.log(
    "Two-device planner and progress merge, offline retries, write conflicts, invalid data and disconnect passed",
  );
} finally {
  await browser.close();
}
