import assert from "node:assert/strict";
import { chromium } from "playwright";
const base = process.env.URL || "http://localhost:5173/";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  for (const mobile of [false, true]) {
    const p = await browser.newPage({
      viewport: { width: mobile ? 320 : 1280, height: 800 },
      serviceWorkers: process.env.OFFLINE ? "allow" : "block",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    if (mobile)
      await p.addInitScript(() =>
        Object.defineProperty(document, "fullscreenEnabled", { value: false }),
      );
    await p.goto(base + "#practice/plan/dbms-2010-CS-18,dbms-2010-CS-19");
    if (process.env.OFFLINE) {
      await p.waitForFunction(
        () => !!navigator.serviceWorker.controller,
        null,
        { timeout: 90000 },
      );
      await p.context().setOffline(true);
      await p.reload();
    }
    const click = (name) =>
      p.getByRole("button", { name, exact: true }).click();
    const active = async () => {
      await p.waitForFunction(() =>
        document.body.classList.contains("solving"),
      );
      assert.ok(await p.locator("#navigation").isHidden());
      assert.ok(await p.locator("header").isHidden());
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    };
    const normal = async () => {
      await p.waitForFunction(
        () =>
          !document.fullscreenElement &&
          !document.body.classList.contains("solving"),
      );
      assert.ok(await p.locator("header").isVisible());
      if (!mobile) assert.ok(await p.locator("#navigation").isVisible());
    };
    await p.locator(".option").nth(1).click();
    await click("Full screen");
    await active();
    if (!mobile) await p.waitForFunction(() => !!document.fullscreenElement);
    await click("Next");
    await active();
    await click("Previous");
    assert.ok(await p.locator(".option input").nth(1).isChecked());
    if (mobile) await p.keyboard.press("Escape");
    else await p.evaluate(() => document.exitFullscreen());
    await normal();
    assert.ok(await p.locator(".option input").nth(1).isChecked());
    await click("Full screen");
    await active();
    await click("Submit answer");
    await p.locator(".review.pass").waitFor();
    await p.locator(".practice > a.link").click();
    await normal();
    await p.evaluate(() => (location.hash = "practice"));
    await click("Full screen");
    await active();
    await click("Exit full screen");
    await normal();
    await p.evaluate(() => (location.hash = "mocks"));
    await p.getByText("Instructions", { exact: true }).first().click();
    await click("Start mock 1");
    await p.locator(".mock-choice").first().click();
    await click("Full screen");
    await active();
    assert.ok(await p.locator(".mock-side").isHidden());
    assert.ok(await p.getByRole("timer").isVisible());
    await click("Exit full screen");
    await p.waitForFunction(
      () =>
        !document.fullscreenElement &&
        !document.body.classList.contains("solving"),
    );
    assert.ok(await p.locator(".mock-side").isVisible());
    assert.ok(await p.locator(".mock-choice input").first().isChecked());
    assert.deepEqual(errors, []);
    await p.close();
  }
  console.log(
    "Native and fallback full screen, draft, submission, exit and mock timer passed",
  );
} finally {
  await browser.close();
}
