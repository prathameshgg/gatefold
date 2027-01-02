import { chromium } from "playwright";
import assert from "node:assert/strict";
import archive from "../src/content/expectedArchive.json" with { type: "json" };
import selected from "../src/content/expectedBank.json" with { type: "json" };
import la from "../src/content/la.json" with { type: "json" };
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const ctx = await browser.newContext({
    serviceWorkers: process.env.OFFLINE ? "allow" : "block",
  });
  const p = await ctx.newPage(),
    base = process.env.URL || "http://localhost:4173/";
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e.message);
    console.error(e.message);
  });
  p.setDefaultTimeout(12000);
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      p.url(),
    );
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  await p.goto(base);
  await p.locator('a[href="#expected"]').first().click();
  await p.locator(".xp-topic").first().waitFor();
  assert.equal(await p.locator(".xp-topic").count(), 30);
  await fit();
  if (process.env.OFFLINE) {
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
      timeout: 90000,
    });
    await ctx.setOffline(true);
  }
  await p.locator(".xp-topic").first().click();
  await p.getByText("Start practice").click();
  await p.waitForFunction(
    () => document.querySelector(".xp img")?.naturalWidth > 0,
  );
  assert.ok(p.url().endsWith("CS-2000-Q3"));
  await p.locator(".xp .option").first().click();
  await click("Check answer");
  await p.getByText("Correct", { exact: true }).waitFor();
  await p.setViewportSize({ width: 320, height: 690 });
  await click("High contrast dark mode");
  await fit();
  await p.reload();
  const jump = p.getByLabel("Jump to question");
  assert.match(await jump.locator("option:checked").innerText(), /✓/);
  const q = la.find((q) => selected[q.id] === 1 && q.type === "MCQ");
  await jump.selectOption(q.id);
  await p.waitForURL("**/?subject=la#expected/1/" + q.id);
  await p.locator(".xp .option").nth("ABCD".indexOf(q.answer)).click();
  await click("Check answer");
  await p.locator(".review.pass").waitFor();
  await fit();
  assert.equal(
    await p.evaluate(
      () => JSON.parse(localStorage.getItem("gatefold:la")).history.length,
    ),
    1,
  );
  await click("Retry");
  await click("View solution without scoring");
  await p.locator(".working").waitFor();
  assert.equal(
    await p.evaluate(
      () => JSON.parse(localStorage.getItem("gatefold:la")).history.length,
    ),
    1,
  );
  await jump.selectOption("daily-1");
  await p.getByLabel("Numerical answer").fill("6");
  await click("Check answer");
  await p.locator(".review.pass").waitFor();
  await fit();
  const before = await p.evaluate(() =>
    Object.keys(localStorage).filter((k) => k.includes("mock")),
  );
  await p.goto(base + "#expected/1/mock-1-12");
  await p.locator(".xp .option").last().click();
  await click("Check answer");
  await p.locator(".review.pass").waitFor();
  await fit();
  assert.deepEqual(
    await p.evaluate(() =>
      Object.keys(localStorage).filter(
        (k) => k.includes("mock") && !k.includes("expected"),
      ),
    ),
    before,
  );
  const written = archive.find((q) => q.kind === "descriptive");
  await p.goto(base + "#expected/" + written.group + "/" + written.id);
  await click("Show worked solution");
  await p.locator(".review .xp-why").waitFor();
  await fit();
  await p.goto(base + "#expected");
  await p.locator(".xp-topic").first().waitFor();
  await fit();
  assert.deepEqual(errors, []);
  console.log(
    "Expected 30 passed: index, archive, bank, drills, mock isolation, mobile, offline=" +
      !!process.env.OFFLINE,
  );
} finally {
  await browser.close();
}
