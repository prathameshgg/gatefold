import { loadExpected } from "./expected/schedule";
import { expectedChanged } from "./expected/history";
import { ExpectedRevision } from "./expected/Targets";
import { WorkedSolution } from "./WorkedSolution";
import { Correction } from "./mocks/Correction";
import { mocksChanged } from "./mocks/history";
import { topicId } from "./mocks/revision";
import { Statement } from "./Practice";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, BookOpen, ChevronRight, RotateCcw } from "lucide-react";
import { recallPrompt, revisionTopics } from "./adaptive";
import { subjects } from "./content";
import { label, Rich } from "./common";
import type { Progress } from "./model";
import { practiceOnly } from "./examBank";
import { mockHistory, questions, studyHistory } from "./studyHistory";
import { indiaDay, dayMs } from "./planner";
import { changed } from "./sync";
import "./revision.css";

type Topic = ReturnType<typeof revisionTopics>[number];
const filters = ["Retry", "Due", "New", "Reviewed"] as const;
const titles = {
  Retry: "Needs work",
  Due: "Review due",
  New: "Untested",
  Reviewed: "Reviewed",
};
function reminder(t: Topic) {
  if (t.category === "New") return "No answers yet";
  if (t.category === "Retry")
    return [t.open && t.open + " PYQ retries", t.mockMisses && "Mock weakness"]
      .filter(Boolean)
      .join(" · ");
  if (t.category === "Due") return "Review due";
  if (!Number.isFinite(t.next)) return "Marked mastered";
  return (
    "Review " +
    new Date(t.next * dayMs).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      timeZone: "UTC",
    })
  );
}
function Session({ t }: { t: Topic }) {
  const { first, row, focus } = t;
  const ch = subjects.find((s) => s.id === first.subject)!.chapters[
    first.q.chapter - 1
  ];
  const path = "?subject=" + first.subject;
  const elapsed = focus ? indiaDay(Date.now()) - indiaDay(focus.time) : 0;
  const prompt = focus?.q.topic ?? row.name;
  const steps = [
    t.retries && t.retries + " to retry",
    t.review && t.review + " due",
    t.fresh && t.fresh + " new",
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <section className="panel rev-session">
      <div className="rev-kicker">
        <RotateCcw size={16} /> {first.short} · {first.chapter}
      </div>
      <h2>{row.name}</h2>
      <p>
        {t.tried ? (
          <>
            {" "}
            {t.right} of {t.tried} correct on latest attempts
            {t.missed > 0 && (
              <>
                {" "}
                · {t.recovered} of {t.missed} previously missed questions
                corrected
              </>
            )}
          </>
        ) : t.mockMisses ? (
          "A mock flagged this concept. Try a related PYQ to check your understanding."
        ) : (
          "Start with a short diagnostic. Your answers will determine what to revise."
        )}
      </p>
      {focus && (
        <p className="rev-evidence">
          <b>{prompt}</b> · {label(focus.q)}
          <br />
          {focus.right === false ? (
            <>
              Missed {focus.errors} {focus.errors === 1 ? "time" : "times"}.{" "}
              {t.open > 1
                ? "Several questions in this topic still need work."
                : focus.errors > 1
                  ? "Try explaining each step before choosing an answer."
                  : "One unresolved question is an early signal. Check it with another attempt."}
            </>
          ) : (
            <>
              Last correct {elapsed} {elapsed === 1 ? "day" : "days"}
              ago. Solve it again from memory.
            </>
          )}
        </p>
      )}
      {t.category === "Reviewed" && (
        <p>
          {reminder(t)}.{" "}
          {t.recovered > 0 && "Your latest answers show improvement."}
        </p>
      )}
      {focus && !focus.right && (
        <p>{recallPrompt(focus.q, focus.response, focus.repeats)}</p>
      )}
      <details>
        <summary>Review {prompt}</summary>
        <p>
          Explain your approach aloud, then compare it with this chapter
          reminder.
        </p>
        <p>
          <Rich s={ch.rule} />
        </p>
        <p>
          <b>
            <Rich s={ch.formula} />
          </b>
        </p>
        {focus?.miss && (
          <>
            <h3>Revisit your mistake</h3>
            <Statement q={focus.miss.q} />
            <p>
              You answered {focus.miss.response} · Accepted answer{" "}
              {focus.miss.q.answer}
            </p>
            <WorkedSolution q={focus.miss.q} />
          </>
        )}
      </details>
      <div className="rev-actions">
        {t.ids.length > 0 && (
          <div>
            <a
              className="primary"
              href={path + "#practice/revision/" + t.ids.join(",")}
            >
              {t.category === "New" ? "Start diagnostic" : "Start revision"}{" "}
              <ArrowRight />
            </a>
            <p>{steps}</p>
          </div>
        )}
        <a className="link" href={path + "#notes/" + first.q.chapter}>
          <BookOpen size={17} /> Chapter notes
        </a>
      </div>
    </section>
  );
}
export function Revision({
  p,
  anchor,
  planner,
}: {
  p: Progress;
  anchor?: string;
  planner?: boolean;
}) {
  const [scope, choose] = useState("");
  const [filter, filterBy] = useState<Topic["category"]>();
  const [key, pick] = useState("");
  const [today, setDay] = useState(() => indiaDay(Date.now()));
  const [version, refresh] = useState(0);
  useEffect(() => {
    const tick = () => setDay(indiaDay(Date.now()));
    const update = () => {
      tick();
      refresh((v) => v + 1);
    };
    const timer = setInterval(tick, 30000);
    const events = [
      expectedChanged,
      changed,
      mocksChanged,
      "storage",
      "pageshow",
      "focus",
    ];
    events.forEach((e) => window.addEventListener(e, update));
    return () => {
      clearInterval(timer);
      events.forEach((e) => window.removeEventListener(e, update));
    };
  }, []);
  const { topics, errors, mocks, expected } = useMemo(() => {
    const { data, errors } = studyHistory(p);
    const mocks = mockHistory(today, errors);
    const expected = loadExpected(data, today, mocks, errors, scope);
    return {
      mocks,
      expected,
      topics: revisionTopics(
        practiceOnly,
        questions,
        data,
        today,
        mocks,
        expected?.boosts,
      ),
      errors,
    };
  }, [p, today, version, scope]);
  const pool = topics.filter((t) => !scope || scope === t.first.subject);
  const tasks = mocks.items.filter((m) => !scope || m.row.q.subject === scope);
  const correction = tasks.find((m) => m.id === anchor);
  if (correction) {
    const related = topics.find(
      (t) => topicId(t.first.subject, t.row.name) === correction.key,
    );
    return (
      <Correction
        key={correction.source}
        task={correction}
        planner={!!planner}
        related={related?.ids ?? []}
      />
    );
  }
  const linked =
    !filter && !scope && anchor
      ? pool.find((t) => t.row.items.some((e) => e.q.id === anchor))
      : undefined;
  const active =
    filter ??
    linked?.category ??
    filters.find((f) => pool.some((t) => t.category === f));
  const list = pool.filter((t) => t.category === active);
  const selected = linked ?? list.find((t) => t.row.key === key) ?? list[0];
  return (
    <div className="revision">
      <div className="split rev-top">
        <div>
          <h1>Adaptive revision</h1>
          <p>Based on your answers across {subjects.length} subjects</p>
        </div>
        <select
          aria-label="Revision subject"
          value={scope}
          onChange={(e) => {
            choose(e.target.value);
            filterBy(undefined);
            pick("");
          }}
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
        <p role="alert">Could not read all progress for {errors.join(", ")}.</p>
      )}
      {expected && <ExpectedRevision plan={expected} />}
      {tasks.length > 0 && (
        <section className="panel rev-queue mock-queue">
          <h3>
            Mock corrections · {tasks.filter((m) => m.due <= today).length}{" "}
            ready
          </h3>
          <div>
            {tasks.map((m) => (
              <a key={m.id} href={"#revision/" + m.id}>
                <span>
                  <small>
                    {m.row.q.subject.toUpperCase()} · Mock {m.paper + 1} · Q
                    {m.row.i + 1} · {m.row.attempted ? "Incorrect" : "Skipped"}
                  </small>
                  <b>
                    {m.row.q.topic} · {m.topic}
                  </b>
                  <small>
                    {m.due > today
                      ? "Next review " +
                        new Date(m.due * dayMs).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          timeZone: "UTC",
                        })
                      : m.right
                        ? "Spaced recall"
                        : "Retry"}
                    {m.mistakes > 1 && " · " + m.mistakes + " misses"}
                  </small>
                </span>
                <ChevronRight size={18} />
              </a>
            ))}
          </div>
        </section>
      )}
      <div className="rev-tabs">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={active === f}
            onClick={() => {
              filterBy(f);
              pick("");
            }}
          >
            {titles[f]}
            <strong>{pool.filter((t) => t.category === f).length}</strong>
          </button>
        ))}
      </div>
      {selected ? (
        <div className="rev-grid">
          <Session key={selected.row.key + selected.focus?.time} t={selected} />
          <section className="panel rev-queue">
            <h3>
              {active === "New" ? "Choose a diagnostic" : "Topic priorities"}
            </h3>
            <div>
              {list.map((t) => (
                <button
                  key={t.row.key}
                  aria-pressed={selected === t}
                  onClick={() => {
                    filterBy(t.category);
                    pick(t.row.key);
                    if (matchMedia("(max-width: 760px)").matches)
                      document
                        .querySelector(".rev-session")
                        ?.scrollIntoView({ block: "start" });
                  }}
                >
                  <span>
                    <small>
                      {t.first.short} · {reminder(t)}
                    </small>
                    <b>{t.row.name}</b>
                    <small>
                      {t.tried
                        ? Math.round((t.right * 100) / t.tried) + "% correct · "
                        : ""}
                      {t.row.marks} past marks
                    </small>
                  </span>
                  <ChevronRight size={17} />
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="panel pad">
          <h2>No topics in this group</h2>
          <p>Choose another group above to keep studying.</p>
        </div>
      )}
      <details className="panel pad">
        <summary>How revision adapts</summary>
        <p>
          Mock corrections use submitted papers only. Wrong answers and
          questions skipped after flagging or spending at least 30 seconds
          become review tasks. Correcting a mistake schedules spaced recall. A
          correct retake clears that question. PYQ accuracy stays separate.
        </p>
        <p>
          Each topic uses your latest answer per distinct PYQ. Repeated misses,
          unresolved questions and past marks raise priority. A miss suggests a
          topic to check. It cannot tell whether you misunderstood the rule or
          made a slip.
        </p>
        <p>
          Correct answers come back after 1, 3, 7 and then 14 days as you answer
          correctly on different days in India. A miss resets the interval.
          Marking a miss mastered removes it from retries. Shared questions
          count once across subjects.
        </p>
        <p>
          Sets combine retries, due reviews and unseen questions from the same
          topic when available. Answers count toward your{" "}
          <a className="link" href="#planner">
            study planner
          </a>
          .
        </p>
      </details>
    </div>
  );
}
