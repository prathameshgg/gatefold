import { account, scoped } from "../account.ts";
import { SidebarButton } from "../SidebarButton";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { Clock3, ArrowRight, Calculator, ClipboardList } from "lucide-react";
import { valid } from "../model";
import { Report, Trend } from "./Report";
import {
  advance,
  begin,
  papers,
  clock,
  results,
  stats,
  fmt,
  duration,
  statuses,
  state,
  type Run,
  type Action,
} from "./engine";
import "./mocks.css";
import { Prompt, Inline } from "./Prompt";
import { mockKey, mocksChanged, runId, mergeRuns, decodeRuns } from "./history";
import {
  mockEdited,
  readMocks as read,
  syncNow,
  status,
  subscribe,
} from "../sync";
const key = scoped(mockKey);
function MockSync() {
  const state = useSyncExternalStore(subscribe, status);
  if (!account) return null;
  return (
    <div className="mock-sync">
      <small title={state.detail} role="status">
        {state.label}
      </small>
      <button
        type="button"
        className="link"
        disabled={state.label === "Syncing…"}
        onClick={() => void syncNow()}
      >
        Sync now
      </button>
    </div>
  );
}
function Calc() {
  const [value, set] = useState("0"),
    [op, operation] = useState(""),
    [acc, store] = useState(0),
    [reset, replace] = useState(true);
  function press(x: string) {
    let n = Number(value);
    if (x === "C") {
      set("0");
      operation("");
      replace(true);
      return;
    }
    if (x === "±") {
      set(String(-n));
      return;
    }
    if (x === "⌫") {
      set(value.slice(0, -1).replace(/^-$|^$/, "0"));
      return;
    }
    if (x === "√" || x === "ln") {
      set(String(x === "√" ? Math.sqrt(n) : Math.log(n)));
      replace(true);
      return;
    }
    if (/[0-9.]/.test(x)) {
      if (!reset && x === "." && value.includes(".")) return;
      set((reset || value === "0" ? (x === "." ? "0" : "") : value) + x);
      replace(false);
      return;
    }
    if (op && !reset)
      n =
        op === "+"
          ? acc + n
          : op === "−"
            ? acc - n
            : op === "×"
              ? acc * n
              : op === "÷"
                ? acc / n
                : acc ** n;
    set(String(n));
    store(n);
    operation(x === "=" ? "" : x);
    replace(true);
  }
  return (
    <details className="mock-calc">
      <summary>
        <Calculator size={16} /> Calculator
      </summary>
      <div>
        <output>
          {op} {value}
        </output>
        {[
          "C",
          "⌫",
          "√",
          "ln",
          "7",
          "8",
          "9",
          "÷",
          "4",
          "5",
          "6",
          "×",
          "1",
          "2",
          "3",
          "−",
          "0",
          ".",
          "±",
          "+",
          "^",
          "=",
        ].map((x) => (
          <button key={x} onClick={() => press(x)}>
            {x}
          </button>
        ))}
      </div>
    </details>
  );
}
function Exam({
  r,
  change,
  now,
  error,
}: {
  r: Run;
  change: (a: Action) => void;
  now: number;
  error: string;
}) {
  const [collapsed, collapse] = useState(false);
  const [confirm, ask] = useState(false);
  const bank = papers[r.paper],
    i = r.index,
    q = bank[i],
    c = r.cells[i];
  const states = r.cells.map((v, n) => state(bank[n], v));
  const remaining = Math.max(
    0,
    Math.ceil((r.start + duration - now) / 1000) * 1000,
  );
  const invalid = c.answer && !valid(q, c.answer);
  function go(n: number) {
    ask(false);
    change(n >= 65 ? { summary: true } : { goto: n });
    window.scrollTo(0, 0);
  }
  const letters = "ABCD";
  const counts = statuses.map((_, k) => states.filter((s) => s === k).length);
  return (
    <section className="mock-exam">
      <div className="mock-bar">
        <b>CS · Mock {r.paper + 1}</b>
        <span role="timer" className={remaining <= 600000 ? "urgent" : ""}>
          <Clock3 size={18} /> {clock(remaining)}
        </span>
        <SidebarButton
          palette
          hidden={collapsed}
          onClick={() => collapse(!collapsed)}
        />
        <button
          onClick={() => {
            ask(false);
            change({ summary: !r.summary });
            window.scrollTo(0, 0);
          }}
        >
          {r.summary ? "Back to test" : "Review & submit"}
        </button>
      </div>
      <MockSync />
      {error && <p role="alert">{error}</p>}
      <div className={collapsed ? "mock-layout collapsed" : "mock-layout"}>
        <section className="mock-body">
          {r.summary ? (
            <>
              <h2>Review paper</h2>
              <p>
                {counts[2] + counts[4]} answered · {counts[3] + counts[4]}{" "}
                flagged · {65 - counts[2] - counts[4]} blank
              </p>
              <p>
                All valid answers count, including flagged ones. Incomplete
                numbers count as blank. The clock continues during review.
              </p>
              {confirm ? (
                <div className="mock-confirm" role="alert">
                  <b>Submit all 65 questions? Answers will be locked.</b>
                  <div className="mock-actions">
                    <button className="secondary" onClick={() => ask(false)}>
                      Cancel
                    </button>
                    <button
                      className="primary"
                      onClick={() => change({ finish: true })}
                    >
                      Confirm submission
                    </button>
                  </div>
                </div>
              ) : (
                <button className="primary" onClick={() => ask(true)}>
                  Submit test
                </button>
              )}
              {bank.map((item, n) => (
                <button className="mock-overview" key={n} onClick={() => go(n)}>
                  <b>
                    Q{n + 1} · {item.type} · {statuses[states[n]]} ·{" "}
                    {valid(item, r.cells[n].answer) ? r.cells[n].answer : "—"}
                  </b>
                  <Prompt q={item} />
                </button>
              ))}
            </>
          ) : (
            <>
              <div className="mock-actions">
                {["General Aptitude", "Computer Science"].map((section, k) => (
                  <button
                    className={Number(i >= 10) === k ? "primary" : "secondary"}
                    key={k}
                    onClick={() => go(k ? 10 : 0)}
                  >
                    {section}
                  </button>
                ))}
                <button
                  className="link palette-jump"
                  onClick={() =>
                    document
                      .querySelector(".mock-side")
                      ?.scrollIntoView({ block: "start" })
                  }
                >
                  Palette ↓
                </button>
                <Calc />
              </div>
              <div className="split mock-meta">
                <h2>Question {i + 1}</h2>
                <b>
                  {q.type} · +{q.marks} /{" "}
                  {q.type === "MCQ" ? "−" + q.marks + "/3" : "0"}
                </b>
              </div>
              <Prompt q={q} />
              {q.type === "NAT" ? (
                <label className="mock-number">
                  Numerical answer · exact value
                  <input
                    value={c.answer}
                    inputMode="decimal"
                    maxLength={24}
                    onChange={(e) => {
                      if (/^[+-]?\d*\.?\d*$/.test(e.target.value))
                        change({ answer: e.target.value });
                    }}
                  />
                  {invalid && (
                    <span role="alert">
                      Finish the number to save a valid answer.
                    </span>
                  )}
                  <span className="mock-actions">
                    {["−", ".", "⌫"].map((x) => (
                      <button
                        className="secondary"
                        key={x}
                        onClick={() =>
                          change({
                            answer:
                              x === "−"
                                ? c.answer.startsWith("-")
                                  ? c.answer.slice(1)
                                  : "-" + c.answer.replace(/^\+/, "")
                                : x === "⌫"
                                  ? c.answer.slice(0, -1)
                                  : c.answer.includes(".")
                                    ? c.answer
                                    : c.answer + ".",
                          })
                        }
                      >
                        {x}
                      </button>
                    ))}
                  </span>
                </label>
              ) : (
                <fieldset>
                  <legend>
                    {q.type === "MCQ"
                      ? "Select one option"
                      : "Select all correct options"}
                  </legend>
                  {q.options.map((v, n) => {
                    const l = letters[n];
                    return (
                      <label className="mock-choice" key={l}>
                        <input
                          type={q.type === "MCQ" ? "radio" : "checkbox"}
                          name="answer"
                          checked={c.answer.includes(l)}
                          onChange={() =>
                            change({
                              answer:
                                q.type === "MCQ"
                                  ? l
                                  : c.answer.includes(l)
                                    ? c.answer.replace(l, "")
                                    : [...c.answer, l].sort().join(""),
                            })
                          }
                        />
                        <b>{l}</b> <Inline text={v} />
                      </label>
                    );
                  })}
                </fieldset>
              )}
              <p>
                Answers save automatically. {c.flag ? "Marked for review." : ""}
              </p>
              <div className="mock-actions">
                <button
                  className="secondary"
                  disabled={!i}
                  onClick={() => go(i - 1)}
                >
                  Previous
                </button>
                <button
                  className="secondary"
                  onClick={() => change({ answer: "" })}
                >
                  Clear response
                </button>
                <button
                  className="secondary"
                  onClick={() => {
                    if (c.flag) change({ flag: false });
                    else {
                      change({
                        flag: true,
                        ...(i < 64 ? { goto: i + 1 } : { summary: true }),
                      });
                      window.scrollTo(0, 0);
                    }
                  }}
                >
                  {c.flag ? "Remove review mark" : "Mark for review & next"}
                </button>
                <button className="primary" onClick={() => go(i + 1)}>
                  Save & next <ArrowRight />
                </button>
              </div>
            </>
          )}
        </section>
        <div id="mock-palette" className="mock-side">
          <h3>Question palette</h3>
          <div className="mock-legend">
            {statuses.map((s, n) => (
              <span key={s}>
                <b data-state={n}>{counts[n]}</b>
                {s}
              </span>
            ))}
          </div>
          {[0, 10].map((start) => (
            <div key={start}>
              <h4>{start ? "Computer Science" : "General Aptitude"}</h4>
              <div className="mock-grid">
                {states.map((st, n) =>
                  n >= start && n < (start ? 65 : 10) ? (
                    <button
                      key={n}
                      data-state={st}
                      aria-label={"Q" + (n + 1) + " · " + statuses[st]}
                      aria-current={n === i}
                      onClick={() => go(n)}
                    >
                      {n + 1}
                    </button>
                  ) : null,
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Mocks({ arg }: { arg?: string }) {
  const [error, warn] = useState("");
  const [runs, update] = useState<Run[]>([]);
  const current = useRef<Run[]>([]);
  const unsaved = useRef(false);
  const [now, tick] = useState(Date.now);
  const [ready, init] = useState(false);
  const [intro, show] = useState(-1);
  function display(next: Run[]) {
    const selected = location.hash.split("/")[1];
    const idx = next.findIndex((r) => !r.end && runId(r) === selected);
    if (idx > 0)
      next = [next[idx], ...next.slice(0, idx), ...next.slice(idx + 1)];
    current.current = next;
    update(next);
  }
  function persist(next: Run[]) {
    next = mergeRuns(decodeRuns(next), []);
    if (unsaved.current) {
      try {
        next = mergeRuns(next, read());
      } catch {
        display(next);
        return;
      }
    }
    display(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
      unsaved.current = false;
      mockEdited();
      warn("");
    } catch {
      unsaved.current = true;
      warn(
        "Storage unavailable. Answers are in memory only. Keep this tab open.",
      );
    }
  }
  function change(a: Action) {
    const r = current.current[0];
    let history = current.current;
    if (!r || r.end) return;
    // A stale tab must not reopen a submitted sitting or lose a newer answer.
    if (!unsaved.current) {
      try {
        const saved = read();
        const latest = saved.find((t) => runId(t) === runId(r));
        if (JSON.stringify(latest) !== JSON.stringify(r)) {
          display(saved);
          return;
        }
        history = saved;
      } catch {
        warn("Could not verify the saved sitting. Keep this tab open.");
        return;
      }
    }
    const next = advance(r, a, Date.now());
    persist(history.map((t) => (runId(t) === runId(next) ? next : t)));
    if (next.end) {
      location.hash = "mocks/" + runId(next);
      if (account) void syncNow();
      window.scrollTo(0, 0);
    }
  }
  useEffect(() => {
    function load() {
      if (unsaved.current) return;
      try {
        display(read());
        init(true);
        warn("");
      } catch {
        warn(
          "Could not read mock history. Existing data has been left untouched.",
        );
      }
    }
    load();
    if (account) void syncNow();
    const listen = (e: StorageEvent) => {
      if (e.key === key) load();
    };
    function check() {
      const time = Date.now(),
        r = current.current[0];
      if (r && !r.end) {
        tick(time);
        if (time >= r.start + duration) change({});
      }
    }
    check();
    const t = setInterval(check, 500);
    window.addEventListener("storage", listen);
    window.addEventListener(mocksChanged, load);
    document.addEventListener("visibilitychange", check);
    return () => {
      clearInterval(t);
      window.removeEventListener("storage", listen);
      window.removeEventListener(mocksChanged, load);
      document.removeEventListener("visibilitychange", check);
    };
  }, [arg]);
  const active = runs[0] && !runs[0].end;
  useEffect(() => {
    if (active) {
      document.body.classList.add("taking-mock");
      return () => document.body.classList.remove("taking-mock");
    }
  }, [active]);
  if (!ready) return <p role="alert">{error || "Loading mock tests…"}</p>;
  if (active)
    return (
      <>
        {runs[1] && !runs[1].end && (
          <div className="mock-sync">
            Open attempts
            <select
              aria-label="Open attempts"
              value={runId(runs[0])}
              onChange={(e) => (location.hash = "mocks/" + e.target.value)}
            >
              {runs
                .filter((r) => !r.end)
                .map((r) => (
                  <option key={runId(r)} value={runId(r)}>
                    Mock {r.paper + 1} · {new Date(r.start).toLocaleString()}
                  </option>
                ))}
            </select>
          </div>
        )}
        <Exam
          key={runId(runs[0])}
          r={runs[0]}
          change={change}
          now={now}
          error={error}
        />
      </>
    );
  const report = runs.find((r) => runId(r) === arg || r.start === Number(arg));
  if (report)
    return (
      <div className="mocks">
        {error && <p role="alert">{error}</p>}
        <MockSync />
        <Report key={arg} run={report} runs={runs} />
      </div>
    );
  return (
    <div className="mocks">
      <div>
        <h1>Full-length mock tests</h1>
        <MockSync />
        {error && <p role="alert">{error}</p>}
        <p>GATE CS 2027 · 65 questions · 100 marks · 180 minutes per paper</p>
      </div>
      <div className="mock-cards">
        {papers.map((bank, i) => {
          const recent = runs.find((r) => r.paper === i);
          return (
            <section key={i} className="panel pad">
              <ClipboardList />
              <h2>Mock {i + 1}</h2>
              <p>
                {["MCQ", "MSQ", "NAT"]
                  .map((t) => bank.filter((q) => q.type === t).length + " " + t)
                  .join(" · ")}
              </p>
              {recent && (
                <a className="link" href={"#mocks/" + runId(recent)}>
                  Last score {fmt(stats(results(recent)).net)} / 100 →
                </a>
              )}
              <button
                className={intro === i ? "secondary" : "primary"}
                onClick={() => {
                  show(i);
                  requestAnimationFrame(() =>
                    document
                      .getElementById("mock-intro")
                      ?.scrollIntoView({ block: "center" }),
                  );
                }}
              >
                {recent ? "Retake" : "Instructions"} <ArrowRight />
              </button>
            </section>
          );
        })}
      </div>
      {intro >= 0 && (
        <section className="panel pad" id="mock-intro">
          <h2>Mock {intro + 1} · Instructions</h2>
          <p>
            Q1–10 cover General Aptitude (15 marks). Q11–65 cover CS including
            Engineering Mathematics (85 marks). You can switch sections at any
            time.
          </p>
          <p>
            Each correct answer earns 1 or 2 marks. Wrong MCQs lose one third of
            their value. MSQs require the exact set. Numerical answers must
            match the exact value. Wrong MSQs, wrong NATs and blanks earn zero.
          </p>
          <p>
            Selections save immediately, including marked answers. Use one tab.
            Leaving the page does not pause the timer. At three hours the paper
            locks automatically, even if you reopen it later. Time on a question
            includes time away from the tab. The calculator evaluates operations
            in entry order.
          </p>
          <button
            className="primary"
            onClick={() => {
              let history: Run[];
              try {
                history = unsaved.current
                  ? mergeRuns(current.current, read())
                  : read();
              } catch {
                warn(
                  "Storage unavailable. Check site storage before starting.",
                );
                return;
              }
              if (history[0] && !history[0].end) {
                display(history);
                return;
              }
              const now = Math.max(Date.now(), (history[0]?.start ?? 0) + 1);
              tick(now);
              const attempt = {
                ...begin(intro, now),
                id: crypto.randomUUID?.(),
              };
              persist([attempt, ...history]);
              location.hash = "mocks/" + runId(attempt);
              show(-1);
              window.scrollTo(0, 0);
            }}
          >
            Start mock {intro + 1}
          </button>
        </section>
      )}
      <p>
        {account
          ? "Attempts, scores and reports sync with your account. Before switching devices, use Sync now and wait for Synced. The timer keeps running."
          : "Guest attempts stay in this browser. Sign in and import guest progress to sync them."}{" "}
        Finish a paper before starting another. A retake keeps previous reports.
      </p>
      {runs.length > 0 && (
        <>
          <Trend runs={runs} />
          <section className="panel pad">
            <h2>All attempts</h2>
            {runs.map((r) => (
              <p key={runId(r)}>
                <a className="link" href={"#mocks/" + runId(r)}>
                  Mock {r.paper + 1} · {new Date(r.start).toLocaleString()} ·{" "}
                  {fmt(stats(results(r)).net)} / 100 →
                </a>
              </p>
            ))}
          </section>
        </>
      )}
    </div>
  );
}
