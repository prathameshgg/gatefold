import { useState } from "react";
import { ChevronLeft, ArrowRight } from "lucide-react";
import { AnswerFields } from "../Practice";
import { correct, valid } from "../model";
import { recordCorrection } from "../sync";
import { Inline, Prompt } from "./Prompt";
import { clock, diagnose } from "./engine";
import type { MockTask } from "./revision";

export function Correction({
  task,
  planner,
  related,
}: {
  task: MockTask;
  planner: boolean;
  related: string[];
}) {
  const { row, paper, source } = task;
  const { q, i } = row;
  const [response, change] = useState("");
  const [sent, submit] = useState(false);
  const [error, warn] = useState(false);
  const right = correct(q, response);
  const back = planner ? "#planner" : "#revision";
  return (
    <div className="practice">
      <a className="link" href={back}>
        <ChevronLeft size={18} />
        {planner ? "Study planner" : "Adaptive revision"}
      </a>
      <h1>
        Mock {paper + 1} · Question {i + 1}
      </h1>
      <p>
        {q.subject.toUpperCase()} · {q.topic} · {q.type} · {q.marks} mark
        {q.marks === 1 ? "" : "s"}
      </p>
      <section className="panel exam">
        <div className="examBody">
          <Prompt q={q} />
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (sent || !valid(q, response)) return;
              try {
                recordCorrection(source, i, response);
                submit(true);
                warn(false);
              } catch {
                warn(true);
              }
            }}
          >
            <AnswerFields
              q={q}
              response={response}
              change={change}
              result={sent}
              renderOption={(s) => <Inline text={s} />}
            />
            {error && (
              <p role="alert">
                Could not save your retry. Check available storage and try
                again.
              </p>
            )}
            {sent ? (
              <section className={"review " + (right ? "pass" : "fail")}>
                <h2>{right ? "Correct" : "Needs another try"}</h2>
                <p>
                  Mock answer · {row.attempted ? row.cell.answer : "Skipped"} ·
                  Correct answer · {q.answer}
                </p>
                <p>
                  <b>Original attempt</b> · <Inline text={diagnose(row)} />
                </p>
                <p>
                  <b>Common pitfall</b> · <Inline text={q.pitfall} />
                </p>
                <ol>
                  {q.why.map((step, n) => (
                    <li key={n}>
                      <Inline text={step} />
                    </li>
                  ))}
                </ol>
                <p>
                  <b>Quick check</b> · <Inline text={q.tip} />
                </p>
                <p>
                  {right
                    ? "Scheduled for spaced recall."
                    : "Try this again tomorrow."}{" "}
                  Your mock score is unchanged.
                </p>
              </section>
            ) : (
              <button className="primary" disabled={!valid(q, response)}>
                Submit answer <ArrowRight />
              </button>
            )}
          </form>
        </div>
      </section>
      <div className="rev-actions">
        <a className="secondary" href={back}>
          Back to {planner ? "planner" : "revision"}
        </a>
        {sent && related.length > 0 && (
          <a
            className="primary"
            href={
              "?subject=" +
              q.subject +
              "#practice/" +
              (planner ? "plan" : "revision") +
              "/" +
              related.join(",")
            }
          >
            Related PYQs <ArrowRight />
          </a>
        )}
      </div>
      <p>
        Original time · {clock(row.cell.ms)} · Suggested · {clock(row.budget)}
      </p>
    </div>
  );
}
