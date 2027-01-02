import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const ctx = await browser.newContext({
    viewport: { width: 1280, height: 850 },
    serviceWorkers: process.env.OFFLINE ? "allow" : "block",
  });
  const p = await ctx.newPage(),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.setDefaultTimeout(7000);
  const base = process.env.URL || "http://localhost:4173/";
  const fit = async () =>
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  const shot = async (file) => {
    if (process.env.SHOTS)
      await p.screenshot({ path: "/tmp/gf-slide/" + file + ".png" });
  };
  await p.clock.setFixedTime(new Date("2027-01-02T06:30Z"));
  await p.goto(base + "#planner");
  await p.locator(".sprint").waitFor();
  if (process.env.OFFLINE) {
    await p.waitForFunction(() => !!navigator.serviceWorker.controller, null, {
      timeout: 90000,
    });
    await ctx.setOffline(true);
  }
  await p.getByLabel("First subject today").selectOption("os");
  await p.reload();
  await p.locator(".lesson-count").waitFor();
  await shot("plan");
  assert.equal(await p.getByLabel("First subject today").inputValue(), "os");
  await p.locator(".sprint summary").click();
  assert.equal(await p.locator(".lesson-date").count(), 15);
  const ids = (
    await p
      .locator(".lesson-date a")
      .evaluateAll((links) => links.map((a) => a.hash.split("/")[1]))
  ).flatMap((x) => x.split(","));
  assert.equal(ids.length, 1735);
  assert.equal(new Set(ids).size, 1735);
  await p.setViewportSize({ width: 320, height: 780 });
  await fit();
  await p.getByText("Start slides", { exact: true }).click();
  await p.locator(".lesson-notes").waitFor();
  await fit();
  await shot("slide");
  const notes = p.locator(".lesson-notes");
  assert.deepEqual(await notes.locator("div > h3:visible").allTextContents(), [
    "The idea",
    "How to solve it",
  ]);
  await notes.getByText("Full topic notes").click();
  await notes.locator("section").first().waitFor();
  await fit();
  await click("Try PYQs");
  await p.locator("fieldset").waitFor();
  await fit();
  (await p.locator(".number").count())
    ? await p.locator(".number").fill("1")
    : await p.locator(".option").first().click();
  await click("Topic notes");
  await click("Back to PYQ");
  assert.equal(await p.locator(".working").count(), 0);
  await click("Submit answer");
  const working = p.locator(".working");
  await working.waitFor();
  assert.ok((await working.locator("ol li").count()) >= 3);
  assert.match(
    await working.innerText(),
    /From the slides · Process creation & fork/,
  );
  await working.locator(".work-concept summary").click();
  await working.locator(".work-answer").waitFor();
  await fit();
  await p.getByText("Daily schedule", { exact: true }).click();
  assert.match(await p.locator(".lesson-count").innerText(), /1 \/ 116/);
  await p.goto(base + "?subject=ga#lesson/ga-2010-CS-8");
  await click("Try PYQs");
  await p.waitForFunction(
    () => document.querySelector(".lesson img")?.naturalWidth > 0,
  );
  await p.locator(".examBody details > summary").first().click();
  await working.waitFor();
  assert.equal(await working.locator(".work-answer").count(), 0);
  await fit();
  await click("Mark as read");
  await p.getByText("Daily schedule", { exact: true }).click();
  assert.match(await p.locator(".sprint p").first().innerText(), /1 of 4/);
  await p.clock.setFixedTime(new Date("2027-01-17T06:30Z"));
  await p.reload();
  await p.getByText("Open mocks", { exact: true }).first().waitFor();
  assert.deepEqual(errors, []);
  console.log(
    "January planner coverage, notes, scoring, GA reading, mobile layout and mock handoff passed",
  );
} finally {
  await browser.close();
}
