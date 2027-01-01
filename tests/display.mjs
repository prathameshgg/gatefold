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
    await click("High contrast dark mode");
    await p.reload();
    await p.locator(".contrast-button[aria-pressed=true]").waitFor();
    assert.equal(
      await p.evaluate(
        () => getComputedStyle(document.documentElement).backgroundColor,
      ),
      "rgb(0, 0, 0)",
    );
    const checkLayout = async () => {
      assert.ok(
        await p.evaluate(
          () =>
            !document.fullscreenElement &&
            document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      assert.ok(await p.locator("header").isVisible());
      assert.ok(await p.locator("#navigation").isHidden());
    };
    await p.locator(".option").nth(1).click();
    if (mobile) {
      await click("Toggle navigation");
      await click("Close menu");
    } else await click("Hide sidebar");
    await checkLayout();
    await click("Next");
    await checkLayout();
    await click("Previous");
    assert.ok(await p.locator(".option input").nth(1).isChecked());
    if (!mobile) {
      await click("Show sidebar");
      assert.ok(await p.locator("#navigation").isVisible());
      await click("Toggle navigation");
      await checkLayout();
      await p.evaluate(() => (location.hash = "planner"));
      await p.locator("main h1").waitFor();
      await p.goto(base + "?subject=dbms#practice/plan/dbms-2010-CS-19");
      await p.reload();
      await p.getByRole("button", { name: "Show sidebar" }).waitFor();
      await checkLayout();
      await p.setViewportSize({ width: 360, height: 800 });
      await click("Toggle navigation");
      await click("Close menu");
      await p.setViewportSize({ width: 1280, height: 800 });
      await p.getByRole("button", { name: "Show sidebar" }).waitFor();
      await checkLayout();
      await p.keyboard.press("Escape");
      await p.goto(base + "#practice/plan/dbms-2010-CS-18,dbms-2010-CS-19");
      await p.locator(".option").nth(1).click();
      assert.ok(await p.locator("#navigation").isVisible());
    }
    await click("Submit answer");
    await p.locator(".review.pass").waitFor();
    await click("High contrast dark mode");
    assert.equal(
      await p.locator(".themeButton").getAttribute("aria-pressed"),
      "true",
    );
    await click("High contrast dark mode");
    await p.evaluate(() => (location.hash = "mocks"));
    await p.getByText("Instructions", { exact: true }).first().click();
    await click("Start mock 1");
    await p.locator(".mock-choice").first().click();
    if (!mobile) {
      await click("Hide palette");
      assert.ok(await p.locator(".mock-side").isHidden());
      assert.ok(await p.getByRole("timer").isVisible());
      assert.ok(
        await p.getByRole("button", { name: "Review & submit" }).isVisible(),
      );
      assert.ok(await p.evaluate(() => !document.fullscreenElement));
      await click("Show palette");
    }
    assert.ok(await p.locator(".mock-side").isVisible());
    assert.ok(await p.locator(".mock-choice input").first().isChecked());
    assert.deepEqual(errors, []);
    await p.close();
  }
  console.log(
    "Sidebar, high contrast, draft, submission and mock timer passed",
  );
} finally {
  await browser.close();
}
