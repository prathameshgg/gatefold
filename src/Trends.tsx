import { useState, useMemo } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Search,
  Compass,
  BookOpen,
  Clock3,
  Layers3,
} from "lucide-react";
import { subjects } from "./content";
import { entries, practiceOnly } from "./examBank";
import { rank, summarize, quadrants, type Metric, type Level } from "./trends";
import "./trends.css";

const icons = [Compass, BookOpen, Clock3, Layers3];
const advice = [
  "Start here",
  "Plan focused practice",
  "Quick review",
  "Revisit later",
];
const levels: Level[] = ["Subjects", "Chapters", "Topics"];
const metrics: Metric[] = ["marks", "questions"];
const number = (n: number) => n.toLocaleString("en-IN");

export function Trends() {
  const [level, setLevel] = useState<Level>("Subjects");
  const [metric, setMetric] = useState<Metric>("marks");
  const [scope, setScope] = useState("");
  const [chapter, setChapter] = useState("");
  const [search, setSearch] = useState("");
  const [cell, setCell] = useState(-1);
  const [limit, setLimit] = useState(15);
  const [open, setOpen] = useState("");
  const [includeStudy, setIncludeStudy] = useState(true);
  const bank = includeStudy ? entries : practiceOnly;
  const totals = useMemo(() => summarize(bank), [bank]);
  const selected = subjects.find((s) => s.id === scope);
  const analysis = useMemo(() => {
    const data = bank.filter(
      (e) =>
        (level === "Subjects" || !scope || e.subject === scope) &&
        (level !== "Topics" || !chapter || String(e.q.chapter) === chapter),
    );
    return rank(data, level, metric);
  }, [level, metric, scope, chapter, bank]);
  const { rows, cutoff } = analysis;
  const buckets = quadrants.map((_, i) => rows.filter((r) => r.quadrant === i));
  const shown = rows.filter(
    (r) =>
      (cell < 0 || r.quadrant === cell) &&
      (!search.trim() ||
        (r.name + " " + r.context + " " + r.items[0].full)
          .toLowerCase()
          .includes(search.trim().toLowerCase())),
  );
  function reset() {
    setSearch("");
    setCell(-1);
    setOpen("");
    setLimit(15);
  }
  function change(next: Level, subject = "", ch = "") {
    setLevel(next);
    setScope(subject);
    setChapter(ch);
    reset();
  }
  function scroll(id: string) {
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ block: "start" }),
    );
  }
  return (
    <div className="trends">
      <div className="split trend-head">
        <div>
          <h1>Exam trends</h1>
          <p>GATE CS · 2010–2026 · {totals.papers} papers</p>
        </div>
        <div className="trend-metric" role="group" aria-label="Rank by">
          {metrics.map((m) => (
            <button
              key={m}
              aria-pressed={metric === m}
              onClick={() => {
                setMetric(m);
                reset();
              }}
            >
              {m === "marks" ? "Marks" : "Questions"}
            </button>
          ))}
        </div>
      </div>
      <div className="panel trend-tools" id="trend-tools">
        <div className="trend-level" role="group" aria-label="Group by">
          {levels.map((l) => (
            <button
              key={l}
              aria-pressed={level === l}
              onClick={() => change(l, l === "Subjects" ? "" : scope)}
            >
              {l}
            </button>
          ))}
        </div>
        {level !== "Subjects" ? (
          <select
            aria-label="Subject"
            value={scope}
            onChange={(e) => change(level, e.target.value)}
          >
            <option value="">All subjects</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.full}
              </option>
            ))}
          </select>
        ) : (
          <span>
            {number(totals.questions)} distinct questions ·{" "}
            {number(totals.marks)} marks
          </span>
        )}
        {level === "Topics" && selected && (
          <select
            aria-label="Chapter"
            value={chapter}
            onChange={(e) => change(level, scope, e.target.value)}
          >
            <option value="">All chapters</option>
            {selected.chapters.map((c, i) => (
              <option key={i} value={i + 1}>
                {c.name}
              </option>
            ))}
          </select>
        )}
      </div>
      {(!scope || scope === "ga") && (
        <label className="trend-study">
          <input
            type="checkbox"
            checked={includeStudy}
            onChange={(e) => {
              setIncludeStudy(e.target.checked);
              reset();
            }}
          />
          Include 4 study-only GA questions at their printed marks
        </label>
      )}
      <div className="split trend-sub">
        <h2>Priority matrix</h2>
        <small>
          High ≥ {cutoff} {metric} · Estimated difficulty
        </small>
      </div>
      <div className="trend-grid">
        {buckets.map((list, i) => {
          const Icon = icons[i];
          return (
            <button
              disabled={!list.length}
              className={"panel trend-cell weight" + i}
              aria-pressed={cell === i}
              key={i}
              onClick={() => {
                reset();
                setCell(i === cell ? -1 : i);
                scroll("ranking");
              }}
            >
              <span className="cell-top">
                <Icon size={18} />
                {advice[i]}
                <b>{list.length}</b>
              </span>
              <strong>{quadrants[i]}</strong>
              {list.length ? (
                list.slice(0, 2).map((r) => (
                  <span className="cell-entry" key={r.key}>
                    <span>
                      {level === "Subjects"
                        ? r.name
                        : r.items[0].short + " · " + r.name}
                    </span>
                    <b>{r[metric]}</b>
                  </span>
                ))
              ) : (
                <span className="cell-entry">No matches in this group</span>
              )}
            </button>
          );
        })}
      </div>
      <details className="trend-method">
        <summary>How are weightage and difficulty calculated?</summary>
        <p>
          Each of the {number(bank.length)} selected entries counts once within
          its subject. A shared question counts for every relevant subject.
          Across the bank, matching year, session, section and question number
          give {number(totals.questions)} distinct exam questions worth{" "}
          {number(totals.marks)} marks. The four{" "}
          <a href="?subject=ga#audit">study-only GA questions</a> have no
          practice score. Their printed marks count only when included.
        </p>
        <p>
          High weightage starts at the average {metric} per group rounded up,
          currently {cutoff}. Changing subject, chapter or ranking metric
          recalculates it. Search and matrix filters preserve ranks. Counts
          include each session separately. These totals describe the available
          bank.
        </p>
        <p>
          Difficulty is a study estimate. Each topic gets 1 for recall, 2 for
          routine application, 3 for multi-step reasoning or 4 for complex
          proofs and interacting constraints. Chapters and subjects average
          those scores across questions. Below 2.5 is easy, otherwise difficult.
          No candidate success rates or personal scores are used.
        </p>
      </details>
      <section id="ranking" className="panel trend-ranking">
        <div className="split rank-top">
          <div>
            <h2>{level.slice(0, -1)} ranking</h2>
            <p aria-live="polite">
              {shown.length} of {rows.length} · Ranked by {metric}
            </p>
          </div>
          <label className="rank-search">
            <Search size={17} />
            <input
              type="search"
              value={search}
              placeholder={"Search " + level.toLowerCase()}
              aria-label="Search rankings"
              onChange={(e) => {
                setSearch(e.target.value);
                setLimit(15);
                setOpen("");
              }}
            />
          </label>
        </div>
        {cell >= 0 && (
          <button className="trend-clear" onClick={reset}>
            {quadrants[cell]}　× Clear
          </button>
        )}
        <div className="rank-line rank-label">
          <span>#</span>
          <span>{level.slice(0, -1)}</span>
          <span>Questions</span>
          <span>Marks</span>
          <span>Papers</span>
          <span>Difficulty</span>
        </div>
        {shown.slice(0, limit).map((r) => {
          const e = r.items[0],
            expanded = open === r.key;
          return (
            <div className="rank-item" key={r.key}>
              <button
                className="rank-line"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? "" : r.key)}
              >
                <span className="rank-no">{r.place}</span>
                <span className="rank-title">
                  <b>{r.name}</b>
                  <small>
                    {r.context} · {r.quadrant < 2 ? "High" : "Low"} weightage
                  </small>
                  <span className="track">
                    <i
                      style={{
                        width: (100 * r[metric]) / rows[0][metric] + "%",
                      }}
                    />
                  </span>
                </span>
                <span
                  data-unit="questions"
                  className={metric === "questions" ? "rank-value" : ""}
                >
                  {r.questions}
                </span>
                <span
                  data-unit="marks"
                  className={metric === "marks" ? "rank-value" : ""}
                >
                  {r.marks}
                </span>
                <span data-unit="papers">{r.papers}</span>
                <span className={"rank-effort weight" + r.quadrant}>
                  {r.quadrant % 2 ? "Difficult" : "Easy"}
                </span>
                <ChevronDown size={16} />
              </button>
              {expanded && (
                <div className="rank-info">
                  <div className="actions">
                    <b>Difficulty estimate {Number(r.effort.toFixed(2))}/4</b>
                    {level !== "Topics" && (
                      <button
                        className="link"
                        onClick={() => {
                          change(
                            level === "Subjects" ? "Chapters" : "Topics",
                            e.subject,
                            level === "Subjects" ? "" : String(e.q.chapter),
                          );
                          scroll("trend-tools");
                        }}
                      >
                        View {level === "Subjects" ? "chapters" : "topics"} →
                      </button>
                    )}
                    <a
                      className="link"
                      href={
                        "?subject=" +
                        e.subject +
                        "#" +
                        (level === "Subjects"
                          ? "overview"
                          : "notes/" + e.q.chapter)
                      }
                    >
                      Review {level === "Subjects" ? e.short : "notes"}{" "}
                      <ArrowUpRight size={16} />
                    </a>
                  </div>
                  <div className="rank-links">
                    {[...r.items]
                      .sort(
                        (a, b) =>
                          b.q.year - a.q.year ||
                          b.paper.localeCompare(a.paper) ||
                          b.q.no - a.q.no,
                      )
                      .map(({ q, paper }) => (
                        <a
                          key={q.id}
                          href={
                            q.studyOnly
                              ? "?subject=ga#audit/" + q.id
                              : "?subject=" +
                                e.subject +
                                "#practice/mixed/" +
                                q.id
                          }
                          target="_blank"
                          rel="noreferrer"
                        >
                          <span>
                            {paper} · Q{q.no} · {q.topic}
                          </span>
                          <b>{q.marks}M ↗</b>
                        </a>
                      ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {!shown.length && (
          <button className="link trend-more" onClick={reset}>
            No matches · Reset filters
          </button>
        )}
        {shown.length > limit && (
          <button
            className="link trend-more"
            onClick={() => setLimit(shown.length)}
          >
            Show all {shown.length} {level.toLowerCase()}{" "}
            <ChevronDown size={16} />
          </button>
        )}
      </section>
    </div>
  );
}
