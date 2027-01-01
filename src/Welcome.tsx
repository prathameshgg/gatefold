import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChartColumnDecreasing,
  ClipboardList,
  ScanSearch,
  Search,
  ChevronRight,
  Database,
  Cpu,
  Binary,
  CodeXml,
  TreePine,
  Route,
  Orbit,
  Braces,
  BrainCircuit,
  Dices,
  ChartSpline,
  Grid3X3,
  Sigma,
  CircuitBoard,
  Network,
  BookOpen,
} from "lucide-react";
import { Landscape } from "./Landscape";
import { subjects } from "./content";
import { account } from "./account";
import { studyHistory, practiceCounts } from "./studyHistory";
import { stats, type Progress } from "./model";
import { changed } from "./sync";
import { examDates, examDay, indiaDay } from "./planner";
import { plannerChanged, readSetting } from "./plannerSettings";
import "./welcome.css";

const icons: Record<string, typeof BookOpen> = {
  dbms: Database,
  os: Cpu,
  cn: Network,
  coa: CircuitBoard,
  dl: Binary,
  c: CodeXml,
  ds: TreePine,
  daa: Route,
  toc: Orbit,
  cd: Braces,
  dm: Sigma,
  la: Grid3X3,
  calc: ChartSpline,
  ps: Dices,
  ga: BrainCircuit,
};
export function SubjectIcon({ id }: { id: string }) {
  const Icon = icons[id] ?? BookOpen;
  return <Icon aria-hidden="true" />;
}
const tools = [
  ["revision", "Adaptive revision", "Revisit weak topics", ScanSearch],
  ["mocks", "Mock tests", "3 full-length papers", ClipboardList],
  ["trends", "Exam trends", "Explore topic weightage", ChartColumnDecreasing],
] as const;
const total = subjects
  .reduce((sum, s) => sum + s.bank.length, 0)
  .toLocaleString("en-IN");
function countdown() {
  let date = examDates[0];
  try {
    if (readSetting("date")?.value === examDates[1]) date = examDates[1];
  } catch {
    /* Offline storage may be unavailable. */
  }
  return examDay(date) - indiaDay(Date.now());
}
export function Welcome({ p }: { p: Progress }) {
  const [query, search] = useState("");
  const [version, refresh] = useState(0);
  const [days, setDays] = useState(countdown);
  useEffect(() => {
    const tick = () => setDays(countdown());
    const update = () => {
      refresh((n) => n + 1);
      tick();
    };
    const events = ["storage", changed, plannerChanged, "pageshow"];
    for (const e of events) window.addEventListener(e, update);
    const timer = setInterval(tick, 30000);
    return () => {
      clearInterval(timer);
      for (const e of events) window.removeEventListener(e, update);
    };
  }, []);
  const { cards, errors, counts } = useMemo(() => {
    const { data, errors } = studyHistory(p);
    const cards = subjects.map((s) => {
      const progress = data.find((d) => d.subject === s.id);
      const last = progress?.history.reduce(
        (prev, a) => (a.time > prev.time ? a : prev),
        progress.history[0],
      );
      const mode = progress?.lastMode ?? "mixed";
      const target = last && !progress?.positions[mode] ? "/" + last.id : "";
      return {
        s,
        last,
        mode,
        target,
        done: stats(s.bank, progress?.history ?? []).done,
      };
    });
    return { cards, errors, counts: account ? practiceCounts(data) : null };
  }, [p, version]);
  const latest = cards
    .filter((c) => c.last)
    .sort((a, b) => b.last!.time - a.last!.time)[0];
  const visible = cards.filter(({ s }) =>
    [s.name, s.full, s.id]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="welcome">
      <section className="hero">
        <Landscape />
        <div className="intro">
          <div className="eyebrow">
            <span />
            GATE CSE 2027
            {days >= 0 && (
              <>
                {" "}
                ·{" "}
                {days === 0
                  ? "Exam day"
                  : days === 1
                    ? "1 study day left"
                    : days + " study days left"}
              </>
            )}
          </div>
          <h1>
            {latest ? "Welcome back" : "Welcome to "}
            {!latest && <strong>Gatefold</strong>}
          </h1>
          <p>
            {counts
              ? `You’ve solved ${counts.solved} of ${counts.attempted} attempted PYQs across all subjects. ${latest ? "Resume " + latest.s.name + " or open your study plan." : "Open your study plan to begin."}`
              : latest
                ? `You’ve attempted ${latest.done} of ${latest.s.bank.length} questions in ${latest.s.name}. Pick up where you left off.`
                : `Practice ${total} past questions across ${subjects.length} subjects, plan your revision and take full-length mocks.`}
          </p>
          <div className="actions">
            {latest ? (
              <a
                className="primary"
                href={
                  "?subject=" +
                  latest.s.id +
                  "#practice/" +
                  latest.mode +
                  latest.target
                }
              >
                Continue {latest.s.name} <ArrowRight />
              </a>
            ) : (
              <button
                className="primary"
                onClick={() => {
                  const el = document.getElementById("subjects");
                  el?.focus({ preventScroll: true });
                  el?.scrollIntoView({ block: "start" });
                }}
              >
                Explore subjects <ArrowRight />
              </button>
            )}
            <a className="secondary" href="#planner">
              <CalendarDays /> Study planner
            </a>
          </div>
        </div>
      </section>
      {errors.length > 0 && (
        <p role="alert">Could not read progress for {errors.join(", ")}.</p>
      )}
      <div className="welcome-tools">
        {tools.map(([path, title, detail, Icon]) => (
          <a key={path} href={"#" + path} className="panel">
            <span>
              <Icon />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{detail}</p>
            </div>
            <ArrowUpRight size={17} />
          </a>
        ))}
      </div>
      <div className="welcome-heading">
        <h2 id="subjects" tabIndex={-1}>
          All subjects <small>{subjects.length}</small>
        </h2>
        <label>
          <Search size={17} />
          <input
            type="search"
            placeholder="Search subjects"
            aria-label="Search subjects"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <section className="welcome-library" aria-labelledby="subjects">
        {visible.map(({ s, done }) => (
          <a key={s.id} href={"?subject=" + s.id} className="panel">
            <span>
              <SubjectIcon id={s.id} />
            </span>
            <div>
              <h3>{s.full}</h3>
              <p>
                {done
                  ? done + " / " + s.bank.length + " attempted"
                  : s.chapters.length +
                    " chapters · " +
                    s.bank.length +
                    " PYQs"}
              </p>
              {done > 0 && (
                <div className="track">
                  <i style={{ width: (100 * done) / s.bank.length + "%" }} />
                </div>
              )}
            </div>
            <ChevronRight size={17} />
          </a>
        ))}
      </section>
      {!visible.length && (
        <p>
          No matching subjects.{" "}
          <button className="link" onClick={() => search("")}>
            Clear search
          </button>
        </p>
      )}
    </div>
  );
}
