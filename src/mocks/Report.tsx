import { runId } from "./history";
import { Prompt, Inline } from "./Prompt";
import { useState } from "react";
import { subjects } from "../content";
import {
  clock,
  fmt,
  results,
  stats,
  groups,
  diagnose,
  duration,
  type Run,
  type Row,
  type Item,
} from "./engine";
export const subject = (id: string) => subjects.find((s) => s.id === id)!.name;
const accuracy = (s: ReturnType<typeof stats>) =>
  s.attempts ? fmt(s.accuracy) + "%" : "—";
const label = (r: Row) => subject(r.q.subject) + " · " + r.q.topic;
const formats = (r: Row) => r.q.type;
const delta = (x: number) => (x > 0 ? "+" : "") + fmt(x);
const unique = (runs: Run[]) =>
  runs.filter((r, i) => runs.findIndex((t) => t.paper === r.paper) === i);
export function Trend({ runs }: { runs: Run[] }) {
  const recent = unique(runs).reverse();
  const sets = recent.map((r) => results(r));
  const rows = sets.flat();
  const recurring = groups(rows, label).filter(
    (g) =>
      sets.filter((set) =>
        set.some((r) => label(r) === g.name && r.status === "Incorrect"),
      ).length > 1,
  );
  const first = stats(sets[0]),
    last = stats(sets.at(-1)!);
  const improved = groups(sets.at(-1)!, label).filter(
    (g) =>
      g.right === g.count &&
      sets
        .slice(0, -1)
        .some((set) =>
          set.some((r) => label(r) === g.name && r.status === "Incorrect"),
        ),
  );
  return (
    <section className="panel pad">
      <h2>Progress across papers</h2>
      <p>
        Latest sitting of each paper, in completion order · {sets.length} of 3
      </p>
      <div className="mock-scroll">
        <table>
          <thead>
            <tr>
              <th>Paper</th>
              <th>Score / 100</th>
              <th>Accuracy</th>
              <th>Attempted</th>
              <th>Elapsed</th>
              <th>Time per attempt¹</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((r, i) => {
              const s = stats(sets[i]);
              return (
                <tr key={runId(r)}>
                  <td>Mock {r.paper + 1}</td>
                  <td>{fmt(s.net)}</td>
                  <td>{accuracy(s)}</td>
                  <td>{s.attempts}/65</td>
                  <td>{clock(r.end - r.start)}</td>
                  <td>
                    {s.attempts ? clock((r.end - r.start) / s.attempts) : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p>¹ Includes navigation and skipped questions.</p>
      {sets.length > 1 && (
        <>
          <p>
            <b>First to latest</b> · {delta(last.net - first.net)} marks{" "}
            {first.attempts && last.attempts
              ? " · " +
                delta(last.accuracy - first.accuracy) +
                " percentage points in accuracy"
              : ""}{" "}
            ·{" "}
            {delta(
              (recent.at(-1)!.end -
                recent.at(-1)!.start -
                recent[0].end +
                recent[0].start) /
                60000,
            )}{" "}
            minutes.
          </p>
          <p>
            <b>Repeated misses</b> ·{" "}
            {recurring.map((g) => g.name).join(", ") ||
              "None across distinct papers"}
          </p>
          <p>
            <b>Previously missed, now correct</b> ·{" "}
            {improved.map((g) => g.name).join(", ") ||
              "No confirmed recoveries yet"}
          </p>
          <details>
            <summary>Subject progression · net marks</summary>
            <div className="mock-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Subject</th>
                    {recent.map((r) => (
                      <th key={runId(r)}>Mock {r.paper + 1}</th>
                    ))}
                    <th>Change</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((s) => {
                    const marks = sets.map(
                      (rows) =>
                        stats(rows.filter((r) => r.q.subject === s.id)).net,
                    );
                    return (
                      <tr key={s.id}>
                        <th>{s.name}</th>
                        {marks.map((v, i) => (
                          <td key={i}>{fmt(v)}</td>
                        ))}
                        <td>{delta(marks.at(-1)! - marks[0])}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </details>
        </>
      )}
    </section>
  );
}
function Breakdown({
  title,
  rows,
  by,
}: {
  title: string;
  rows: Row[];
  by: (r: Row) => string;
}) {
  return (
    <details>
      <summary>{title}</summary>
      <div className="mock-scroll">
        <table>
          <thead>
            <tr>
              <th>Group</th>
              <th>Net</th>
              <th>Right / Wrong / Blank</th>
              <th>Accuracy</th>
              <th>Time</th>
              <th>Focus</th>
            </tr>
          </thead>
          <tbody>
            {groups(rows, by)
              .sort((a, b) => b.marks - b.net - (a.marks - a.net))
              .map((g) => (
                <tr key={g.name}>
                  <th>{g.name}</th>
                  <td>
                    {fmt(g.net)} / {g.marks}
                  </td>
                  <td>
                    {g.right} / {g.wrong} / {g.blank}
                  </td>
                  <td>{accuracy(g)}</td>
                  <td>{clock(g.ms)}</td>
                  <td>
                    {g.slow
                      ? "Time risk"
                      : g.right === g.count
                        ? "Strong"
                        : g.wrong
                          ? "Revise"
                          : "Untested items"}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
function Plan({ rows, runs }: { rows: Row[]; runs: Run[] }) {
  const prior = unique(runs).flatMap(results);
  const priorities = groups(rows, label)
    .filter((g) => g.right < g.count)
    .map((g) => {
      const past = prior.filter(
        (r) => label(r) === g.name && r.status === "Incorrect",
      ).length;
      return {
        ...g,
        past,
        rank: g.marks - g.net + past * 2 + g.wrong + (g.slow ? 1 : 0),
      };
    })
    .sort((a, b) => b.rank - a.rank)
    .slice(0, 5);
  const strong = groups(rows, label)
    .filter((g) => g.right === g.count)
    .sort((a, b) => b.marks - a.marks);
  const slow = rows.filter((r) => r.cell.ms > r.budget && r.value <= 0);
  const lost = groups(rows, formats).sort(
    (a, b) => b.marks - b.net - (a.marks - a.net),
  )[0];
  return (
    <section className="panel pad">
      <h2>Before your next mock</h2>
      <p>
        <b>Strengths this sitting</b> ·{" "}
        {strong
          .slice(0, 5)
          .map((g) => g.name)
          .join(", ") || "No fully correct topic yet"}
      </p>
      <p>
        {priorities.length
          ? "Priorities reflect marks missed, earlier errors and time over budget. Skipped topics need a diagnostic first."
          : "Full marks. Revisit your slowest correct answer, Q" +
            (rows.slice().sort((a, b) => b.cell.ms - a.cell.ms)[0].i + 1) +
            ", using its shortcut."}
      </p>
      <ol className="mock-priorities">
        {priorities.map((g) => {
          const r = g.items
            .filter((r) => r.value <= 0)
            .sort(
              (a, b) =>
                Number(b.attempted) - Number(a.attempted) ||
                b.q.marks - a.q.marks,
            )[0];
          return (
            <li key={g.name}>
              <b>{g.name}</b> · {fmt(g.marks - g.net)} marks missed{" "}
              {g.past > 0 && " · " + g.past + " earlier error(s)"}
              <p>
                Redo Q{r.i + 1} ({r.q.type}) in {clock(r.budget)}. {r.q.tip}
              </p>
              <div className="mock-actions">
                <a
                  className="link"
                  href={"?subject=" + r.q.subject + "#notes/" + r.q.chapter}
                >
                  {
                    subjects.find((s) => s.id === r.q.subject)!.chapters[
                      r.q.chapter - 1
                    ].name
                  }{" "}
                  notes →
                </a>
                <a
                  className="link"
                  href={"?subject=" + r.q.subject + "#practice/" + r.q.chapter}
                >
                  Practice chapter →
                </a>
              </div>
            </li>
          );
        })}
      </ol>
      {priorities.length > 0 && (
        <>
          <p>
            <b>Next drill</b> · {lost.name} cost the most marks (
            {fmt(lost.marks - lost.net)}).{" "}
            {lost.name === "MSQ"
              ? "Justify each omitted option as well as each selection."
              : lost.name === "MCQ"
                ? "Eliminate choices before committing and flag uncertain selections for a second pass."
                : "Write a range estimate before calculating, then check units and rounding."}
          </p>
          <p>
            <b>Pacing</b> ·{" "}
            {slow.length
              ? "Reattempt " +
                slow.map((r) => "Q" + (r.i + 1)).join(", ") +
                " under a first-pass limit of 108 seconds per mark. These exceeded that budget without scoring."
              : stats(rows).blank
                ? "Scan the " +
                  stats(rows).blank +
                  " skipped items first and separate unfamiliar topics from questions you ran out of time for."
                : "All misses were inside the time budget. Check the assumptions behind each answer before moving on."}
          </p>
          <p>
            Today, work through the ranked items without the key. Tomorrow, try
            two unseen questions per listed topic. Recheck any misses after
            three days before moving to the next paper.
          </p>
        </>
      )}
    </section>
  );
}
export function Report({ run, runs }: { run: Run; runs: Run[] }) {
  const rows = results(run),
    s = stats(rows);
  const [filter, setFilter] = useState("All"),
    [area, setArea] = useState("");
  const estimate = Math.round(100 / (1 + Math.exp((35 - s.net) / 9)));
  return (
    <>
      <a className="link" href="#mocks">
        ← All mock tests
      </a>
      <h1>Mock {run.paper + 1} · Performance report</h1>
      {s.wrong > 0 && (
        <p>
          Review missed questions in{" "}
          <a className="link" href="#revision">
            Adaptive revision
          </a>{" "}
          or open your{" "}
          <a className="link" href="#planner">
            daily plan
          </a>
          .
        </p>
      )}
      <section className="panel pad mock-score">
        <div>
          <h2>{fmt(s.net)} / 100</h2>
          <p>
            {s.right} correct · {s.wrong} incorrect · {s.blank} unattempted
          </p>
        </div>
        <div>
          <b>{accuracy(s)}</b>
          <p>Accuracy</p>
        </div>
        <div>
          <b>{fmt(s.rate)}%</b>
          <p>Attempted</p>
        </div>
        <div>
          <b>{clock(run.end - run.start)}</b>
          <p>
            {run.end - run.start >= duration ? "Time expired" : "Time taken"}
          </p>
        </div>
        <div>
          <b>−{fmt(s.penalty)}</b>
          <p>MCQ deductions</p>
        </div>
      </section>
      <section className="panel pad">
        <h2>Performance breakdown</h2>
        <p>
          Illustrative percentile estimate · {estimate}/100. Assumes a
          hypothetical logistic score distribution with median 35 and scale 9.
          No cohort data. This is not a GATE rank prediction.
        </p>
        <Breakdown
          title="One-mark and two-mark questions"
          rows={rows}
          by={(r) => r.q.marks + " mark"}
        />
        <Breakdown title="Question formats" rows={rows} by={formats} />
        <Breakdown
          title="Subject results"
          rows={rows}
          by={(r) => subject(r.q.subject)}
        />
        <Breakdown
          title="Topic results and time risks"
          rows={rows}
          by={label}
        />
        <details>
          <summary>Possible causes of mistakes</summary>
          <p>
            These are hypotheses based on format, elapsed time, answer changes
            and incomplete selections. A response cannot establish intent. Time
            includes time away from an open question.
          </p>
          {groups(
            rows.filter((r) => r.reason),
            (r) => r.reason,
          ).map((g) => (
            <p key={g.name}>
              <b>{g.name}</b> · {g.items.map((r) => "Q" + (r.i + 1)).join(", ")}
            </p>
          ))}
        </details>
      </section>
      <Plan rows={rows} runs={runs.filter((r) => r.start < run.start)} />
      <Trend runs={runs} />
      <section className="panel pad">
        <h2>Question review</h2>
        <div className="mock-actions">
          <select
            aria-label="Filter outcome"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {["All", "Incorrect", "Unattempted", "Correct"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <select
            aria-label="Filter subject"
            value={area}
            onChange={(e) => setArea(e.target.value)}
          >
            <option value="">All subjects</option>
            {subjects.map((x) => (
              <option key={x.id} value={x.id}>
                {x.name}
              </option>
            ))}
          </select>
        </div>
        {rows
          .filter(
            (r) =>
              (!area || area === r.q.subject) &&
              (filter === "All" || r.status === filter),
          )
          .map((r) => (
            <details key={r.i}>
              <summary>
                Q{r.i + 1} · {label(r)} · {r.status} · {fmt(r.value)} /{" "}
                {r.q.marks}
              </summary>
              <p>
                {r.q.type} · {clock(r.cell.ms)} spent · {clock(r.budget)}{" "}
                suggested
              </p>
              <Prompt q={r.q} />
              {r.q.options.length > 0 && (
                <div className="exam-options">
                  {r.q.options.map((o, i) => (
                    <div key={i}>
                      <b>{"ABCD"[i]}.</b>
                      <Inline text={o} />
                    </div>
                  ))}
                </div>
              )}
              <p>
                <b>Your answer</b> {r.attempted ? r.cell.answer : "—"} ·{" "}
                <b>Correct answer</b> {r.q.answer}
              </p>
              <p>
                {r.reason && r.attempted && (
                  <b>Possible cause · {r.reason}. </b>
                )}
                <Inline text={diagnose(r)} />
              </p>
              <p>
                <b>Common pitfall</b> · {r.q.pitfall}
              </p>
              <h3>Worked solution</h3>
              <ol>
                {r.q.why.map((step) => (
                  <li key={step}>
                    <Inline text={step} />
                  </li>
                ))}
              </ol>
              <p>
                <b>Quick check</b> · {r.q.tip}
              </p>
            </details>
          ))}
      </section>
    </>
  );
}
