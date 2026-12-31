import { useState } from "react";
import { lazy, Suspense } from "react";
const MathText = lazy(() => import("./MathText"));
import {
  ArrowRight,
  BookOpen,
  Workflow,
  Table2,
  KeyRound,
  Layers3,
  FolderOpen,
  Network,
  ArrowLeftRight,
  LockKeyhole,
  ChevronRight,
  Check,
  ArrowUpRight,
  Target,
  Trophy,
  CircleX,
  ChartPie,
  Cpu,
  Cable,
  Timer,
  MemoryStick,
  HardDrive,
  Files,
  ListRestart,
  ShieldAlert,
  SlidersHorizontal,
} from "lucide-react";
import { subjects } from "./content";
import { stats, type Question, type Progress } from "./model";
export const subject =
  subjects.find(
    (s) => s.id === new URLSearchParams(location.search).get("subject"),
  ) ?? subjects[0];
export const { bank, chapters } = subject;
export const years = Array.from(new Set(bank.map((q) => q.year)));
export const subset = (c: number) => bank.filter((q) => !c || q.chapter === c);
export const fmt = (x: number) => Number(x.toFixed(2));
export const label = (q: Question) => `GATE ${q.year} · ${q.paper} · Q${q.no}`;
export const go = (path: string) => (location.hash = path);
export type Props = { p: Progress; save: (p: Progress) => void };
export function Rich({ s }: { s: string }) {
  return (
    <>
      {s.split(/(\[latex\][\s\S]*?\[\/latex\]|\[img:[\w.-]+\])/g).map((v, i) =>
        v.startsWith("[latex]") ? (
          <Suspense key={i} fallback={v.slice(7, -8)}>
            <MathText expression={v.slice(7, -8)} />
          </Suspense>
        ) : v.startsWith("[img:") ? (
          <a
            key={i}
            href={"/questions/" + v.slice(5, -1)}
            target="_blank"
            rel="noreferrer"
          >
            <img
              className="figure"
              src={"/questions/" + v.slice(5, -1)}
              alt="Original question exhibit · open full size"
            />
          </a>
        ) : (
          v
        ),
      )}
    </>
  );
}
export function ChapterIcon({ c }: { c: number }) {
  const Icon =
    (subject.id === "ga"
      ? [
          BookOpen,
          Check,
          Files,
          BookOpen,
          ArrowLeftRight,
          SlidersHorizontal,
          Layers3,
          Target,
          ChartPie,
          Workflow,
          Network,
          Table2,
        ]
      : subject.id === "ps"
        ? [
            BookOpen,
            Table2,
            Workflow,
            ArrowLeftRight,
            Network,
            Target,
            ChartPie,
            Layers3,
            SlidersHorizontal,
            Timer,
          ]
        : subject.id === "calc"
          ? [
              BookOpen,
              Target,
              Workflow,
              ArrowUpRight,
              Trophy,
              SlidersHorizontal,
              Layers3,
            ]
          : subject.id === "la"
            ? [
                BookOpen,
                Table2,
                Layers3,
                ArrowLeftRight,
                Workflow,
                Target,
                ArrowUpRight,
                SlidersHorizontal,
              ]
            : subject.id === "dm"
              ? [
                  BookOpen,
                  Check,
                  Target,
                  Layers3,
                  ArrowLeftRight,
                  Workflow,
                  Table2,
                  Network,
                  ArrowUpRight,
                  ChartPie,
                  SlidersHorizontal,
                  ListRestart,
                  BookOpen,
                ]
              : subject.id === "cd"
                ? [
                    BookOpen,
                    KeyRound,
                    Workflow,
                    Table2,
                    Layers3,
                    ArrowLeftRight,
                    MemoryStick,
                    Files,
                    Network,
                    SlidersHorizontal,
                    Cpu,
                  ]
                : subject.id === "toc"
                  ? [
                      BookOpen,
                      KeyRound,
                      Workflow,
                      Target,
                      Network,
                      BookOpen,
                      Layers3,
                      Check,
                      ListRestart,
                      Table2,
                      ArrowUpRight,
                    ]
                  : subject.id === "daa"
                    ? [
                        BookOpen,
                        ChartPie,
                        Target,
                        ArrowLeftRight,
                        KeyRound,
                        Workflow,
                        Check,
                        Table2,
                        ListRestart,
                        Network,
                        ArrowUpRight,
                      ]
                    : subject.id === "ds"
                      ? [
                          BookOpen,
                          Table2,
                          Layers3,
                          ListRestart,
                          ArrowLeftRight,
                          Workflow,
                          Network,
                          SlidersHorizontal,
                          ChartPie,
                        ]
                      : subject.id === "c"
                        ? [
                            BookOpen,
                            SlidersHorizontal,
                            Workflow,
                            Layers3,
                            ListRestart,
                            Table2,
                            ArrowLeftRight,
                            Files,
                            MemoryStick,
                          ]
                        : subject.id === "dl"
                          ? [
                              BookOpen,
                              Workflow,
                              Table2,
                              Network,
                              SlidersHorizontal,
                              Timer,
                              ListRestart,
                              Layers3,
                              Cpu,
                              ArrowLeftRight,
                            ]
                          : subject.id === "coa"
                            ? [
                                BookOpen,
                                Table2,
                                Cpu,
                                Timer,
                                Layers3,
                                ShieldAlert,
                                MemoryStick,
                                Workflow,
                                HardDrive,
                                Cable,
                              ]
                            : subject.id === "cn"
                              ? [
                                  BookOpen,
                                  Layers3,
                                  ShieldAlert,
                                  Cable,
                                  Workflow,
                                  Network,
                                  Table2,
                                  ArrowLeftRight,
                                  SlidersHorizontal,
                                  FolderOpen,
                                ]
                              : subject.id === "os"
                                ? [
                                    BookOpen,
                                    Cpu,
                                    Cable,
                                    SlidersHorizontal,
                                    ShieldAlert,
                                    Timer,
                                    MemoryStick,
                                    ListRestart,
                                    HardDrive,
                                    Files,
                                  ]
                                : [
                                    BookOpen,
                                    Workflow,
                                    Table2,
                                    KeyRound,
                                    Layers3,
                                    FolderOpen,
                                    Network,
                                    ArrowLeftRight,
                                    LockKeyhole,
                                  ])[c] ?? BookOpen;
  return (
    <span className={"tile tone" + c}>
      <Icon size={21} />
    </span>
  );
}
export function Title({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="split title">
      <div>
        <h1>{title}</h1>
        {sub && <p>{sub}</p>}
      </div>
      {children}
    </div>
  );
}
export function Metrics({
  p,
  list = bank,
  details = false,
}: {
  p: Progress;
  list?: Question[];
  details?: boolean;
}) {
  const s = stats(list, p.history);
  return (
    <>
      <div className="metrics panel">
        {[
          [
            ChartPie,
            "Progress",
            <>{s.completion}%</>,
            s.done + " of " + list.length + " attempted",
          ],
          [
            Target,
            "Accuracy",
            s.done ? s.accuracy + "%" : "—",
            s.right + " correct answers",
          ],
          [
            Trophy,
            "Net score",
            <>
              {fmt(s.net)} <small>/ {s.total}</small>
            </>,
            fmt(s.penalty) + " negative marks",
          ],
          [CircleX, "Wrong answers", s.wrong, "Review mistakes"],
        ].map(([Icon, k, v, n], i) => {
          const I = Icon as typeof Target;
          return (
            <button
              key={i}
              onClick={() => go(i === 3 ? "wrong" : "analytics")}
              className={"metric m" + i}
            >
              <span className="eyeline">
                <I size={18} />
                {String(k)}
              </span>
              <strong>{v as React.ReactNode}</strong>
              <span>
                {String(n)}
                {i === 3 && <ArrowUpRight size={15} />}
              </span>
              {i === 0 && (
                <svg viewBox="0 0 40 40">
                  <circle cx="20" cy="20" r="16" stroke="#e0efe9" />
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    stroke="#10855e"
                    pathLength="100"
                    strokeDasharray={s.completion + " 100"}
                  />
                </svg>
              )}
            </button>
          );
        })}
      </div>
      {details && (
        <div className="summary">
          <span>{s.left} unattempted</span>
          <span>{s.earned} marks earned</span>
          <span>{fmt(s.penalty)} penalty</span>
          <span>{fmt(s.net)} net marks</span>
        </div>
      )}
    </>
  );
}
export function ChapterList({
  p,
  notes = false,
  home = false,
}: {
  p: Progress;
  notes?: boolean;
  home?: boolean;
}) {
  const [filter, setFilter] = useState("All chapters");
  return (
    <>
      <div className="split section">
        <h2>
          {home ? "Chapter progress" : notes ? "Chapter notes" : "All chapters"}{" "}
          <span className="count">{chapters.length}</span>
        </h2>
        {home ? (
          <a className="link" href="#chapters">
            View chapters <ArrowRight size={16} />
          </a>
        ) : (
          <select
            aria-label="Filter chapters"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            {["All chapters", "Not started", "In progress", "Completed"].map(
              (x) => (
                <option key={x}>{x}</option>
              ),
            )}
          </select>
        )}
      </div>
      <div className="panel list">
        <div className="chapter labels">
          <span>Chapter</span>
          <span>PYQs</span>
          <span>Progress</span>
          <span>Accuracy</span>
          <span />
        </div>
        {chapters.map(({ name, desc }, i) => {
          const c = i + 1,
            qs = subset(c),
            s = stats(qs, p.history);
          const status = !s.done
            ? "Not started"
            : s.left
              ? "In progress"
              : "Completed";
          if (filter !== "All chapters" && filter !== status) return null;
          return (
            <a
              key={c}
              className="chapter"
              href={"#" + (notes ? "notes" : "chapters") + "/" + c}
            >
              <div className="inline">
                <ChapterIcon c={c} />
                <div>
                  <b>{name}</b>
                  <p>{desc}</p>
                  {(!home || s.done > 0) && (
                    <small>
                      {status} · {s.completion}% · {s.right} correct · {s.wrong}{" "}
                      incorrect · {s.left} left · {fmt(s.net)} marks
                    </small>
                  )}
                </div>
              </div>
              <span className="pyqs">
                {qs.length}
                <small> PYQs</small>
              </span>
              <div className="progress">
                <div className="track">
                  <i style={{ width: s.completion + "%" }} />
                </div>
                {s.done} / {qs.length}
              </div>
              <span className="accuracy">
                {s.done ? s.accuracy + "%" : "—"}
              </span>
              {s.done && !s.left ? (
                <Check size={19} />
              ) : (
                <ChevronRight size={18} />
              )}
            </a>
          );
        })}
        <div className="emptyList">No chapters match this filter.</div>
      </div>
    </>
  );
}
