import type { Question } from "./model.ts";

export type Level = "Subjects" | "Chapters" | "Topics";
export type Metric = "questions" | "marks";
export type Catalog = Record<
  string,
  { topic: string; level: number; questions: string[] }[]
>;
type ExamQuestion = Pick<
  Question,
  "id" | "topic" | "paper" | "no" | "year" | "chapter"
> & { marks: number; studyOnly?: boolean };
type Subject = {
  id: string;
  name: string;
  full: string;
  bank: ExamQuestion[];
  chapters: { name: string }[];
};
export type Entry = {
  q: ExamQuestion;
  subject: string;
  short: string;
  full: string;
  chapter: string;
  topic: string;
  effort: number;
  paper: string;
  slot: string;
};

export function classify(subjects: Subject[], catalog: Catalog): Entry[] {
  return subjects.flatMap((s) => {
    const map = new Map<string, { topic: string; level: number }>();
    for (const group of catalog[s.id]) {
      for (const id of group.questions) {
        const key = s.id + "-" + id;
        if (map.has(key)) throw Error("Repeated topic assignment " + key);
        map.set(key, group);
      }
    }
    return s.bank.map((q) => {
      const group = map.get(q.id);
      if (!group) throw Error("Missing topic " + q.id);
      const paper = q.year + " " + q.paper;
      return {
        q,
        subject: s.id,
        short: s.name,
        full: s.full,
        chapter: s.chapters[q.chapter - 1].name,
        topic: group.topic,
        effort: group.level,
        paper,
        slot: paper + (s.id === "ga" ? " GA " : " CS ") + q.no,
      };
    });
  });
}

export const quadrants = [
  "High weightage · Easy",
  "High weightage · Difficult",
  "Low weightage · Easy",
  "Low weightage · Difficult",
];

export function summarize(entries: Entry[]) {
  const slots = new Map(entries.map((e) => [e.slot, e.q.marks]));
  return {
    questions: slots.size,
    marks: [...slots.values()].reduce((a, b) => a + b, 0),
    papers: new Set(entries.map((e) => e.paper)).size,
  };
}

export function rank(entries: Entry[], level: Level, metric: Metric) {
  const groups = new Map<string, Entry[]>();
  for (const e of entries) {
    const key =
      level === "Subjects"
        ? e.subject
        : e.subject +
          "/" +
          e.q.chapter +
          (level === "Topics" ? "/" + e.topic : "");
    const list = groups.get(key) ?? [];
    list.push(e);
    groups.set(key, list);
  }
  const rows = [...groups]
    .map(([key, items]) => {
      const first = items[0];
      const name =
        level === "Subjects"
          ? first.full
          : level === "Chapters"
            ? first.chapter
            : first.topic;
      const context =
        level === "Subjects"
          ? first.short
          : level === "Chapters"
            ? first.short
            : first.short + " · " + first.chapter;
      const effort = items.reduce((n, e) => n + e.effort, 0) / items.length;
      return { key, items, name, context, effort, ...summarize(items) };
    })
    .sort(
      (a, b) =>
        b[metric] - a[metric] ||
        b.marks - a.marks ||
        b.questions - a.questions ||
        a.name.localeCompare(b.name),
    );
  const cutoff = rows.length
    ? Math.ceil(rows.reduce((s, r) => s + r[metric], 0) / rows.length)
    : 0;
  let place = 0;
  return {
    cutoff,
    rows: rows.map((r, i) => {
      if (!i || r[metric] !== rows[i - 1][metric]) place = i + 1;
      return {
        ...r,
        place,
        quadrant: (r[metric] >= cutoff ? 0 : 2) + (r.effort >= 2.5 ? 1 : 0),
      };
    }),
  };
}
