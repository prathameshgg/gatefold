import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage({
    isMobile: true,
    hasTouch: true,
    viewport: { width: 320, height: 640 },
  });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const base = process.env.URL || "http://localhost:5173/";
  const tap = (selector) => page.locator(selector).tap();
  const fits = async () => {
    await page.locator("main h1").waitFor();
    await page.evaluate(() => document.fonts.ready);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      page.url() + " at " + page.viewportSize().width,
    );
  };
  await page.goto(base);
  await fits();
  if (process.env.OFFLINE) {
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    await page.reload();
  }
  await tap("header .icon");
  await tap(".subject");
  const subjects = await page
    .locator(".choose a")
    .evaluateAll((links) => links.map((a) => a.href));
  assert.equal(subjects.length, 15);
  await tap('.choose a[href="?subject=ga"]');
  await page.getByRole("heading", { name: "General Aptitude" }).waitFor();
  await tap(".hero .primary");
  await page.locator(".option").first().tap();
  await tap("form > .primary");
  await page.locator(".review").waitFor();
  await page.reload();
  await page.locator(".review").waitFor();
  await fits();
  await tap(".bottom .link");
  await page.locator(".review").waitFor({ state: "hidden" });
  await tap(".bottom button:last-child");
  await tap("header .icon");
  await tap('nav a[href="#analytics"]');
  await page.locator(".chart [data-label]").first().waitFor();
  await fits();
  await tap(".themeButton");
  for (const url of subjects) {
    await page.goto(url);
    await fits();
    for (const route of [
      "analytics",
      "chapters",
      "quick",
      "practice",
      "wrong",
      "backup",
      "audit",
    ]) {
      await page.goto(url + "#" + route);
      await page.waitForFunction(
        (title) =>
          document.querySelector("header .crumb b")?.textContent === title,
        {
          analytics: "Analytics",
          chapters: "Chapters",
          quick: "Quick revision",
          practice: "Practice",
          wrong: "Wrong answers",
          backup: "Backup & restore",
          audit: "Question bank",
        }[route],
      );
      await fits();
    }
  }
  for (const [width, height] of [
    [360, 740],
    [390, 844],
    [430, 932],
    [568, 320],
    [844, 390],
    [768, 1024],
    [1024, 768],
  ]) {
    await page.setViewportSize({ width, height });
    if (width <= 980) {
      await tap("header .icon");
      await tap(".subject");
      await page.locator(".choose a").last().scrollIntoViewIfNeeded();
      assert.ok(
        await page
          .locator("aside")
          .evaluate((e) => e.scrollWidth <= e.clientWidth),
      );
      await tap("#close-menu");
    }
    for (const path of [
      "overview",
      "practice",
      "analytics",
      "wrong",
      "chapters",
      "notes/2",
      "backup",
    ]) {
      await page.goto(base + "?subject=coa#" + path);
      await page.waitForTimeout(80);
      await fits();
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    "Mobile navigation, answer persistence and responsive layouts passed",
  );
} finally {
  await browser.close();
}
