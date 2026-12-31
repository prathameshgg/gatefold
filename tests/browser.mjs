import gaBank from "../src/content/ga.json" with { type: "json" };
import psBank from "../src/content/ps.json" with { type: "json" };
import calcBank from "../src/content/calc.json" with { type: "json" };
import laBank from "../src/content/la.json" with { type: "json" };
import dmBank from "../src/content/dm.json" with { type: "json" };
import cdBank from "../src/content/cd.json" with { type: "json" };
import tocBank from "../src/content/toc.json" with { type: "json" };
import daaBank from "../src/content/daa.json" with { type: "json" };
import dsBank from "../src/content/ds.json" with { type: "json" };
import cBank from "../src/content/c.json" with { type: "json" };
import dl from "../src/content/dl.json" with { type: "json" };
import coa from "../src/content/coa.json" with { type: "json" };
import cn from "../src/content/cn.json" with { type: "json" };
import { chromium } from "playwright";
import assert from "node:assert/strict";
import os from "../src/content/os.json" with { type: "json" };
import bank from "../src/content/dbms.json" with { type: "json" };
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1280, height: 820 } });
  p.setDefaultTimeout(3500);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error")
      errors.push(e.text() + JSON.stringify(e.location()));
  });
  const base = process.env.URL || "http://localhost:5173/";
  const go = async (path) => {
    await p.goto(base + "#" + path);
    await p.waitForTimeout(100);
  };
  const click = async (s) => p.getByText(s, { exact: true }).first().click();
  const shot = async (n) => {
    await p.screenshot({ path: "/tmp/" + n + ".png" });
  };
  const body = () => p.locator("main").innerText();
  const submit = async () => {
    await click("Submit answer");
    await p.locator(".review").waitFor();
  };
  await go("overview");
  if (process.env.OFFLINE) {
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.waitForFunction(() => !!navigator.serviceWorker.controller);
    await p.context().setOffline(true);
    await p.reload();
  }
  await click("Start practice");
  await p.locator("input").first().check();
  await submit();
  assert.match(await body(), /Incorrect · -0.33/);
  await p.reload();
  await p.locator(".review").waitFor();
  assert.match(await body(), /Incorrect · -0.33/);
  await click("Retry");
  await p.locator("input").first().check();
  await submit();
  await go("wrong");
  assert.match(await body(), /Repeated mistake/);
  await click("Retry");
  await p.locator("input").nth(1).check();
  await submit();
  assert.match(await body(), /Correct · \+1/);
  await go("wrong");
  assert.match(await body(), /Latest correct/);
  await click("Mark as mastered");
  await p.reload();
  await p.locator(".mistake").waitFor();
  assert.match(await body(), /Mastered/);
  await go("practice");
  const jump = async (i) => {
    await p.locator("select").selectOption(String(i));
    await p.waitForTimeout(50);
  };
  await jump(bank.findIndex((q) => q.type === "MSQ" && q.answer === "ACD"));
  for (const i of [0, 2, 3]) await p.locator("input").nth(i).check();
  await submit();
  assert.match(await body(), /Correct · \+/);
  await jump(bank.findIndex((q) => q.ranges?.length === 2));
  await p.locator(".number").fill("820");
  await submit();
  assert.match(await body(), /Correct · \+1/);
  await go("analytics");
  assert.match(await body(), /100%/);
  await go("backup");
  const download = p.waitForEvent("download");
  await click("Export progress");
  const path = await (await download).path();
  await p.evaluate(() => localStorage.clear());
  await p.reload();
  await p.locator("#file").waitFor({ state: "attached" });
  p.once("dialog", (d) => d.accept());
  await p.locator("#file").setInputFiles(path);
  await p.getByText(/5 attempts/).waitFor();
  await go("practice");
  await jump(bank.length - 2);
  await shot("paper");
  for (const width of [1920, 1440, 1280, 768, 390]) {
    await p.setViewportSize({ width, height: 844 });
    for (const path of [
      "overview",
      "notes/5",
      "analytics",
      "quick",
      "wrong",
      "chapters/1",
      "audit",
      "practice",
    ]) {
      await go(path);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        width + " " + path,
      );
    }
  }
  for (let i = 0; i < bank.length; i++) {
    await jump(i);
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      bank[i].id,
    );
    assert.equal(
      await p
        .locator("main img")
        .evaluateAll((imgs) => imgs.every((i) => i.naturalWidth > 0)),
      true,
      bank[i].id,
    );
  }
  await p.setViewportSize({ width: 1366, height: 850 });
  await p.locator(".themeButton").click();
  await p.locator(".subject").click();
  await p.locator('a[href="?subject=os"]').click();
  await p.getByText("Operating Systems", { exact: true }).waitFor();
  assert.match(await body(), /0 of 127 attempted/);
  assert.equal(
    await p.locator(".themeButton").getAttribute("aria-pressed"),
    "true",
  );
  await p.waitForTimeout(250);
  await shot("osdark");
  await click("Start practice");
  await p.locator("input").nth(1).check();
  await submit();
  assert.match(await body(), /Incorrect · -0.33/);
  await p.reload();
  await p.locator(".review").waitFor();
  assert.match(await body(), /Incorrect · -0.33/);
  await click("Retry");
  await p.locator("input").first().check();
  await submit();
  assert.match(await body(), /Correct · \+1/);
  await jump(os.findIndex((q) => q.acceptedSets));
  for (const index of [2, 3]) await p.locator("input").nth(index).check();
  await submit();
  assert.match(await body(), /Correct · \+1/);
  await click("Retry");
  for (const index of [0, 2, 3]) await p.locator("input").nth(index).check();
  await submit();
  assert.match(await body(), /Correct · \+1/);
  await jump(os.findIndex((q) => q.id === "os-2019-CS-42"));
  await p.locator(".number").fill("3.8");
  await submit();
  assert.match(await body(), /Correct · \+2/);
  for (const width of [1920, 1440, 1280, 768, 390]) {
    await p.setViewportSize({ width, height: 844 });
    for (const path of [
      "overview",
      "analytics",
      "wrong",
      "audit",
      "quick",
      "chapters/9",
      "practice",
    ]) {
      await p.goto(base + "?subject=os#" + path);
      await p.waitForTimeout(100);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        width + " " + path,
      );
    }
  }
  for (let i = 0; i < os.length; i++) {
    await jump(i);
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      os[i].id,
    );
    await p.waitForFunction(() =>
      [...document.querySelectorAll("main img")].every(
        (img) => img.naturalWidth > 0,
      ),
    );
  }
  await p.setViewportSize({ width: 1366, height: 850 });
  await p.locator(".subject").click();
  await p.locator('a[href="?subject=cn"]').click();
  await p.getByText("Computer Networks", { exact: true }).waitFor();
  assert.match(await body(), /0 of 107 attempted/);
  await shot("cndark");
  await click("Start practice");
  await p.locator("input").nth(3).check();
  await submit();
  await p.reload();
  await p.locator(".review").waitFor();
  assert.match(await body(), /Correct · \+2/);
  await p.setViewportSize({ width: 390, height: 844 });
  for (let i = 0; i < cn.length; i++) {
    await jump(i);
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      cn[i].id,
    );
    await p.waitForFunction(() =>
      [...document.querySelectorAll("main img")].every(
        (img) => img.naturalWidth > 0,
      ),
    );
  }
  for (const path of [
    "overview",
    "quick",
    "audit",
    ...Array.from(
      { length: Math.max(...cn.map((q) => q.chapter)) },
      (_, i) => "chapters/" + (i + 1),
    ),
  ]) {
    await p.goto(base + "?subject=cn#" + path);
    await p.waitForTimeout(100);
    if (path === "overview") assert.match(await body(), /1 of 107 attempted/);
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    );
  }
  for (const [id, title, questions, target, response] of [
    [
      "coa",
      "Computer Organization and Architecture",
      coa,
      "coa-2020-CS-21",
      "13.3",
    ],
    ["dl", "Digital Logic", dl, "dl-2026-CS-2-34", "-60.25"],
    ["c", "C Programming", cBank, "c-2026-CS-1-34", "9"],
    ["ds", "Data Structures", dsBank, "ds-2026-CS-1-33", "11"],
    ["daa", "Algorithms", daaBank, "daa-2026-CS-2-32", "3"],
    ["toc", "Theory of Computation", tocBank, "toc-2026-CS-2-13", "D"],
    ["cd", "Compiler Design", cdBank, "cd-2026-CS-2-35", "13"],
    ["ga", "General Aptitude", gaBank, "ga-2014-CS-1-4", "96"],
    ["ps", "Probability and Statistics", psBank, "ps-2025-CS-1-32", "0.5"],
    ["calc", "Calculus", calcBank, "calc-2026-CS-1-32", "3"],
    ["la", "Linear Algebra", laBank, "la-2026-CS-2-31", "24"],
    ["dm", "Discrete Mathematics", dmBank, "dm-2025-CS-1-30", "195"],
  ]) {
    await p.setViewportSize({ width: 1366, height: 850 });
    await p.locator(".subject").click();
    await p.locator(`a[href="?subject=${id}"]`).click();
    await p.getByText(title, { exact: true }).waitFor();
    assert.match(
      await body(),
      new RegExp("0 of " + questions.length + " attempted"),
    );
    await shot(id + "dark");
    await click("Start practice");
    await jump(questions.findIndex((q) => q.id === target));
    if (id === "toc") await p.locator("input").nth(3).check();
    else await p.locator(".number").fill(response);
    await submit();
    await p.reload();
    await p.locator(".review").waitFor();
    assert.match(await body(), /Correct · \+1/);
    await p.setViewportSize({ width: 390, height: 844 });
    for (let i = 0; i < questions.length; i++) {
      await jump(i);
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        questions[i].id,
      );
      await p.waitForFunction(() =>
        [...document.querySelectorAll("main img")].every(
          (img) => img.naturalWidth > 0,
        ),
      );
    }
    for (const path of [
      "overview",
      "quick",
      "audit",
      ...Array.from(
        { length: Math.max(...questions.map((q) => q.chapter)) },
        (_, i) => "chapters/" + (i + 1),
      ),
    ]) {
      await p.goto(base + "?subject=" + id + "#" + path);
      await p.waitForTimeout(100);
      if (path === "overview")
        assert.match(
          await body(),
          new RegExp("1 of " + questions.length + " attempted"),
        );
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path,
      );
    }
  }
  await go("overview");
  assert.match(await body(), /3 of 124 attempted/);
  await p.locator(".themeButton").click();
  await p.reload();
  await p.locator(".themeButton").waitFor();
  assert.equal(
    await p.locator(".themeButton").getAttribute("aria-pressed"),
    "false",
  );
  assert.deepEqual(errors, []);
  console.log("Browser smoke tests passed");
} finally {
  await browser.close();
}
