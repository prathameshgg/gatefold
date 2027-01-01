import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const url = process.env.URL || "http://localhost:5173/";
try {
  const context = await browser.newContext({
    serviceWorkers: process.env.OFFLINE ? "allow" : "block",
  });
  const page = await context.newPage();
  const errors = [];
  context.on("page", (p) => p.on("pageerror", (e) => errors.push(e.message)));
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(12000);
  await page.goto(url + "#trends");
  const rows = page.locator(".rank-item");
  await rows.first().waitFor();
  assert.equal(await rows.count(), 15);
  assert.match(await rows.first().innerText(), /405/);
  if (process.env.OFFLINE) {
    await page.waitForFunction(
      () => !!navigator.serviceWorker.controller,
      null,
      { timeout: 300000 },
    );
    await context.setOffline(true);
    await page.reload();
    await rows.first().waitFor();
  }
  await page.locator(".trend-study input").uncheck();
  assert.equal(
    await rows.first().locator('[data-unit="marks"]').innerText(),
    "399",
  );
  await page.locator(".trend-study input").check();
  await rows.first().locator("button.rank-line").click();
  const study = page.locator('.rank-links a[href*="audit/"]').first();
  const [tab] = await Promise.all([
    context.waitForEvent("page"),
    study.click(),
  ]);
  await tab.locator("details[open] img").waitFor();
  await tab.close();
  await page.getByRole("button", { name: "Questions", exact: true }).click();
  assert.match(await rows.nth(5).innerText(), /Database Management Systems/);
  await page.getByRole("button", { name: "Chapters", exact: true }).click();
  assert.match(await page.locator(".rank-top p").innerText(), /135/);
  await rows.first().locator("button.rank-line").click();
  await page.getByText("View topics", { exact: false }).click();
  assert.equal(await page.locator("[aria-label=Subject]").inputValue(), "dbms");
  assert.equal(await page.locator("[aria-label=Chapter]").inputValue(), "2");
  await rows.first().locator("button.rank-line").click();
  const link = page.locator(".rank-links a").first();
  const question = await link.innerText();
  const [practice] = await Promise.all([
    context.waitForEvent("page"),
    link.click(),
  ]);
  await practice.locator(".examBody").waitFor();
  assert.ok(
    (await practice.locator(".examBody .split b").first().innerText()).includes(
      question.match(/Q\d+/)[0],
    ),
  );
  await practice.close();
  await page.locator("[aria-label=Subject]").selectOption("");
  await page.locator(".trend-grid button").first().click();
  assert.equal(await page.locator(".trend-clear").count(), 1);
  await page.locator(".trend-clear").click();
  await page.locator("input[type=search]").fill("cache address");
  assert.equal(await rows.count(), 1);
  await page.locator("input[type=search]").fill("");
  await page.locator(".trend-more").click();
  assert.equal(await rows.count(), 263);
  await page.locator(".themeButton").click();
  for (const width of [320, 360, 390, 540, 551, 768, 810, 981, 1440]) {
    await page.setViewportSize({ width, height: 810 });
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    "Rankings, matrix filters, question links and mobile widths passed",
    url,
  );
} finally {
  await browser.close();
}
