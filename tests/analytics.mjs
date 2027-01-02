import { chromium } from "playwright";
import assert from "node:assert/strict";
import { begin, advance, papers } from "../src/mocks/engine.ts";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const base = process.env.URL || "http://localhost:4173/";
const now = Date.parse("2027-01-02T09:00Z"),
  day = 86400000;
try {
  const ctx = await browser.newContext({
    viewport: { width: 1370, height: 980 },
    deviceScaleFactor: 0.75,
    serviceWorkers: process.env.OFFLINE ? "allow" : "block",
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(10000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.clock.setFixedTime(new Date(now));
  await p.goto(base);
  await p.locator('nav a[href="#analytics"]').click();
  await p.locator(".prep").waitFor();
  assert.equal(
    await p.locator(".prep-totals strong").first().textContent(),
    "—",
  );
  if (process.env.OFFLINE) {
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
      timeout: 90000,
    });
    await ctx.setOffline(true);
  }
  function sit(paper, ago) {
    const start = now - day * ago - 7200000;
    let r = begin(paper, start);
    for (let i = 0; i < 65; i++) {
      const q = papers[paper][i],
        incorrect = i % 4 === 1 || i === 61;
      r = advance(
        r,
        {
          answer: incorrect
            ? q.type === "NAT"
              ? "9999"
              : q.answer === "A"
                ? "B"
                : "A"
            : q.answer,
          ...(i < 64 ? { goto: i + 1 } : { summary: true }),
        },
        start + (i + 1) * 90000,
      );
    }
    return advance(r, { finish: true }, start + 7200000);
  }
  const mocks = [sit(1, 0), sit(0, 9), sit(0, 20)];
  await p.evaluate(
    ({ mocks, now, day }) => {
      localStorage.setItem("gatefold:mock-sittings:v1", JSON.stringify(mocks));
      localStorage.setItem(
        "gatefold:dbms",
        JSON.stringify({
          subject: "dbms",
          version: 1,
          positions: {},
          mastered: [],
          history: [
            { id: "dbms-2010-CS-18", response: "B", time: now - 8 * day },
            { id: "dbms-2010-CS-18", response: "A", time: now },
          ],
        }),
      );
    },
    { mocks, now, day },
  );
  await p.reload();
  await p.locator(".prep-sitting").first().waitFor();
  assert.equal(await p.locator(".prep-sitting").count(), 3);
  assert.equal(await p.locator("a.prep-line").count(), 15);
  assert.match(await p.locator(".prep-totals").innerText(), /131 correct/);
  assert.match(
    await p.locator(".prep-gap").first().innerText(),
    /Both sources/,
  );
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  const shot = async (name) => {
    if (process.env.SHOTS)
      await p.screenshot({ path: "/tmp/gf-analytics/" + name + ".png" });
  };
  await fit();
  await shot("wide");
  await p.getByRole("button", { name: "Period ending 26 Dec" }).click();
  assert.equal(
    await p.locator(".prep-bars [aria-pressed=true]").textContent(),
    "26 Dec",
  );
  await p.locator(".contrast-button").click();
  await p.getByLabel("Trend interval").selectOption("14");
  await p.getByLabel("Rank subjects by").selectOption("mock");
  for (const width of [1024, 768, 390, 320]) {
    await p.setViewportSize({ width, height: 1100 });
    await fit();
  }
  await shot("phone");
  await p.getByLabel("Analytics subject").selectOption("dbms");
  await p.locator(".chart [data-label]").first().waitFor();
  await fit();
  await p.locator(".prep-gap a[href*='mock-']").first().click();
  await p.locator(".mock-prompt").waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "Analytics total, retakes, subject filter, shared weaknesses and revision navigation passed",
  );
} finally {
  await browser.close();
}
