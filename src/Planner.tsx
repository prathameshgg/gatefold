import { loadExpected } from "./expected/schedule";
import { expectedChanged } from "./expected/history";
import { Targets } from "./expected/Targets";
import { LessonPlan } from "./Lessons";
import { mocksChanged } from "./mocks/history";
import { scoped } from "./account.ts";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Focus,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import { entries } from "./examBank";
import { mockHistory, questions, studyHistory } from "./studyHistory";
import type { Progress } from "./model";
import { buildPlan, dayMs, examDates, examDay, indiaDay } from "./planner";
import {
  choices,
  plannerChanged,
  readSetting,
  writeSetting,
  type Field,
} from "./plannerSettings";
import { changed, edited } from "./sync";
import { quadrants } from "./trends";
import "./planner.css";

const format = (day: number, options: Intl.DateTimeFormatOptions) =>
  new Date(day * dayMs).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    ...options,
  });
function load(key: Field) {
  try {
    return readSetting(key)?.value;
  } catch {
    return null;
  }
}
export function Planner({ p }: { p: Progress }) {
  const [today, setToday] = useState(() => indiaDay(Date.now()));
  const [date, setDate] = useState(() => load("date") ?? examDates[0]);
  const [pace, setPace] = useState(() => {
    const value = Number(load("pace"));
    return choices.includes(value) ? value : 0;
  });
  const [offset, select] = useState(0);
  const [revision, refresh] = useState(0);
  const [unsaved, flag] = useState(false);
  const exam = examDay(date === "CS1" || date === "CS2" ? examDates[0] : date);
  function set(key: Field, value: string) {
    if (key === "date") setDate(value);
    else setPace(Number(value));
    select(0);
    try {
      writeSetting(key, value);
      edited();
    } catch {
      flag(true);
    }
  }
  useEffect(() => {
    const tick = () => setToday(indiaDay(Date.now()));
    const reload = () => {
      tick();
      refresh((n) => n + 1);
    };
    const hydrate = () => {
      setDate(load("date") ?? examDates[0]);
      setPace(Number(load("pace") ?? 0));
    };
    const storage = (event: StorageEvent) => {
      if (event.key === null || event.key.startsWith(scoped("planner:")))
        hydrate();
      reload();
    };
    const timer = setInterval(tick, 30000);
    window.addEventListener(plannerChanged, hydrate);
    window.addEventListener(expectedChanged, reload);
    window.addEventListener(changed, reload);
    window.addEventListener(mocksChanged, reload);
    window.addEventListener("storage", storage);
    window.addEventListener("pageshow", reload);
    document.addEventListener("visibilitychange", reload);
    return () => {
      clearInterval(timer);
      window.removeEventListener(plannerChanged, hydrate);
      window.removeEventListener(expectedChanged, reload);
      window.removeEventListener(changed, reload);
      window.removeEventListener(mocksChanged, reload);
      window.removeEventListener("storage", storage);
      window.removeEventListener("pageshow", reload);
      document.removeEventListener("visibilitychange", reload);
    };
  }, []);
  useEffect(() => select(0), [today, date, pace]);
  const { plan, errors, data, expected } = useMemo(() => {
    const { data, errors } = studyHistory(p);
    const mocks = mockHistory(today, errors);
    const expected = loadExpected(data, today, mocks, errors);
    return {
      data,
      expected,
      plan: buildPlan(
        entries,
        questions,
        data,
        today,
        exam,
        pace,
        mocks,
        expected?.boosts,
      ),
      errors,
    };
  }, [p, revision, pace, today, exam]);
  const index = Math.min(offset, Math.max(0, plan.days - 1));
  const start = 7 * Math.floor(index / 7);
  const active = plan.schedule[index];
  const dates = plan.schedule.slice(start, start + 7);
  const firstSubject = active?.blocks[0]?.first.subject;
  const focusIds =
    active?.blocks
      .filter((b) => b.first.subject === firstSubject)
      .flatMap((b) => b.ids)
      .slice(0, 3) ?? [];
  return (
    <div className="planner">
      <div className="split plan-head">
        <div>
          <h1>Study planner</h1>
          <p>
            GATE CS 2027 · All 15 subjects ·{" "}
            <a className="link" href="#revision">
              Adaptive revision
            </a>
          </p>
        </div>
        <div className="plan-settings">
          <label>
            Exam session
            <select value={date} onChange={(e) => set("date", e.target.value)}>
              <option value={examDates[0]}>CS1 / CS2 · 6 Feb</option>
              <option value="CS1">CS1 · 6 Feb</option>
              <option value="CS2">CS2 · 6 Feb</option>
              <option value={examDates[1]}>CS3 · 7 Feb</option>
            </select>
          </label>
          <label>
            Extra practice / day
            <select value={pace} onChange={(e) => set("pace", e.target.value)}>
              {choices.map((n) => (
                <option key={n} value={n}>
                  {n || "Auto"}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      {unsaved && (
        <p role="alert">
          Planner preferences could not be saved on this device.
        </p>
      )}
      {errors.length > 0 && (
        <p role="alert">
          Could not read progress for {errors.join(", ")}. Those subjects are
          treated as unattempted.
        </p>
      )}
      {expected && <Targets key={today} plan={expected} />}
      <h2>Full syllabus · optional slides</h2>
      <p>
        Shared PYQs count toward Expected 30. The full syllabus pass has its own
        counter.
      </p>
      <LessonPlan today={today} data={data} />
      <h2>Adaptive practice</h2>
      <p>
        Optional practice until the exam. Your pace setting applies here. The
        Expected 30 target follows the January deadline.
      </p>
      <section className="panel plan-summary">
        <div>
          <span>
            <CalendarDays size={16} /> Study days left
          </span>
          <strong>{plan.days}</strong>
          <small>
            Until{" "}
            {format(exam, { day: "numeric", month: "short", year: "numeric" })}{" "}
            · IST
          </small>
        </div>
        <div>
          <span>Today’s progress</span>
          <strong>
            {plan.done}
            <small> / {plan.daily}</small>
          </strong>
          <span className="track">
            <i
              style={{
                width:
                  Math.min(100, (100 * plan.done) / (plan.daily || 1)) + "%",
              }}
            />
          </span>
        </div>
        <div>
          <span>PYQ accuracy</span>
          <strong>
            {plan.attempted
              ? Math.round((100 * plan.right) / plan.attempted) + "%"
              : "—"}
          </strong>
          <small>
            {plan.attempted
              ? plan.right + " of " + plan.attempted + " correct"
              : "No attempts yet"}
          </small>
        </div>
        <div>
          <span>Questions left</span>
          <strong>
            {(plan.unseen + plan.retries + plan.mockPending).toLocaleString(
              "en-IN",
            )}
          </strong>
          <small>
            {plan.unseen} new · {plan.retries} to retry
            {plan.mockPending > 0 && " · " + plan.mockPending + " mock"}
          </small>
        </div>
      </section>
      {plan.days > 0 && plan.gap > 0 && (
        <p className="plan-notice">
          With spaced reviews included, {plan.gap} new or missed questions may
          remain by exam day. New questions and retries alone need about{" "}
          {plan.needed} slots per day.
        </p>
      )}
      {active ? (
        <>
          <div className="split plan-week">
            <h2>
              {format(dates[0].date, { day: "numeric", month: "short" })} –{" "}
              {format(dates.at(-1)!.date, { day: "numeric", month: "short" })}
            </h2>
            <div className="inline">
              <button className="link" onClick={() => select(0)}>
                Today
              </button>
              <button
                aria-label="Previous week"
                disabled={!start}
                onClick={() => select(start - 7)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                aria-label="Next week"
                disabled={start + 7 >= plan.days}
                onClick={() => select(start + 7)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <div className="plan-days">
            {dates.map((d, i) => (
              <button
                key={d.date}
                aria-pressed={index === start + i}
                onClick={() => select(start + i)}
              >
                <span>{format(d.date, { weekday: "short" })}</span>
                <strong>{format(d.date, { day: "numeric" })}</strong>
                <small>{d.count ? d.count + " Q" : "Free"}</small>
              </button>
            ))}
          </div>
          <div className="split plan-tasks">
            <h2>
              {index === 0
                ? "Today’s plan"
                : format(active.date, {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                  })}
            </h2>
            <p>
              {active.blocks.length + active.mockTasks.length} study sets ·{" "}
              {active.count} questions
              {index === 0 ? " left" : " planned"}
            </p>
          </div>
          {!index && focusIds.length > 0 && (
            <div className="focus-start">
              <Focus size={21} />
              <div>
                <b>Start small · {active.blocks[0].first.short}</b>
                <small>
                  {focusIds.length}{" "}
                  {focusIds.length === 1 ? "question" : "questions"} from
                  today’s plan · No time limit
                </small>
              </div>
              <a
                className="primary"
                href={
                  "?subject=" +
                  firstSubject +
                  "#practice/plan/" +
                  focusIds.join(",") +
                  "/focus"
                }
              >
                Start focus
              </a>
            </div>
          )}
          {active.count > 0 && (
            <section
              className={
                "plan-mix" + (active.mockTasks.length ? " with-mocks" : "")
              }
              aria-label="Adaptive question mix"
            >
              <div>
                <strong>{active.mix.Retry}</strong> Weak topic retries
              </div>
              <div>
                <strong>{active.mix.Review}</strong> Spaced reviews
              </div>
              <div>
                <strong>{active.mix.Practice}</strong> New PYQs
              </div>
              {active.mockTasks.length > 0 && (
                <div>
                  <strong>{active.mockTasks.length}</strong>{" "}
                  {active.mockTasks.length === 1
                    ? "Mock review"
                    : "Mock reviews"}
                </div>
              )}
            </section>
          )}
          {!index && plan.done > 0 && (
            <p className="plan-feedback">
              {plan.done} distinct questions answered today. Incorrect answers
              move into the retry queue for the next study day.
            </p>
          )}
          {!active.count && (
            <div className="panel pad">
              <h2>
                <CheckCircle2 size={21} />{" "}
                {index === 0 && plan.done >= plan.daily
                  ? "Daily goal reached"
                  : "No questions due"}
              </h2>
              <p>
                Take a break or review your{" "}
                <a href="#wrong" className="link">
                  past mistakes
                </a>
                .
              </p>
            </div>
          )}
          <div className="plan-list">
            {active.mockTasks.map((m, i) => (
              <article className="panel plan-block mock-target" key={m.id}>
                <span className="plan-index">{i + 1}</span>
                <div>
                  <span className="plan-label">
                    {m.row.q.subject.toUpperCase()} · Mock {m.paper + 1} · Q
                    {m.row.i + 1}
                  </span>
                  <h3>{m.row.q.topic}</h3>
                  <p>
                    {m.spaced
                      ? "Spaced recall"
                      : m.row.attempted
                        ? "Missed question"
                        : "Skipped question"}{" "}
                    · {m.row.q.marks} {m.row.q.marks === 1 ? "mark" : "marks"}
                  </p>
                  <p>Related PYQs · {m.topic}</p>
                </div>
                <div className="plan-go">
                  <a
                    className={i === 0 ? "primary" : "secondary"}
                    href={"#revision/" + m.id + "/planner"}
                  >
                    {m.spaced ? "Review" : "Retry mock"} <ArrowRight />
                  </a>
                </div>
              </article>
            ))}
            {active.blocks.map((block, i) => {
              const { first, kind, ids, topic } = block;
              return (
                <article className="panel plan-block" key={ids.join("/")}>
                  <span className="plan-index">
                    {active.mockTasks.length + i + 1}
                  </span>
                  <div>
                    <span className="plan-label">
                      {first.short} · {first.chapter}
                    </span>
                    <h3>{topic.name}</h3>
                    {topic.mockMisses > 0 && (
                      <p className="plan-label">Also missed in a mock</p>
                    )}
                    {kind === "Retry" && (
                      <a className="link" href={"#revision/" + ids[0]}>
                        Review the mistake <ArrowRight size={15} />
                      </a>
                    )}
                    <p>
                      {quadrants[topic.quadrant]} · {topic.marks} past marks
                    </p>
                    <p>
                      {topic.accuracy === null
                        ? "No attempts yet"
                        : topic.accuracy +
                          "% accuracy on " +
                          topic.tried +
                          " attempted"}{" "}
                      ·{" "}
                      {kind === "Retry"
                        ? "Weak concept retry"
                        : kind === "Review"
                          ? "Spaced review"
                          : topic.weak
                            ? "New PYQs on a weak topic"
                            : "New PYQs"}
                    </p>
                  </div>
                  <div className="plan-go">
                    <a
                      className="link"
                      href={
                        "?subject=" +
                        first.subject +
                        "#notes/" +
                        first.q.chapter
                      }
                    >
                      <BookOpen size={16} /> Notes
                    </a>
                    <a
                      className={
                        i === 0 && !active.mockTasks.length
                          ? "primary"
                          : "secondary"
                      }
                      href={
                        "?subject=" +
                        first.subject +
                        "#practice/plan/" +
                        ids.join(",")
                      }
                    >
                      {kind} {ids.length} <ArrowRight />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        <section className="panel pad notes">
          <h2>{exam === today ? "Exam day" : "Exam date passed"}</h2>
          <p>
            Your study schedule ends the day before your selected session. Your
            history and{" "}
            <a className="link" href="#quick">
              revision notes
            </a>{" "}
            remain available.
          </p>
        </section>
      )}
      <details className="notes panel pad">
        <summary>How your plan updates</summary>
        <p>
          Topic and chapter marks from{" "}
          <a href="#trends" className="link">
            Exam trends
          </a>{" "}
          set the starting priority. High-weight topics, weak accuracy and
          missed questions move up. Difficulty is estimated. Easier topics gain
          priority in the last two weeks. Untried topics start neutral.
        </p>
        <p>
          The planner uses the latest answer per distinct exam question across
          subjects. Mastered mistakes leave the retry queue. Today’s total
          counts each question once, including regular practice. Skips do not
          count. Misses return the next study day. Correct answers become due
          after 1, 3, 7 and then 14 days of successful recall on separate dates.
          Overdue questions stay eligible until answered.
        </p>
        <p>
          Completed mocks reserve up to about 20% of your daily target for
          corrections and spaced recall. A related new PYQ moves up when
          available. Only submitted corrections count toward the mock portion of
          today’s target. Your original mock score stays fixed.
        </p>
        <p>
          Weak topics and spaced reviews each get about 20% of your target when
          available, rising toward 35% each in the final two weeks. Unused slots
          go to new PYQs first. Auto can trim the review share to fit a first
          pass before the exam.
        </p>
        <p>
          Auto divides the workload by remaining study days, targeting 10–50
          questions daily. Future days assume successful completion and adjust
          after practice or sync. Your exam session and daily target work
          offline and sync on{" "}
          <a className="link" href="#backup">
            connected devices
          </a>
          . Dates follow India Standard Time and the{" "}
          <a
            href="https://gate2027.iitm.ac.in/examination_schedule"
            target="_blank"
            rel="noreferrer"
            className="link"
          >
            tentative official schedule ↗
          </a>
          .
        </p>
      </details>
    </div>
  );
}
