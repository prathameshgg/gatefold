import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { dayMs } from "../review";
import { topics } from "./topics";
import { taskLink, type ExpectedSchedule } from "./schedule";
import type { Entry } from "./catalog";
import "./targets.css";

function groupTasks(items: Entry[]) {
  const blocks: Entry[][] = [];
  for (const item of items) {
    const last = blocks.at(-1);
    if (
      !last ||
      last.length === 12 ||
      last[0].group !== item.group ||
      !!last[0].mock !== !!item.mock
    )
      blocks.push([item]);
    else last.push(item);
  }
  return blocks;
}
function Blocks({ items }: { items: Entry[] }) {
  return (
    <div className="target-links">
      {groupTasks(items).map((list) => (
        <a href={taskLink(list[0], "planner", list)} key={list[0].id}>
          <span>
            {topics[list[0].group - 1].name}
            {list.some((e) => e.mock) ? " · Mock content" : ""}
          </span>
          <b>{list.length} →</b>
        </a>
      ))}
    </div>
  );
}
export function Targets({ plan }: { plan: ExpectedSchedule }) {
  const [offset, pick] = useState(0);
  const { days, total, done, schedule, reviews, pending } = plan;
  const index = Math.min(offset, Math.max(0, days - 1));
  const day = schedule[index];
  const first = day?.items[0];
  const covered = total - pending.length;
  return (
    <section className="panel pad expected-target">
      <div className="split">
        <a className="link" href="#expected">
          Expected 30 · {covered.toLocaleString("en")} /{" "}
          {total.toLocaleString("en")} covered
        </a>
        <b>{days ? days + " days through 16 Jan" : "January schedule ended"}</b>
      </div>
      <progress max={total} value={covered} aria-label="Expected 30 coverage" />
      {day ? (
        <>
          <div className="split">
            <h2>
              {index ? "Planned practice" : "Today’s priority"} ·{" "}
              {index
                ? day.items.length + " new"
                : done + " / " + day.target + " new"}
            </h2>
            <select
              aria-label="Expected 30 practice date"
              value={index}
              onChange={(e) => pick(+e.target.value)}
            >
              {schedule.map((d, i) => (
                <option key={d.date} value={i}>
                  {i === 0 ? "Today · " : ""}
                  {new Date(d.date * dayMs).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    timeZone: "UTC",
                  })}{" "}
                  · {d.items.length} left
                </option>
              ))}
            </select>
          </div>
          <p>
            {pending.length} unseen across PYQs, drills and untimed mocks.
            Missed work rolls forward. Work in sets of up to 12. Up to 10
            reviews are extra.
          </p>
          {(day.items.some((e) => e.mock) ||
            (!index && reviews.some((e) => e.mock))) && (
            <p>
              <b>Mock spoilers.</b> This day includes questions from Gatefold’s
              full tests. Untimed answers do not change exam scores.
            </p>
          )}
          <div className="target-actions">
            {!index && reviews.length > 0 && (
              <a
                className="secondary"
                href={taskLink(reviews[0], "planner", reviews)}
              >
                Review {reviews.length} due <ArrowRight />
              </a>
            )}
            {first ? (
              <a
                className="primary"
                href={taskLink(
                  first,
                  "planner",
                  day.items.filter((q) => !!q.mock === !!first.mock),
                )}
              >
                {index
                  ? "Practise ahead"
                  : first.mock
                    ? "Open mock practice"
                    : "Start new questions"}
                <ArrowRight />
              </a>
            ) : (
              <b>
                {pending.length
                  ? "Daily target reached"
                  : "All questions covered"}
              </b>
            )}
          </div>
          {!index && reviews.length > 0 && (
            <details>
              <summary>Retries and spaced recall · {reviews.length}</summary>
              <Blocks items={reviews} />
            </details>
          )}
          {first && (
            <details open key={index}>
              <summary>New questions · {day.items.length}</summary>
              <Blocks items={day.items} />
            </details>
          )}
        </>
      ) : (
        <p>
          {pending.length
            ? pending.length + " still unseen. Continue from the topic list."
            : "All questions covered."}
        </p>
      )}
      <a className="link" href="#revision">
        Review weak topics →
      </a>
    </section>
  );
}
export function ExpectedRevision({ plan }: { plan: ExpectedSchedule }) {
  const { retry, due, groups } = plan;
  const active = groups.filter(
    (g) => g.retry.length || g.due.length || g.misses,
  );
  const queue = retry.length ? retry : due.length ? due : plan.pending;
  const first = queue[0];
  if (!groups.length) return null;
  return (
    <section className="panel pad expected-target">
      <div className="split">
        <h2>Expected 30</h2>
        <a className="link" href="#planner">
          Daily targets →
        </a>
      </div>
      <p>
        {retry.length} to retry · {due.length} due for recall ·{" "}
        {plan.pending.length} unseen
      </p>
      {first && (
        <a
          className="primary"
          href={taskLink(
            first,
            "revision",
            queue.filter((q) => !!q.mock === !!first.mock),
          )}
        >
          {retry.length
            ? "Retry mistakes"
            : due.length
              ? "Start recall"
              : "Try a new question"}
          {first.mock ? " · Mock content" : ""}
          <ArrowRight />
        </a>
      )}
      {!!active.length && (
        <details open>
          <summary>Priority topics · {active.length}</summary>
          <div className="target-links">
            {active.map((g) => {
              const queue = g.retry.length
                ? g.retry
                : g.due.length
                  ? g.due
                  : g.fresh;
              const e = queue[0];
              return (
                <a
                  key={g.group}
                  href={
                    e
                      ? taskLink(
                          e,
                          "revision",
                          queue.filter((q) => !!q.mock === !!e.mock),
                        )
                      : "#expected/" + g.group
                  }
                >
                  <span>
                    {g.name}
                    {e?.mock ? " · Mock content" : ""}
                    <small>
                      {g.graded ? g.right + "/" + g.graded + " correct · " : ""}
                      {g.retry.length} retries · {g.due.length} due
                      {g.misses ? " · " + g.misses + " timed mock misses" : ""}
                    </small>
                  </span>
                  <ArrowRight size={16} />
                </a>
              );
            })}
          </div>
        </details>
      )}
    </section>
  );
}
