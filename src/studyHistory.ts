import { mockRevision } from "./mocks/revision";
import { readMocks } from "./sync";
import { practiceOnly } from "./examBank";
import { reviewStates } from "./review";
import { scoped } from "./account.ts";
import { subjects } from "./content";
import { subject } from "./common";
import { type Progress, restore } from "./model";
export const questions = new Map(
  subjects.flatMap((s) => s.bank.map((q) => [q.id, q] as const)),
);
export function studyHistory(p: Progress) {
  const data: Progress[] = [],
    errors: string[] = [];
  for (const s of subjects) {
    try {
      const raw = localStorage.getItem(scoped(s.id));
      if (raw !== null) {
        const stored = restore(raw, s.bank, s.id);
        data.push(
          s.id === subject.id && p.history.length > stored.history.length
            ? p
            : stored,
        );
      } else if (s.id === subject.id) data.push(p);
    } catch {
      if (s.id === subject.id) data.push(p);
      errors.push(s.name);
    }
  }
  return { data, errors };
}

export function practiceCounts(data: Progress[]) {
  const attempts = reviewStates(practiceOnly, questions, data);
  return {
    attempted: attempts.size,
    solved: [...attempts.values()].filter((a) => a.right).length,
  };
}

export function mockHistory(today: number, errors: string[]) {
  try {
    return mockRevision(readMocks(), today);
  } catch {
    errors.push("mock tests");
    return mockRevision([], today);
  }
}
