import assert from "node:assert/strict";
import { chromium } from "playwright";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const url = process.env.URL || "http://localhost:4173/";
try {
  const ctx = await browser.newContext({
    viewport: { width: 1300, height: 850 },
    deviceScaleFactor: 0.75,
    serviceWorkers: process.env.OFFLINE ? "allow" : "block",
  });
  const p = await ctx.newPage(),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(10000);
  await p.clock.install({ time: new Date("2027-01-02T09:00Z") });
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  const shot = async (name) => {
    if (process.env.SHOTS)
      await p.screenshot({ path: "/tmp/gf-focus/" + name + ".png" });
  };
  await p.goto(url + "?subject=dbms#practice");
  await p.locator(".focus-start").waitFor();
  if (process.env.OFFLINE) {
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
      timeout: 90000,
    });
    await ctx.setOffline(true);
  }
  await p.locator(".option").nth(1).click();
  await click("Start focus");
  assert.ok(await p.locator("#navigation").isHidden());
  assert.ok(await p.locator("header").isVisible());
  assert.ok(await p.locator(".option input").nth(1).isChecked());
  await shot("desktop");
  await p.locator(".scratch summary").click();
  await p.getByLabel("Working notes").fill("Check minimum occupancy");
  await p.keyboard.press("Escape");
  await p.getByText("Focus paused").waitFor();
  await click("Resume");
  await p.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      value: true,
      configurable: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
    delete document.hidden;
  });
  await p.getByText("Focus paused").waitFor();
  await click("Resume");
  await p.reload();
  await click("Resume");
  await p.locator(".scratch summary").click();
  assert.equal(
    await p.getByLabel("Working notes").inputValue(),
    "Check minimum occupancy",
  );
  assert.ok(await p.locator(".option input").nth(1).isChecked());
  await p.setViewportSize({ width: 320, height: 850 });
  await fit();
  await shot("phone");
  await click("Submit answer");
  await click("Next question");
  await p.locator(".scratch summary").click();
  assert.equal(await p.getByLabel("Working notes").inputValue(), "");
  for (let n = 0; n < 2; n++) {
    if (await p.locator(".number").count())
      await p.locator(".number").fill("1");
    else await p.locator(".option").first().click();
    await click("Submit answer");
    if (n === 0) await click("Next question");
  }
  await p.getByText("Focus round complete").waitFor();
  await fit();
  await click("Take a 2-minute break");
  await p.clock.fastForward(121000);
  await p.getByText("Break complete").waitFor();
  await click("Return to practice");
  assert.equal(
    await p.evaluate(
      () => JSON.parse(localStorage.getItem("gatefold:dbms")).history.length,
    ),
    3,
  );
  await p.setViewportSize({ width: 1240, height: 800 });
  await click("Hide sidebar");
  await click("Start focus");
  await click("Exit focus");
  assert.ok(await p.locator("#navigation").isHidden());
  await p.goto(url + "#planner");
  await p.locator(".focus-start a").click();
  await p.locator(".focus-study").waitFor();
  await click("Pause");
  await click("Exit focus");
  assert.ok(await p.locator(".practice .exam").isVisible());
  assert.deepEqual(errors, []);
  console.log(
    "Focus round, draft restoration, scoring, timer, planner and sidebar preference passed",
  );
} finally {
  await browser.close();
}
