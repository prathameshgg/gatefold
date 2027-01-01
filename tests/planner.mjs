import { chromium } from "playwright";
import assert from "node:assert/strict";
const base = process.env.URL || "http://localhost:5173/";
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
  await p.clock.setFixedTime(new Date("2027-01-01T08:00:00Z"));
  await p.goto(base + "#planner");
  const summary = p.locator(".plan-summary");
  await summary.waitFor();
  if (process.env.OFFLINE) {
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
      timeout: 300000,
    });
    await ctx.setOffline(true);
    await p.reload();
    await summary.waitFor();
  }
  assert.match(await summary.innerText(), /36\b/);
  const session = p.locator(".plan-settings select").first();
  await session.selectOption("2027-02-07");
  assert.match(await summary.innerText(), /37\b/);
  await p.locator(".plan-settings select").last().selectOption("5");
  await p.getByLabel("Next week").click();
  assert.equal(
    await p.locator(".plan-days button").first().getAttribute("aria-pressed"),
    "true",
  );
  await p.getByRole("button", { name: "Today", exact: true }).click();
  await p.locator(".themeButton").click();
  for (const width of [320, 360, 390, 430, 768, 980, 1024, 1440]) {
    await p.setViewportSize({ width, height: 840 });
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      String(width),
    );
  }
  const first = p.locator(".plan-go a:last-child").first();
  const href = await first.getAttribute("href");
  const subject = new URL(href, base).searchParams.get("subject");
  const ids = href.split("/").at(-1).split(",");
  await first.click();
  await p.locator("fieldset").waitFor();
  assert.equal(await p.locator("select option").count(), ids.length);
  for (let i = 0; i < ids.length; i++) {
    const nat = p.locator(".number");
    if (await nat.count()) await nat.fill("1");
    else await p.locator(".option").first().click();
    await p.locator("form > button").click();
    await p.locator(".review").waitFor();
    await p.locator(".bottom button:last-child").click();
  }
  await summary.waitFor();
  const saved = await p.evaluate(
    (s) => JSON.parse(localStorage.getItem("gatefold:" + s)),
    subject,
  );
  assert.equal(saved.history.length, ids.length);
  assert.deepEqual(saved.positions, {});
  assert.equal(await session.inputValue(), "2027-02-07");
  assert.equal(
    await p.locator(".plan-summary strong").nth(1).innerText(),
    ids.length + " / 5",
  );
  await p.reload();
  await summary.waitFor();
  assert.equal(
    await p.locator(".plan-summary strong").nth(1).innerText(),
    ids.length + " / 5",
  );
  const other = await ctx.newPage();
  await other.goto(base + "#planner");
  await other.evaluate(() =>
    localStorage.setItem(
      "gatefold:dbms",
      JSON.stringify({
        version: 1,
        subject: "dbms",
        history: [
          {
            id: "dbms-2010-CS-18",
            response: "B",
            time: Date.parse("2027-01-01T07:00:00Z"),
          },
        ],
        positions: {},
        mastered: [],
      }),
    ),
  );
  await p.waitForFunction(
    (n) =>
      document
        .querySelectorAll(".plan-summary strong")[1]
        .textContent.includes(n + " / 5"),
    ids.length + 1,
  );
  await other.evaluate(() => {
    const key = "gatefold:dbms";
    const progress = JSON.parse(localStorage.getItem(key));
    progress.history = [
      {
        id: "dbms-2010-CS-18",
        response: "A",
        time: Date.parse("2026-12-31T07:00:00Z"),
      },
      {
        id: "dbms-2010-CS-19",
        response: "C",
        time: Date.parse("2026-12-31T07:00:00Z"),
      },
    ];
    localStorage.setItem(key, JSON.stringify(progress));
  });
  await p.locator(".plan-settings select").last().selectOption("10");
  await p.getByText("Review the mistake").first().waitFor();
  const counts = await p.locator(".plan-mix strong").allTextContents();
  assert.deepEqual(counts.slice(0, 2), ["1", "1"]);
  assert.equal(
    counts.map(Number).reduce((a, b) => a + b),
    10 - ids.length,
  );
  await p.setViewportSize({ width: 320, height: 800 });
  assert.ok(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  );
  await p.getByText("Review the mistake").first().click();
  await p.locator(".rev-evidence").waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Planner passed session, navigation, daily set, scoring, refresh, cross-tab and width checks",
    base,
  );
} finally {
  await browser.close();
}
