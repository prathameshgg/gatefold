import { useEffect, useState } from "react";
import {
  Coffee,
  Focus,
  Pause,
  Play,
  NotebookPen,
  CheckCircle2,
} from "lucide-react";
import { scoped } from "./account";
import { subject } from "./common";
import { correct, valid, type Question } from "./model";
import "./studyFocus.css";

type Round = {
  path: string;
  step: number;
  ids: string[];
  answers: string[];
  draft: string;
  notes: string;
  elapsed: number;
  since: number;
  breakUntil: number;
};
const storage = scoped("focus:" + subject.id);
function readRound(list: Question[], path: string) {
  try {
    const r: Round = JSON.parse(sessionStorage.getItem(storage) ?? "null");
    if (
      !r ||
      r.path !== path ||
      !Array.isArray(r.ids) ||
      !Number.isInteger(r.step) ||
      r.step < 0 ||
      r.step >= r.ids.length ||
      !r.ids.length ||
      r.ids.length > 3 ||
      !r.ids.every((id) => list.some((q) => q.id === id)) ||
      !Array.isArray(r.answers) ||
      r.answers.length > r.ids.length ||
      r.answers.length < r.step ||
      r.answers.length > r.step + 1 ||
      !r.answers.every((a, i) =>
        valid(
          list.find((q) => q.id === r.ids[i])!,
          a,
        ),
      ) ||
      typeof r.draft !== "string" ||
      typeof r.notes !== "string" ||
      !Number.isFinite(r.elapsed) ||
      !Number.isFinite(r.breakUntil)
    )
      return;
    return { ...r, since: 0 };
  } catch {
    return;
  }
}
function begin(path: string, ids: string[], draft = ""): Round {
  return {
    path,
    ids,
    draft,
    step: 0,
    answers: [],
    notes: "",
    elapsed: 0,
    since: Date.now(),
    breakUntil: 0,
  };
}
const spent = (round: Round) =>
  round.elapsed + (round.since ? Math.max(0, Date.now() - round.since) : 0);
function time(ms: number) {
  const seconds = Math.floor(ms / 1000);
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}

export function useStudyFocus(list: Question[], direct: boolean) {
  const path = location.hash;
  const [round, set] = useState<Round | undefined>(
    () =>
      readRound(list, path) ??
      (direct && list.length
        ? begin(
            path,
            list.slice(0, 3).map((q) => q.id),
          )
        : undefined),
  );
  const [storageError, warn] = useState(false);
  const step = round?.step ?? 0;
  const done = !!round && round.answers.length === round.ids.length;
  function update(next?: Round) {
    try {
      if (next) sessionStorage.setItem(storage, JSON.stringify(next));
      else sessionStorage.removeItem(storage);
    } catch {
      warn(true);
    }
    set(next);
  }
  function pause() {
    if (round?.since) update({ ...round, elapsed: spent(round), since: 0 });
  }
  useEffect(() => {
    if (!round) return;
    function away() {
      if (document.hidden) pause();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && round?.since) pause();
    }
    away();
    document.addEventListener("visibilitychange", away);
    window.addEventListener("pagehide", pause);
    window.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("visibilitychange", away);
      window.removeEventListener("pagehide", pause);
      window.removeEventListener("keydown", escape);
    };
  }, [round]);
  useEffect(() => {
    if (!round) return;
    // Store the initial question even if the first interaction is a reload.
    try {
      sessionStorage.setItem(storage, JSON.stringify(round));
    } catch {
      warn(true);
    }
  }, [round?.path]);
  function start(ids: string[], draft: string) {
    update(begin(path, ids, draft));
    window.scrollTo(0, 0);
  }
  function submit(answer: string) {
    if (!round || round.answers[step] || !round.since) return;
    const answers = [...round.answers, answer];
    update({
      ...round,
      answers,
      elapsed: spent(round),
      since: answers.length === round.ids.length ? 0 : Date.now(),
      draft: "",
    });
  }
  function next() {
    if (!round || done || !round.answers[step]) return;
    update({ ...round, step: step + 1, notes: "", draft: "" });
    window.scrollTo(0, 0);
  }
  return {
    round,
    step,
    done,
    start,
    next,
    submit,
    update,
    pause,
    storageError,
  };
}
type Session = ReturnType<typeof useStudyFocus>;

function Clock({ round }: { round: Round }) {
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    if (!round.since && !round.breakUntil) return;
    const timer = setInterval(() => {
      const value = Date.now();
      tick(value);
      if (round.breakUntil && value >= round.breakUntil) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [round.since, round.breakUntil]);
  if (round.breakUntil)
    return (
      <>
        {round.breakUntil <= now
          ? "Break complete"
          : time(round.breakUntil - now)}
      </>
    );
  return <>{time(spent(round))}</>;
}

export function FocusStart({
  count,
  start,
}: {
  count: number;
  start: () => void;
}) {
  return (
    <section className="focus-start">
      <Focus size={21} />
      <div>
        <b>One question at a time</b>
        <small>
          {count} {count === 1 ? "question" : "questions"} · No time limit
        </small>
      </div>
      <button type="button" className="primary" onClick={start}>
        Start focus
      </button>
    </section>
  );
}
export function FocusBar({
  session,
  exit,
}: {
  session: Session;
  exit: () => void;
}) {
  const { round: r, done, pause } = session;
  if (!r) return null;
  return (
    <div className="focus-bar">
      <div className="inline">
        <Focus size={19} />
        <b>Focus</b>
        <div className="focus-dots" aria-hidden="true">
          {r.ids.map((id, i) => (
            <i key={id} className={r.answers[i] ? "filled" : ""} />
          ))}
        </div>
        <span>
          {r.answers.length} / {r.ids.length} answered
        </span>
      </div>
      <div className="inline">
        {!done && !!r.since && (
          <button className="link" onClick={pause}>
            <Pause size={15} /> Pause
          </button>
        )}
        <button className="link" onClick={exit}>
          Exit focus
        </button>
      </div>
      {session.storageError && (
        <p role="alert">
          Keep this tab open. Your focus draft could not be saved.
        </p>
      )}
    </div>
  );
}
export function FocusPause({ session }: { session: Session }) {
  const r = session.round!;
  return (
    <section className="panel focus-center">
      <Pause />
      <h1>Focus paused</h1>
      <p>
        Question {session.step + 1} of {r.ids.length} · {time(r.elapsed)} active
      </p>
      <p>
        {r.answers[session.step]
          ? "Your answer is saved. Review the explanation when you’re ready."
          : r.draft
            ? "Your draft is here. Pick up where you left off."
            : "Start by identifying what the question asks you to find."}
      </p>
      <button
        className="primary"
        onClick={() => session.update({ ...r, since: Date.now() })}
      >
        <Play /> Resume
      </button>
    </section>
  );
}
export function Scratchpad({
  session,
  type,
}: {
  session: Session;
  type: Question["type"];
}) {
  const r = session.round!;
  return (
    <details className="scratch">
      <summary>
        <NotebookPen size={16} /> Working notes
      </summary>
      <p>
        {type === "NAT"
          ? "Write the units and estimate a range before calculating."
          : type === "MSQ"
            ? "Check A, B, C and D separately. Write a reason for each choice."
            : "Write what the question asks. Which option can you rule out first?"}
      </p>
      <textarea
        maxLength={4000}
        aria-label="Working notes"
        placeholder="What’s given? What do you need to find?"
        value={r.notes}
        onChange={(e) => session.update({ ...r, notes: e.target.value })}
      />
      <small>
        Private to this tab. Cleared on the next question or when you exit
        focus.
      </small>
    </details>
  );
}
export function FocusEnd({
  session,
  list,
  exit,
  label,
}: {
  session: Session;
  list: Question[];
  exit: () => void;
  label: string;
}) {
  const r = session.round!;
  const right = r.ids.filter((id, i) =>
    correct(
      list.find((q) => q.id === id)!,
      r.answers[i],
    ),
  ).length;
  return (
    <section className="panel focus-center">
      {r.breakUntil ? (
        <>
          <Coffee />
          <h2>
            <Clock key={r.breakUntil} round={r} />
          </h2>
          <p>Look away from the screen, stretch or get some water.</p>
        </>
      ) : (
        <>
          <CheckCircle2 />
          <h2>Focus round complete</h2>
          <p>
            {r.ids.length} answered · {right} correct · {time(r.elapsed)} active
          </p>
          <button
            className="secondary"
            onClick={() =>
              session.update({ ...r, breakUntil: Date.now() + 120000 })
            }
          >
            <Coffee /> Take a 2-minute break
          </button>
        </>
      )}
      <button className="primary" onClick={exit}>
        {label}
      </button>
    </section>
  );
}
