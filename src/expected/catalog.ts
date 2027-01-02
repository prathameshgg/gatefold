import archive from "../content/expectedArchive.json";
import selected from "../content/expectedBank.json";
import { drills } from "./practice";
import { mockGroups, topics } from "./topics";
import { papers, type Item } from "../mocks/engine";
import type { Question } from "../model";
import { practiceOnly } from "../examBank";
const questions = new Map(practiceOnly.map((e) => [e.q.id, e.q as Question]));
type Scan = (typeof archive)[number];
export type Entry = {
  id: string;
  group: number;
  label: string;
  year?: number;
  scan?: Scan;
  local?: Question;
  drill?: (typeof drills)[number];
  mock?: Item;
};
export const pyqs: Entry[] = [
  ...archive.map((scan) => ({
    scan,
    id: scan.id,
    group: scan.group,
    year: Number(scan.id.slice(3, 7)),
    label:
      scan.id.split("-Q")[0].slice(3).replace("-S", " · CS-") +
      " · Q" +
      scan.number,
  })),
  ...Object.entries(selected).map(([id, group]) => {
    const local = questions.get(id)!;
    return {
      id,
      group,
      local,
      year: local.year,
      label: local.year + " · " + local.paper + " · Q" + local.no,
    };
  }),
];
pyqs.sort(
  (a, b) =>
    a.year! - b.year! ||
    a.label
      .replace(" · CS ·", " ·")
      .localeCompare(b.label.replace(" · CS ·", " ·"), "en", { numeric: true }),
);
const sources: Record<string, string> = {
  "365220": "Applied · heap minimum",
  "228695": "Made Easy · tree balance",
  "444096": "GATE Overflow · permits",
  "365287": "Applied · cache access",
  "90071": "Made Easy · merging heaps",
  "444126": "GATE Overflow · waits",
  document: "Scheduling DPP · SRTF",
  "1634": "CSES · coins",
  "1633": "CSES · dice",
  "1675": "CSES · roads",
  "1197": "CSES · cycles",
};
export const extras: Entry[] = drills.map((drill, i) => ({
  id: "daily-" + (i + 1),
  group: drill[0],
  label: drill[4]
    ? "Adapted · " +
      (sources[drill[4].split("/").filter(Boolean).at(-1)!] ??
        sources[new URL(drill[4]).pathname.split("/")[1]])
    : "Daily practice · Gatefold",
  drill,
}));
export const mocks: Entry[] = mockGroups.flatMap((groups, i) =>
  Object.entries(groups).map(([n, group]) => ({
    group,
    id: "mock-" + (i + 1) + "-" + n,
    label: "Mock " + (i + 1) + " · Q" + n,
    mock: papers[i][+n - 1],
  })),
);
export const sets = topics.map((t) => ({
  ...t,
  bank: [...pyqs, ...extras].filter((e) => e.group === t.group),
  mock: mocks.filter((e) => e.group === t.group),
}));

function scanChoice(scan: Scan) {
  if (
    !["independently_solved", "official_key_matched"].includes(scan.status) ||
    scan.kind !== "MCQ" ||
    !scan.answer ||
    !/^[A-D]($|:)/.test(scan.answer)
  )
    return;
  return {
    type: "MCQ" as const,
    marks: 1 as const,
    options: ["A", "B", "C", "D"],
    answer: scan.answer[0],
  };
}
export function scoring({ local, mock, scan, drill }: Entry) {
  return (
    local ??
    mock ??
    (scan
      ? scanChoice(scan)
      : drill
        ? {
            type: "NAT" as const,
            marks: 1 as const,
            options: [],
            answer: String(drill[2]),
            ranges: [[drill[2], drill[2]]],
          }
        : undefined)
  );
}
export const allExpected = [...pyqs, ...extras, ...mocks];
