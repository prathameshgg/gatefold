import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const ctx = await browser.newContext({
    serviceWorkers: process.env.OFFLINE ? "allow" : "block",
  });
  const p = await ctx.newPage();
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(16000);
  await p.clock.setFixedTime(new Date("2027-01-01T08:00:00Z"));
  await p.goto((process.env.URL || "http://localhost:5173/") + "#revision");
  await p.getByText("Start diagnostic").waitFor();
  if (process.env.OFFLINE) {
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
      timeout: 90000,
    });
    await ctx.setOffline(true);
  }
  await p.evaluate(() => {
    const id = "dbms-2010-CS-18";
    localStorage.setItem(
      "gatefold:dbms",
      JSON.stringify({
        version: 1,
        subject: "dbms",
        history: [1, 2].map((time) => ({ id, time, response: "A" })),
        positions: { mixed: id },
        lastMode: "mixed",
        mastered: [],
      }),
    );
  });
  await p.reload();
  const session = p.locator(".rev-session");
  assert.match(await session.innerText(), /chose A repeatedly/);
  await session.getByText("Review Minimum occupancy", { exact: true }).click();
  assert.match(await session.innerText(), /Five keys allow six children/);
  await p.locator(".themeButton").click();
  for (const width of [320, 360, 420, 768, 981, 1280]) {
    await p.setViewportSize({ width, height: 850 });
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    );
  }
  await session.locator(".primary").click();
  await p.locator(".option").nth(1).click();
  await p.getByText("Submit answer").click();
  await p.locator(".review.pass").waitFor();
  await p.locator(".practice > a.link").click();
  assert.match(
    await session.innerText(),
    /1 of 1 previously missed questions corrected/,
  );
  assert.match(await session.innerText(), /Review 2 Jan/);
  const progress = await p.evaluate(() =>
    JSON.parse(localStorage.getItem("gatefold:dbms")),
  );
  assert.equal(progress.history.length, 3);
  assert.equal(progress.lastMode, "mixed");
  await p.clock.setFixedTime(new Date("2027-01-02T08:00:00Z"));
  await p.reload();
  assert.match(await session.innerText(), /Last correct 1 day/);
  await p.getByLabel("Revision subject").selectOption("os");
  await p.getByText("Start diagnostic").waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Adaptive diagnosis, responsive layout, retry, recovery and next-day review passed",
  );
} finally {
  await browser.close();
}
