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
async function device(width) {
  const p = await browser.newPage({
    viewport: { width, height: 800 },
    serviceWorkers: "allow",
  });
  p.setDefaultTimeout(8000);
  await p.route("https://*.supabase.co/**", async (route) => {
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
    rows.set(id, body);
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
  await b.context().setOffline(true);
  await b.reload();
  await count(b, 1);
  await b.context().setOffline(false);
  const logout = b.waitForResponse((r) => r.url().includes("/auth/v1/logout"));
  await b.getByText("Sign out", { exact: true }).click();
  assert.ok((await logout).ok());
  await b.getByText("Guest progress", { exact: true }).waitFor();
  await count(b, 0);
  await login(b, "bob");
  await count(b, 0);
  assert.ok(!rows.has("bob"));
  console.log(
    "Guest import, sign-in, cross-device counts, offline reload, sign-out and user isolation passed",
  );
} finally {
  await browser.close();
}
