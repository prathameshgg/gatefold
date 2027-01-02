import { correct, type Progress, type Question } from "./model.ts";
import { indiaDay, reviewStates } from "./review.ts";
import { results, stats, type Run } from "./mocks/engine.ts";
import { runId } from "./mocks/history.ts";
import { mockRevision, topicId } from "./mocks/revision.ts";
import type { Entry } from "./trends.ts";

function tally() {
  return { right: 0, tried: 0 };
}
type Tally = ReturnType<typeof tally>;
export function rate(t: Tally) {
  return t.tried ? (100 * t.right) / t.tried : null;
}
function add(t: Tally, right: boolean) {
  t.tried++;
  if (right) t.right++;
}
function counts() {
  return { pyq: tally(), mock: tally(), both: tally() };
}
type Counts = ReturnType<typeof counts>;
function count(c: Counts, source: "pyq" | "mock", right: boolean) {
  add(c[source], right);
  add(c.both, right);
}
function breakdown() {
  return {
    current: counts(),
    recent: counts(),
    previous: counts(),
    recovered: 0,
    corrected: 0,
    skipped: 0,
  };
}
type Breakdown = ReturnType<typeof breakdown>;
type Gap = {
  subject: string;
  name: string;
  pyq: string[];
  mock: string[];
  skips: number;
  misses: number;
};

export function preparation(
  entries: Entry[],
  bank: Map<string, Question>,
  data: Progress[],
  runs: Run[],
  today: number,
  span: number,
  scope = "",
) {
  const latest = reviewStates(entries, bank, data);
  const lookup = new Map(entries.map((e) => [e.q.id, e]));
  const subjects = new Map<string, Breakdown>();
  for (const e of entries)
    if (!subjects.has(e.subject)) subjects.set(e.subject, breakdown());
  const overall = breakdown();
  const gaps = new Map<string, Gap>();
  function gap(subject: string, name: string) {
    const key = topicId(subject, name);
    let g = gaps.get(key);
    if (!g) {
      g = { subject, name, pyq: [], mock: [], skips: 0, misses: 0 };
      gaps.set(key, g);
    }
    return g;
  }
  const periods = Array.from({ length: 6 }, (_, i) => ({
    end: today - (5 - i) * span,
    ...counts(),
  }));
  const inScope = (id: string) => !scope || id === scope;
  function groups(id: string) {
    const single = subjects.get(id)!;
    return inScope(id) ? [single, overall] : [single];
  }
  function activity(
    subject: string,
    time: number,
    source: "pyq" | "mock",
    right: boolean,
  ) {
    const age = Math.floor((today - indiaDay(time)) / span);
    if (age < 0 || age >= periods.length) return;
    if (inScope(subject))
      count(periods[periods.length - 1 - age], source, right);
    if (age <= 1)
      for (const s of groups(subject))
        count(age ? s.previous : s.recent, source, right);
  }
  for (const p of data)
    for (const a of p.history) {
      const q = bank.get(a.id),
        entry = lookup.get(a.id);
      if (q && entry)
        activity(entry.subject, a.time, "pyq", correct(q, a.response));
    }
  for (const state of latest.values()) {
    const e = lookup.get(state.q.id)!;
    for (const group of groups(e.subject)) {
      count(group.current, "pyq", state.right);
      if (state.right && state.miss) group.recovered++;
    }
    if (!state.right && !state.mastered) {
      const g = gap(e.subject, e.topic);
      g.pyq.push(e.q.id);
      g.misses += state.errors;
    }
  }
  const completed = runs
    .filter((r) => r.end)
    .sort((a, b) => b.end - a.end || b.start - a.start);
  const papers = new Set<number>();
  const sittings = [];
  for (const r of completed) {
    const rows = results(r);
    const current = !papers.has(r.paper);
    papers.add(r.paper);
    for (const row of rows) {
      const subject = row.q.subject;
      if (row.attempted) activity(subject, r.end, "mock", row.value > 0);
      if (current)
        for (const group of groups(subject)) {
          if (row.attempted) count(group.current, "mock", row.value > 0);
          else group.skipped++;
        }
    }
    const selected = rows.filter((row) => inScope(row.q.subject));
    if (selected.length)
      sittings.push({
        id: runId(r),
        paper: r.paper + 1,
        time: r.end,
        ...stats(selected),
      });
  }
  for (const m of mockRevision(completed, today).items) {
    const subject = m.row.q.subject;
    if (m.right) {
      for (const group of groups(subject)) group.corrected++;
    } else {
      const g = gap(subject, m.topic);
      g.mock.push(m.id);
      if (!m.row.attempted) g.skips++;
      g.misses += m.mistakes;
    }
  }
  const weak = [...gaps.values()]
    .filter((g) => inScope(g.subject))
    .sort(
      (a, b) =>
        Number(!!b.pyq.length && !!b.mock.length) -
          Number(!!a.pyq.length && !!a.mock.length) ||
        b.misses - a.misses ||
        b.mock.length + b.pyq.length - a.mock.length - a.pyq.length ||
        a.name.localeCompare(b.name),
    );
  const slots = new Set(
    entries.filter((e) => inScope(e.subject)).map((e) => e.slot),
  );
  // Shared questions belong to the subject of the latest submission.
  return {
    subjects,
    overall,
    weak,
    periods,
    sittings,
    available: slots.size,
    papers: papers.size,
  };
}
