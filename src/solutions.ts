import slideNotes from "./content/slideNotes.json";
import starts from "./content/solutionStarts.json";
import expanded from "./content/workedSteps.json";
import { entries } from "./examBank";
import type { Question } from "./model";

const byId = new Map(entries.map((e) => [e.q.id, e]));
export const slides: Record<string, Record<string, string[]>> = slideNotes;
const setup: Record<string, Record<string, string>> = starts;
const worked: Record<string, string[]> = expanded;

export type Exercise =
  Question | { id: string; why: string; topic: string; type?: undefined };

// Complete sentences in this bank end at a period followed by whitespace.
// Decimal points, filenames, field access and expressions stay together.
export function solution(q: Exercise) {
  const entry = byId.get(q.id)!;
  const { subject, topic } = entry;
  const [idea, example] = slides[subject][topic];
  const steps = worked[q.id] ?? q.why.trim().split(/(?<=\.)\s+/);
  return { subject, topic, idea, example, start: setup[subject][topic], steps };
}
