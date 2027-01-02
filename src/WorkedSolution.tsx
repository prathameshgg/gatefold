import { terms } from "./solutionTerms";
import { Rich } from "./common";
import { solution, type Exercise } from "./solutions";
import "./workedSolution.css";

function Answer({ q }: { q: Exercise }) {
  if (!q.type) return null;
  if (q.type === "NAT") {
    const ranges = q.ranges!;
    return (
      <div className="work-answer">
        <strong>
          {ranges.length === 1 && ranges[0][0] === ranges[0][1]
            ? "Answer"
            : "Accepted values"}
        </strong>{" "}
        {ranges
          .map(([lo, hi]) =>
            lo === hi ? String(lo) : lo + " to " + hi + " (inclusive)",
          )
          .join(" or ")}
      </div>
    );
  }
  const choices = q.acceptedSets ?? [q.answer];
  return (
    <div className="work-answer">
      <strong>
        {choices.length > 1
          ? "Accepted alternatives"
          : q.type === "MSQ"
            ? "Select all of these"
            : "Answer"}
      </strong>
      {choices.map((set, i) => (
        <div key={set}>
          {i > 0 && <b>or</b>}
          {[...set].map((letter) => {
            const value = q.options[letter.charCodeAt(0) - 65];
            return (
              <div className="work-choice" key={letter}>
                <b>{letter}</b>
                {value.trim() !== letter && (
                  <span>
                    <Rich s={value} />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
export function WorkedSolution({ q }: { q: Exercise }) {
  const { topic, subject, idea, example, start, steps } = solution(q);
  const glossary = terms(subject, [idea, start, ...steps].join(" "));
  return (
    <section className="working" aria-label="Step-by-step solution">
      <div className="work-concept">
        <small>From the slides · {topic}</small>
        <div>{idea}</div>
        <details>
          <summary>See the slide method</summary>
          {example}
        </details>
      </div>
      <h4>{q.topic}</h4>
      <div className="work-start">
        <strong>Start here</strong> {start}
      </div>
      {glossary.length > 0 && (
        <details className="work-terms">
          <summary>Terms and symbols in this solution</summary>
          {glossary.map(([term, meaning]) => (
            <div key={term}>
              <b>{term}</b> {meaning}
            </div>
          ))}
        </details>
      )}
      <ol>
        {steps.map((step, i) => (
          <li key={i}>
            <Rich s={step} />
          </li>
        ))}
      </ol>
      <Answer q={q} />
    </section>
  );
}
