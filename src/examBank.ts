import { subjects } from "./content";
import studies from "./content/gaStudy.json";
import catalog from "./content/topics.json";
import { classify } from "./trends";
export const entries = classify(
  subjects.map((s) =>
    s.id === "ga"
      ? {
          ...s,
          bank: [...s.bank, ...studies.map((q) => ({ ...q, studyOnly: true }))],
        }
      : s,
  ),
  catalog,
);
export const practiceOnly = entries.filter((e) => !e.q.studyOnly);
