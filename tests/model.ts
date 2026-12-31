import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  correct,
  score,
  stats,
  restore,
  valid,
  type Question,
} from "../src/model.ts";
import katex from "katex";
const bank: Question[] = JSON.parse(
  readFileSync("src/content/dbms.json", "utf8"),
);
const os: Question[] = JSON.parse(readFileSync("src/content/os.json", "utf8"));
const cn: Question[] = JSON.parse(readFileSync("src/content/cn.json", "utf8"));
const coa: Question[] = JSON.parse(
  readFileSync("src/content/coa.json", "utf8"),
);
const dl: Question[] = JSON.parse(readFileSync("src/content/dl.json", "utf8"));
const cBank: Question[] = JSON.parse(
  readFileSync("src/content/c.json", "utf8"),
);
const dsBank: Question[] = JSON.parse(
  readFileSync("src/content/ds.json", "utf8"),
);
const daaBank: Question[] = JSON.parse(
  readFileSync("src/content/daa.json", "utf8"),
);
const tocBank: Question[] = JSON.parse(
  readFileSync("src/content/toc.json", "utf8"),
);
const cdBank: Question[] = JSON.parse(
  readFileSync("src/content/cd.json", "utf8"),
);
const gaBank: Question[] = JSON.parse(
  readFileSync("src/content/ga.json", "utf8"),
);
const psBank: Question[] = JSON.parse(
  readFileSync("src/content/ps.json", "utf8"),
);
const calcBank: Question[] = JSON.parse(
  readFileSync("src/content/calc.json", "utf8"),
);
const laBank: Question[] = JSON.parse(
  readFileSync("src/content/la.json", "utf8"),
);
const dmBank: Question[] = JSON.parse(
  readFileSync("src/content/dm.json", "utf8"),
);
const dbms = bank;
for (const [subject, bank, limit] of [
  ["DBMS", dbms, 8],
  ["OS", os, 9],
  ["CN", cn, 9],
  ["COA", coa, 9],
  ["DL", dl, 9],
  ["C", cBank, 8],
  ["DS", dsBank, 8],
  ["DAA", daaBank, 10],
  ["TOC", tocBank, 10],
  ["CD", cdBank, 10],
  ["GA", gaBank, 11],
  ["PS", psBank, 9],
  ["CALC", calcBank, 6],
  ["LA", laBank, 7],
  ["DM", dmBank, 12],
] as const)
  test(
    subject + " papers, options, local media, markup and identifiers",
    () => {
      assert.equal(new Set(bank.map((q) => q.id)).size, bank.length);
      assert.equal(new Set(bank.map((q) => q.year)).size, 17);
      for (const [i, q] of bank.entries()) {
        assert.ok(q.year >= (bank[i - 1]?.year ?? 2010) && q.year <= 2026);
        assert.ok(
          q.chapter >= 1 &&
            q.chapter <= limit &&
            q.text &&
            q.why &&
            q.reference &&
            q.source,
        );
        assert.ok([1, 2].includes(q.marks));
        assert.equal(q.options.length, q.type === "NAT" ? 0 : 4);
        assert.ok(
          correct(
            q,
            q.ranges
              ? String(q.ranges[0][0])
              : (q.acceptedSets?.[0] ?? q.answer),
          ),
        );
        if (q.scan) assert.ok(existsSync("public/questions/" + q.scan));
        for (const s of [q.text, ...q.options]) {
          for (const [, file] of s.matchAll(/\[img:(.*?)\]/g))
            assert.ok(existsSync("public/questions/" + file));
          for (const [, formula] of s.matchAll(
            /\[latex\]([\s\S]*?)\[\/latex\]/g,
          ))
            katex.renderToString(formula, { strict: "ignore" });
        }
      }
    },
  );
test("MCQ penalties scale with marks, skips and repeat attempts", () => {
  const q1 = bank[0],
    q2 = bank.find(
      (q) => q.marks === 2 && q.type === "MCQ" && q.answer !== "D",
    )!;
  assert.equal(score(q1, ""), 0);
  assert.equal(score(q1, "A"), -1 / 3);
  assert.equal(score(q2, "D"), -2 / 3);
  const history = [
    { id: q1.id, time: 1, response: "A" },
    { id: q2.id, time: 2, response: "D" },
  ];
  assert.equal(stats(bank, history).net, -1);
  history.push({ id: q2.id, time: 3, response: q2.answer });
  const s = stats(bank, history);
  assert.equal(s.done, 2);
  assert.equal(s.left, bank.length - 2);
  assert.equal(s.accuracy, 50);
  assert.equal(s.earned, 2);
  assert.equal(s.net, 2 - 1 / 3);
});
test("MSQ exact sets, no partial or negative credit", () => {
  const q = bank.find((q) => q.type === "MSQ" && q.answer === "ACD")!;
  for (const answer of ["A", "CD", "ABCD", "B"])
    assert.equal(score(q, answer), 0);
  assert.equal(score(q, "ACD"), q.marks);
  assert.ok(!valid(q, "AA"));
});
test("NAT multiple disjoint official ranges", () => {
  const q = bank.find((q) => q.ranges?.length === 2)!;
  for (const answer of ["205", "819", "819.5", "820"])
    assert.ok(correct(q, answer));
  for (const answer of [
    "",
    "NaN",
    "Infinity",
    "205.1",
    "818.99",
    "820.1",
    "0xCD",
  ])
    assert.equal(score(q, answer), 0);
});
test("backups must match subject, bank and response type", () => {
  const p = {
    subject: "dbms",
    version: 1,
    history: [{ id: bank[0].id, time: 1, response: "B" }],
    positions: { mixed: bank[0].id },
    mastered: [],
  };
  const read = (x: unknown) => restore(JSON.stringify(x), bank, "dbms");
  assert.deepEqual(read(p), p);
  for (const v of [
    null,
    { ...p, subject: "os" },
    { ...p, positions: { mixed: "bad" } },
    { ...p, history: [{ ...p.history[0], response: "AB" }] },
  ])
    assert.throws(() => read(v));
});

test("OS alternative official keys are exact and disjoint", () => {
  const alt = os.find((q) => q.id === "os-2023-CS-27")!;
  for (const value of ["CD", "ACD"]) assert.equal(score(alt, value), 1);
  for (const value of ["A", "BCD", "ABC", "ABCD", "D"])
    assert.equal(score(alt, value), 0);
  const inode = os.find((q) => q.id === "os-2019-CS-42")!;
  for (const value of ["3.7", "3.8", "4", "4.1"])
    assert.equal(score(inode, value), 2);
  assert.equal(score(inode, "3.9"), 0);
});
test("OS includes all CS sessions with separate storage and excludes disputed keys", () => {
  assert.equal(new Set(os.map((q) => q.year + q.paper)).size, 27);
  for (const id of ["os-2015-CS-1-30", "os-2015-CS-2-23"])
    assert.ok(!os.some((q) => q.id === id));
  assert.throws(() =>
    restore(
      JSON.stringify({
        version: 1,
        subject: "os",
        positions: {},
        history: [],
        mastered: [],
      }),
      bank,
      "dbms",
    ),
  );
});
test("CN session coverage and inclusive numerical keys", () => {
  assert.deepEqual(
    new Set(cn.map((q) => q.year + q.paper)),
    new Set(os.map((q) => q.year + q.paper)),
  );
  assert.equal(new Set(cn.map((q) => q.chapter)).size, 9);
  for (const q of cn) {
    assert.equal(Boolean(q.key), q.year >= 2019);
    assert.equal(Boolean(q.scan), q.year >= 2022);
  }
  const aloha = cn.find((q) => q.id === "cn-2021-CS-2-54")!;
  for (const x of ["130", "135", "140"]) assert.ok(correct(aloha, x));
  assert.ok(!correct(aloha, "141"));
});
test("COA sessions, chapters and distinct accepted cache timings", () => {
  assert.deepEqual(
    new Set(coa.map((q) => q.year + q.paper)),
    new Set(os.map((q) => q.year + q.paper)),
  );
  assert.equal(new Set(coa.map((q) => q.chapter)).size, 9);
  assert.equal(
    coa.reduce((sum, q) => sum + q.marks, 0),
    200,
  );
  for (const q of coa) {
    assert.equal(Boolean(q.key), q.year >= 2019);
    assert.equal(Boolean(q.scan), q.year >= 2022);
    assert.notEqual(q.id, "coa-2014-CS-1-44");
  }
  const cache = coa.find((q) => q.id === "coa-2020-CS-21")!;
  assert.ok(correct(cache, "13.3"));
  assert.ok(correct(cache, "13.5"));
  assert.ok(!correct(cache, "13.4"));
});
test("DL sessions, chapters, official ranges and signed answers", () => {
  assert.deepEqual(
    new Set(dl.map((q) => q.year + q.paper)),
    new Set(os.map((q) => q.year + q.paper)),
  );
  assert.equal(new Set(dl.map((q) => q.chapter)).size, 9);
  assert.equal(
    dl.reduce((sum, q) => sum + q.marks, 0),
    159,
  );
  for (const q of dl) {
    assert.equal(Boolean(q.key), q.year >= 2019);
    assert.equal(Boolean(q.scan), q.year >= 2022);
    assert.equal(new Set(q.options).size, q.options.length, q.id);
  }
  const johnson = dl.find((q) => q.id === "dl-2025-CS-1-60")!;
  for (const x of ["7", "8"]) assert.ok(correct(johnson, x));
  assert.ok(!correct(johnson, "9"));
  const negative = dl.find((q) => q.id === "dl-2026-CS-2-34")!;
  assert.ok(correct(negative, "-60.25"));
  assert.ok(!correct(negative, "60.25"));
});
test("C covers all sessions, with key links, code and exact grading", () => {
  assert.deepEqual(
    new Set(cBank.map((q) => q.year + q.paper)),
    new Set(os.map((q) => q.year + q.paper)),
  );
  assert.equal(new Set(cBank.map((q) => q.chapter)).size, 8);
  assert.equal(
    cBank.reduce((n, q) => n + q.marks, 0),
    157,
  );
  for (const q of cBank) {
    assert.equal(Boolean(q.key), q.year >= 2019);
    assert.equal(Boolean(q.scan), q.year >= 2022);
    assert.equal(q.text.split("[code]").length, q.text.split("[/code]").length);
    assert.doesNotMatch(q.text, /<\/?(?:br|pre|code)>|&(?:lt|gt);/);
  }
  const strings = cBank.find((q) => q.id === "c-2024-CS-2-33")!;
  assert.ok(correct(strings, "ABD"));
  assert.ok(!correct(strings, "AB"));
  const recursion = cBank.find((q) => q.id === "c-2026-CS-1-61")!;
  assert.ok(correct(recursion, "65536"));
  assert.ok(!correct(recursion, "65535"));
});
test("DS sessions, chapter coverage, overlaps and answer types", () => {
  assert.deepEqual(
    new Set(dsBank.map((q) => q.year + q.paper)),
    new Set(os.map((q) => q.year + q.paper)),
  );
  assert.equal(new Set(dsBank.map((q) => q.chapter)).size, 8);
  assert.equal(
    dsBank.reduce((n, q) => n + q.marks, 0),
    161,
  );
  assert.equal(
    dsBank.filter((q) => cBank.some((c) => c.id === q.id.replace(/^ds-/, "c-")))
      .length,
    18,
  );
  for (const q of dsBank) {
    assert.ok(q.id.startsWith("ds-"));
    assert.equal(Boolean(q.key), q.year >= 2019);
    assert.equal(Boolean(q.scan), q.year >= 2022);
    assert.equal(q.text.split("[code]").length, q.text.split("[/code]").length);
    assert.doesNotMatch(q.text, /<\/?(?:br|pre|code)>|&(?:lt|gt);/);
  }
  const combo = dsBank.find((q) => q.id === "ds-2026-CS-2-50")!;
  assert.ok(correct(combo, "AB"));
  assert.ok(!correct(combo, "A"));
  assert.equal(score(combo, "A"), 0);
  const empty = dsBank.find((q) => q.id === "ds-2022-CS-62")!;
  assert.ok(correct(empty, "0"));
  assert.ok(!correct(empty, ""));
  const distance = dsBank.find((q) => q.id === "ds-2019-CS-46")!;
  assert.ok(correct(distance, "4.25"));
  assert.ok(!correct(distance, "4.2"));
});
test("Algorithms covers every session and respects key ranges and exclusions", () => {
  assert.deepEqual(
    new Set(daaBank.map((q) => q.year + q.paper)),
    new Set(os.map((q) => q.year + q.paper)),
  );
  assert.equal(new Set(daaBank.map((q) => q.chapter)).size, 10);
  assert.equal(
    daaBank.reduce((n, q) => n + q.marks, 0),
    216,
  );
  assert.equal(
    daaBank.filter((q) =>
      dsBank.some((d) => d.id === q.id.replace(/^daa-/, "ds-")),
    ).length,
    16,
  );
  for (const q of daaBank) {
    assert.ok(q.id.startsWith("daa-"));
    assert.equal(Boolean(q.key), q.year >= 2019);
    assert.equal(Boolean(q.scan), q.year >= 2022);
    assert.equal(q.text.split("[code]").length, q.text.split("[/code]").length);
    assert.doesNotMatch(q.text, /<\/?(?:br|pre|code)>|&(?:lt|gt);/);
    assert.ok(
      !["daa-2012-CS-29", "daa-2012-CS-39", "daa-2015-CS-2-45"].includes(q.id),
    );
  }
  const dfs = daaBank.find((q) => q.id === "daa-2026-CS-1-50")!;
  assert.ok(correct(dfs, "BD"));
  assert.ok(!correct(dfs, "B"));
  const probe = daaBank.find((q) => q.id === "daa-2025-CS-1-65")!;
  for (const answer of ["10", "11"]) assert.ok(correct(probe, answer));
  assert.ok(!correct(probe, "9"));
});
test("TOC session coverage, sources and exclusions", () => {
  assert.deepEqual(
    new Set(tocBank.map((q) => q.year + q.paper)),
    new Set(os.map((q) => q.year + q.paper)),
  );
  assert.equal(new Set(tocBank.map((q) => q.chapter)).size, 10);
  assert.equal(
    tocBank.reduce((n, q) => n + q.marks, 0),
    208,
  );
  for (const q of tocBank) {
    assert.equal(q.id, ["toc", q.year, q.paper, q.no].join("-"));
    assert.equal(!!q.scan, q.year >= 2022);
    assert.equal(!!q.key, q.year >= 2019);
    assert.ok(!["toc-2020-CS-7", "toc-2017-CS-1-39"].includes(q.id));
  }
  const split = tocBank.find((q) => q.id === "toc-2012-CS-25")!;
  assert.equal(split.options[2], "1, 2 and 4");
  assert.equal(score(split, "C"), 1);
});
test("Compiler Design sessions, keys, overlap and numerical tolerance", () => {
  assert.deepEqual(
    new Set(cdBank.map((q) => q.year + q.paper)),
    new Set(os.map((q) => q.year + q.paper)),
  );
  assert.equal(new Set(cdBank.map((q) => q.chapter)).size, 10);
  assert.equal(
    cdBank.reduce((n, q) => n + q.marks, 0),
    154,
  );
  const shared = cdBank.filter((q) =>
    tocBank.some((t) => t.id === q.id.replace(/^cd-/, "toc-")),
  );
  assert.equal(shared.length, 8);
  assert.equal(cdBank.length, 101);
  assert.ok(!cdBank.some((q) => q.id === "cd-2013-CS-42"));
  for (const q of shared)
    assert.equal(
      q.answer,
      tocBank.find((t) => t.id === q.id.replace(/^cd-/, "toc-"))!.answer,
    );
  for (const q of cdBank) {
    assert.equal(q.id, ["cd", q.year, q.paper, q.no].join("-"));
    assert.equal(!!q.scan, q.year >= 2022);
    assert.equal(!!q.key, q.year >= 2019);
  }
  const fraction = cdBank.find((q) => q.id === "cd-2023-CS-60")!;
  for (const n of ["2.374", "2.375", "2.376"])
    assert.equal(score(fraction, n), 2);
  assert.equal(score(fraction, "2.377"), 0);
});
test("Discrete Mathematics sessions, alternative keys, overlap and ranges", () => {
  assert.deepEqual(
    new Set(dmBank.map((q) => q.year + q.paper)),
    new Set(os.map((q) => q.year + q.paper)),
  );
  assert.equal(new Set(dmBank.map((q) => q.chapter)).size, 12);
  assert.equal(
    dmBank.reduce((n, q) => n + q.marks, 0),
    244,
  );
  assert.equal(dmBank.length, 159);
  const shared = dmBank.filter((q) =>
    daaBank.some((t) => t.id === q.id.replace(/^dm-/, "daa-")),
  );
  assert.equal(shared.length, 24);
  for (const q of shared)
    assert.equal(
      q.answer,
      daaBank.find((t) => t.id === q.id.replace(/^dm-/, "daa-"))!.answer,
    );
  for (const q of dmBank) {
    assert.equal(q.id, ["dm", q.year, q.paper, q.no].join("-"));
    assert.equal(!!q.scan, q.year >= 2022);
    assert.equal(!!q.key, q.year >= 2019);
    assert.ok(
      ![
        "dm-2012-CS-38",
        "dm-2013-CS-47",
        "dm-2014-CS-1-3",
        "dm-2015-CS-2-55",
      ].includes(q.id),
    );
  }
  const cycle = dmBank.find((q) => q.id === "dm-2019-CS-12")!;
  for (const n of ["C", "D"]) assert.equal(score(cycle, n), 1);
  assert.equal(score(cycle, "A"), -1 / 3);
  assert.ok(!valid(cycle, "CD"));
  const lattice = dmBank.find((q) => q.id === "dm-2017-CS-2-21")!;
  assert.equal(score(lattice, "0"), 1);
  assert.equal(score(lattice, "1"), 0);
});

test("Linear Algebra paper coverage, overlapping questions and numerical keys", () => {
  assert.equal(new Set(laBank.map((q) => q.year + q.paper)).size, 27);
  assert.equal(new Set(laBank.map((q) => q.chapter)).size, 7);
  const shared = laBank.filter((q) =>
    dmBank.some((d) => d.id === q.id.replace(/^la-/, "dm-")),
  );
  assert.equal(shared.length, 5);
  for (const q of laBank) {
    assert.equal(q.id, ["la", q.year, q.paper, q.no].join("-"));
    assert.equal(Boolean(q.key), q.year >= 2019);
    assert.equal(Boolean(q.scan), q.year >= 2022);
  }
  const trace = laBank.find((q) => q.id === "la-2023-CS-30")!;
  assert.ok(correct(trace, "2") && correct(trace, "4"));
  assert.ok(!correct(trace, "3"));
  const inverse = laBank.find((q) => q.id === "la-2016-CS-2-6")!;
  assert.ok(correct(inverse, "0.125") && !correct(inverse, "0.12"));
});

test("Calculus sessions, source order, numerical ranges and exclusions", () => {
  assert.equal(new Set(calcBank.map((q) => q.year + q.paper)).size, 27);
  assert.equal(new Set(calcBank.map((q) => q.chapter)).size, 6);
  for (const q of calcBank) {
    assert.equal(q.id, ["calc", q.year, q.paper, q.no].join("-"));
    assert.equal(Boolean(q.key), q.year >= 2019);
    assert.equal(Boolean(q.scan), q.year >= 2022);
    assert.notEqual(q.id, "calc-2014-CS-1-47");
  }
  const integral = calcBank.find((q) => q.id === "calc-2011-CS-31")!;
  assert.equal(integral.options[3], "[latex]i[/latex]");
  assert.equal(score(integral, "D"), 2);
  const join = calcBank.find((q) => q.id === "calc-2025-CS-1-31")!;
  for (const x of ["-2.1", "-2", "-1.9"]) assert.ok(correct(join, x));
  for (const x of ["-2.11", "-1.89", "2"]) assert.ok(!correct(join, x));
  const derivative = calcBank.find((q) => q.id === "calc-2026-CS-1-46")!;
  assert.equal(score(derivative, "ACD"), 2);
  assert.equal(score(derivative, "AC"), 0);
});

test("Probability and Statistics sessions, key ranges and shared questions", () => {
  assert.equal(new Set(psBank.map((q) => q.year + q.paper)).size, 27);
  assert.equal(new Set(psBank.map((q) => q.chapter)).size, 9);
  let shared = 0;
  for (const q of psBank) {
    assert.equal(q.id, ["ps", q.year, q.paper, q.no].join("-"));
    assert.equal(Boolean(q.key), q.year >= 2019);
    assert.equal(Boolean(q.scan), q.year >= 2022);
    const other = [...dmBank, ...daaBank, ...cn].find(
      (t) => t.year === q.year && t.paper === q.paper && t.no === q.no,
    );
    if (other) {
      shared++;
      assert.notEqual(q.id, other.id);
      assert.equal(q.answer, other.answer);
    }
  }
  assert.equal(shared, 10);
  const variance = psBank.find((q) => q.id === "ps-2011-CS-18")!;
  assert.equal(variance.options[2], "R ≥ 0");
  assert.equal(score(variance, "C"), 1);
  const cut = psBank.find((q) => q.id === "ps-2025-CS-2-65")!;
  for (const x of ["0.70", "0.74", "0.80"]) assert.equal(score(cut, x), 2);
  for (const x of ["0.69", "0.81"]) assert.ok(!correct(cut, x));
  const event = psBank.find((q) => q.id === "ps-2024-CS-1-27")!;
  assert.equal(score(event, "BC"), 1);
  assert.equal(score(event, "B"), 0);
});

test("GA accounts for all ten slots in every CS session", () => {
  const study: Pick<Question, "id" | "year" | "paper" | "no" | "scan">[] =
    JSON.parse(readFileSync("src/content/gaStudy.json", "utf8"));
  const all = [...gaBank, ...study];
  for (const q of gaBank)
    assert.ok(q.text.replace(/\[img:[^\]]+\]/g, "").trim(), q.id);
  assert.equal(gaBank.length, 266);
  assert.equal(gaBank.filter((q) => q.key).length, 119);
  assert.equal(
    gaBank.reduce((sum, q) => sum + q.marks, 0),
    399,
  );
  assert.equal(new Set(gaBank.map((q) => q.chapter)).size, 11);
  assert.equal(all.length, 270);
  assert.equal(new Set(all.map((q) => q.id)).size, 270);
  for (const q of all) {
    assert.equal(q.id, ["ga", q.year, q.paper, q.no].join("-"));
    assert.ok(q.scan && existsSync("public/questions/" + q.scan));
  }
  for (let year = 2010; year <= 2026; year++) {
    const count = [2014, 2015].includes(year)
      ? 3
      : [2016, 2017, 2021, 2024, 2025, 2026].includes(year)
        ? 2
        : 1;
    for (let i = 1; i <= count; i++) {
      const paper = count === 1 ? "CS" : "CS-" + i;
      assert.deepEqual(
        all
          .filter((q) => q.year === year && q.paper === paper)
          .map((q) => q.no)
          .sort((a, b) => a - b),
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      );
    }
  }
  const multi = gaBank.find((q) => q.id === "ga-2021-CS-1-9")!;
  assert.ok(correct(multi, "C") && correct(multi, "D") && !correct(multi, "A"));
});
