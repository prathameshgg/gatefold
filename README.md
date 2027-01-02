# Gatefold

**An offline-first practice app for GATE Computer Science.** Solve a past exam question, inspect the reasoning behind the answer, and see which topics cost you the most marks. Pick up the same practice set on a different device.

[Try Gatefold](https://gatefold.surge.sh/) · [Plan a study session](https://gatefold.surge.sh/#planner) · [Explore exam trends](https://gatefold.surge.sh/#trends) · [Review the scoring engine](src/model.ts) · [See the two-device test](tests/sync.mjs)

![Gatefold dashboard showing chapter completion, accuracy, negative marks and a queue of questions to revisit](docs/dashboard.png)

*The dashboard above uses sample activity. The live app starts with your own browser’s history.*

| Practice bank | Coverage | Formats |
| --- | --- | --- |
| 1,731 scored entries across 15 subjects | 27 CS papers from 2010–2026 | 1,098 single-choice · 168 multiple-select · 465 numerical |

## Expected 30

[Practise the 30 topics](https://gatefold.surge.sh/#expected) from [Vishvadeep Gothi’s lecture](https://www.youtube.com/watch?v=s6QATkXIMbo). The selection spans 37 GATE CS papers from 2000–2026. Each question appears under one primary topic. For 2017–2026, the matched questions total 924 of 1,275 available non-aptitude marks. This describes the selection and does not predict the next paper.

The collection reuses 991 bank entries and adds 608 archive questions, including written questions for self-review. Archive reviews, daily drills and untimed mock responses save offline and sync through your Gatefold account. Existing signed-in saves merge automatically when each device reconnects. To include earlier guest work, use **Import guest progress** on the device where it was saved. Untimed responses stay separate from scored mock sittings. Online adaptations link to their source exercises in the solution.

**Content attribution.** The selected and reformatted [archive data](src/content/expectedArchive.json) uses paraphrases and solutions © 2026 SathiyarajS and contributors, [GATE CS Archive](https://github.com/SathiyarajS/gate-pyq/tree/f3dde1c63c51f3d905d4b9e5e5fa098c9d57c8cd). These adaptations are released under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). The exam images in `public/expected/` and official keys remain the work of the organizing IITs and IISc and are outside that licence. Each archive item links to its source paper. See the [archive terms](https://github.com/SathiyarajS/gate-pyq/blob/main/LICENSE-CONTENT.md).

### Daily coverage and recall

The [study planner](https://gatefold.surge.sh/#planner) schedules all 1,765 Expected 30 items through 16 January 2027, using India time. Existing submissions count toward coverage, including a shared PYQ solved in another subject. Each day redistributes outstanding first attempts over the remaining dates. The extra practice setting controls the broader exam plan independently.

[Adaptive revision](https://gatefold.surge.sh/#revision) prioritizes missed questions and related topics. Up to ten daily retries and spaced reviews sit alongside the coverage target. Written questions count toward coverage without awarding correctness. The 125 untimed mock questions appear last and are flagged because they reveal content from the full tests.

### Expected 30 analytics

[Analytics](https://gatefold.surge.sh/#analytics) compares first attempts with daily targets from 2–16 January in India time. The deadline check uses all topics, even when a subject filter narrows the accuracy breakdown. The dashboard compares progress with the original even pace through yesterday and estimates remaining work at the average pace of up to three completed days, including days off. Undated saves count toward initial coverage.

Topic accuracy uses the latest graded attempt per question. Written reviews contribute to coverage. A wrong answer can be retried directly from a topic row. Timed mock errors link to corrections and stay separate from untimed accuracy.

## January study slides

Open the [study planner](https://gatefold.surge.sh/#planner), choose a starting subject and select **Start slides**. Each topic opens with revision notes, followed by its own exam questions and scored explanations. **Topic notes** returns to the relevant slide while keeping the draft answer.

The 2–16 January 2027 schedule covers all 1,731 scored subject entries, including cross-listed questions, plus four unscored GA readings. Each first submission since 2 January counts once, even on an incorrect answer. At midnight in India, remaining work is divided over the remaining days. The selected subject stays first until finished or changed. From 17 January the planner highlights mocks. Adaptive practice remains available throughout.

## Focus practice

Choose **Start focus** in the [study planner](https://gatefold.surge.sh/#planner) or a PYQ practice set for up to three questions. The sidebar and question picker disappear for the round. A scratchpad offers a first step for each question type. Switching tabs pauses the active timer and Escape pauses it manually. Drafts and notes stay in the current tab. Submitted answers follow the regular progress and sync rules.

The round ends with an accuracy summary and an optional two-minute break. Full-length mocks keep their fixed exam deadlines.

## Track preparation across practice and exams

[Analytics](https://gatefold.surge.sh/#analytics) compares PYQ, mock and combined accuracy across 15 subjects. The snapshot counts each distinct PYQ once and uses the latest submitted sitting for each paper. The interactive chart includes every scored practice attempt and submitted mock answer, with 7-, 14- and 30-day intervals in India time. Retakes show the change in net marks from the previous sitting.

Concepts missed in both sources lead the revision list. Each links to targeted practice or the original mock question. A successful correction clears the corresponding weakness while preserving the exam result. The dashboard reads the same offline history used by the study planner and updates after account sync.

## From mock mistakes to daily practice

Every mock question has a [related PYQ topic](src/mocks/relatedTopics.json). After submission, [Adaptive revision](https://gatefold.surge.sh/#revision) surfaces incorrect answers and questions left blank after flagging or spending at least 30 seconds. Unopened questions do not count as concept errors. Repeated misses increase the priority of related PYQs.

The [study planner](https://gatefold.surge.sh/#planner) reserves about one in five daily slots for mock retries and spaced recall when available. Each submitted correction counts once per question per day. Correct answers return after 1, 3, 7 and then 14 days of successful recall. Corrections sync with the account and leave the original score and PYQ accuracy intact.

## Sit a full GATE CS mock

[Mock tests](https://gatefold.surge.sh/#mocks) includes three original 180-minute papers with 65 questions each. Each paper allocates 15 marks to General Aptitude, 13 to Engineering Mathematics and 72 to core CS. The blueprint follows the [GATE 2027 pattern](https://gate2027.iitm.ac.in/question_paper_pattern) and [CS syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf).

| Paper | MCQ | MSQ | NAT | Total marks |
| --- | ---: | ---: | ---: | ---: |
| 1 | 33 | 15 | 17 | 100 |
| 2 | 34 | 14 | 17 | 100 |
| 3 | 35 | 13 | 17 | 100 |

- **During a sitting** the [exam engine](src/mocks/engine.ts) saves responses, flags, navigation and a fixed deadline locally. Reloading preserves the deadline. When closed, the browser finalizes an expired sitting on reopening. Use one device at a time and keep its clock accurate. Before switching devices, select **Sync now** and wait for **Synced**.
- **After submission** inspect each answer, derivation, pitfall and shortcut. Ranked practice recommendations link directly to chapter notes and question sets. The dashboard compares the latest sitting of each paper while retaining earlier reports.
- **Interpreting results** accuracy is correct answers divided by attempts. Time includes time away from an open question. Mistake categories are inferred. The illustrative percentile assumes a logistic distribution with median 35 and scale 9 and has no measured cohort behind it.
- **Privacy** signed-in attempts sync through your Gatefold account. Scores and reports are calculated locally from the synced answers, review flags and timings. Guest attempts remain in the browser until you import them. Practice exports and GitHub sync exclude mocks. This is a self-assessment tool with client-side scoring.

## Where do the marks come from?

[Exam trends](https://gatefold.surge.sh/#trends) ranks 15 subjects, 135 chapters and 263 recurring topics by question count or printed marks. The distinction matters. Vocabulary and Idioms appeared 37 times for 39 marks, while Virtual Memory appeared 31 times for 54 marks.

Select a quadrant in the priority matrix to filter the ranking. Expand a row to open its original questions, or narrow the analysis to a single subject or chapter. The [complete rankings](TRENDS.md) document overlapping questions, the four study-only items and the difficulty estimates.

## Turn past marks into a daily plan

The [study planner](https://gatefold.surge.sh/#planner) combines the weightage matrix with your latest answer to each distinct scored question. Select the exam session from the [tentative GATE 2027 timetable](https://gate2027.iitm.ac.in/examination_schedule) and choose a daily target. Auto pace budgets 10–50 questions a day using the remaining workload, due reviews and days until the selected session. Days roll over at midnight in India.

- **Priorities** combine chapter and topic marks, estimated difficulty and topic accuracy. The [scheduling algorithm](src/planner.ts) tempers small samples, boosts missed questions and gives easier topics more weight in the last two weeks.
- **Study sets** group up to five questions by topic. They record attempts without moving the resume point for regular practice. Misses become eligible for retry the following day. The planner and Adaptive Revision use the same [recall schedule](src/review.ts).
- **Daily mix** reserves about 20% each for weak-topic retries and spaced reviews when available. Each share rises toward 35% in the final two weeks. Unused slots go to new PYQs first, including a question on a selected weak topic when possible. Auto can reduce review slots to preserve first-pass coverage. The planner flags projected shortfalls.
- **Updates** reflect practice, imported history, changes in other tabs and optional device sync. The weekly schedule assumes planned work is completed and adjusts as actual answers arrive. Connected devices share answers, exam session and daily target. Each device builds the schedule locally, even offline.

## Revisit a weak concept

[Adaptive revision](https://gatefold.surge.sh/#revision) turns attempt history into short practice sets across 15 subjects. For example, repeatedly choosing the same distractor on B+ tree occupancy brings back the missed question alongside unseen questions on B+ trees. A recall prompt appears before the worked solution. Untested topics offer a diagnostic.

The [revision engine](src/adaptive.ts) groups attempts by exam question, counts shared PYQs once and weighs unresolved errors, repeated misses and past marks. Correct answers return after 1, 3, 7 and then 14 days of spacing. Same-day retries cannot advance multiple stages. The queue is recomputed locally from synced progress, so it works offline without an extra account or service.

## Try a revision session

1. Open [Database Management Systems](https://gatefold.surge.sh/?subject=dbms) and start practice. Submit an answer to see the score, explanation and supporting sources.
2. Open **Wrong answers** and retry a missed question. The latest attempt determines the current score. Earlier attempts remain visible so you can distinguish a one-off slip from a recurring mistake.
3. Check **Analytics**. A wrong two-mark single-choice answer costs 2⅔ marks relative to a correct answer. Gatefold includes both the missed marks and the penalty when ranking topics for revision.

## Engineering decisions

| Challenge | Implementation |
| --- | --- |
| Grade different answer formats consistently | A [typed scoring engine](src/model.ts) accepts alternative answer sets and inclusive numerical intervals. It applies penalties only to incorrect single-choice responses and rounds at display time. |
| Keep the app usable without a network | A [build script](scripts/offline.mjs) fingerprints the production files and generates a service worker. It installs the HTML, JavaScript, fonts and question figures as one versioned cache. |
| Preserve attempts across devices | The [merge algorithm](src/merge.ts) combines attempt histories, including older backups without event IDs. Mastery and resume points carry separate timestamps, so an edit in one chapter can coexist with a change elsewhere. |
| Handle concurrent writes | The [sync client](src/sync.ts) uses GitHub’s file SHA to detect stale writes. On conflict it fetches the new revision, merges again and retries. Invalid remote data stops the sync before it can overwrite local progress. |
| Keep exam content auditable | The [audit generator](scripts/audit.mjs) produces subject ledgers with question identifiers, answer evidence and coverage exceptions. The [test suite](tests/model.ts) checks question formats, media references, math markup and scoring rules. |

## Coverage and sources

Each subject links to its question ledger. Totals count subject entries, so a question that spans two subjects can appear in both. The ledgers distinguish official answer keys from secondary checks and document disputed questions. For example, [General Aptitude](GA-AUDIT.md) accounts for all 270 exam slots, with 266 scored entries and four study-only items.

| Area | Question ledgers |
| --- | --- |
| Programming and algorithms | [C](C-AUDIT.md) · [Data Structures](DS-AUDIT.md) · [Algorithms](DAA-AUDIT.md) |
| Computer systems | [Digital Logic](DL-AUDIT.md) · [Computer Organization](COA-AUDIT.md) · [Operating Systems](OS-AUDIT.md) · [Networks](CN-AUDIT.md) · [Databases](AUDIT.md) |
| Theory and languages | [Theory of Computation](TOC-AUDIT.md) · [Compiler Design](CD-AUDIT.md) |
| Engineering mathematics | [Discrete Mathematics](DM-AUDIT.md) · [Linear Algebra](LA-AUDIT.md) · [Calculus](CALCULUS-AUDIT.md) · [Probability and Statistics](PS-AUDIT.md) |
| Aptitude | [General Aptitude](GA-AUDIT.md) |

## Offline use and device sync

No account is required for practice. The first visit downloads about 43 MB of assets. Give the service worker time to finish before testing an offline reload. Browser storage belongs to the current site and browser profile. Export a backup before clearing site data.

[Sign in](https://gatefold.surge.sh/#backup) with a Gatefold username and password to sync practice history, mock attempts and planner settings across devices. The home page counts each distinct exam question once and uses its latest answer. **Import guest progress** merges existing attempts and planner preferences while retaining the browser’s guest copy. Keep your password safe because accounts have no email recovery. Sign out on shared devices. Local copies remain in browser storage.

Supabase Auth manages sessions. PostgreSQL row-level security isolates each account, and revision checks retry concurrent updates. [Account deployment and test instructions](docs/accounts.md) cover the database migrations and registration service.

Guest mode also supports optional sync through a private GitHub repository. [Connect your devices](docs/sync.md) to merge existing progress and resume after an offline session. The app saves answers locally first. Sync runs while the app is open and resumes on reconnection.

## Development

Built with React, TypeScript, Vite, KaTeX and Playwright. Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

For a production preview with offline caching, run `npm run build` followed by `npm run preview`. The generated `dist/` directory can be served by a static HTTPS host.

| Command | Checks |
| --- | --- |
| `npm run typecheck` | Strict TypeScript validation |
| `npm test` | Scoring, backup validation, question integrity and merge behavior |
| `npm run test:browser` | Practice, retries, analytics, persistence and backup restoration |
| `npm run test:mobile` | Touch navigation and responsive layouts across all subjects |
| `npm run test:sync` | Two isolated browser profiles, offline edits, conflicting writes and corrupt remote data against a simulated GitHub API |
| `npm run test:mocks` | Three papers, answer editing, flags, reloads, expiry, reports and cross-paper comparisons |
| `npm run test:revision` | Diagnostic, repeated error, offline retry, correction and next-day review |
| `npm run test:planner` | Session countdown, study sets, cross-tab progress and responsive layouts |
| `npm run test:trends` | Ranking controls, matrix filters, deep links and responsive layouts |
| `npm run audit` | Regenerate the subject ledgers and exam trends report |

Browser tests use a running development server and Chromium. Set `CHROME_PATH` to override the executable. To exercise the installed service worker, set `URL` to the production preview address with a trailing slash and `OFFLINE=1`.

Gatefold is an independent study project. Exam questions and third-party exhibits belong to their respective owners. See the linked source records before reusing any material.
