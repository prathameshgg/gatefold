import { ExpectedAnalytics } from "./expected/Analytics";
import { loadExpected } from "./expected/schedule";
import { expectedChanged } from "./expected/history";
import { mockRevision } from "./mocks/revision";
import "./preparation.css";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { subjects } from "./content";
import { fmt, subject } from "./common";
import { studyHistory, questions } from "./studyHistory";
import { practiceOnly } from "./examBank";
import { readMocks, changed } from "./sync";
import { mocksChanged } from "./mocks/history";
import { indiaDay, dayMs } from "./review";
import { preparation, rate } from "./preparation";
import type { Progress } from "./model";

type Tally = Parameters<typeof rate>[0];
type Source = "pyq" | "mock" | "both";
const sources = ["pyq", "mock", "both"] as const;
const labels = { pyq: "PYQs", mock: "Mocks", both: "Combined" };
const pct = (v: number) => Number(v.toFixed(1)) + "%";
const percent = (t: Tally) => (t.tried ? pct(rate(t)!) : "—");
const date = (day: number) =>
  new Date(day * dayMs).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
  });
const link = (id: string) => (id ? "?subject=" + id : "?") + "#analytics";
function Delta({ now, prior }: { now: Tally; prior: Tally }) {
  const a = rate(now),
    b = rate(prior);
  if (a === null || b === null)
    return <span title="Both periods need attempts">—</span>;
  const n = Number((a - b).toFixed(1));
  return (
    <b className={n > 0 ? "gain" : n < 0 ? "decline" : ""}>
      {n > 0 ? "+" : ""}
      {n} pp
    </b>
  );
}
export function Preparation({ p, all }: { p: Progress; all: boolean }) {
  const [version, refresh] = useState(0);
  const [today, setDay] = useState(() => indiaDay(Date.now()));
  const [span, period] = useState(7);
  const [source, filter] = useState<Source>("both");
  const [selected, inspect] = useState(5);
  const [expand, more] = useState(false);
  const scope = all ? "" : subject.id;
  useEffect(() => {
    const tick = () => setDay(indiaDay(Date.now()));
    const update = () => {
      tick();
      refresh((v) => v + 1);
    };
    const events = [
      expectedChanged,
      changed,
      mocksChanged,
      "storage",
      "pageshow",
      "focus",
    ];
    events.forEach((e) => window.addEventListener(e, update));
    const timer = setInterval(tick, 30000);
    return () => {
      clearInterval(timer);
      events.forEach((e) => window.removeEventListener(e, update));
    };
  }, []);
  const { report, errors, plan, filtered } = useMemo(() => {
    const { data, errors } = studyHistory(p);
    let runs: ReturnType<typeof readMocks> = [];
    try {
      runs = readMocks();
    } catch {
      errors.push("mock tests");
    }
    const mocks = mockRevision(runs, today);
    const plan = loadExpected(data, today, mocks, errors);
    const filtered =
      scope && plan ? loadExpected(data, today, mocks, errors, scope) : plan;
    return {
      plan,
      filtered,
      report: preparation(
        practiceOnly,
        questions,
        data,
        runs,
        today,
        span,
        scope,
      ),
      errors,
    };
  }, [p, scope, version, span, today]);
  const { overall: o, periods, weak, sittings } = report;
  const selectedPeriod = periods[selected];
  const { both, pyq, mock } = o.current;
  const names = new Map(subjects.map((s) => [s.id, s.name]));
  const rows = [...report.subjects].sort(
    ([, a], [, b]) =>
      (rate(a.current[source]) ?? 101) - (rate(b.current[source]) ?? 101) ||
      b.current[source].tried - a.current[source].tried,
  );
  return (
    <div className="prep">
      <div className="split">
        <div>
          <h1>Analytics</h1>
          <p>Preparation across PYQs and submitted mocks</p>
        </div>
        <select
          aria-label="Analytics subject"
          value={scope}
          onChange={(e) => (location.href = link(e.target.value))}
        >
          <option value="">All subjects</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
      {errors.length > 0 && (
        <p role="alert">
          Incomplete data for {errors.join(", ")}. Saved history is unchanged.
        </p>
      )}
      <section className="panel prep-totals">
        <div>
          <span>Overall accuracy</span>
          <strong>{percent(both)}</strong>
          <small>
            {both.right} / {both.tried} correct
          </small>
        </div>
        <div>
          <span>PYQ accuracy</span>
          <strong>{percent(pyq)}</strong>
          <small>
            {pyq.tried} / {report.available} attempted
          </small>
        </div>
        <div>
          <span>Mock accuracy</span>
          <strong>{percent(mock)}</strong>
          <small>
            {report.papers}/3 papers · {mock.tried} tried · {o.skipped} blank
          </small>
        </div>
        <div>
          <span>Weak concepts</span>
          <strong>{weak.length}</strong>
          <small>
            Corrected · {o.recovered} PYQs · {o.corrected} mock questions
          </small>
        </div>
      </section>
      <details className="prep-method">
        <summary>How these numbers work</summary>
        <p>
          Accuracy is correct answers divided by attempted questions. Each
          shared PYQ counts once under the subject of its latest submission.
          Each mock paper contributes its latest completed sitting. Blanks and
          active tests are excluded from accuracy. Mock corrections update
          revision priorities and leave scores unchanged.
        </p>
        <p>
          Trends count every PYQ submission and every answered question in each
          completed mock, including retakes. Changes compare equal periods in
          India time and use percentage points (pp). A dash means there are no
          attempts to compare.
        </p>
      </details>
      {plan && filtered && (
        <ExpectedAnalytics
          key={scope}
          plan={plan}
          filtered={filtered}
          today={today}
          name={names.get(scope) ?? "All subjects"}
        />
      )}
      <div className="prep-duo">
        <section className="panel prep-card">
          <div className="split">
            <h2>Accuracy over time</h2>
            <select
              aria-label="Trend interval"
              value={span}
              onChange={(e) => {
                period(+e.target.value);
                inspect(5);
              }}
            >
              {[7, 14, 30].map((n) => (
                <option value={n} key={n}>
                  {n}-day periods
                </option>
              ))}
            </select>
          </div>
          <p>All attempts · choose a period to compare</p>
          {periods.some((d) => d.both.tried) ? (
            <>
              <div className="prep-bars">
                {periods.map((d, i) => (
                  <button
                    type="button"
                    key={d.end}
                    aria-pressed={selected === i}
                    aria-label={"Period ending " + date(d.end)}
                    onClick={() => inspect(i)}
                  >
                    <span className="prep-pair">
                      {(["pyq", "mock"] as const).map((k) => (
                        <span
                          key={k}
                          role="img"
                          className={"bar-" + k}
                          title={
                            labels[k] +
                            " · " +
                            percent(d[k]) +
                            " (" +
                            d[k].right +
                            "/" +
                            d[k].tried +
                            ")"
                          }
                          aria-label={
                            date(d.end) +
                            " " +
                            labels[k] +
                            " " +
                            percent(d[k]) +
                            " " +
                            d[k].right +
                            " of " +
                            d[k].tried
                          }
                          style={{
                            height: d[k].tried
                              ? "max(3px," + percent(d[k]) + ")"
                              : 0,
                          }}
                        />
                      ))}
                    </span>
                    <small>{date(d.end)}</small>
                  </button>
                ))}
              </div>
              <p>
                {date(selectedPeriod.end - span + 1)} –{" "}
                {date(selectedPeriod.end)} · {selectedPeriod.both.tried}{" "}
                attempts
              </p>
              <div className="prep-period">
                <span>Accuracy</span>
                <span>Previous</span>
                <span>Selected</span>
                <span>Change</span>
              </div>
              {sources.map((k) => (
                <div className="prep-period" key={k}>
                  <b>
                    <i className={"bar-" + k} />
                    {labels[k]}
                  </b>
                  {[
                    periods[selected - 1]?.[k] ?? { tried: 0, right: 0 },
                    selectedPeriod[k],
                  ].map((t, i) => (
                    <span key={i}>
                      {percent(t)}
                      <small>
                        {t.right}/{t.tried}
                      </small>
                    </span>
                  ))}
                  {selected ? (
                    <Delta
                      now={selectedPeriod[k]}
                      prior={periods[selected - 1][k]}
                    />
                  ) : (
                    <span>—</span>
                  )}
                </div>
              ))}
            </>
          ) : (
            <p className="prep-empty">
              No attempts in the last {span * 6} days. Answer a PYQ, submit a
              mock or select a longer interval.
            </p>
          )}
        </section>
        <section className="panel prep-card">
          <div className="split">
            <h2>Mock results</h2>
            <a href="#mocks" className="link">
              All mocks <ArrowUpRight size={15} />
            </a>
          </div>
          <p>
            {sittings.length}{" "}
            {sittings.length === 1 ? "submission" : "submissions"} ·{" "}
            {all
              ? "Net score including penalties"
              : subject.name + " marks only"}
          </p>
          {!sittings.length ? (
            <p className="prep-empty">
              Submit a mock to compare your score, accuracy and skips with past
              attempts.
            </p>
          ) : (
            <div className="prep-scroll">
              {sittings.map((r, i) => {
                const previous = sittings
                  .slice(i + 1)
                  .find((t) => t.paper === r.paper);
                const change = previous ? fmt(r.net - previous.net) : 0;
                return (
                  <a
                    key={r.id}
                    href={"#mocks/" + r.id}
                    className="prep-sitting"
                  >
                    <div>
                      <b>Mock {r.paper}</b>
                      {previous && (
                        <small className={change < 0 ? "decline" : "gain"}>
                          {change > 0 ? "+" : ""}
                          {change} marks vs prior sitting
                        </small>
                      )}
                      <small>
                        {new Date(r.time).toLocaleString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          timeZone: "Asia/Kolkata",
                        })}{" "}
                        IST
                      </small>
                    </div>
                    <div>
                      <strong>
                        {fmt(r.net)} / {r.marks}
                      </strong>
                      <small>
                        {r.attempts
                          ? pct(r.accuracy) + " correct"
                          : "No attempts"}{" "}
                        · {r.blank} blank
                      </small>
                    </div>
                    <ArrowRight size={16} />
                  </a>
                );
              })}
            </div>
          )}
        </section>
      </div>
      <section className="panel prep-card">
        <div className="split">
          <h2>Weak concepts</h2>
          <a className="link" href="#planner">
            Study planner <ArrowUpRight size={16} />
          </a>
        </div>
        <p>
          Open mistakes from both sources come first, followed by repeated
          misses. Flagged or long skips are tracked separately from wrong
          answers.
        </p>
        {!weak.length && (
          <p className="prep-empty">
            {both.tried
              ? "No outstanding mistakes. Keep up your spaced reviews."
              : "Attempt a PYQ or submit a mock to identify concepts to revise."}{" "}
            <a className="link" href="#revision">
              Adaptive revision
            </a>
          </p>
        )}
        {weak.slice(0, expand ? undefined : 5).map((g) => (
          <div className="prep-gap" key={g.subject + g.name}>
            <div>
              <small>
                {names.get(g.subject)}
                {g.mock.length && g.pyq.length ? " · Both sources" : ""}
              </small>
              <b>{g.name}</b>
            </div>
            <div>
              {g.pyq.length > 0 && (
                <a className="link" href={"#revision/" + g.pyq[0]}>
                  {g.pyq.length} PYQ {g.pyq.length === 1 ? "retry" : "retries"}{" "}
                  <ArrowRight size={14} />
                </a>
              )}
              {g.mock.length > 0 && (
                <a className="link" href={"#revision/" + g.mock[0]}>
                  {g.mock.length} mock{" "}
                  {g.mock.length === 1 ? "review" : "reviews"}
                  {g.skips ? " (" + g.skips + " skipped)" : ""}{" "}
                  <ArrowRight size={14} />
                </a>
              )}
            </div>
          </div>
        ))}
        {weak.length > 5 && (
          <button className="link" onClick={() => more(!expand)}>
            {expand ? "Show fewer" : "Show all " + weak.length + " concepts"}
          </button>
        )}
      </section>
      <section className="panel prep-card">
        <div className="split">
          <h2>Subject accuracy</h2>
          <select
            aria-label="Rank subjects by"
            value={source}
            onChange={(e) => filter(e.target.value as Source)}
          >
            {sources.map((k) => (
              <option key={k} value={k}>
                {labels[k]} · lowest first
              </option>
            ))}
          </select>
        </div>
        <p>
          Select a subject for its breakdown. Counts show correct / attempted.
          Change compares {labels[source].toLowerCase()} accuracy over the last
          two {span}-day periods.
        </p>
        <div className="prep-line prep-label">
          <span>Subject</span>
          {sources.map((k) => (
            <span key={k}>{labels[k]}</span>
          ))}
          <span>Change</span>
        </div>
        {rows.map(([id, s]) => (
          <a
            className="prep-line"
            href={link(id)}
            aria-current={id === scope ? "page" : undefined}
            key={id}
          >
            <b>
              {names.get(id)} <ArrowUpRight size={14} />
            </b>
            {sources.map((k) => {
              const t = s.current[k];
              return (
                <div
                  key={k}
                  className={"prep-cell " + (source === k ? "ranked" : "")}
                >
                  <small>{labels[k]}</small>
                  <span>{percent(t)}</span>
                  <small>
                    {t.right}/{t.tried}
                  </small>
                </div>
              );
            })}
            <div>
              <Delta now={s.recent[source]} prior={s.previous[source]} />
            </div>
          </a>
        ))}
      </section>
    </div>
  );
}
