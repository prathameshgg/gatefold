import { useState, useEffect } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Presentation,
  BookOpen,
} from "lucide-react";
import { begin, scheduleLessons, slidesFor } from "./lessonSchedule";
import { dayMs, indiaDay } from "./review";
import { subject, chapters, Rich, label, type Props } from "./common";
import { subjects } from "./content";
import rows from "./content/lessonRows.json";
import studies from "./content/gaStudy.json";
import { entries } from "./examBank";
import { questions } from "./studyHistory";
import type { Entry } from "./trends";
import { type Progress, valid, correct } from "./model";
import {
  readSetting,
  writeSetting,
  readingIds,
  plannerChanged,
  type Field,
} from "./plannerSettings";
import { edited } from "./sync";
import { Statement, AnswerFields, Review, saveAnswer } from "./Practice";
import "./lessons.css";

function setting(key: Field) {
  try {
    return readSetting(key)?.value;
  } catch {
    return undefined;
  }
}
function href(items: Entry[]) {
  return (
    "?subject=" +
    items[0].subject +
    "#lesson/" +
    items.map((e) => e.q.id).join(",")
  );
}
function counts(items: Entry[]) {
  const count = items.filter((e) => !e.q.studyOnly).length;
  return (
    count +
    " PYQ" +
    (count === 1 ? "" : "s") +
    (items.length > count
      ? " + " +
        (items.length - count) +
        " reading" +
        (items.length - count > 1 ? "s" : "")
      : "")
  );
}
export function LessonPlan({
  today,
  data,
}: {
  today: number;
  data: Progress[];
}) {
  const [, refresh] = useState(0);
  const [error, flag] = useState(false);
  const [when, id] = setting("priority")?.split(":") ?? [];
  const priority = Number(when) <= today ? id : "";
  const read = new Set(readingIds.filter((k) => setting(k) === "read"));
  const {
    schedule,
    total,
    done,
    previous,
    subjects: ids,
    pending,
  } = scheduleLessons(entries, data, today, priority, read);
  const day = schedule[0];
  if (!day)
    return (
      <section className="panel sprint split">
        <h2>
          Mock season · {previous} / {total} January PYQs
        </h2>
        <a className="primary" href="#mocks">
          Open mocks <ArrowRight />
        </a>
      </section>
    );
  const blocks = (d: typeof day) =>
    Array.from(d.blocks, ([s, items]) => (
      <a key={s} className="lesson-link" href={href(items)}>
        <strong>{items[0].short}</strong> {counts(items)}{" "}
        <ChevronRight size={16} />
      </a>
    ));
  return (
    <section className="panel sprint">
      <div className="split">
        <div>
          <span className="lesson-kicker">
            <Presentation size={18} /> 2–16 January · Daily slides
          </span>
          <h2>
            {!pending.length
              ? "January pass complete"
              : day.blocks.size
                ? "Today’s PYQ lesson"
                : "Daily target reached"}
          </h2>
        </div>
        <div className="lesson-count">
          <strong>
            {done} / {day.target}
          </strong>{" "}
          today
        </div>
      </div>
      <span className="track">
        <i
          style={{
            width: Math.min(100, (100 * done) / (day.target || 1)) + "%",
          }}
        />
      </span>
      <p>
        {previous + done} of {total.toLocaleString("en-IN")} scored entries
        covered · {read.size} of {studies.length} reading slides · Mocks from 17
        Jan
      </p>
      {pending.length > 0 ? (
        <>
          <div className="lesson-choose">
            <label>
              Start with
              <select
                aria-label="First subject today"
                value={ids.includes(priority) ? priority : ids[0]}
                onChange={(e) => {
                  try {
                    writeSetting("priority", today + ":" + e.target.value);
                    edited();
                    refresh((x) => x + 1);
                  } catch {
                    flag(true);
                  }
                }}
              >
                {subjects
                  .filter((s) => ids.includes(s.id))
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.full} ·{" "}
                      {pending.filter((e) => e.subject === s.id).length} left
                    </option>
                  ))}
              </select>
            </label>
            {day.blocks.size > 0 && (
              <a className="primary" href={href([...day.blocks.values()][0])}>
                Start slides <ArrowRight />
              </a>
            )}
          </div>
          {error && <p role="alert">Could not save today’s subject.</p>}
          <div className="lesson-links">{blocks(day)}</div>
          <details>
            <summary>Day-by-day schedule · {schedule.length} days left</summary>
            <p>
              Read a topic, then solve its PYQs. Each subject entry counts once
              from 2 Jan, including questions listed under two subjects. Older
              attempts stay in your history. The four GA readings have no
              reliable key and carry no marks.
            </p>
            <p>
              Choose the first subject for today. Other subjects fill any
              remaining places. You can study ahead. Missed work spreads over
              the remaining days at midnight IST.
            </p>
            {schedule.map((d) => (
              <div className="lesson-date" key={d.date}>
                <b>
                  {new Date(d.date * dayMs).getUTCDate()} Jan · {d.count} left
                </b>
                <div className="lesson-links">{blocks(d)}</div>
              </div>
            ))}
          </details>
        </>
      ) : (
        <a href="#mocks" className="link">
          View mock tests
        </a>
      )}
    </section>
  );
}
const lookup = new Map(entries.map((e) => [e.q.id, e]));
const mapping: Record<string, Record<string, string[]>> = rows;
export function Lesson({ p, save, ids }: { ids: string } & Props) {
  const items = [...new Set(ids.split(","))].flatMap((id) => {
    const e = lookup.get(id);
    return e?.subject === subject.id ? [e] : [];
  });
  const slides = slidesFor(items);
  const currentDay = indiaDay(Date.now());
  const attempts = new Map(
    p.history
      .filter((a) => indiaDay(a.time) >= Math.min(begin, currentDay))
      .map((a) => [a.id, a.response]),
  );
  const [draft, set] = useState<Record<string, string>>({});
  const [, refresh] = useState(0);
  const [error, flag] = useState(false);
  useEffect(() => {
    const reload = () => refresh((n) => n + 1);
    window.addEventListener(plannerChanged, reload);
    window.addEventListener("storage", reload);
    return () => {
      window.removeEventListener(plannerChanged, reload);
      window.removeEventListener("storage", reload);
    };
  }, []);
  const covered = (e: Entry) =>
    e.q.studyOnly ? !!setting(e.q.id as Field) : attempts.has(e.q.id);
  const missing = slides.findIndex((s) => !s.note && !covered(s.item));
  const [index, select] = useState(() => {
    if (missing < 0) return 0;
    return slides[missing - 1]?.note ? missing - 1 : missing;
  });
  const [returnTo, remember] = useState<number>();
  function move(n: number, origin?: number) {
    remember(origin);
    select(n);
    window.scrollTo(0, 0);
  }
  const slide = slides[index];
  const back = (
    <a className="link" href="#planner">
      <ChevronLeft size={16} /> Daily schedule
    </a>
  );
  const scored = items.filter((e) => !e.q.studyOnly && covered(e));
  const right = scored.filter((e) =>
    correct(questions.get(e.q.id)!, attempts.get(e.q.id)!),
  ).length;
  if (!slide)
    return (
      <div className="panel pad notes">
        {back}
        <h2>{missing < 0 ? "Lesson complete" : "Lesson paused"}</h2>
        <p>
          {right} correct out of {scored.length} answered ·{" "}
          {items.filter((e) => !covered(e)).length} remaining
        </p>
        {missing >= 0 && (
          <button className="secondary" onClick={() => move(missing)}>
            First unanswered
          </button>
        )}{" "}
        <a className="primary" href="#planner">
          Return to schedule <ArrowRight />
        </a>
      </div>
    );
  const { item, note } = slide;
  const ch = chapters[item.q.chapter - 1];
  const id = item.q.id;
  const q = questions.get(id);
  const study = studies.find((s) => s.id === id);
  const result = attempts.get(id);
  const response = result ?? draft[id] ?? "";
  const keys = mapping[subject.id][item.topic];
  const noteIndex = slides.findLastIndex((s, i) => i <= index && s.note);
  const related = slides.slice(noteIndex + 1).findIndex((s) => s.note);
  return (
    <div className="practice focus-study lesson">
      <div className="split">
        {back}
        <b>
          {subject.name} · {items.filter(covered).length} / {items.length}{" "}
          covered
        </b>
      </div>
      <div className="split lesson-nav">
        <select
          aria-label="Jump to slide"
          value={index}
          onChange={(e) => move(+e.target.value)}
        >
          {slides.map(({ note, item }, i) => (
            <option key={i} value={i}>
              {i + 1} ·{" "}
              {note
                ? "Notes · " + item.topic
                : (covered(item) ? "✓ " : "") +
                  item.q.year +
                  " " +
                  item.q.paper +
                  " Q" +
                  item.q.no}
            </option>
          ))}
        </select>
        <span>
          Slide {index + 1} / {slides.length}
        </span>
      </div>
      <div className="panel exam" key={index}>
        <div className="track">
          <i style={{ width: (100 * (index + 1)) / slides.length + "%" }} />
        </div>
        <div className="examBody">
          <span className="lesson-kicker">
            {ch.name} ·{" "}
            {note
              ? "Revision"
              : study
                ? "Reading only"
                : "Topic question " +
                  (index - noteIndex) +
                  " of " +
                  (related < 0 ? slides.length - noteIndex - 1 : related)}
          </span>
          {note ? (
            <div className="lesson-notes">
              <h1>{item.topic}</h1>
              {keys.map((key) => (
                <div key={key}>
                  <h3>{key}</h3>
                  <Rich s={ch.rows.find((r) => r[0] === key)![1]} />
                </div>
              ))}
              {subject.id === "dbms" &&
                item.topic === "Keys & attribute closure" && (
                  <div>
                    <h3>Attribute closure</h3>Start with the proposed key.
                    Whenever every attribute on the left of a dependency is
                    present, add its right side. Repeat until nothing changes. A
                    superkey reaches every attribute. Remove each member in turn
                    and repeat to test minimality.
                  </div>
                )}
              <details>
                <summary>Chapter rule, formula and worked example</summary>
                <Rich s={ch.rule} />
                <div className="formula">
                  <Rich s={ch.formula} />
                </div>
                <b>Worked example</b>
                <br />
                <Rich s={ch.example} />
              </details>
              <details>
                <summary>More from {ch.name}</summary>
                {ch.rows
                  .filter(([key]) => !keys.includes(key))
                  .map(([key, text]) => (
                    <section key={key}>
                      <h3>{key}</h3>
                      <Rich s={text} />
                    </section>
                  ))}
              </details>
              <p>
                Up next ·{" "}
                {counts(
                  slides
                    .slice(
                      index + 1,
                      related < 0 ? undefined : index + 1 + related,
                    )
                    .map((s) => s.item),
                )}
              </p>
            </div>
          ) : q ? (
            <>
              <div className="split">
                <b>
                  {label(q)} · {q.type} · {q.marks}M
                </b>
                <button className="link" onClick={() => move(noteIndex, index)}>
                  <BookOpen size={16} /> Topic notes
                </button>
              </div>
              <Statement q={q} />
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!result && valid(q, response))
                    saveAnswer({ p, save }, q, response);
                }}
              >
                <AnswerFields
                  q={q}
                  response={response}
                  change={(v) => set({ ...draft, [id]: v })}
                  result={!!result}
                  renderOption={(s) => <Rich s={s} />}
                />
                {result ? (
                  <Review q={q} response={result} />
                ) : (
                  <button className="primary" disabled={!valid(q, response)}>
                    Submit answer <ArrowRight />
                  </button>
                )}
              </form>
            </>
          ) : (
            study && (
              <>
                <h2>
                  GA · {study.year} {study.paper} Q{study.no}
                </h2>
                <img
                  className="figure"
                  src={"/questions/" + study.scan}
                  alt="General Aptitude exam question"
                />
                <details>
                  <summary>Discussion · {study.topic}</summary>
                  <p>{study.why}</p>
                </details>
                {covered(item) ? (
                  <b>Read ✓</b>
                ) : (
                  <button
                    className="primary"
                    onClick={() => {
                      try {
                        writeSetting(id as Field, "read");
                        edited();
                        refresh((x) => x + 1);
                      } catch {
                        flag(true);
                      }
                    }}
                  >
                    Mark as read
                  </button>
                )}
                {error && <p role="alert">Unable to save reading progress.</p>}
              </>
            )
          )}
        </div>
      </div>
      <div className="split bottom">
        <button
          className="secondary"
          disabled={!index}
          onClick={() => move(index - 1)}
        >
          <ChevronLeft /> Previous
        </button>
        <button
          className={note || covered(item) ? "primary" : "secondary"}
          onClick={() => move(returnTo ?? index + 1)}
        >
          {index === slides.length - 1
            ? "Summary"
            : note
              ? returnTo
                ? "Back to PYQ"
                : "Try PYQs"
              : covered(item)
                ? "Next slide"
                : "Skip"}
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
