import { WorkedSolution } from "./WorkedSolution";
import {
  FocusStart,
  FocusPause,
  FocusBar,
  FocusEnd,
  Scratchpad,
  useStudyFocus,
} from "./StudyFocus";
import { useState, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import {
  bank,
  chapters,
  subset,
  Rich,
  Title,
  fmt,
  label,
  go,
  years,
  type Props,
  Metrics,
} from "./common";
import {
  matchSet,
  correct,
  valid,
  score,
  type Question,
  type Progress,
} from "./model";
export const failures = (q: Question, p: Progress) =>
  p.history.filter((a) => a.id === q.id && !correct(q, a.response));
export const missed = (p: Progress) =>
  bank.filter((q) => failures(q, p).length);
export function Statement({ q }: { q: Question }) {
  return (
    <>
      <div className="statement">
        {q.text.split(/(\[code\][\s\S]*?\[\/code\])/g).map((text, i) =>
          text.startsWith("[code]") ? (
            <pre className="snippet" key={i}>
              <code>
                <Rich s={text.slice(6, -7)} />
              </code>
            </pre>
          ) : (
            <Rich key={i} s={text} />
          ),
        )}
      </div>
      {q.scan && (
        <a
          className="link"
          target="_blank"
          rel="noreferrer"
          href={"/questions/" + q.scan}
        >
          View original exam question ↗
        </a>
      )}
    </>
  );
}
export function Review({ q, response }: { q: Question; response: string }) {
  const pass = correct(q, response);
  const expected = matchSet(q, response);
  const diff = (a: string, b: string) =>
    Array.from(a)
      .filter((x) => !b.includes(x))
      .join(", ");
  return (
    <div className={"review " + (pass ? "pass" : "fail")} role="status">
      <h3 className="inline">
        {pass ? <CheckCircle2 /> : <XCircle />}
        {pass ? "Correct" : "Incorrect"} · {pass ? "+" : ""}
        {fmt(score(q, response))} marks
      </h3>
      <p>
        Your answer <b>{response}</b>　 {q.key ? "Official" : "Verified"} answer{" "}
        <b>{q.answer}</b>
      </p>
      {!pass && (
        <p>
          {q.type === "NAT" ? (
            "Your value falls outside the accepted answer."
          ) : (
            <>
              {diff(response, expected) &&
                "Incorrect selection: " + diff(response, expected) + ". "}
              {q.type === "MSQ" &&
                diff(expected, response) &&
                "Missing: " +
                  diff(expected, response) +
                  ". All and only valid options are required."}
            </>
          )}
        </p>
      )}
      <WorkedSolution q={q} />
      <a className="link" href={"#notes/" + q.chapter}>
        <BookOpen size={16} /> Revise {chapters[q.chapter - 1].name}
      </a>
      {!pass && (
        <p>
          <a href={"#revision/" + q.id} className="link">
            See targeted revision <ArrowRight size={16} />
          </a>
        </p>
      )}
      <div className="sources">
        <a target="_blank" rel="noreferrer" href={q.reference}>
          {q.scan ? "Exam paper" : "GATE Overflow"}
        </a>
        <a target="_blank" rel="noreferrer" href={q.source}>
          PracticePaper
        </a>
        {q.key && (
          <a href={q.key} rel="noreferrer" target="_blank">
            Official key
          </a>
        )}
      </div>
    </div>
  );
}
export function saveAnswer(
  { p, save }: Props,
  q: Question,
  response: string,
  position?: (
    id: string,
    time: number,
  ) => Partial<Progress> & { updates: Record<string, number> },
) {
  const time = Date.now();
  const cursor = !position
    ? { updates: { ...p.updates } }
    : position(q.id, time);
  if (!correct(q, response))
    Object.assign(cursor.updates, { ["m:" + q.id]: time });
  save({
    ...p,
    history: [
      ...p.history,
      { id: q.id, time, response, uid: crypto.randomUUID?.() },
    ],
    mastered: p.mastered.filter((id) => id !== q.id || correct(q, response)),
    ...cursor,
  });
}
export function Practice({
  p,
  save,
  mode,
  target,
  sidebarToggle,
}: { sidebarToggle: ReactNode; mode: string; target?: string } & Props) {
  const retry = mode.startsWith("retry");
  const adaptive = mode === "revision";
  const planned = mode === "plan" || adaptive;
  const list = planned
    ? (target ?? "")
        .split(",")
        .slice(0, 5)
        .flatMap((id) => bank.filter((q) => q.id === id))
    : retry
      ? mode === "retry"
        ? missed(p)
        : bank.filter((q) => q.id === mode.slice(6))
      : subset(Number(mode) || 0);
  const [index, setIndex] = useState(() =>
    retry || planned
      ? 0
      : Math.max(
          0,
          list.findIndex((q) => q.id === (target ?? p.positions[mode])),
        ),
  );
  function position(id: string, time = Date.now()) {
    return {
      updates: {
        ...p.updates,
        ["p:" + mode]: time,
        ...(!retry ? { lastMode: time } : {}),
      },
      positions: { ...p.positions, [mode]: id },
      lastMode: retry ? p.lastMode : mode,
    };
  }
  const [fresh, setFresh] = useState<string[]>(() =>
    retry || planned ? list.map((q) => q.id) : [],
  );
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [finished, finish] = useState(false);
  const [start] = useState(p.history.length);
  const session = useStudyFocus(
    list,
    planned && location.hash.endsWith("/focus"),
  );
  const { round, step, done } = session;
  const q = round ? list.find((x) => x.id === round.ids[step]) : list[index];
  if (!q) return <Title title="No questions to retry" />;
  const latest = p.history.findLast((a) => a.id === q.id);
  const result = round
    ? round.answers[step]
    : fresh.includes(q.id)
      ? undefined
      : latest?.response;
  const response = result ?? round?.draft ?? draft[q.id] ?? "";
  const change = (s: string) =>
    round
      ? session.update({ ...round, draft: s })
      : setDraft({ ...draft, [q.id]: s });
  const answered = new Set(p.history.map((a) => a.id));
  const order = [...list.slice(index), ...list.slice(0, index)];
  const ids = order
    .filter((x) => !answered.has(x.id) || fresh.includes(x.id))
    .slice(0, 3)
    .map((x) => x.id);
  const exitFocus = () => {
    if (!round) return;
    if (!result) setDraft({ ...draft, [q.id]: round.draft });
    setIndex(list.indexOf(q));
    setFresh(
      fresh.filter(
        (id) => !round.ids.slice(0, round.answers.length).includes(id),
      ),
    );
    session.update(undefined);
    if (planned && location.hash.endsWith("/focus"))
      history.replaceState(history.state, "", location.hash.slice(0, -6));
    window.scrollTo(0, 0);
  };
  function move(i: number) {
    setIndex(i);
    if (!planned) save({ ...p, ...position(list[i].id) });
    window.scrollTo(0, 0);
  }
  const submit = () => {
    if (result || !valid(q, response)) return;
    saveAnswer({ p, save }, q, response, planned ? undefined : position);
    if (round) session.submit(response);
    setFresh(fresh.filter((id) => id !== q.id));
  };
  const name = adaptive
    ? "Targeted revision"
    : planned
      ? "Study set"
      : retry
        ? "Retry mistakes"
        : Number(mode)
          ? chapters[q.chapter - 1].name
          : "Mixed practice";
  if (finished)
    return (
      <>
        <Title
          title="Practice results"
          sub={
            retry
              ? "This retry session. Skips are unscored."
              : "Latest answers for this question set. Skipped questions have no penalty."
          }
        />
        <Metrics
          p={retry ? { ...p, history: p.history.slice(start) } : p}
          list={list}
          details
        />
        <div className="actions">
          <button className="secondary" onClick={() => finish(false)}>
            Review questions
          </button>
          <a className="primary" href="#wrong">
            Wrong answers <ArrowRight />
          </a>
        </div>
      </>
    );
  return (
    <div className={round ? "practice focus-study" : "practice"}>
      {round ? (
        <FocusBar session={session} exit={exitFocus} />
      ) : (
        <>
          {planned && (
            <a
              href={adaptive ? "#revision/" + q.id : "#planner"}
              className="link"
            >
              <ChevronLeft size={18} />{" "}
              {adaptive ? "Adaptive revision" : "Study planner"}
            </a>
          )}
          <Title
            title={name}
            sub={
              chapters[q.chapter - 1].name +
              " · Question " +
              (index + 1) +
              " of " +
              list.length
            }
          >
            <div className="solve-controls">
              <select
                aria-label="Jump to question"
                value={index}
                onChange={(e) => move(+e.target.value)}
              >
                {list.map((x, i) => (
                  <option key={x.id} value={i}>
                    {i + 1} of {list.length} · {label(x)}{" "}
                    {p.history.some((a) => a.id === x.id) &&
                    !fresh.includes(x.id)
                      ? "✓"
                      : ""}
                  </option>
                ))}
              </select>
              {sidebarToggle}
            </div>
          </Title>
          {ids.length > 0 && (
            <FocusStart
              count={ids.length}
              start={() => session.start(ids, draft[ids[0]] ?? "")}
            />
          )}
        </>
      )}
      {round && !round.since && !done ? (
        <FocusPause session={session} />
      ) : (
        <>
          <div className="panel exam" key={q.id}>
            {!round && (
              <div className="track">
                <i style={{ width: (100 * (index + 1)) / list.length + "%" }} />
              </div>
            )}
            <div className="examBody">
              <div className="split">
                <b>{label(q)}</b>
                <span className="inline">
                  <b className="badge">{q.type}</b>
                  {q.marks} mark{q.marks > 1 ? "s" : ""}
                </span>
              </div>
              <Statement q={q} />
              {round && <Scratchpad session={session} type={q.type} />}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submit();
                }}
              >
                <AnswerFields
                  q={q}
                  response={response}
                  change={change}
                  result={!!result}
                  renderOption={(s) => <Rich s={s} />}
                />
                {result ? (
                  <Review q={q} response={response} />
                ) : (
                  <button className="primary" disabled={!valid(q, response)}>
                    Submit answer <ArrowRight />
                  </button>
                )}
              </form>
            </div>
          </div>
          {round ? (
            done ? (
              <FocusEnd
                session={session}
                list={list}
                label={
                  adaptive
                    ? "Back to revision"
                    : planned
                      ? "Back to planner"
                      : "Return to practice"
                }
                exit={() => {
                  exitFocus();
                  if (planned)
                    location.hash = adaptive ? "revision/" + q.id : "planner";
                }}
              />
            ) : (
              result && (
                <div className="focus-next">
                  <button className="primary" onClick={session.next}>
                    Next question <ArrowRight />
                  </button>
                </div>
              )
            )
          ) : (
            <div className="split bottom">
              <button
                className="secondary"
                disabled={!index}
                onClick={() => move(index - 1)}
              >
                <ChevronLeft /> Previous
              </button>
              {result && (
                <button
                  className="link"
                  onClick={() => {
                    setFresh([...fresh, q.id]);
                    change("");
                  }}
                >
                  <RotateCcw size={16} /> Retry
                </button>
              )}
              <button
                className={result ? "primary" : "secondary"}
                onClick={() =>
                  index === list.length - 1
                    ? planned
                      ? (window.location.hash = adaptive
                          ? "revision/" + q.id
                          : "planner")
                      : finish(true)
                    : move(index + 1)
                }
              >
                {index === list.length - 1
                  ? adaptive
                    ? "Revision"
                    : planned
                      ? "Plan"
                      : "Finish"
                  : "Next"}{" "}
                <ChevronRight />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
export function Wrong({ p, save }: Props) {
  const all = missed(p);
  const [filters, setFilters] = useState(["", "", "", ""]);
  const list = all.filter((q) =>
    [
      q.chapter,
      q.year,
      q.type,
      p.mastered.includes(q.id)
        ? "Mastered"
        : correct(q, p.history.findLast((a) => a.id === q.id)!.response)
          ? "Corrected"
          : "Incorrect",
    ].every((x, i) => !filters[i] || String(x) === filters[i]),
  );
  return (
    <>
      <Title
        title="Wrong answers"
        sub={
          all.length +
          " questions with past mistakes · " +
          all.filter((q) => failures(q, p).length > 1).length +
          " repeated"
        }
      >
        {!!all.length && (
          <a href="#practice/retry" className="primary">
            <RotateCcw /> Retry all ({all.length})
          </a>
        )}
      </Title>
      <div className="actions filters">
        {[
          chapters.map((c) => c.name),
          years,
          ["MCQ", "MSQ", "NAT"],
          ["Incorrect", "Corrected", "Mastered"],
        ].map((opts, i) => {
          const title = [
            "All chapters",
            "All years",
            "All types",
            "All statuses",
          ][i];
          return (
            <select
              key={i}
              aria-label={title}
              value={filters[i]}
              onChange={(e) =>
                setFilters(
                  filters.map((v, j) => (i === j ? e.target.value : v)),
                )
              }
            >
              <option value="">{title}</option>
              {opts.map((v, j) => (
                <option key={v} value={i ? v : j + 1}>
                  {v}
                </option>
              ))}
            </select>
          );
        })}
      </div>
      {!list.length && (
        <div className="panel pad">
          {all.length
            ? "No mistakes match these filters."
            : "Incorrect submissions will appear here. Your history stays available after a successful retry."}
        </div>
      )}
      {list.map((q) => {
        const errors = failures(q, p),
          last = p.history.findLast((a) => a.id === q.id)!,
          master = p.mastered.includes(q.id);
        return (
          <div className="panel pad mistake" key={q.id}>
            <div className="split">
              <b>
                {label(q)} · {q.type} · {q.marks} mark{q.marks > 1 ? "s" : ""}
              </b>
              <span className="badge">
                {master ? "Mastered · " : ""}
                {correct(q, last.response)
                  ? "Latest correct"
                  : "Latest incorrect"}
              </span>
            </div>
            <h3>
              {chapters[q.chapter - 1].name} · {q.topic}
            </h3>
            <p>
              {errors.length > 1 ? "Repeated mistake · " : ""}
              {errors.length} failed · Last attempted{" "}
              {new Date(last.time).toLocaleString()} · Latest answer{" "}
              {last.response}
            </p>
            <details>
              <summary>Review question and attempts</summary>
              <Statement q={q} />
              {q.options.map((v, i) => (
                <p key={v}>
                  {"ABCD"[i]}. <Rich s={v} />
                </p>
              ))}
              {p.history
                .filter((a) => a.id === q.id)
                .map((a, i) => (
                  <p key={i}>
                    {new Date(a.time).toLocaleString()} · {a.response} ·{" "}
                    {correct(q, a.response) ? "Correct" : "Incorrect"}
                  </p>
                ))}
              <Review q={q} response={errors.at(-1)!.response} />
            </details>
            <div className="actions">
              <a className="primary" href={"#practice/retry-" + q.id}>
                Retry
              </a>
              <button
                className="secondary"
                onClick={() =>
                  save({
                    ...p,
                    updates: { ...p.updates, ["m:" + q.id]: Date.now() },
                    mastered: master
                      ? p.mastered.filter((id) => id !== q.id)
                      : [...p.mastered, q.id],
                  })
                }
              >
                {master ? "Undo mastery" : "Mark as mastered"}
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
}

export function AnswerFields({
  q,
  response,
  change,
  result,
  renderOption,
}: {
  q: Pick<
    Question,
    "type" | "answer" | "options" | "ranges" | "marks" | "acceptedSets"
  >;
  response: string;
  change: (s: string) => void;
  result: boolean;
  renderOption: (s: string) => ReactNode;
}) {
  return (
    <fieldset disabled={!!result}>
      <legend>
        {q.type === "NAT"
          ? "Enter a numerical answer"
          : q.type === "MSQ"
            ? "Select all correct options"
            : "Select one option"}
      </legend>
      {q.type === "NAT" ? (
        <input
          aria-label="Numerical answer"
          className="number"
          inputMode="decimal"
          value={response}
          onChange={(e) => change(e.target.value)}
          placeholder="Your answer"
        />
      ) : (
        <div>
          {Array.from("ABCD").map((x, i) => (
            <label
              key={x}
              className={
                "option " +
                (result && matchSet(q, response).includes(x)
                  ? "right"
                  : response.includes(x)
                    ? result
                      ? "bad"
                      : "chosen"
                    : "")
              }
            >
              <input
                type={q.type === "MCQ" ? "radio" : "checkbox"}
                name="answer"
                checked={response.includes(x)}
                onChange={() =>
                  change(
                    q.type === "MCQ"
                      ? x
                      : response.includes(x)
                        ? response.replace(x, "")
                        : [...response, x].sort().join(""),
                  )
                }
              />
              <b>{x}</b>
              {q.options[i] !== x && <span>{renderOption(q.options[i])}</span>}
            </label>
          ))}
        </div>
      )}
    </fieldset>
  );
}
