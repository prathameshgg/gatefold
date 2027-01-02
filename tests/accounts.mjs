import { begin, advance } from "../src/mocks/engine.ts";
// Local integration fixture. No user credentials or live Supabase calls.
import assert from "node:assert/strict";
import { chromium } from "playwright";
const base = process.env.URL || "http://localhost:4173/";
assert.equal(new URL(base).hostname, "localhost");
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const rows = new Map();
let conflict = false;
const offline = new Set();
async function device(width) {
  const p = await browser.newPage({
    viewport: { width, height: 800 },
    serviceWorkers: "allow",
  });
  p.setDefaultTimeout(8000);
  await p.route("https://*.supabase.co/**", async (route) => {
    if (offline.has(p)) return route.abort("internetdisconnected");
    const req = route.request(),
      url = new URL(req.url());
    const send = (json, status = 200) => route.fulfill({ json, status });
    if (url.pathname === "/auth/v1/token") {
      const { email } = req.postDataJSON(),
        id = email.split("@")[0];
      return send({
        access_token: "fixture-" + id,
        refresh_token: "test",
        token_type: "bearer",
        expires_in: 3600,
        user: { id, email },
      });
    }
    if (url.pathname === "/auth/v1/logout") return send({});
    assert.equal(url.pathname, "/rest/v1/gatefold_progress");
    const id = req.headers().authorization.replace("Bearer fixture-", "");
    const row = rows.get(id);
    if (req.method() === "GET") {
      assert.equal(url.searchParams.get("user_id"), "eq." + id);
      return send(row ? [row] : []);
    }
    const body = req.postDataJSON();
    assert.equal(body.user_id, id);
    if (row)
      assert.equal(url.searchParams.get("revision"), "eq." + row.revision);
    if (conflict) {
      conflict = false;
      row.revision++;
      row.mocks.push(advance(begin(2, 4000), { finish: true }, 6500));
      return send([]);
    }
    rows.set(id, { expected: [], mocks: [], ...row, ...body });
    return send([{ revision: body.revision }]);
  });
  await p.goto(base + "#backup");
  await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
    timeout: 60000,
  });
  return p;
}
async function login(p, id) {
  await p.locator(".account input[name=username]").fill(id);
  await p.locator(".account input[name=password]").fill("test-password");
  await p.locator(".account .primary").click();
  await p.locator(".account h2", { hasText: id }).waitFor();
  await p.locator(".account strong", { hasText: "Synced" }).waitFor();
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
}
const count = async (p, n) =>
  p.locator(".account strong", { hasText: n + " solved" }).waitFor();
try {
  const a = await device(1280);
  await a.goto(base + "#practice/plan/dbms-2010-CS-18");
  await a.locator(".option").nth(1).click();
  await a.getByText("Submit answer", { exact: true }).click();
  await a.locator(".review.pass").waitFor();
  await a.goto(base + "#backup");
  await count(a, 1);
  await a.evaluate(() => localStorage.setItem("gatefold:planner:pace", "15"));
  const legacy = advance(
    advance(begin(1, 1000), { answer: "A" }, 2000),
    { finish: true },
    3000,
  );
  await a.evaluate(
    (r) =>
      localStorage.setItem("gatefold:mock-sittings:v1", JSON.stringify([r])),
    legacy,
  );
  await a.evaluate(() => {
    localStorage.setItem("gatefold:expected:v1:CS-2000-Q3", "B");
    localStorage.setItem("gatefold:user:alice:expected:v1:CS-2000-Q3", "A");
  });
  await login(a, "alice");
  await count(a, 0);
  a.on("dialog", (d) => d.accept());
  await a.getByText("Import guest progress").click();
  await count(a, 1);
  await a.getByText("Sync now", { exact: true }).click();
  await a.locator(".account strong", { hasText: "Synced" }).waitFor();
  assert.equal(rows.get("alice").progress.subjects.dbms.history.length, 1);
  const b = await device(320);
  await login(b, "alice");
  await count(b, 1);
  assert.equal(
    await b.evaluate(
      () =>
        JSON.parse(localStorage.getItem("gatefold:user:alice:planner:v1:pace"))
          .value,
    ),
    "15",
  );
  const button = (p, name) =>
    p.getByRole("button", { name, exact: true }).first();
  const synced = (p) =>
    p.locator(".mock-sync small", { hasText: "Synced" }).waitFor();
  const online = (p) =>
    p.locator(".saved[aria-label=Synced]").waitFor({ state: "attached" });
  assert.equal(rows.get("alice").expected.length, 2);
  await b.goto(base + "#expected/1/CS-2000-Q3");
  await b.getByText("Saved responses (2)").waitFor();
  offline.add(b);
  await b.context().setOffline(true);
  await b.goto(base + "#expected/1/daily-1");
  await b.getByLabel("Numerical answer").fill("6");
  await button(b, "Check answer").click();
  await b.reload();
  await b.getByText("Saved responses (1)").waitFor();
  await b.goto(base + "#expected/1/mock-1-12");
  await b.locator(".xp .option").last().click();
  await button(b, "Check answer").click();
  await a.goto(base + "#expected/1/daily-1");
  await a.getByLabel("Numerical answer").fill("5");
  await button(a, "Check answer").click();
  await online(a);
  assert.equal(rows.get("alice").expected.length, 3);
  offline.delete(b);
  await b.context().setOffline(false);
  await b.evaluate(() => window.dispatchEvent(new Event("online")));
  await online(b);
  assert.equal(rows.get("alice").expected.length, 5);
  assert.equal(rows.get("alice").mocks.length, 1);
  await a.evaluate(() => window.dispatchEvent(new Event("online")));
  await a.getByText("Saved responses (2)").click();
  assert.deepEqual(
    (await a.locator(".xp details .xp-why div").allTextContents()).sort(),
    ["5", "6"],
  );
  assert.equal(
    await a.evaluate(() =>
      localStorage.getItem("gatefold:expected:v1:CS-2000-Q3"),
    ),
    "B",
  );
  await a.goto(base + "#mocks");
  await a.getByText("All attempts").waitFor();
  await button(a, "Instructions").click();
  await button(a, "Start mock 1").click();
  await a.locator(".mock-choice").first().click();
  await button(a, "Mark for review & next").click();
  await synced(a);
  await b.goto(base + "#mocks");
  await b.locator(".mock-choice").first().waitFor();
  await button(b, "Previous").click();
  assert.ok(await b.locator(".mock-choice input").first().isChecked());
  await button(b, "Remove review mark").waitFor();
  offline.add(b);
  await b.context().setOffline(true);
  await button(b, "Save & next").click();
  await b.locator(".mock-choice").first().click();
  await b.reload();
  assert.ok(await b.locator(".mock-choice input").first().isChecked());
  await button(b, "Review & submit").click();
  await button(b, "Submit test").click();
  await button(b, "Confirm submission").click();
  const score = await b.locator(".mock-score").textContent();
  conflict = true;
  offline.delete(b);
  await b.context().setOffline(false);
  await b.evaluate(() => window.dispatchEvent(new Event("online")));
  await synced(b);
  assert.equal(conflict, false);
  await button(a, "Sync now").click();
  await a.locator(".mock-score").waitFor();
  assert.equal(await a.locator(".mock-score").textContent(), score);
  assert.equal(
    await a.getByText("Worked solution", { exact: true }).count(),
    65,
  );
  assert.equal(rows.get("alice").mocks.length, 3);
  assert.equal(rows.get("alice").progress.subjects.dbms.history.length, 1);
  await a.goto(base + "#revision");
  await a.locator('a[href="#revision/mock-1-2"]').click();
  await a.locator(".option").nth(1).click();
  await button(a, "Submit answer").click();
  await a.locator(".review.pass").waitFor();
  await a.goto(base + "#backup");
  await button(a, "Sync now").click();
  await a.locator(".account strong", { hasText: "Synced" }).waitFor();
  await b.goto(base + "#backup");
  await button(b, "Sync now").click();
  await b.locator(".account strong", { hasText: "Synced" }).waitFor();
  await b.goto(base + "#revision");
  await b
    .locator('a[href="#revision/mock-1-2"]', { hasText: "Next review" })
    .waitFor();
  await b.goto(base + "#backup");
  await count(b, 1);
  const logout = b.waitForResponse((r) => r.url().includes("/auth/v1/logout"));
  await b.getByText("Sign out", { exact: true }).click();
  assert.ok((await logout).ok());
  await b.getByText("Guest progress", { exact: true }).waitFor();
  await count(b, 0);
  await login(b, "bob");
  await count(b, 0);
  assert.ok(!rows.has("bob"));
  await b.goto(base + "#expected/1/daily-1");
  await b.getByLabel("Numerical answer").waitFor();
  assert.equal(await b.getByText(/Saved responses/).count(), 0);
  assert.equal(rows.get("alice").expected.length, 5);
  await b.goto(base + "#mocks");
  await synced(b);
  assert.equal(await b.getByText("All attempts").count(), 0);
  console.log(
    "Mock handoff, offline submission, concurrent retake, reports, guest import and user isolation passed",
  );
} finally {
  await browser.close();
}
