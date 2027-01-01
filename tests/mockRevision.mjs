import { chromium } from "playwright";
import assert from "node:assert/strict";
import { advance, begin, papers } from "../src/mocks/engine.ts";
const b = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1240, height: 900 },
    deviceScaleFactor: 0.7,
    serviceWorkers: process.env.OFFLINE ? "allow" : "block",
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const now = Date.parse("2027-01-01T08:00Z");
  p.setDefaultTimeout(9000);
  await p.clock.setFixedTime(new Date(now));
  await p.goto((process.env.URL || "http://localhost:4173/") + "#planner");
  await p.locator(".plan-settings").waitFor();
  if (process.env.OFFLINE) {
    await p.waitForFunction(
      () => navigator.serviceWorker.controller !== null,
      null,
      { timeout: 60000 },
    );
    await p.context().setOffline(true);
  }
  const run = advance(
    advance(
      advance(begin(1, now - 60000), { goto: 61 }, now - 59000),
      { answer: "9999" },
      now - 58000,
    ),
    { finish: true },
    now - 55000,
  );
  await p.evaluate((r) => {
    localStorage.setItem("gatefold:mock-sittings:v1", JSON.stringify([r]));
    localStorage.setItem("gatefold:planner:pace", "5");
  }, run);
  await p.reload();
  await p.locator(".mock-target").waitFor();
  if (process.env.SHOTS)
    await p.screenshot({ path: "/tmp/gf-revise/desktop.png" });
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  await fit();
  await p.setViewportSize({ width: 320, height: 760 });
  await fit();
  assert.equal(
    (await p.locator(".plan-mix strong").allTextContents()).reduce(
      (a, v) => a + Number(v),
      0,
    ),
    5,
  );
  assert.match(await p.locator(".plan-list").innerText(), /B\+ tree/);
  await p.locator(".mock-target a").click();
  await p.locator(".number").fill(papers[1][61].answer);
  await fit();
  await p.getByText("Submit answer").click();
  await p.locator(".review.pass").waitFor();
  await fit();
  if (process.env.SHOTS)
    await p.screenshot({ path: "/tmp/gf-revise/mobile.png", fullPage: true });
  await p.getByText("Back to planner").click();
  await p.locator(".plan-summary").waitFor();
  assert.equal(await p.locator(".mock-target").count(), 0);
  assert.match(
    await p.locator(".plan-summary strong").nth(1).innerText(),
    /1\s*\/ 5/,
  );
  await p.evaluate(() => (location.hash = "revision"));
  await p.locator(".mock-queue").waitFor();
  await fit();
  assert.match(await p.locator(".mock-queue").innerText(), /Next review 2 Jan/);
  await p.clock.setFixedTime(new Date(now + 86400000));
  await p.reload();
  await p.getByText("Spaced recall", { exact: true }).waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Planner mock retry, offline correction, cap, responsive layouts and next-day recall passed",
  );
} finally {
  await b.close();
}
