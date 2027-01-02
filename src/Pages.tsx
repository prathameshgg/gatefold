import { WorkedSolution } from "./WorkedSolution";
import { Preparation } from "./Preparation";
import { AccountPanel } from "./AccountPanel";
import { account } from "./account";
import { SyncPanel } from "./SyncPanel";
import { connected } from "./sync";
import gaStudy from "./content/gaStudy.json";
import {
  ArrowRight,
  BookOpen,
  Shuffle,
  Download,
  Upload,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import {
  bank,
  chapters,
  subject,
  subset,
  years,
  Title,
  ChapterIcon,
  ChapterList,
  Metrics,
  Rich,
  fmt,
  type Props,
  label,
} from "./common";
import { stats, restore, correct, type Question, type Progress } from "./model";
import { missed, failures } from "./Practice";
import { Landscape } from "./Landscape";
export function Home({ p }: { p: Progress }) {
  const mode = p.lastMode ?? "mixed";
  return (
    <>
      <div className="hero">
        <Landscape />
        <div className="intro">
          <div className="eyebrow">
            <span />
            Subject overview
          </div>
          <h1 className={subject.id === "coa" ? "coaTitle" : undefined}>
            {subject.full}
          </h1>
          <div className="meta">
            {chapters.length} chapters <i /> {bank.length} verified PYQs <i />{" "}
            {years[0]}–{years.at(-1)}
          </div>
          <div className="actions">
            <a className="primary" href={"#practice/" + mode}>
              {p.positions[mode] ? "Resume practice" : "Start practice"}{" "}
              <ArrowRight />
            </a>
            <a className="secondary" href="#quick">
              <BookOpen /> Quick revision
            </a>
          </div>
        </div>
      </div>
      <Metrics p={p} />
      <ChapterList home p={p} />
    </>
  );
}
export function Notes({
  p,
  c,
  quick = false,
  chapter = false,
}: {
  p: Progress;
  c: number;
  quick?: boolean;
  chapter?: boolean;
}) {
  const ch = chapters[c - 1];
  if (!ch && !quick)
    return (
      <>
        <Title
          title={chapter ? "Chapters" : "Revision notes"}
          sub={
            chapter
              ? "Review a chapter, then practice its questions in exam order."
              : "Choose a chapter for concepts, formulas and solved examples."
          }
        >
          <a className="secondary" href="#quick">
            <BookOpen /> Quick revision
          </a>
        </Title>
        <ChapterList p={p} notes={!chapter} />
      </>
    );
  const start = (
    <a className="primary" href={"#practice/" + c}>
      {p.positions[c] ? "Resume practice" : "Start practice"} <ArrowRight />
    </a>
  );
  return (
    <>
      <Title
        title={quick ? "Quick revision" : ch.name}
        sub={quick ? "Essential rules and formulas for all chapters." : ch.desc}
      >
        {quick ? (
          <a className="primary" href="#practice/mixed">
            <Shuffle /> Mixed practice
          </a>
        ) : (
          <a className="secondary" href={chapter ? "#chapters" : "#notes"}>
            All chapters
          </a>
        )}
      </Title>
      {!quick && chapter && <Metrics p={p} list={subset(c)} details />}
      {chapters.map((x, i) =>
        !quick && i !== c - 1 ? null : (
          <section className="panel pad notes" key={i}>
            <div className="inline">
              <ChapterIcon c={i + 1} />
              <h2>{quick ? x.name : "Revision notes"}</h2>
            </div>
            <p>{x.rule}</p>
            <div className="formula">
              <Rich s={x.formula} />
            </div>
            {quick ? (
              <a className="link" href={"#notes/" + (i + 1)}>
                Read full notes <ChevronRight size={15} />
              </a>
            ) : (
              <>
                {chapter && (
                  <div className="actions">
                    {start}
                    <a className="link" href={"#notes/" + c}>
                      Open full notes
                    </a>
                  </div>
                )}
                <details open={!chapter}>
                  <summary>
                    {chapter
                      ? "Review concepts and solved example"
                      : "Concepts at a glance"}
                  </summary>
                  {x.rows.map(([k, v]) => (
                    <div key={k} className="row">
                      <b>{k}</b>
                      <div>{v}</div>
                    </div>
                  ))}
                  <h3>Solved example</h3>
                  <p>{x.example}</p>
                  {start}
                </details>
              </>
            )}
          </section>
        ),
      )}
    </>
  );
}
export function Analytics({ p, all }: { p: Progress; all: boolean }) {
  return (
    <>
      <Preparation p={p} all={all} />
      {!all && <SubjectAnalytics p={p} />}
    </>
  );
}
function SubjectAnalytics({ p }: { p: Progress }) {
  const ranks = chapters
    .map((x, i) => ({ name: x.name, ...stats(subset(i + 1), p.history) }))
    .filter((s) => s.done)
    .sort((a, b) => a.accuracy - b.accuracy || b.penalty - a.penalty);
  const repeated = missed(p).filter((q) => failures(q, p).length > 1);
  function chart(title: string, rows: [string, Question[]][]) {
    return (
      <section className="panel pad notes">
        <h2>{title}</h2>
        <div className="chart labels">
          <span>Group</span>
          <span>Accuracy</span>
          <span>Right / Tried</span>
          <span>Penalty</span>
          <span>Net</span>
        </div>
        {rows.map(([name, list]) => {
          const s = stats(list, p.history);
          return (
            <div className="chart" key={name}>
              <b>{name}</b>
              <span className="progress" data-label="Accuracy">
                <span className="track">
                  <i style={{ width: s.accuracy + "%" }} />
                </span>
                {s.done ? s.accuracy + "%" : "—"}
              </span>
              <span data-label="Right / tried">
                {s.right} / {s.done}
              </span>
              <span data-label="Penalty">{fmt(s.penalty)}</span>
              <span data-label="Net">{fmt(s.net)}</span>
            </div>
          );
        })}
      </section>
    );
  }
  const days = Array.from(
    new Set(p.history.map((a) => new Date(a.time).toLocaleDateString())),
  );
  return (
    <>
      <h2>{subject.name} · PYQ details</h2>
      <p>
        Latest answers recorded in this subject, including shared questions.
        Skips are unscored.
      </p>
      <Metrics p={p} details />
      <div className="panel pad notes">
        <h2>Revision priorities</h2>
        {ranks.length ? (
          <>
            <p>
              Weakest · {ranks[0].name} ({ranks[0].accuracy}%)　 Strongest ·{" "}
              {ranks.at(-1)!.name} ({ranks.at(-1)!.accuracy}%)
            </p>
            {ranks.some((r) => r.penalty > 0) && (
              <p>
                Highest penalty ·{" "}
                {[...ranks].sort((a, b) => b.penalty - a.penalty)[0].name} (
                {fmt(Math.max(...ranks.map((s) => s.penalty)))} marks)
              </p>
            )}
          </>
        ) : (
          <p>
            Attempt questions to identify your strongest and weakest chapters.
          </p>
        )}
        <a className="link" href="#wrong">
          {repeated.length} repeated mistakes <ArrowRight size={16} />
        </a>
        {repeated.map((q) => (
          <p key={q.id}>
            <a href={"#practice/retry-" + q.id}>
              {label(q)} · {q.topic} · {failures(q, p).length} misses
            </a>
          </p>
        ))}
      </div>
      {chart(
        "By chapter",
        chapters.map((x, i) => [x.name, subset(i + 1)]),
      )}
      {ranks.length > 0 && (
        <div className="panel pad notes">
          <h2>Marks lost by topic</h2>
          <p>
            Possible marks on missed questions plus their penalties, using the
            latest attempt.
          </p>
          {[...new Set(bank.map((q) => q.topic))]
            .map((topic) => {
              const qs = bank.filter((q) => q.topic === topic);
              const loss =
                qs.reduce((sum, q) => {
                  const last = p.history.findLast((a) => a.id === q.id);
                  return last && !correct(q, last.response)
                    ? sum + q.marks
                    : sum;
                }, 0) + stats(qs, p.history).penalty;
              return { topic, loss };
            })
            .filter((x) => x.loss)
            .sort((a, b) => b.loss - a.loss)
            .slice(0, 5)
            .map((x) => (
              <div key={x.topic} className="split">
                {x.topic}
                <b>{fmt(x.loss)}</b>
              </div>
            ))}
          {stats(bank, p.history).wrong === 0 && <b>No current losses.</b>}
        </div>
      )}
      {chart(
        "By question type",
        ["MCQ", "MSQ", "NAT"].map((t) => [t, bank.filter((q) => q.type === t)]),
      )}
      <div className="panel pad notes">
        <h2>Daily accuracy · all attempts</h2>
        {!days.length && (
          <p>Daily results will appear after your first submission.</p>
        )}
        {days.map((d) => {
          const a = p.history.filter(
              (h) => new Date(h.time).toLocaleDateString() === d,
            ),
            right = a.filter((h) =>
              correct(
                bank.find((q) => q.id === h.id)!,
                h.response,
              ),
            ).length;
          return (
            <div className="row" key={d}>
              {d}
              <div className="progress">
                <span className="track">
                  <i style={{ width: (right * 100) / a.length + "%" }} />
                </span>
                {Math.round((right * 100) / a.length)}% ({right}/{a.length})
              </div>
            </div>
          );
        })}
      </div>
      {chart(
        "By exam year",
        years.map((y) => [String(y), bank.filter((q) => q.year === y)]),
      )}
    </>
  );
}
export function Audit({ study }: { study?: string }) {
  return (
    <>
      <Title
        title="Question bank"
        sub={
          bank.length + " verified questions · " + years.length + " exam years"
        }
      />
      <section className="panel pad notes">
        <h2>Source coverage</h2>
        {subject.id === "ga" ? (
          <>
            <p>
              All 27 CS sessions from 2010–2026 are covered. The 11 chapters
              follow the{" "}
              <a className="link" href={subject.syllabus}>
                official General Aptitude syllabus
              </a>
              . Each session uses GA Q1–10. Add 55 for printed numbers in
              2010–2013. For 2015 follow the archived paper order.
            </p>
            <p>
              Of 270 questions, 266 count towards practice. The 119 scored
              questions from 2019 onwards have official keys. Earlier answers
              use secondary sources and worked solutions. For 2021 CS-1 Q9,
              either C or D earns credit.
            </p>
            <h3>Study only</h3>
            <p>
              These four questions have disputed answers or received marks for
              everyone. They do not affect scores or progress.
            </p>
            {gaStudy.map((q) => (
              <details key={q.id} open={study === q.id || undefined}>
                <summary>
                  {q.year} · {q.paper} · GA Q{q.no} · {q.topic}
                </summary>
                <a
                  href={"/questions/" + q.scan}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    className="figure"
                    style={{ maxWidth: "100%" }}
                    alt={q.year + " " + q.paper + " aptitude question " + q.no}
                    src={"/questions/" + q.scan}
                  />
                </a>
                <WorkedSolution q={q} />
                <a href={q.reference} className="link">
                  Archived paper
                </a>
              </details>
            ))}
            <h3>Scored practice</h3>
          </>
        ) : (
          <>
            <p>
              Checked against{" "}
              <a href={subject.syllabus} className="link">
                the official syllabus
              </a>
              . PracticePaper provides topic classification and transcriptions.
              Open each year for sources. Exam paper numbers include general
              aptitude from 2022. Earlier papers use CS section numbers.
            </p>
            <p>
              {bank.filter((q) => q.key).length} questions use official keys.
              Earlier answers are cross-checked using GATE Overflow and worked
              solutions. In 2015, source numbering differs. This bank uses the
              GATE Overflow page titles. No missing years. Coverage is limited
              to identified questions.
            </p>
            <p>
              {subject.id === "ps" ? (
                "All 27 CS sessions are represented. The 2015 CS-1, 2015 CS-2 and 2022 entries are mixed questions from DM, CN or Algorithms. Shared questions keep separate progress. The 2011 Q18 variance formula and option order follow the archived paper. See the explanations for the independence assumptions in 2013 Q24 and 2015 CS-1 Q29 and the timing assumption in 2022 Q57."
              ) : subject.id === "calc" ? (
                "The 27 sessions include a mixed polynomial sign question for 2014 CS-2. The 2014 CS-1 Q6 determinant also appears in LA with separate progress. Q47 from that session has two valid choices and is explained in the Continuity notes outside scoring. The 2011 Q31 choices follow the archived paper."
              ) : subject.id === "la" ? (
                "All 27 CS papers are represented. The 2023 Q30 key accepts 2 or 4 for different self-loop conventions. Five questions shared with Discrete Mathematics have separate progress. The 2016 CS-2 Q6 range follows the secondary transcription."
              ) : subject.id === "dm" ? (
                "All 27 CS papers are represented. The 2019 Q12 key accepts C or D. See the explanation for the divisor convention in 2019 Q35. Two marks-to-all questions and two disputed single-choice questions are excluded. The 24 questions shared with DAA have separate progress."
              ) : subject.id === "cd" ? (
                "All 27 CS papers are represented. Eight questions share content with TOC but keep separate progress. The 2023 Q60 key accepts 2.374–2.376. The solutions explain the graph convention in 2015 CS-2 Q29 and the local binding in 2016 CS-1 Q36. The 2013 Q42 marks-to-all question is excluded."
              ) : subject.id === "toc" ? (
                "All 27 CS papers are represented. The bank excludes 2020 Q7 (marks to all) and 2017 CS-1 Q39 (two defensible answers). The options for 2012 Q25 follow Code A."
              ) : subject.id === "daa" ? (
                "All 27 CS papers are represented. Sixteen questions overlap with DS and have separate progress. The 2025 CS-1 Q65 key accepts 10–11. The 2012 Q29 and Q39 marks-to-all questions and the disputed 2015 CS-2 partition question are excluded."
              ) : subject.id === "ds" ? (
                "All 27 CS papers are represented. Section 4 covers arrays through graphs. The 18 questions shared with C have independent progress here. The solutions explain the conventions for ordered trees, heap construction and BST height. Standalone hashing and B+ tree questions are outside this section."
              ) : subject.id === "c" ? (
                "All 27 CS papers are represented. C programming and recursion include code using arrays, lists and trees. Worked answers flag exam assumptions about bounds, overflow and evaluation order. Standalone data structure theory is outside this bank."
              ) : subject.id === "dl" ? (
                "All 27 CS papers are represented. The explanations for 2015 CS-1 Q20 and CS-2 Q48 describe the shift direction and carry timing conventions used in scoring. The 2025 CS-1 Q60 key accepts 7 and 8."
              ) : subject.id === "coa" ? (
                <>
                  All 27 CS papers are represented. One question is excluded
                  from scoring.{" "}
                  <a
                    className="link"
                    href="https://gateoverflow.in/1922/gate2014-1-44"
                  >
                    2014 CS-1 Q44 · ambiguous LRU reuse bound
                  </a>{" "}
                  The 2020 Q21 key accepts two separate numerical answers.
                </>
              ) : subject.id === "cn" ? (
                "All 27 CS papers are represented. Window calculations are included under performance metrics. Standalone questions on address resolution, DHCP, email, file transfer, security and error correction are excluded."
              ) : subject.id === "os" ? (
                <>
                  Two unverified 2015 questions are excluded from scoring.{" "}
                  <a
                    className="link"
                    href="https://gateoverflow.in/8114/gate2015-2-20"
                  >
                    CS-2 Q23 · no valid resource count
                  </a>
                  <a
                    className="link"
                    href="https://gateoverflow.in/8227/gate2015-1-46"
                  >
                    CS-1 Q30 · disputed SCAN endpoint and sign
                  </a>
                  Hardware-only addressing, cache colouring and network socket
                  setup are outside this bank.
                </>
              ) : (
                "Excluded recovery, OS directory management and join cost optimization."
              )}{" "}
              The audit does not establish completeness beyond these sources.
            </p>
          </>
        )}
        {years.map((y) => {
          const qs = bank.filter((q) => q.year === y);
          return (
            <details key={y}>
              <summary>
                {y}　·　{qs.length} verified　·　
                {qs.filter((q) => q.key).length} official keys
              </summary>
              {qs.map((q) => (
                <div className="row" key={q.id}>
                  <b>
                    {q.paper} · Q{q.no} · {q.type}
                  </b>
                  <div>
                    {q.topic}
                    <div className="sources">
                      <a href={q.source}>PracticePaper</a>
                      <a href={q.reference}>
                        {q.scan ? "Paper" : "GATE Overflow"}
                      </a>
                      {q.key && <a href={q.key}>Key</a>}
                    </div>
                  </div>
                </div>
              ))}
            </details>
          );
        })}
      </section>
      <section className="panel pad notes">
        <h2>By chapter</h2>
        {chapters.map((x, i) => (
          <div className="split row" key={x.name}>
            {x.name}
            <b>{subset(i + 1).length}</b>
          </div>
        ))}
      </section>
    </>
  );
}
export function Backup({ p, save }: Props) {
  const url =
    "data:application/json;charset=utf-8," +
    encodeURIComponent(JSON.stringify(p));
  return (
    <>
      <Title title="Backup & restore" />
      <AccountPanel p={p} />
      {!account && <SyncPanel />}
      <div className="panel pad notes">
        <h2 className="inline">
          <ShieldCheck /> Local progress
        </h2>
        <p>
          This browser holds your answers, attempts, mastery and practice
          positions for {subject.name}. Export before switching devices, browser
          profiles or addresses.
        </p>
        <p>
          {p.history.length} attempts · {p.mastered.length} marked mastered
        </p>
        <div className="actions">
          <a
            className="primary"
            download={subject.id + "-progress.json"}
            href={url}
          >
            <Download /> Export progress
          </a>
          <button
            className="secondary"
            onClick={() => document.getElementById("file")?.click()}
          >
            <Upload /> Import backup
          </button>
          <input
            id="file"
            hidden
            type="file"
            accept=".json"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              try {
                const next = restore(await file.text(), bank, subject.id);
                if (
                  confirm(
                    (connected()
                      ? "Merge current progress with "
                      : "Replace current progress with ") +
                      next.history.length +
                      " attempts?",
                  )
                )
                  save(next);
              } catch {
                alert("Invalid backup for this subject. Nothing was changed.");
              }
            }}
          />
        </div>
      </div>
    </>
  );
}
