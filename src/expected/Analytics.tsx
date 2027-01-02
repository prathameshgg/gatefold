import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { begin, deadline } from "../lessonSchedule";
import { coverage, topicSummary } from "./analytics";
import { taskLink, type ExpectedSchedule } from "./schedule";
import "./analytics.css";

const number = (n: number) => n.toLocaleString("en");
const pct = (n: number | null) => (n === null ? "—" : +n.toFixed(1) + "%");
const label = (date: number) => date - begin + 2 + " Jan";

function Pace({ plan, today }: { plan: ExpectedSchedule; today: number }) {
  const [selected, pick] = useState<number>();
  const c = coverage(plan, today);
  const active =
    c.days[(selected ?? today) - begin] ??
    (today < begin ? c.days[0] : c.days.at(-1)!);
  const max = Math.max(1, ...c.days.flatMap((d) => [d.target, d.done]));
  const ended = today >= deadline;
  return (
    <div className="ea-pace">
      <div className="split">
        <h3>All topics · finish by 16 Jan</h3>
        <strong
          className={
            c.gap || (ended && c.byDeadline < plan.total) ? "decline" : "gain"
          }
        >
          {c.state}
        </strong>
      </div>
      <div className="ea-metrics">
        <div>
          <small>Covered</small>
          <b>
            {number(c.progress)} / {number(plan.total)}
          </b>
          <small>{number(c.remaining)} unseen</small>
        </div>
        <div>
          <small>
            {ended ? "By 16 Jan" : today < begin ? "First target" : "New today"}
          </small>
          <b>
            {ended
              ? number(c.byDeadline)
              : [c.current?.done ?? 0, plan.schedule[0]?.target].join(" / ")}
          </b>
          <small>
            {ended ? "At the cutoff" : c.needed + " left for target"}
          </small>
        </div>
        <div>
          <small>{ended ? "Final pace" : "Recent pace"}</small>
          <b>{c.pace === null ? "—" : +c.pace.toFixed(1) + " / day"}</b>
          <small>
            {c.recent
              ? "Last " +
                c.recent +
                " full " +
                (c.recent === 1 ? "day" : "days")
              : "After one full day"}
          </small>
        </div>
      </div>
      <p>
        {ended ? (
          number(plan.total - c.byDeadline) + " still unseen at the cutoff."
        ) : !c.remaining ? (
          "You’ve covered the entire set. Keep revisiting mistakes."
        ) : (
          <>
            {c.gap > 0 && (
              <b>
                {number(c.gap)} short of the cumulative target through
                yesterday.{" "}
              </b>
            )}
            {c.needed
              ? "Cover " +
                number(c.needed) +
                " more to hit " +
                (today < begin ? "the first" : "today’s") +
                " target. "
              : "Today’s target is met. "}
            {plan.days > 1 && (
              <>
                After that, average{" "}
                {Math.ceil(
                  Math.max(0, c.remaining - c.needed) / (plan.days - 1),
                )}{" "}
                new per day for {plan.days - 1} more{" "}
                {plan.days === 2 ? "day" : "days"}.
              </>
            )}
          </>
        )}
      </p>
      {!!c.remaining && c.shortfall !== null && (
        <p>
          <b>At your recent pace</b> ·{" "}
          {c.shortfall
            ? number(c.shortfall) + " would remain after 16 Jan."
            : "You’re projected to finish by 16 Jan."}
        </p>
      )}
      <div className="ea-days" aria-label="Daily first attempts and targets">
        {c.days.map((d) => (
          <button
            type="button"
            key={d.date}
            aria-pressed={d === active}
            onClick={() => pick(d.date)}
            aria-label={
              label(d.date) +
              ", " +
              (d.date > today ? "planned" : d.done + " covered") +
              ", target " +
              d.target
            }
          >
            <span className="ea-plot">
              <i style={{ height: (100 * d.done) / max + "%" }} />
              <span style={{ bottom: (100 * d.target) / max + "%" }} />
            </span>
            {d.date - begin + 2}
          </button>
        ))}
      </div>
      <small>
        January · solid bars show new questions · lines show targets
      </small>
      <p className="ea-detail" aria-live="polite">
        <b>{label(active.date)}</b> ·{" "}
        {active.date > today
          ? active.target + " new planned"
          : active.done +
            " / " +
            active.target +
            " new · " +
            active.reviewed +
            " revisited · " +
            number(active.covered) +
            " covered in total"}
      </p>
      <details>
        <summary>How pace is calculated</summary>
        <p>
          Coverage counts each question once. The pace check uses an even split
          of the work left on 2 January over 15 days. It compares your total so
          far with the goal through yesterday. Today’s target redistributes
          remaining work through 16 January, including missed days. Recent pace
          includes days with zero new questions. All dates use India time.
        </p>
        <p>
          {c.baseline} already covered at the start, including {c.undated}{" "}
          undated saves. Undated saves count toward coverage only in the daily
          chart. Past targets are reconstructed from saved history.
        </p>
      </details>
      <a className="link" href="#planner">
        Open daily targets <ArrowRight size={15} />
      </a>
    </div>
  );
}
export function ExpectedAnalytics({
  plan,
  filtered,
  today,
  name,
}: {
  plan: ExpectedSchedule;
  filtered: ExpectedSchedule;
  today: number;
  name: string;
}) {
  const [order, setOrder] = useState("priority");
  const { rows, weak, right, graded, accuracy } = topicSummary(filtered);
  const sorted = rows
    .filter((g) => order !== "weak" || g.weak)
    .sort((a, b) =>
      order === "accuracy"
        ? (a.accuracy ?? 101) - (b.accuracy ?? 101)
        : order === "remaining"
          ? b.fresh.length - a.fresh.length
          : order === "topic"
            ? a.group - b.group
            : 0,
    );
  const [expanded, toggle] = useState(false);
  return (
    <section className="panel prep-card ea">
      <div className="split">
        <h2>Expected 30</h2>
        <a className="link" href="#expected">
          Browse questions <ArrowRight size={15} />
        </a>
      </div>
      <div className="ea-grid">
        <Pace plan={plan} today={today} />
        <div className="ea-topics">
          <div className="split">
            <h3>{name} · topic accuracy</h3>
            <select
              aria-label="Expected 30 topic order"
              value={order}
              onChange={(e) => {
                setOrder(e.target.value);
                toggle(false);
              }}
            >
              <option value="priority">Revision priority</option>
              <option value="weak">Weak only</option>
              <option value="accuracy">Lowest accuracy</option>
              <option value="remaining">Most unseen</option>
              <option value="topic">Lecture order</option>
            </select>
          </div>
          <p>
            <b>{pct(accuracy)}</b> · {right} / {graded} correct · {weak.length}{" "}
            weak {weak.length === 1 ? "topic" : "topics"}
          </p>
          <small>
            Latest graded answers only. Written reviews count toward coverage.
            Outstanding mistakes and timed mock misses flag weaknesses. Timed
            scores stay separate.
          </small>
          {!sorted.length && (
            <p>
              {!rows.length
                ? "No Expected 30 topics in this subject."
                : "No unresolved mistakes in this selection."}
            </p>
          )}
          {sorted.slice(0, expanded ? undefined : 4).map((g) => {
            const retry = g.retry[0];
            const href = retry
              ? taskLink(
                  retry,
                  "revision",
                  g.retry.filter((e) => !!retry.mock === !!e.mock),
                )
              : g.correction
                ? "#revision/" + g.correction.id
                : "#expected/" + g.group;
            const concept =
              retry?.local?.topic ?? retry?.mock?.topic ?? g.correction?.topic;
            return (
              <a key={g.group} className="ea-row" href={href}>
                <span>
                  <b>{g.name}</b>
                  <small>
                    {g.covered}/{g.count} covered ·{" "}
                    {g.graded
                      ? g.right + "/" + g.graded + " correct"
                      : "No graded answers"}
                  </small>
                  {concept && <small>Revisit {concept}</small>}
                  {g.weak && (
                    <small className="decline">
                      {[
                        g.retry.length ? g.retry.length + " to retry" : "",
                        g.misses
                          ? g.misses +
                            (g.misses === 1
                              ? " timed mock miss"
                              : " timed mock misses")
                          : "",
                        retry?.mock ? "Mock content" : "",
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </small>
                  )}
                </span>
                <span>
                  <b>{pct(g.accuracy)}</b>
                  <small>
                    {retry
                      ? "Retry"
                      : g.correction
                        ? "Correct mock"
                        : "Practise"}{" "}
                    →
                  </small>
                </span>
              </a>
            );
          })}
          <div className="split">
            {sorted.length > 4 && (
              <button
                className="link"
                aria-expanded={expanded}
                onClick={() => toggle(!expanded)}
              >
                {expanded
                  ? "Show fewer"
                  : "Show all " + sorted.length + " topics"}
              </button>
            )}
            <a className="link" href="#revision">
              Adaptive revision →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
