# Gatefold

An offline-first, single-user GATE CSE practice app. Select a subject from the sidebar to switch between DBMS, Operating Systems, Computer Networks, Computer Organization and Architecture, Digital Logic, C Programming, Data Structures, Algorithms, Theory of Computation, Compiler Design, Discrete Mathematics, Linear Algebra, Calculus, Probability and Statistics, and General Aptitude. Each has its own progress, mistake history and backup file. The moon/sun button toggles light and dark mode across subjects and stores the preference in this browser. Light is the default.

- [General Aptitude audit](GA-AUDIT.md) covers all 270 slots from 27 CS sessions. The 11 chapters include 266 scored questions for 399 marks. Source coverage includes the four study-only questions with paper excerpts and explanations. Of the scored answers, 119 have official keys and 147 use secondary checks.
- [Probability and Statistics audit](PS-AUDIT.md) covers 58 scored questions worth 92 marks across 27 sessions. Nine chapters follow Section 1. The audit records 28 official key checks, 30 secondary checks and ten questions shared with DM, Algorithms and CN.
- [Calculus audit](CALCULUS-AUDIT.md) covers 34 scored questions worth 43 marks across 27 sessions, including one mixed polynomial question for 2014 CS-2. Six chapters follow Section 1. The audit records 15 official key checks, 19 secondary checks and one ambiguous question excluded from scoring.
- [Linear Algebra audit](LA-AUDIT.md) covers 53 scored questions worth 75 marks across all 27 CS papers from 2010–2026. Seven chapters follow Section 1. The audit records 27 official key checks and 26 secondary checks. The official 2023 Q30 key accepts either 2 or 4.
- [Discrete Mathematics audit](DM-AUDIT.md) covers 159 scored questions worth 244 marks across all 27 CS papers from 2010–2026. Twelve chapters cover the discrete mathematics portion of Section 1. The audit records 70 official key checks, 89 secondary checks and four scoring exclusions.
- [Compiler Design audit](CD-AUDIT.md) covers 101 scored questions worth 154 marks across all 27 CS papers from 2010–2026. Ten chapters follow Section 7. Eight entries overlap with TOC and keep separate progress. The audit records the scoring assumptions and one marks-to-all exclusion.
- [Theory of Computation audit](TOC-AUDIT.md) covers 132 scored questions worth 208 marks across all 27 CS papers from 2010–2026. Ten chapters follow Section 6. The report details the 61 official key checks, 71 secondary checks and two scoring exclusions.
- [Algorithms audit](DAA-AUDIT.md) covers 136 scored questions worth 216 marks across all 27 CS papers in 2010–2026. Ten chapters follow Section 5. Sixteen questions also appear in DS with separate progress.
- [Data Structures audit](DS-AUDIT.md) covers 106 scored questions worth 161 marks across all 27 CS papers in 2010–2026. Eight chapters follow Section 4 from arrays through graphs. Eighteen questions overlap with C and have separate progress.
- [C Programming audit](C-AUDIT.md) covers 97 scored questions worth 157 marks across all 27 CS papers in 2010–2026. Eight chapters cover C and recursion from Section 4. The audit identifies exclusions and portability assumptions.
- [Digital Logic audit](DL-AUDIT.md) covers 110 scored questions worth 159 marks across all 27 CS papers in 2010–2026. Nine chapters follow Section 2 of the official syllabus. The audit documents the 2015 timing and shift conventions.
- [Computer Organization and Architecture audit](COA-AUDIT.md) covers 121 scored questions worth 200 marks across all 27 CS papers in 2010–2026. Nine chapters follow Section 3 of the official syllabus. The disputed 2014 CS-1 Q44 is excluded.
- [Computer Networks audit](CN-AUDIT.md) covers 107 scored questions worth 174 marks from all 27 CS papers in 2010–2026. Nine chapters follow Section 10 of the official syllabus.
- [Operating Systems audit](OS-AUDIT.md) covers 127 scored questions across 27 papers from 2010 through 2026. Two disputed 2015 answers are excluded. Section 8 of the [2027 CS syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf) is grouped into nine chapters.
- [DBMS audit](AUDIT.md) covers 124 scored questions from the same years.
- The reports distinguish official answer keys from independently worked secondary sources and list numbering limitations.

## Run locally

Use Node.js 24 and npm. In the project folder run

```sh
npm ci
npm run dev
```

Open http://localhost:5173. The dev server serves the bank, figures, notes and fonts from disk. For a production build with offline reload support, run

```sh
npm run build
npm run preview
```

Open http://localhost:4173/?subject=ga for General Aptitude, http://localhost:4173/?subject=ps for Probability and Statistics, http://localhost:4173/?subject=calc for Calculus, http://localhost:4173/?subject=la for LA, http://localhost:4173/?subject=dm for DM, http://localhost:4173/?subject=cd for CD, http://localhost:4173/?subject=toc for TOC, http://localhost:4173/?subject=daa for Algorithms, http://localhost:4173/?subject=ds for DS, http://localhost:4173/?subject=c for C, http://localhost:4173/?subject=dl for DL, http://localhost:4173/?subject=coa for COA, http://localhost:4173/?subject=cn for CN, http://localhost:4173/?subject=os for OS or http://localhost:4173 for DBMS and allow the first load to finish. On localhost or HTTPS the production service worker caches the complete build, including unseen exhibits. Close other tabs to activate a new version after rebuilding. Vite serves at the origin root. Opening index.html directly via file URLs is unsupported.

Use one browser profile and origin consistently. Development and preview ports have separate storage. Use **Backup & restore** to transfer JSON between origins or before clearing site data. Import validates and asks before replacing the current subject’s progress. There is no account, backend, synchronization service or paid API. Private browsing, storage limits and simultaneous edits across tabs can affect local persistence. If storage fails, export before closing the tab.

## Publish to Surge and open on a phone

The [Surge publishing guide](https://surge.sh/docs/cli/publishing) supports a directory and a domain as arguments. Choose an available subdomain in place of `your-gatefold-name`. Run these commands in the Gatefold project folder.

```sh
npm run build && npx surge ./dist your-gatefold-name.surge.sh
```

On the first run, approve the npm CLI installation and sign in or create a Surge account in the terminal. Publish only `dist`. Anyone with the address can access the site, including the bundled PYQs and paper images. Check that you have permission to redistribute those materials before publishing. Keep backups outside the project folder.

Open `https://your-gatefold-name.surge.sh` on the phone. Allow the first visit to finish downloading offline assets over Wi-Fi. To check offline availability, switch to airplane mode and reload the page. On small screens, open the menu at the top left to switch subjects or access **Backup & restore**.

To move progress, open the address and browser profile where you practiced. Select each subject with progress and use **Backup & restore → Export progress**. Transfer the JSON files privately to the phone. At the new address, select the matching subject and use **Import backup**. Verify the attempt count before confirming. Import replaces that subject's history and does not merge devices. Keep the originals.

For updates, rerun the build and publish command with the same domain. Close all Gatefold tabs and reopen if the previous version is still visible. Clearing site data can erase progress.

## Practice

Open a chapter to review its rule, expand the worked example, then start. Practice from the sidebar mixes chapters in chronological order. Use the selector to jump. Submitted results persist, while blank and skipped items have no penalty. Use Retry to clear an answer for a new attempt. Wrong answers lists the entire mistake history, including corrected and manually mastered questions. Retry all includes historic misses. A new failure clears manual mastery.

Correct answers earn the stated marks. A wrong MCQ loses one third of its marks, a wrong MSQ or NAT scores zero. MSQs require exact set equality. NAT intervals are inclusive and can be disjoint. Penalties are accumulated before display rounding. Accuracy is correct divided by attempted. Completion is attempted divided by available. Net marks are earned marks less penalties, independent of accuracy and distinct from the official normalized GATE score. Dashboard totals use the latest submission per question. The daily trend uses all attempts in the browser’s local timezone.

## Structure and extending the bank

- React, strict TypeScript, Vite, Lucide, KaTeX and custom CSS. The font variables in src/style.css use the local BMI calculator’s Plus Jakarta Sans and Outfit pairing. The age calculator uses Poppins instead.
- src/content/index.ts registers subjects and their notes. Add a subject with a new id, name, full title, syllabus URL, bank and ordered chapters. The subject switcher reads the registry. Keep chapter indices stable. Each chapter provides name, desc, rule, formula, rows of term/definition pairs, and example. The exam label is shared. Subject-specific audit commentary and icons can be customized separately.
- src/content/gaStudy.json stores the four unscored GA questions.
- src/content/ga.json, src/content/ps.json, src/content/calc.json, src/content/la.json, src/content/dm.json, src/content/cd.json, src/content/toc.json, src/content/daa.json, src/content/ds.json, src/content/c.json, src/content/dbms.json, src/content/dl.json, src/content/coa.json, src/content/cn.json and src/content/os.json store scored questions. GA, Probability and Statistics, Calculus, LA, DM, CD, TOC, DAA, DS, C, DL, COA, CN and OS notes are in src/content/ga.ts, src/content/ps.ts, src/content/calc.ts, src/content/la.ts, src/content/dm.ts, src/content/cd.ts, src/content/toc.ts, src/content/daa.ts, src/content/ds.ts, src/content/c.ts, src/content/dl.ts, src/content/coa.ts, src/content/cn.ts and src/content/os.ts. Copy an entry matching the type and assign a permanent, unique id. Supply year, paper, no, marks (1 or 2), type, one-based chapter, topic, text, options, answer, why, source and reference. Provide key for official answers and scan for an optional local exam excerpt. MCQ/MSQ options are A–D in order, with answer letters sorted and concatenated. When an official MSQ key gives alternatives, add acceptedSets containing each complete letter set and use answer for the display label. NAT uses empty options, answer display text and ranges of [min,max] pairs. For exact v use [[v,v]]. For tolerance t use [[v-t,v+t]] with numeric endpoints.
- Keep prompts free of answers. Use [code] and [/code] around code blocks, [latex] and [/latex] around TeX, and [img:filename.jpg] for files in public/questions. Cross-check the statement, diagram, marks, session and key. Keep unresolved candidates out of the scored file and record their status in the audit. Sort by year, paper and number. Run npm run audit to regenerate all subject ledgers. Their coverage notes and year range are specific to this edition.
- src/model.ts implements evaluation, statistics and backup validation. src/main.tsx manages hash navigation and persists versioned JSON under gatefold:SUBJECT_ID in localStorage. Static content never enters backups. src/Practice.tsx handles practice and mistake history. src/Pages.tsx contains notes, analytics and administration. scripts/offline.mjs creates the build-specific cache.
- The project includes examination materials and third-party exhibits for local study. Attribution is linked per question. Check redistribution permissions before publishing.

## Checks

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

In another shell with Chromium installed, test the production cache and browser workflows

```sh
URL=http://localhost:4173/ OFFLINE=1 npm run test:browser
URL=http://localhost:4173/ OFFLINE=1 npm run test:mobile
```

Use CHROME_PATH to override /usr/bin/chromium. Without URL and OFFLINE the smoke test runs against the dev server. It uses an isolated browser context. Tests cover all question media, equations, key handling, repeated submissions, scoring, history, backups and responsive pages.
