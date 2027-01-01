import { chromium } from "playwright";
import assert from "node:assert/strict";
import { papers } from "../src/mocks/engine.ts";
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
  p.setDefaultTimeout(8000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  let now = new Date("2027-01-01T08:00Z");
  await p.clock.setFixedTime(now);
  await p.goto(base + "#mocks");
  const button = (name) => p.getByRole("button", { name, exact: true });
  const fit = async () => {
    for (let width of [320, 390, 768, 960, 1320]) {
      await p.setViewportSize({ width, height: 870 });
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        String(width) + " " + p.url(),
      );
    }
  };
  await p.locator(".mock-cards").waitFor();
  if (process.env.OFFLINE) {
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
      timeout: 90000,
    });
    await ctx.setOffline(true);
    await p.reload();
  }
  await fit();
  for (let i = 0; i < 3; i++) {
    await button("Instructions").nth(0).click();
    await button("Start mock " + (i + 1)).click();
    await p.locator(".mock-grid").first().waitFor();
    assert.equal(await p.locator(".mock-grid button").count(), 65);
    const go = async (n) => p.locator(".mock-grid button").nth(n).click();
    await p.locator(".mock-choice").first().click();
    await button("Mark for review & next").click();
    await button("Mark for review & next").click();
    await button("Save & next").click();
    await p.locator(".mock-choice").nth(1).click();
    await fit();
    await p.reload();
    await p.locator(".mock-side").waitFor();
    for (let k = 0; k < 5; k++)
      assert.ok(await p.locator('.mock-grid [data-state="' + k + '"]').count());
    await go(0);
    assert.ok(await p.locator(".mock-choice input").first().isChecked());
    await button("Clear response").click();
    await p.locator(".mock-choice").nth(1).click();
    await button("Remove review mark").click();
    await go(papers[i].findIndex((q) => q.type === "MSQ"));
    await p.locator(".mock-choice").nth(1).click();
    await p.locator(".mock-choice").nth(0).click();
    assert.equal(await p.locator(".mock-choice input:checked").count(), 2);
    await go(papers[i].findIndex((q) => q.type === "NAT"));
    await p.locator(".mock-number input").fill("2.5");
    await button("Previous").click();
    await button("Save & next").click();
    assert.equal(await p.locator(".mock-number input").inputValue(), "2.5");
    await button("Review & submit").click();
    assert.equal(await p.locator(".mock-overview").count(), 65);
    await button("Submit test").click();
    await button("Cancel").click();
    now = new Date(+now + (i === 1 ? 10801000 : 125000));
    await p.clock.setFixedTime(now);
    if (i === 1) await p.reload();
    else {
      await button("Submit test").click();
      await button("Confirm submission").click();
    }
    await p.locator(".mock-score").waitFor();
    assert.equal(
      await p.getByText("Worked solution", { exact: true }).count(),
      65,
    );
    // Check all 65 prompts, options and solutions at phone width, including
    // off-screen questions and diagrams that were skipped during the sitting.
    await p
      .locator("details:has(.mock-prompt)")
      .evaluateAll((ds) => ds.forEach((d) => (d.open = true)));
    await p.setViewportSize({ width: 320, height: 850 });
    await p.evaluate(() => document.fonts.ready);
    assert.equal(await p.locator(".mock-prompt").count(), 65);
    assert.equal(await p.locator(".katex-error").count(), 0);
    assert.equal(
      await p.locator(".exam-figure[aria-label]").count(),
      [3, 5, 7][i],
    );
    assert.deepEqual(
      await p
        .locator(
          "details .exam-inline,.exam-equation,.exam-data,.exam-code pre",
        )
        .evaluateAll((els) =>
          els
            .filter(
              (el) => el.clientWidth && el.scrollWidth > el.clientWidth + 2,
            )
            .map((el) => el.textContent.slice(0, 60)),
        ),
      [],
    );
    await fit();
    await p.locator(".mocks > a").first().click();
    now = new Date(+now + 5000);
    await p.clock.setFixedTime(now);
  }
  await p.getByText(/3 of 3/).waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "All mocks passed, with reload, marks, review, expiry, trends and responsive checks",
  );
} finally {
  await browser.close();
}
