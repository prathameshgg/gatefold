import assert from "node:assert/strict";
import { chromium } from "playwright";
import os from "../src/content/os.json" with { type: "json" };
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const p = await browser.newPage({
    serviceWorkers: process.env.OFFLINE ? "allow" : "block",
  });
  p.setDefaultTimeout(8000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const base = process.env.URL || "http://localhost:5173/";
  await p.goto(base);
  await p.locator(".welcome").waitFor();
  if (process.env.OFFLINE) {
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
      timeout: 60000,
    });
    await p.context().setOffline(true);
    await p.reload();
  }
  assert.equal(await p.locator("h1").innerText(), "Welcome to Gatefold");
  assert.equal(await p.locator(".welcome-library a").count(), 15);
  assert.equal(await p.locator(".subject b").innerText(), "All subjects");
  for (const width of [320, 360, 390, 740, 820, 981, 1280]) {
    await p.setViewportSize({ width, height: 800 });
    await p.evaluate(() => document.fonts.ready);
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    );
  }
  await p.getByText("Explore subjects").click();
  await p.getByLabel("Search subjects").fill("operating");
  assert.equal(await p.locator(".welcome-library a").count(), 1);
  await p.locator(".welcome-library a").click();
  await p.getByRole("heading", { name: "Operating Systems" }).waitFor();
  await p.evaluate(
    (id) =>
      localStorage.setItem(
        "gatefold:os",
        JSON.stringify({
          version: 1,
          subject: "os",
          history: [{ id, time: Date.now(), response: "A" }],
          mastered: [],
          positions: { mixed: id },
          lastMode: "mixed",
        }),
      ),
    os.find((q) => q.type === "MCQ").id,
  );
  await p.locator(".brand").click();
  await p.getByText("Welcome back").waitFor();
  await p.locator(".themeButton").click();
  await p.getByText("Continue OS").click();
  await p.locator(".review").waitFor();
  assert.ok(p.url().includes("?subject=os#practice/mixed"));
  await p.goto(base + "?subject=dbms");
  await p
    .getByRole("heading", { name: "Database Management Systems" })
    .waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Welcome, responsive layouts, search, subject navigation and resume passed",
  );
} finally {
  await browser.close();
}
