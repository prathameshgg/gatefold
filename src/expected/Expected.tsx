import { WorkedSolution } from "../WorkedSolution";
import { useState, useEffect } from "react";
import { ChevronRight, ArrowLeft, PlayCircle } from "lucide-react";
import archive from "../content/expectedArchive.json";
import selected from "../content/expectedBank.json";
import { drills } from "./practice";
import { mockGroups, subjects, topics, video } from "./topics";
import { papers, type Item } from "../mocks/engine";
import { Inline, Prompt } from "../mocks/Prompt";
import { questions, studyHistory } from "../studyHistory";
import { subject, type Props, Rich } from "../common";
import { valid, correct, type Question } from "../model";
import { Statement, Review, saveAnswer, AnswerFields } from "../Practice";
import { account, scoped } from "../account";
import { changed, accountEdited } from "../sync";
import {
  expectedChanged,
  readExpected,
  saveExpected,
  type Submission,
} from "./history";
import "./expected.css";

type Scan = (typeof archive)[number];
type Entry = {
  id: string;
  group: number;
  label: string;
  year?: number;
  scan?: Scan;
  local?: Question;
  drill?: (typeof drills)[number];
  mock?: Item;
};
const pyqs: Entry[] = [
  ...archive.map((scan) => ({
    scan,
    id: scan.id,
    group: scan.group,
    year: Number(scan.id.slice(3, 7)),
    label:
      scan.id.split("-Q")[0].slice(3).replace("-S", " · CS-") +
      " · Q" +
      scan.number,
  })),
  ...Object.entries(selected).map(([id, group]) => {
    const local = questions.get(id)!;
    return {
      id,
      group,
      local,
      year: local.year,
      label: local.year + " · " + local.paper + " · Q" + local.no,
    };
  }),
];
pyqs.sort(
  (a, b) =>
    a.year! - b.year! ||
    a.label
      .replace(" · CS ·", " ·")
      .localeCompare(b.label.replace(" · CS ·", " ·"), "en", { numeric: true }),
);
const sources: Record<string, string> = {
  "365220": "Applied · heap minimum",
  "228695": "Made Easy · tree balance",
  "444096": "GATE Overflow · permits",
  "365287": "Applied · cache access",
  "90071": "Made Easy · merging heaps",
  "444126": "GATE Overflow · waits",
  document: "Scheduling DPP · SRTF",
  "1634": "CSES · coins",
  "1633": "CSES · dice",
  "1675": "CSES · roads",
  "1197": "CSES · cycles",
};
const extras: Entry[] = drills.map((drill, i) => ({
  id: "daily-" + (i + 1),
  group: drill[0],
  label: drill[4]
    ? "Adapted · " +
      (sources[drill[4].split("/").filter(Boolean).at(-1)!] ??
        sources[new URL(drill[4]).pathname.split("/")[1]])
    : "Daily practice · Gatefold",
  drill,
}));
const mocks: Entry[] = mockGroups.flatMap((groups, i) =>
  Object.entries(groups).map(([n, group]) => ({
    group,
    id: "mock-" + (i + 1) + "-" + n,
    label: "Mock " + (i + 1) + " · Q" + n,
    mock: papers[i][+n - 1],
  })),
);
const keywords = [
  "matrices rank eigenvalues determinant",
  "FOL predicate",
  "Bayes distributions conditional",
  "pointer arithmetic",
  "BST AVL binary",
  "postfix",
  "BFS DFS MST shortest paths",
  "Master theorem complexity",
  "dynamic programming merge",
  "paging TLB page replacement",
  "semaphores mutex",
  "SRTF LOOK round robin",
  "mapping memory",
  "forwarding",
  "floating point opcode",
  "CIDR",
  "window",
  "Ethernet collision",
  "DFA NFA regex",
  "CFL pushdown",
  "computability",
  "joins queries",
  "functional dependencies keys",
  "serializability locking",
  "LL(1) LR(0) SLR LALR",
  "SDT three-address code attributes",
  "tokens live variables",
  "Karnaugh",
  "MUX adders decoders",
  "flip-flops counters",
];
const sets = topics.map((t) => ({
  ...t,
  bank: [...pyqs, ...extras].filter((e) => e.group === t.group),
  mock: mocks.filter((e) => e.group === t.group),
}));

function link(e: Entry) {
  const owner = e.local?.id.split("-")[0];
  return (
    (owner && owner !== subject.id ? "?subject=" + owner : "") +
    "#expected/" +
    e.group +
    "/" +
    e.id
  );
}
function Credit() {
  return (
    <p className="xp-credit">
      Archive paraphrases and solutions © 2026 SathiyarajS and contributors,{" "}
      <a
        href="https://github.com/SathiyarajS/gate-pyq"
        target="_blank"
        rel="noreferrer"
      >
        GATE CS Archive
      </a>
      . Selected, regrouped and reformatted under{" "}
      <a
        href="https://creativecommons.org/licenses/by-nc-sa/4.0/"
        target="_blank"
        rel="noreferrer"
      >
        CC BY-NC-SA 4.0
      </a>
      . Exam scans and official keys belong to the organizing IITs and IISc.
    </p>
  );
}
function snapshot() {
  try {
    return readExpected();
  } catch {
    return null;
  }
}
export default function Expected({
  group,
  id,
  ...props
}: Props & { group: number; id?: string }) {
  const [query, search] = useState("");
  const [records, refresh] = useState(snapshot);
  useEffect(() => {
    const reload = () => refresh(snapshot());
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key.startsWith(scoped(""))) reload();
    }
    window.addEventListener("storage", onStorage);
    window.addEventListener(changed, reload);
    window.addEventListener(expectedChanged, reload);
    reload();
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(changed, reload);
      window.removeEventListener(expectedChanged, reload);
    };
  }, []);
  const extraDone = new Set(records?.map((r) => r.id));
  const done = new Set(
    studyHistory(props.p).data.flatMap((p) => p.history.map((a) => a.id)),
  );
  const attempted = (e: Entry) =>
    e.local ? done.has(e.id) : extraDone.has(e.id);
  const set = sets[group - 1];
  if (set) {
    const bank = id?.startsWith("mock-") ? set.mock : set.bank;
    const index = bank.findIndex((e) => e.id === id);
    if (index >= 0)
      return (
        <Solve
          {...props}
          history={records?.filter((r) => r.id === id) ?? []}
          bank={bank}
          index={index}
          attempted={attempted}
        />
      );
    const years = [...new Set(set.bank.map((e) => e.year).filter(Boolean))];
    const remaining = set.bank.find((e) => !attempted(e));
    return (
      <div className="xp practice">
        <a className="link" href="#expected">
          ← All 30 topics
        </a>
        <section className="panel pad">
          <div className="xp-row">
            <strong>{set.subject}</strong>
            <a
              className="link"
              href={video(set.time)}
              target="_blank"
              rel="noreferrer"
            >
              Watch topic ↗
            </a>
          </div>
          <h1>{set.name}</h1>
          <p>
            {set.bank.filter(attempted).length} of {set.bank.length} attempted ·
            PYQs first, then daily practice
          </p>
          <div className="xp-row">
            <a className="primary" href={link(remaining ?? set.bank[0])}>
              {!remaining
                ? "Practise again"
                : remaining === set.bank[0]
                  ? "Start practice"
                  : "Next unattempted"}{" "}
              <ChevronRight />
            </a>
            <a className="link" href={link(set.bank[0])}>
              From the beginning
            </a>
          </div>
          <h3>Previous years</h3>
          <div className="xp-years">
            {years.map((year) => {
              const rows = set.bank.filter((e) => e.year === year);
              return (
                <a key={year} href={link(rows[0])}>
                  <b>{year}</b>
                  <small>
                    {rows.filter(attempted).length}/{rows.length}
                  </small>
                </a>
              );
            })}
          </div>
          <h3>More practice</h3>
          {set.bank
            .filter((e) => !e.year)
            .map((e) => (
              <a className="xp-entry" key={e.id} href={link(e)}>
                {e.label} {attempted(e) ? "✓" : "→"}
              </a>
            ))}
          {set.mock.length > 0 && (
            <details>
              <summary>Mock spoilers · {set.mock.length} questions</summary>
              <p>
                These are from Gatefold’s three full tests. Skip this set if you
                plan to take them unseen. Practice here leaves timed scores
                unchanged.
              </p>
              {set.mock.map((e) => (
                <a className="xp-entry" key={e.id} href={link(e)}>
                  {e.label} {attempted(e) ? "✓" : "→"}
                </a>
              ))}
            </details>
          )}
        </section>
        <Storage />
        <Credit />
      </div>
    );
  }
  const visible = sets.filter((t) =>
    (t.subject + " " + t.name + " " + keywords[t.group - 1])
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="xp">
      <section className="panel pad xp-hero">
        <div className="xp-row">
          <strong>GATE CS 2027 · Focused practice</strong>
          <a
            className="secondary"
            href={video(76)}
            target="_blank"
            rel="noreferrer"
          >
            <PlayCircle /> Watch the estimate
          </a>
        </div>
        <h1>Expected 30</h1>
        <p>
          Choose a topic from Vishvadeep Gothi’s lecture. Work through the
          papers in order, then try a fresh problem.
        </p>
        <div className="xp-row">
          <b>
            {pyqs.filter(attempted).length} / {pyqs.length.toLocaleString("en")}{" "}
            PYQs attempted
          </b>
          <span>2000–2026 · 37 papers</span>
          <span>
            {extras.length} extra drills · {mocks.length} optional mock
            questions
          </span>
        </div>
        <details>
          <summary>How much of the paper does this cover?</summary>
          <p>
            The lecture estimates 55–64 of 85 marks including maths and
            excluding general aptitude. In the 15 CS papers from 2017–2026,
            these selections carry 924 of 1,275 marks (72.5%). That includes
            disputed items at face value. The 2027 paper may differ.
          </p>
          <p>
            We assigned each matching question to one main topic. Topic
            boundaries involve judgment. The archive includes written questions
            and older papers without official keys. Online drills are selected
            adaptations with source links.
          </p>
        </details>
      </section>
      <input
        className="number"
        type="search"
        placeholder="Find a subject or topic"
        aria-label="Find a subject or topic"
        value={query}
        onChange={(e) => search(e.target.value)}
      />
      {!visible.length && <p>No matching topics. Try a subject name.</p>}
      <div className="xp-grid">
        {subjects.map(([name, time]) => {
          const rows = visible.filter((t) => t.subject === name);
          return (
            rows.length > 0 && (
              <section className="panel" key={name}>
                <div className="xp-row">
                  <h3>{name}</h3>
                  <a
                    className="link"
                    href={video(time)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={"Watch " + name}
                  >
                    <PlayCircle size={18} />
                    {Math.floor(time / 60)}:{String(time % 60).padStart(2, "0")}
                  </a>
                </div>
                {rows.map((t) => {
                  const list = t.bank.filter((e) => e.year),
                    count = list.filter(attempted).length;
                  return (
                    <a
                      className="xp-topic"
                      key={t.group}
                      href={"#expected/" + t.group}
                    >
                      <b>{String(t.group).padStart(2, "0")}</b>
                      <div>
                        {t.name}
                        <div className="track">
                          <div
                            style={{ width: (count / list.length) * 100 + "%" }}
                          />
                        </div>
                      </div>
                      <small>
                        {count}/{list.length} PYQs
                      </small>
                      <ChevronRight size={16} />
                    </a>
                  );
                })}
              </section>
            )
          );
        })}
      </div>
      <Storage />
      <Credit />
    </div>
  );
}
function Storage() {
  return (
    <small>
      {account
        ? "Expected 30 saves offline and syncs with your account when connected."
        : "Guest progress stays on this device. Sign in and import guest progress to sync across devices."}{" "}
      <a className="link" href="#backup">
        Account & sync
      </a>
    </small>
  );
}
function scanChoice(scan: Scan) {
  if (
    !["independently_solved", "official_key_matched"].includes(scan.status) ||
    scan.kind !== "MCQ" ||
    !scan.answer ||
    !/^[A-D]($|:)/.test(scan.answer)
  )
    return;
  return {
    type: "MCQ" as const,
    marks: 1 as const,
    options: ["A", "B", "C", "D"],
    answer: scan.answer[0],
  };
}
function Solve({
  bank,
  index,
  attempted,
  history,
  ...props
}: Props & {
  history: Submission[];
  bank: Entry[];
  index: number;
  attempted: (e: Entry) => boolean;
}) {
  const e = bank[index],
    { local, scan, mock, drill } = e;
  const [response, change] = useState("");
  const [result, show] = useState(false);
  const [peek, reveal] = useState(false);
  const [failed, fail] = useState(false);

  const q =
    local ??
    mock ??
    (scan
      ? scanChoice(scan)
      : drill
        ? {
            type: "NAT" as const,
            marks: 1 as const,
            options: [],
            answer: String(drill[2]),
            ranges: [[drill[2], drill[2]]],
          }
        : undefined);
  const back = "#expected/" + e.group;
  if (local && subject.id !== local.id.split("-")[0])
    return (
      <a className="primary" href={link(e)}>
        Continue with {local.topic}
      </a>
    );
  function check() {
    if (result) return;
    if (local) saveAnswer(props, local, response);
    else
      try {
        saveExpected(e.id, response || "reviewed");
        accountEdited();
        fail(false);
      } catch {
        fail(true);
      }

    show(true);
  }
  const pass = q && correct(q, response);
  const disputed =
    scan &&
    !["independently_solved", "official_key_matched"].includes(scan.status);
  return (
    <div className="xp practice">
      <div className="xp-row">
        <a href={back} className="link">
          <ArrowLeft size={16} /> {topics[e.group - 1].name}
        </a>
        <strong>
          {index + 1} / {bank.length}
        </strong>
      </div>
      <section className="panel exam">
        <div className="track">
          <div style={{ width: (100 * (index + 1)) / bank.length + "%" }} />
        </div>
        <div className="examBody">
          <div className="xp-row">
            <select
              aria-label="Jump to question"
              value={e.id}
              onChange={(ev) => {
                location.href = link(
                  bank.find((x) => x.id === ev.target.value)!,
                );
              }}
            >
              {bank.map((r, i) => (
                <option key={r.id} value={r.id}>
                  {i + 1}. {r.label}
                  {attempted(r) ? " ✓" : ""}
                </option>
              ))}
            </select>
            <strong>
              {scan?.kind ?? q?.type} ·{" "}
              {scan
                ? scan.official
                  ? "Key available"
                  : "Derived solution"
                : local
                  ? "PYQ"
                  : mock
                    ? "Untimed"
                    : "Practice"}
            </strong>
          </div>
          {history.length > 0 && (
            <details>
              <summary>Saved responses ({history.length})</summary>
              {[...history].reverse().map((r, i) => (
                <div className="xp-why" key={i}>
                  <small>
                    {r.time
                      ? new Date(r.time).toLocaleString()
                      : "Earlier response"}
                  </small>
                  <div>
                    {r.response === "reviewed"
                      ? "Reviewed on paper"
                      : r.response}
                  </div>
                </div>
              ))}
            </details>
          )}
          {local && <Statement q={local} />}
          {scan && (
            <>
              {e.id === "CS-2013-Q63" && (
                <p>Use the previous result of 8 KiB per page.</p>
              )}
              {Array.from({ length: scan.images }, (_, i) => (
                <a
                  key={i}
                  href={"/expected/" + e.id + "-" + (i + 1) + ".webp"}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    className="figure"
                    alt={e.label + " · page fragment " + (i + 1)}
                    src={"/expected/" + e.id + "-" + (i + 1) + ".webp"}
                  />
                </a>
              ))}
              <details>
                <summary>Text version · archive paraphrase</summary>
                <div className="statement">{scan.text}</div>
              </details>
              {disputed && (
                <p>
                  Flagged question · the wording or key needs interpretation.
                  Review the reasoning below before deciding.
                </p>
              )}
            </>
          )}
          {mock && <Prompt q={mock} />}
          {drill && <div className="statement">{drill[1]}</div>}
          {q ? (
            <AnswerFields
              q={q}
              response={response}
              change={change}
              result={result}
              renderOption={(s) =>
                mock ? <Inline text={s} /> : <Rich s={s} />
              }
            />
          ) : (
            <textarea
              aria-label="Your working"
              placeholder="Write your reasoning here, or work on paper. Self-review only."
              rows={4}
              value={response}
              disabled={result}
              onChange={(ev) => change(ev.target.value)}
            />
          )}
          {!result ? (
            <div className="xp-row">
              <button
                className="primary"
                disabled={!!q && !valid(q, response)}
                onClick={check}
              >
                {q ? "Check answer" : "Show worked solution"}
              </button>
              {q && (
                <button
                  className="link"
                  onClick={() => {
                    reveal(true);
                    show(true);
                    change("");
                  }}
                >
                  View solution without scoring
                </button>
              )}
            </div>
          ) : local && peek ? (
            <WorkedSolution q={local} />
          ) : local ? (
            <Review q={local} response={response} />
          ) : (
            <div
              role="status"
              className={
                "review " + (q && !peek ? (pass ? "pass" : "fail") : "")
              }
            >
              <h3>
                {q && !peek ? (pass ? "Correct" : "Incorrect") : "Self-review"}
              </h3>
              {scan?.official && (
                <p>
                  Published key · <b>{scan.official}</b>
                </p>
              )}
              <p>
                {scan ? "Archive result" : "Answer"} ·{" "}
                <b>
                  {scan?.answer ??
                    q?.answer ??
                    "Disputed — see the cases below"}
                </b>
              </p>
              {mock ? (
                mock.why.map((s, i) => (
                  <p key={i}>
                    <Inline text={s} />
                  </p>
                ))
              ) : (
                <div className="xp-why">{scan?.why ?? drill?.[3]}</div>
              )}
              {scan?.key && (
                <a
                  className="link"
                  href={scan.key}
                  target="_blank"
                  rel="noreferrer"
                >
                  Official key ↗
                </a>
              )}
              {drill?.[4] && (
                <a
                  className="link"
                  target="_blank"
                  rel="noreferrer"
                  href={drill[4]}
                >
                  Source exercise ↗
                </a>
              )}
            </div>
          )}
          {failed && (
            <p role="alert">
              Browser storage unavailable. This review was not saved.
            </p>
          )}
          <div className="xp-row">
            {index > 0 && (
              <a className="secondary" href={link(bank[index - 1])}>
                Previous
              </a>
            )}
            {result && (
              <button
                className="link"
                onClick={() => {
                  show(false);
                  reveal(false);
                  change("");
                }}
              >
                Retry
              </button>
            )}
            <a
              className="primary"
              href={bank[index + 1] ? link(bank[index + 1]) : back}
            >
              {bank[index + 1] ? "Next" : "Finish set"} <ChevronRight />
            </a>
          </div>
        </div>
      </section>
      {scan && (
        <>
          <a
            className="link"
            target="_blank"
            rel="noreferrer"
            href={scan.source}
          >
            GATE CS {e.label} · Original paper ↗
          </a>
          <Credit />
        </>
      )}
      <Storage />
    </div>
  );
}
