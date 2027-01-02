import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const ctx = await browser.newContext({
    serviceWorkers: process.env.OFFLINE ? "allow" : "block",
    viewport: { width: 1280, height: 850 },
  });
  const p = await ctx.newPage();
  const base = process.env.URL || "http://localhost:4173/";
  p.setDefaultTimeout(18000);
  const errors = [];
  p.on("pageerror", (e) => {
    console.error(e.message);
    errors.push(e.message);
  });
  await p.clock.setFixedTime(new Date("2027-01-02T05:00Z"));
  await p.goto(base + "#planner");
  const card = p.locator(".expected-target");
  await card.waitFor();
  if (process.env.SHOTS)
    await p.screenshot({ path: "/tmp/gf-plan30/planner.jpg" });
  if (process.env.OFFLINE) {
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
      timeout: 90000,
    });
    await ctx.setOffline(true);
  }
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  assert.match(await card.innerText(), /0 \/ 118 new/);
  const dates = card.locator("select");
  assert.equal(await dates.locator("option").count(), 15);
  await dates.selectOption("14");
  await card.getByText("Mock spoilers.", { exact: true }).waitFor();
  await p.setViewportSize({ width: 320, height: 730 });
  await fit();
  await dates.selectOption("0");
  await card.locator(".primary").click();
  await p.locator(".xp").waitFor();
  assert.equal(
    await p.getByLabel("Jump to question").locator("option").count(),
    12,
  );
  await fit();
  await p.goto(base + "#expected/1/daily-1");
  await p.getByLabel("Numerical answer").fill("5");
  await p.getByText("Check answer", { exact: true }).click();
  await p.locator(".review.fail").waitFor();
  await p.goto(base + "#planner");
  await p.reload();
  await card.waitFor();
  assert.match(await card.innerText(), /1 \/ 118 new/);
  assert.match(
    await card.locator(".target-links a").first().innerText(),
    /Linear algebra/,
  );
  await p.goto(base + "#analytics");
  const stats = p.locator(".ea");
  await stats.waitFor();
  assert.match(await stats.innerText(), /1 \/ 118/);
  assert.equal(await stats.locator(".ea-days button").count(), 15);
  await stats.getByText("Show all 30 topics").click();
  assert.equal(await stats.locator(".ea-row").count(), 30);
  await p.getByLabel("Expected 30 topic order").selectOption("weak");
  assert.equal(await stats.locator(".ea-row").count(), 1);
  assert.match(await stats.locator(".ea-row").innerText(), /Linear algebra/);
  await fit();
  await stats.locator(".ea-row").click();
  await p.getByLabel("Numerical answer").waitFor();
  assert.match(p.url(), /revision\/daily-1\/daily-1/);
  await p.goto(base + "#revision");
  await card.waitFor();
  await fit();
  assert.match(await card.innerText(), /1 to retry/);
  await card.locator(".primary").click();
  await p.getByLabel("Numerical answer").fill("6");
  await p.getByText("Check answer", { exact: true }).click();
  await p.locator(".review.pass").waitFor();
  await p.getByText("Finish set", { exact: true }).click();
  await card.waitFor();
  assert.match(await card.innerText(), /0 to retry/);
  await p.clock.setFixedTime(new Date("2027-01-03T05:00Z"));
  await p.goto(base + "#planner");
  await p.reload();
  await card.getByText("Review 1 due").waitFor();
  await card.locator(".secondary").click();
  await p.getByLabel("Numerical answer").waitFor();
  assert.match(p.url(), /planner\/daily-1\/daily-1/);
  await p.goto(base + "#analytics");
  await stats.waitFor();
  assert.match(await stats.innerText(), /Behind pace/);
  assert.match(await stats.innerText(), /100% · 1 \/ 1 correct/);
  await stats.locator(".ea-days button").first().click();
  assert.match(await stats.locator(".ea-detail").innerText(), /1 \/ 118 new/);
  await fit();
  assert.deepEqual(errors, []);
  console.log(
    "Jan 2–16 coverage, target navigation, topic analytics, mobile layout, retries and next-day recall passed. Offline=" +
      !!process.env.OFFLINE,
  );
} finally {
  await browser.close();
}
