import gaBank from "../src/content/ga.json" with { type: "json" };
import gaStudy from "../src/content/gaStudy.json" with { type: "json" };
import psBank from "../src/content/ps.json" with { type: "json" };
import calcBank from "../src/content/calc.json" with { type: "json" };
import laBank from "../src/content/la.json" with { type: "json" };
import dmBank from "../src/content/dm.json" with { type: "json" };
import cdBank from "../src/content/cd.json" with { type: "json" };
import tocBank from "../src/content/toc.json" with { type: "json" };
import daaBank from "../src/content/daa.json" with { type: "json" };
import dsBank from "../src/content/ds.json" with { type: "json" };
import cBank from "../src/content/c.json" with { type: "json" };
import dlBank from "../src/content/dl.json" with { type: "json" };
import coaBank from "../src/content/coa.json" with { type: "json" };
import cnBank from "../src/content/cn.json" with { type: "json" };
import osBank from "../src/content/os.json" with { type: "json" };
import dbmsBank from "../src/content/dbms.json" with { type: "json" };
import { writeFileSync } from "node:fs";
const dbmsChapters = [
  "ER Model",
  "Relational Model",
  "Integrity Constraints",
  "Normal Forms",
  "File Organization",
  "Indexing",
  "Transactions",
  "Concurrency Control",
];
const osChapters = [
  "System Calls & Processes",
  "Threads & IPC",
  "Concurrency & Synchronization",
  "Deadlock",
  "CPU Scheduling",
  "Memory Management",
  "Virtual Memory",
  "I/O Scheduling",
  "File Systems",
];
const psChapters = [
  "Sample Spaces & Counting",
  "Events & Independence",
  "Conditional Probability",
  "Total Probability & Bayes\u2019 Theorem",
  "Random Variables & Expectation",
  "Descriptive Statistics & Variance",
  "Binomial & Poisson Distributions",
  "Continuous Variables & Uniform Distribution",
  "Normal & Exponential Distributions",
];
const calcChapters = [
  "Limits",
  "Continuity",
  "Differentiability",
  "Maxima & Minima",
  "Mean Value Theorem",
  "Integration",
];
const laChapters = [
  "Matrices & Powers",
  "Rank & Nullity",
  "Determinants",
  "Linear Systems",
  "Eigenvalues",
  "Eigenvectors",
  "LU Decomposition",
];
const dmChapters = [
  "Propositional Logic",
  "First-Order Logic",
  "Sets & Functions",
  "Relations",
  "Partial Orders & Lattices",
  "Monoids & Groups",
  "Graph Structure",
  "Connectivity & Trees",
  "Matching & Coloring",
  "Counting",
  "Recurrence Relations",
  "Generating Functions",
];
const cdChapters = [
  "Lexical Analysis",
  "Grammars & Ambiguity",
  "Predictive Parsing",
  "Bottom-Up Parsing",
  "Syntax-Directed Translation",
  "Runtime Environments",
  "Intermediate Code",
  "Basic Blocks & Control Flow",
  "Local Optimization",
  "Data Flow & Registers",
];
const tocChapters = [
  "Regular Expressions",
  "Finite Automata",
  "DFA Minimization",
  "Regular Languages",
  "Context-Free Grammars",
  "Pushdown Automata",
  "Context-Free Languages",
  "Pumping Lemmas",
  "Turing Machines",
  "Undecidability",
];
const daaChapters = [
  "Asymptotic Analysis",
  "Searching & Selection",
  "Sorting",
  "Hashing",
  "Divide & Conquer",
  "Greedy Algorithms",
  "Dynamic Programming",
  "Graph Traversals",
  "Minimum Spanning Trees",
  "Shortest Paths",
];
const dsChapters = [
  "Arrays",
  "Stacks",
  "Queues",
  "Linked Lists",
  "Trees",
  "Binary Search Trees",
  "Binary Heaps",
  "Graphs",
];
const cChapters = [
  "Types & Expressions",
  "Control Flow & Loops",
  "Functions & Scope",
  "Recursion",
  "Arrays & Matrices",
  "Pointers",
  "Strings & I/O",
  "Structures & Allocation",
];
const dlChapters = [
  "Boolean Algebra",
  "Logic Minimization",
  "Combinational Logic",
  "Multiplexers & Decoders",
  "Latches & Flip-Flops",
  "Counters & State Machines",
  "Number Representation",
  "Binary Arithmetic",
  "Floating Point",
];
const coaChapters = [
  "Instructions & Addressing",
  "ALU & Control Unit",
  "Processor Performance",
  "Instruction Pipelining",
  "Pipeline Hazards",
  "Memory Interfacing",
  "Cache Mapping",
  "Memory Hierarchy",
  "Interrupts & DMA",
];
const cnChapters = [
  "Layering & Switching",
  "Error Detection",
  "MAC & Ethernet",
  "Routing",
  "IPv4 & CIDR",
  "Fragmentation & NAT",
  "TCP",
  "Socket API",
  "DNS & HTTP",
];
for (const [name, bank, chapters, section, file] of [
  ["DBMS", dbmsBank, dbmsChapters, 9, "AUDIT.md"],
  ["OS", osBank, osChapters, 8, "OS-AUDIT.md"],
  ["Probability and Statistics", psBank, psChapters, 1, "PS-AUDIT.md"],
  ["Calculus", calcBank, calcChapters, 1, "CALCULUS-AUDIT.md"],
  ["LA", laBank, laChapters, 1, "LA-AUDIT.md"],
  ["DM", dmBank, dmChapters, 1, "DM-AUDIT.md"],
  ["CD", cdBank, cdChapters, 7, "CD-AUDIT.md"],
  ["TOC", tocBank, tocChapters, 6, "TOC-AUDIT.md"],
  ["DAA", daaBank, daaChapters, 5, "DAA-AUDIT.md"],
  ["DS", dsBank, dsChapters, 4, "DS-AUDIT.md"],
  ["C", cBank, cChapters, 4, "C-AUDIT.md"],
  ["DL", dlBank, dlChapters, 2, "DL-AUDIT.md"],
  ["COA", coaBank, coaChapters, 3, "COA-AUDIT.md"],
  ["CN", cnBank, cnChapters, 10, "CN-AUDIT.md"],
]) {
  const os = name === "OS";
  const isPS = name === "Probability and Statistics";
  const isCalc = name === "Calculus";
  const isLA = name === "LA";
  const isDM = name === "DM";
  const isCD = name === "CD";
  const isTOC = name === "TOC";
  const isDAA = name === "DAA";
  const isDS = name === "DS";
  const isC = name === "C";
  const dl = name === "DL";
  const coa = name === "COA";
  const cn = name === "CN";
  const official = bank.filter((q) => q.key).length;
  const unique = (a) => [...new Set(a)];
  const range = Array.from({ length: 17 }, (_, i) => 2010 + i);
  let text = `# ${name} question-bank audit

${bank.length} scored questions worth ${bank.reduce((sum, q) => sum + q.marks, 0)} marks. ${official} have official answer keys. The remaining ${bank.length - official} use secondary sources and worked checks. Missing years — ${range.filter((y) => !bank.some((q) => q.year === y)).join(", ") || "none"}. No unresolved answer keys in the scored set.

The scope follows [Section ${section} of the 2027 CS syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf). Candidate lists came from ${isPS ? "[PracticePaper Probability](https://practicepaper.in/gate-cse/probability-theory), [Engineering Mathematics](https://practicepaper.in/gate-cse/engineering-mathematics), the [GATE CS Archive](https://gate.nlplug.com/13-other-topics/), existing Gatefold banks and the individual papers linked below" : isCalc ? "[PracticePaper Calculus](https://practicepaper.in/gate-cse/calculus), [Engineering Mathematics](https://practicepaper.in/gate-cse/engineering-mathematics), [GATE CS Archive](https://gate.nlplug.com/13-other-topics/) and the individual CS papers linked below" : isLA ? "[PracticePaper Linear Algebra](https://practicepaper.in/gate-cse/linear-algebra), [Engineering Mathematics](https://practicepaper.in/gate-cse/engineering-mathematics), [GATE CS Archive](https://gate.nlplug.com/13-other-topics/) and the CS papers linked below" : isDM ? "[PracticePaper Discrete Mathematics](https://practicepaper.in/gate-cse/discrete-mathematics), the individual CS papers linked below and the [GATE CS Archive topic index](https://gate.nlplug.com/12-discrete-mathematics/)" : isCD ? "[PracticePaper Compiler Design](https://practicepaper.in/gate-cse/compiler-design), [Theory of Computation](https://practicepaper.in/gate-cse/theory-of-computation), [C programming](https://practicepaper.in/gate-cse/c-programming), the [2016 CS-1 paper](https://practicepaper.in/gate-cse/gate-cse-2016-set-1?page_no=9) and the [GATE CS Archive](https://gate.nlplug.com/07-compiler-design/)" : isTOC ? "[PracticePaper Theory of Computation](https://practicepaper.in/gate-cse/theory-of-computation) and [Compiler Design](https://practicepaper.in/gate-cse/compiler-design)" : isDAA || isDS ? "[PracticePaper Data Structures](https://practicepaper.in/gate-cse/data-structure), [algorithms](https://practicepaper.in/gate-cse/algorithm) and [C programming](https://practicepaper.in/gate-cse/c-programming)" : isC ? "[PracticePaper C Programming](https://practicepaper.in/gate-cse/c-programming), [data structures](https://practicepaper.in/gate-cse/data-structure), [algorithms](https://practicepaper.in/gate-cse/algorithm) and [compiler design](https://practicepaper.in/gate-cse/compiler-design)" : dl ? "[PracticePaper Digital Logic](https://practicepaper.in/gate-cse/digital-logic)" : coa ? "[PracticePaper COA](https://practicepaper.in/gate-cse/computer-organization)" : cn ? "[PracticePaper CN](https://practicepaper.in/gate-cse/computer-network) and [socket API](https://practicepaper.in/gate-cse/operating-system?page_no=27)" : os ? "[PracticePaper OS](https://practicepaper.in/gate-cse/operating-system), [secondary storage](https://practicepaper.in/gate-cse/secondary-storage) and [directory management](https://practicepaper.in/gate-cse/database-management-system?page_no=9)" : "[PracticePaper DBMS](https://practicepaper.in/gate-cse/database-management-system) and [B+ trees](https://practicepaper.in/gate-cse/b-plus-tree)"}. The [official archive](https://gate2026.iitg.ac.in/download.html) and [2026 papers](https://gate2026.iitg.ac.in/QPs-answer-keys.html) supply the linked master keys. A verified answer here means it was checked against a key or independently worked from a question corroborated by another source. This is not a certification of exact transcription or an exhaustive census of all papers.

## Coverage

| Year | Scored | CS papers and question numbers | Official keys | Secondary only |
|---|---:|---|---:|---:|
`;
  for (const y of range) {
    const rows = bank.filter((q) => q.year === y);
    const papers = unique(rows.map((q) => q.paper))
      .map(
        (p) =>
          p +
          " · " +
          rows
            .filter((q) => q.paper === p)
            .map((q) => q.no)
            .join(", "),
      )
      .join("<br>");
    text += `| ${y} | ${rows.length} | ${papers} | ${rows.filter((q) => q.key).length} | ${rows.filter((q) => !q.key).length} |\n`;
  }
  text +=
    "\n## Syllabus mapping\n\n| Chapter | Scored | MCQ | MSQ | NAT |\n|---|---:|---:|---:|---:|\n";
  chapters.forEach((name, i) => {
    const rows = bank.filter((q) => q.chapter === i + 1);
    text += `| ${name} | ${rows.length} | ${["MCQ", "MSQ", "NAT"].map((t) => rows.filter((q) => q.type === t).length).join(" | ")} |\n`;
  });
  text += `
## Source limitations and decisions

- 2010–2018 official key coverage is missing here. The linked GATE Overflow records corroborate PracticePaper questions. 2015 page titles use a different order from legacy URLs. Both identifiers are retained below. Original 2015 numbering is unconfirmed against a master paper.
${
  isPS
    ? `- The nine chapters cover random variables, conditional probability, Bayes’ theorem, the uniform, normal, exponential, binomial and Poisson distributions, and mean, median, mode and standard deviation. The bank also covers counting and independence as tools for these topics.
- All 27 CS sessions are represented. The 28 questions from 2019 onward use official keys. All 17 from 2022 onward include local paper excerpts. The 30 earlier answers use secondary evidence and independent working. The numerical ranges before 2019 follow secondary records. External evidence links require a connection.
- Ten questions have independent progress in other subjects. DM shares 2013 Q24, 2015 CS-1 Q34, 2015 CS-2 Q54, 2020 Q17 and Q45. Algorithms shares 2014 CS-3 Q40, 2019 Q20 and 2022 Q16. CN shares 2015 CS-1 Q29 and 2022 Q57. In 2015 CS-1, 2015 CS-2 and 2022 the coverage comes entirely from mixed questions. General Aptitude and problems whose main work is coding, hardware timing or a non-probabilistic algorithm are outside this bank.
- The [2011 Q18 paper](https://gate.nlplug.com/q/CS-2011-Q28/) places R ≥ 0 at C and uses E[X²] − (E[X])². The PracticePaper version repeats E[X²] and reverses the last two choices. The [2011 Q34](https://gate.nlplug.com/q/CS-2011-Q44/) and [2012 Q33](https://gate.nlplug.com/q/CS-2012-Q43/) distractors follow the paper images, with 1/4 at C and 10/21 at A respectively. The [2012 archived Code A key](https://media.geeksforgeeks.org/wp-content/cdn-uploads/20211005210114/Key_CS_2012.pdf#page=1) agrees with Q21 C and Q33 B. This third-party copy is counted as secondary evidence.
- The solutions state the standard independent-edge model for 2013 Q24, independent transmissions for 2015 CS-1 Q29 and symmetric, tie-free update timing for 2022 Q57. Marginal probabilities or equal average rates alone do not force these assumptions.
- The 2024 CS-2 Q44 product inequality and 2017 CS-2 Q48 Poisson moment came from the broader Engineering Mathematics index. The 2025 CS-2 Q65 worked value is 0.74 and the official key accepts the interval 0.70 to 0.80. Formatting and obvious transcription errors are normalized.`
    : isCalc
      ? `- The six chapters cover limits, continuity, differentiability, maxima and minima, the mean value theorem and integration. The 15 questions from 2019 onward use official keys. All 11 entries from 2022 onward include local excerpts. The other 19 answers use worked checks and secondary sources.
- All 27 sessions are represented, counting one mixed question. For 2014 CS-2 the only included item is [Q5](https://gateoverflow.in/1957/gate2014-2-5), a cubic sign question also solvable by factorization. It illustrates how continuity and simple roots determine signs between zeros. No standalone Calculus item was located in that paper. Numerical methods such as Newton–Raphson, the trapezoidal rule and Simpson’s rule are outside this bank, as are standalone probability, vectors and predicate logic.
- The [2011 Q31 paper excerpt](https://gate.nlplug.com/q/CS-2011-Q41/) and GATE Overflow place −i at C and i at D. PracticePaper reverses them. This bank follows the paper. The [archived 2012 Code A key](https://media.geeksforgeeks.org/wp-content/cdn-uploads/20211005210114/Key_CS_2012.pdf#page=1) agrees with D for Q9, counting a local minimum at the left endpoint. As a third-party copy it remains in the secondary count.
- The 2014 CS-1 Q6 determinant is shared with Linear Algebra and has separate progress. The 2018 Q16 interval 0.27 to 0.30 follows the [secondary transcription](https://gate.nlplug.com/q/CS-2018-Q26/). Substitution gives approximately 0.289. The 2025 CS-1 Q31 official interval is −2.1 to −1.9 and the exact solution is −2.
- The 2024 CS-1 Q11 question on max(x,x³) came from the paper and year index. The 2026 CS-2 Q64 step function uses terminating decimals at hundredth boundaries. Mathematical notation and spacing have been normalized.

### Excluded from scoring

[2014 CS-1 Q47](https://gate.nlplug.com/q/CS-2014-S1-Q57/) is single-choice with two valid results. The archived paper prints −f(2−y) in D. Both f(y) − f(y+1) and f(y) + f(2−y) are continuous on [0,1] with endpoint values −2 and 2. Each therefore has an interior zero, proving A and D. See the [GATE Overflow discussion](https://gateoverflow.in/1925/gate2014-1-47) and the Continuity notes.`
      : isLA
        ? `- The Linear Algebra subsection of Section 1 covers matrices, determinants, systems of linear equations, eigenvalues and eigenvectors, and LU decomposition. Rank and nullity support the systems and eigenvector chapters.
- All 27 sessions are represented. The 27 questions from 2019 onward have official answer keys. The other 26 have worked checks and secondary evidence. The 21 entries from 2022 onward have local paper excerpts. Earlier numbers refer to the CS section. The 2015 numbers follow the GATE Overflow titles.
- The [2023 Q30 key](${bank.find((q) => q.year === 2023).key}) accepts 2 and 4 separately because an undirected loop can be recorded once or twice on the diagonal. The 2016 CS-2 Q6 interval 0.124–0.126 follows PracticePaper. The exact determinant is 0.125.
- Five mixed questions also appear in DM with independent progress. The adjacency questions use matrix powers, trace or inverses (2021 CS-1 Q36, 2022 Q37 and Q52, 2024 CS-2 Q17). The 2026 CS-1 Q12 parity constraints are linear over the binary field. The 2014 CS-1 Q6 determinant also uses Rolle’s theorem. The 2025 CS-1 Q23 system was located through the broader mathematics index.
- The [archived 2012 Code A key](https://media.geeksforgeeks.org/wp-content/cdn-uploads/20211005210114/Key_CS_2012.pdf#page=1) agrees with D for Q11. It is a third-party copy and remains in the secondary count.
- The 2013 Q3 determinant bars and 2014 CS-2 Q4 matrix label follow GATE Overflow. The 2016 CS-2 Q4 reference corrects a broken link in the topic index. Formatting and obvious transcription errors are normalized. Standalone probability, calculus, number bases, generating functions and array traversal are excluded.`
        : isDM
          ? `- The Discrete Mathematics subsection of Section 1 covers propositional and first-order logic, sets, functions, relations, orders, lattices, monoids, groups, graphs, counting, recurrences and generating functions. The twelve revision chapters group related topics. Graph coverage includes connectivity, matching and coloring. Mixed questions are included when a discrete argument is central, such as counting reflexive relations, injections and triangles. Standalone probability, calculus, linear algebra, modular arithmetic drills and general aptitude are outside this bank.
- All 27 sessions are represented. The 70 items from 2019 onward use official keys, and the other 89 use secondary evidence and worked checks. CS section numbering is used through 2021 and master numbering from 2022 onward. All 48 questions from 2022–2026 have local paper excerpts. External sources require a connection. Twenty-four entries also appear in DAA and five in DS. Each subject stores separate progress.
- The [2012 archived Code A key](https://media.geeksforgeeks.org/wp-content/cdn-uploads/20211005210114/Key_CS_2012.pdf#page=1) agrees with the five scored items for that year. It is a third-party copy, so those entries remain in the secondary count. Early numerical ranges follow the linked transcriptions, including zero for 2017 CS-2 Q21, 198 for 2016 CS-1 Q27 and 89 for 2014 CS-1 Q49.
- The [2019 official key](${bank.find((q) => q.year === 2019).key}) accepts either C or D for Q12. Only D gives the general count of undirected Hamiltonian cycles. For Q35 the key selects C under the prime-number interpretation. Taking divisibility over all integers literally makes −1 a counterexample in S3. The explanation identifies this difference. For 2017 CS-1 Q29 the term contradiction is read as a false premise at the specified valuation. The 2024 CS-1 Q42 base case takes priority at one.
- Mathematical spacing, parentheses and diagram labels have been normalized. The alternative for 2017 CS-1 Q29 follows GATE Overflow, which lists contradiction in the second position. The original sources use several numbering conventions for 2015.

### Excluded from scoring

- [2012 Q38](https://gateoverflow.in/473/gate2012-38) received marks to all in the Code A key. For study, choosing four vertices gives 15 sets and each has three undirected cyclic orders, giving 45.
- [2013 Q47](https://gate.nlplug.com/q/CS-2013-Q57/) is reported as marks to all. The [formula transcription](https://gateoverflow.in/80/gate2013-47) raises scope and variable-binding issues.
- [2014 CS-1 Q3](https://gateoverflow.in/1754/gate2014-1-3) has two defensible choices. Transposing a graph reverses every path and preserves mutual reachability. Adding shortcuts for paths of length at most two also preserves reachability, since every added arc expands into an original path and all original arcs remain.
- [2015 CS-2 Q55, legacy Q53](https://gateoverflow.in/8259/gate2015-2-53) has two valid formulas. C rewrites implication as a disjunction under the same quantifiers. D also holds because the two universal variables range over every ordered pair, including the reversed pair.`
          : isCD
            ? `- Section 7 covers lexical analysis, parsing, syntax-directed translation, runtime environments, intermediate code, local optimization and data flow. The notes cover constant propagation, liveness and common subexpression elimination. Register questions use liveness and expression evaluation. Eight questions also appear in TOC and keep independent histories.
- All 27 CS papers are represented. The ledger uses section numbering through 2021 and master numbering from 2022. All 35 recent entries have local paper excerpts. Official keys cover 52 questions from 2019 onward. Earlier entries use worked checks and secondary sources. The [archived 2012 Code A key](https://media.geeksforgeeks.org/wp-content/cdn-uploads/20211005210114/Key_CS_2012.pdf#page=1) also supports Q36, Q52 and Q53.
- [2013 Q42](https://gate.nlplug.com/q/CS-2013-Q52/) is excluded from scoring. Evaluation order affects the result and the published answer is reported as marks to all. The 2013 Q9 explanation uses the question’s special definition of unit production. Q48 counts spill stores separately from reloads.
- The minimum DAG in 2014 CS-3 Q34 allows algebraic simplification. The 2015 CS-2 Q29 count includes entry and exit vertices. [2016 CS-1 Q36](https://gateoverflow.in/39701/gate2016-1-36) treats the first assignment inside m as introducing a local variable. The explanation gives both readings. [2016 CS-1 Q45](https://gate.iitk.ac.in/GATE2023/doc/papers/2016/cs_2016.pdf#page=17) uses the precedence table supplied in the exam.
- Formatting and transcription fixes include the second choice of 2010 Q38, the 2012 Q53 empty-rule distractor, the 2017 CS-1 Q43 identifier production, Q52 parentheses and the variable versions in [2017 CS-1 Q12](https://gate.nlplug.com/q/CS-2017-S1-Q22/). The exact value for 2023 Q60 is 2.375 and the accepted range is 2.374–2.376.`
            : isTOC
              ? `- All 27 CS papers are represented. The bank uses CS section numbers through 2021 and master numbers from 2022. All 39 questions from 2022–2026 have local paper excerpts. The 61 answers from 2019 onward were checked against official keys. The earlier 71 are scored from worked solutions and secondary records.
- Section 6 includes regular expressions, finite automata, regular languages, context-free grammars and languages, pushdown automata, pumping lemmas, Turing machines and undecidability. Grammar ambiguity and language generation are included even when filed under Compiler Design. Standalone parser construction, FIRST/FOLLOW and parser comparisons are outside this bank.
- [2020 Q7](https://gate2026.iitg.ac.in/doc/download/2020/cs_2020.pdf) received marks to all. [2017 CS-1 Q39](https://gateoverflow.in/118322/gate2017-1-39) has two defensible equivalences for a total function on finite alphabets. With a recognizable graph one can enumerate candidate outputs and dovetail their tests until one succeeds. A computable function also has a decidable graph by direct comparison. Neither question is scored.
- The [archived Code A key](https://media.geeksforgeeks.org/wp-content/cdn-uploads/20211005210114/Key_CS_2012.pdf#page=1) confirms the four 2012 choices. [Q25](https://gateoverflow.in/1609/gate2012-25) uses C for words 1, 2 and 4. The topic index interchanges C and D. These four remain in the secondary count because the copy is hosted by a third party.
- Transcription corrections include the first language in 2014 CS-3 Q36, silent transitions in 2023 and normalization of empty-word symbols. The linked papers and older discussions provide context for diagram labels.`
              : isDAA
                ? `- All 27 CS papers are represented. The ledger uses section numbers through 2021 and master numbers for 2022–2026. All 42 recent questions have local paper excerpts. Source links require a connection.
- The ten chapters map to Section 5. [Discrete mathematics](https://practicepaper.in/gate-cse/discrete-mathematics) supplied the additional greedy coloring and DFS questions. Searching includes selection by comparisons. Graph coverage includes spanning tree properties, BFS levels, DFS, matrix costs and topological ordering. Sixteen entries are also used in DS and have independent DAA progress. Standalone circuit design and complexity class or reduction questions were excluded.
- The [archived 2012 key, code A](https://media.geeksforgeeks.org/wp-content/cdn-uploads/20211005210114/Key_CS_2012.pdf#page=1) records marks to all for [Q29](https://gateoverflow.in/786/gate2012-29) and [Q39](https://gateoverflow.in/1762/gate2012-39). Neither contributes to scoring. **Unverified for scoring** [2015 CS-2 Q45, legacy Q39](https://gateoverflow.in/8243/gate2015-2-39) describes a count but uses it as a zero-based pivot index, so it was omitted.
- The [2016 CS-2 Q13 solution](https://gateforumonline.com/wp-content/uploads/2021/09/CS-Gate-2016-Set-2.pdf#page=7) uses an endpoint pivot and a bubble-sort stopping test. Both assumptions are explained. For 2014 CS-1 Q39 the exact comparison count is 148 and the secondary range is 147.1–148.1. For 2016 CS-2 Q39 the exponent rounds to 2.32 and the secondary range is 2.2–2.4.
- The 2024 CS-1 Q42 solution describes the overlapping base case. In 2025 CS-1 Q64 x is an integer. For 2025 CS-1 Q65 the official key accepts 10–11 and the trace identifies zero-based slot 10. For 2024 CS-2 Q51 the options use cycle C as printed on the master paper.
- Formatting, spacing and transcription errors have been normalized, including the second matrix dimension in 2018 Q31 and the closing quote in 2017 CS-2 Q38. The ledger distinguishes official links from secondary checks. In particular the 2012 archive copy above was used to identify canceled questions.`
                : isDS
                  ? `- All 27 CS papers are represented. For 2019–2021 the ledger uses CS section numbers. For 2022–2026 it uses master numbers with 35 local paper excerpts. External links require a connection.
- Section 4 supplies the eight chapter headings. The bank includes array searches, stack and queue applications, tree traversals, AVL balancing as a BST application, and graph representation costs. Standalone hashing, operator precedence and database B+ tree questions do not count here. Standalone sorting and shortest path algorithms are outside this mapping.
- Eighteen array, stack, list and tree questions also appear in C. Each has a distinct DS progress identifier. Counts are per subject and should not be summed as unique exam questions.
- The 2014 CS-3 Q12 solution uses the ordered-tree convention of visiting the first child before its parent. In 2015 CS-2 Q17 the missing Ω in option B was restored from GATE Overflow. Minor spacing, code formatting and math transcription errors were normalized.
- For 2019 Q40 the answer assumes distinct ranks. The 2021 CS-1 Q2 comparison bound is interpreted for sufficiently large arrays. In 2023 Q47 C does not specify sibling evaluation order, but only one option has valid subtree sums. For 2024 CS-1 Q41 the choices indicate bottom-up max-heap construction. For 2025 CS-1 Q26 maximum path length is read as a bound over BST shapes. The solutions explain these assumptions.
- No additional unresolved in-scope candidates were found in the surveyed lists. Secondary answers and tolerances for 2010–2018 lack official key confirmation.`
                  : isC
                    ? `- All 27 CS papers are represented. There are no missing years. 2019–2021 use CS section numbers. The 29 local 2022–2026 excerpts use full master numbers. External sources require a connection.
- This covers programming in C and recursion within Section 4, including code tracing on arrays, lists and trees and recursive pseudocode traces. Standalone data structure theory, language-specific non-C scoping rules, general algorithm pseudocode and OS-specific calls are outside this bank.
- **Unverified for scoring** [2014 CS-2 Q40](https://gateoverflow.in/2000/gate2014-2-40) uses abs in a floating-point test and the reported numerical range does not follow from the real-valued inequality. [2015 CS-2 Q45](https://gateoverflow.in/8243/gate2015-2-39) has a partition count versus index discrepancy. Both are excluded. [2013 Q42](https://gateoverflow.in/60/gate2013-42) uses a reference parameter outside C and depends on evaluation order. It is excluded too.
- Exam conventions are described in the relevant solutions. Examples include row crossing in 2021 CS-2 Q10, unspecified sibling order in 2023 Q47 and intermediate pointer bounds in the 2011 and 2017 string questions. Code layout, operator spacing and transcription errors were normalized. In the 2017 list join the self-reference uses struct node. Treat historical fragments as exam prompts, not portable compilable programs.`
                    : dl
                      ? `- All 27 CS papers are represented. For 2019–2021 the numbers refer to the CS section. For 2022–2026 the 35 local excerpts use master numbering. Circuit diagrams are available offline. External references require a connection.
- The bank includes logic minimization, circuits, representation and arithmetic. Tabular minimization is covered by the notes and an example even where no dedicated Quine–McCluskey question was identified. CPU datapaths and memory interfacing remain in COA.
- For 2025 CS-1 Q60 the official interval is 7–8. The solution shows the seven intermediate states and the full cycle of eight. For 2016 CS-1 Q8 the secondary range of 3–4 reflects whether output decoding is allowed.
- For 2015 CS-1 Q20 (legacy Q11), scoring uses D for a right shift. The [direction ambiguity](https://gate.nlplug.com/q/CS-2015-S1-Q21/) is explained because a left shift produces A. For CS-2 Q48 (legacy Q55), the [published answer](https://gateforumonline.com/wp-content/uploads/2021/09/CS-Gate-2015-Set-2.pdf#page=20) of 19.2 microseconds charges a full delay at every stage. The solution also derives 12 microseconds for concurrent propagate generation.
- In 2015 CS-1 Q37 option C follows GATE Overflow to correct a duplicated option B in the transcription. The two 2015 numbering systems are shown in the ledger. For 2024 CS-1 Q64 the four mux inputs follow the master paper. Spacing, notation and obvious transcription errors have been normalized. No other unresolved candidates were recorded.`
                      : coa
                        ? `- All 27 CS papers are represented. The ledger uses CS section numbers for 2019–2021 and full master numbers for 2022–2026. The 43 local excerpts include both portions of the split 2025 CS-1 Q11. Transcriptions normalize obvious typographical errors and spacing.
- 2020 CS Q21 has two separate accepted answers, 13.3 and 13.5 ns. The key excludes 13.4. The explanation gives both conventions. For 2026 CS-1 Q16 the key assumes conventional in-order execution. The worked answer also distinguishes name hazards.
- **UNVERIFIED and excluded** [2014 CS-1 Q44](https://gateoverflow.in/1922/gate2014-1-44) states an upper bound k on intervening distinct blocks and allows associativity A = k. With one way and k = 1, the sequence X, Y, X can miss three times if X and Y share a set. The proposed two compulsory misses are guaranteed only with a stricter reuse condition.
- Section 3 includes disk service time as memory hierarchy performance. The 2026 CS-2 Q53 free-list question and page-table questions belong to OS here. Standalone multicore optimization (2024 CS-1 Q55) is outside this mapping. ALU and microprogram design are covered in the notes even where no dedicated PYQ was identified. Older numerical tolerances are secondary. External links require a connection.`
                        : cn
                          ? `- All 27 CS papers are represented. For 2019–2021 the numbers refer to the CS section. From 2022 the ledger uses full master numbers and includes local excerpts. The key takes priority over rounded estimates, including 2021 CS-1 Q49 (50–52), 2021 CS-2 Q54 (130–140) and 2022 Q59 (7.07–7.09).
- 2010 and 2011 linked routing questions include context for independent practice. The 2015 CS-2 server-call question was indexed under OS. Transcriptions normalize spacing and obvious typos. Earlier numerical tolerances come from secondary sources.
- Section 10 groups performance calculations with switching, shared access protocols with MAC, and TCP setup and byte numbering with TCP flow control. The notes cover circuit and virtual circuit switching even where no dedicated question was identified.
- Standalone questions on ARP, DHCP, generic IP header trivia, classful addressing, correction codes, security, email and FTP are excluded. Mixed items requiring those topics are omitted. No unresolved candidates are included in scoring. External evidence links need a connection.`
                          : os
                            ? `- 2019–2021 use CS section numbers. The 2019 Q42 inode answer accepts 3.7–3.8 or 4.0–4.1. The 2023 Q27 scheduling MSQ accepts ACD or CD. Both exceptions use official keys.
- 2022–2026 use master paper numbering including aptitude. Original question excerpts accompany the transcribed text. Equations, whitespace, obvious typographical errors and code indentation have been normalized for display.
- All 27 CS papers in the period are represented. The 2021 CS-1 Q15 directory question and 2026 CS-2 Q53 free-block question came from adjacent categories. Pure hardware address width, cache colouring and network socket setup were excluded.
- **UNVERIFIED** [2015 CS-2 Q23](https://gateoverflow.in/8114/gate2015-2-20) has no listed N large enough for all six units to be held while each participating process waits for its second unit.
- **UNVERIFIED** [2015 CS-1 Q30](https://gateoverflow.in/8227/gate2015-1-46) has conflicting interpretations of the SCAN endpoint and the sign of the requested difference. Neither disputed item contributes to marks or progress.
- The paper ledger establishes coverage of the listed questions only. No claim is made that every relevant historical item was found.`
                            : `- 2019–2021 use CS section numbering and official keys. For 2021 CS-1 Q23 the accepted ranges are 205 and 819–820. Scoring follows the key even where the secondary source displays a single number.
- 2022–2026 use full question numbers, including the ten aptitude questions. The local original-question links preserve the official page excerpts. Other questions use transcriptions and local figures. Minor typesetting, spacing and transcription corrections have been made. For 2014 CS-3 Q29 the transaction definitions follow GATE Overflow, consistent with the schedules.
- Excluded ISRO, non-CS papers, 2014 CS-2 Q30 (nested-loop I/O optimization), 2015 CS-2 checkpoint recovery, and 2021 CS-1 Q13 and Q15 (recovery and OS directories). Algebraic equivalence, cascading aborts and file scans remain in scope. Out-of-scope items are excluded, not treated as failed verification.
- Unverified candidates awaiting an answer — none recorded. Other unidentified questions may exist. Source links require network access.`
}

## Question ledger

| Paper | Chapter | Topic | Answer | Evidence |
|---|---|---|---|---|
`;
  for (const q of bank) {
    const legacy =
      q.year === 2015 ? " (legacy Q" + q.reference.split("-").at(-1) + ")" : "";
    const links = [
      "[PracticePaper](" + q.source + ")",
      "[" + (q.scan ? "Paper" : "GATE Overflow") + "](" + q.reference + ")",
      q.key ? "[Key](" + q.key + ")" : "",
      q.scan ? "[Excerpt](public/questions/" + q.scan + ")" : "",
    ];
    text += `| ${q.year} ${q.paper} Q${q.no}${legacy} | ${chapters[q.chapter - 1]} | ${q.topic} | ${q.answer} | ${links.join(" ")} |\n`;
  }
  writeFileSync(file, text);
}

const gaChapters = [
  "Grammar & Usage",
  "Vocabulary & Idioms",
  "Reading & Sequencing",
  "Ratios, Percentages & Rates",
  "Algebra & Number Systems",
  "Geometry & Mensuration",
  "Counting, Statistics & Probability",
  "Data Interpretation",
  "Logic & Deduction",
  "Analogies & Patterns",
  "Spatial Aptitude",
];
{
  const official = gaBank.filter((q) => q.key).length;
  const marks = (rows) => rows.reduce((total, q) => total + q.marks, 0);
  const count = (type) => gaBank.filter((q) => q.type === type).length;
  const slot = (q) => q.year + " " + q.paper + " Q" + q.no;
  const excerpt = (q) => "[Excerpt](public/questions/" + q.scan + ")";
  let text = `# General Aptitude · GATE CS 2010–2026

[Official 2027 GA syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/GA_GATE2027_Syllabus.pdf) · [Paper archive](https://gate2026.iitg.ac.in/download.html) · [2026 papers and keys](https://gate2026.iitg.ac.in/QPs-answer-keys.html)

All 270 slots across 27 CS sessions are accounted for. The scored bank has ${gaBank.length} questions (${count("MCQ")} MCQ and ${count("NAT")} NAT) worth ${marks(gaBank)} marks. The four study items are available under Source coverage. Full papers contain five one-mark and five two-mark GA questions each.

GA numbers run from 1 to 10 within a session. Add 55 for the printed 2010–2013 numbers. For 2015 use the sequence on the archived paper, since some indexes reorder questions. The ledger links [PracticePaper](https://practicepaper.in/gate-cse/general-aptitude) transcriptions and [archived excerpts](https://gate.nlplug.com/11-general-aptitude/). The ${official} scored answers from 2019–2026 were checked against official keys. The other ${gaBank.length - official} scored answers were checked using secondary records and worked solutions. Agreement between archives cannot establish that their sources are independent.

## Year coverage

| Year | Sessions | Scored | Marks | Official keys | Secondary | Study only |
|---|---:|---:|---:|---:|---:|---:|
`;
  for (let y = 2010; y <= 2026; y++) {
    const qs = gaBank.filter((q) => q.year === y);
    const keys = qs.filter((q) => q.key).length;
    text += `| ${y} | ${new Set(qs.map((q) => q.paper)).size} | ${qs.length} | ${marks(qs)} | ${keys} | ${qs.length - keys} | ${gaStudy.filter((q) => q.year === y).length} |\n`;
  }
  text +=
    "\n## Syllabus mapping\n\n| Section | Revision chapter | Scored |\n|---|---|---:|\n";
  gaChapters.forEach((chapter, i) => {
    const section =
      i < 3
        ? "1 Verbal"
        : i < 8
          ? "2 Quantitative"
          : i < 10
            ? "3 Analytical"
            : "4 Spatial";
    text += `| ${section} | ${chapter} | ${gaBank.filter((q) => q.chapter === i + 1).length} |\n`;
  });
  text += "\n## Study only\n";
  for (const q of gaStudy) {
    const key =
      q.year === 2012
        ? "https://media.geeksforgeeks.org/wp-content/cdn-uploads/20211005210114/Key_CS_2012.pdf"
        : q.year === 2023
          ? gaBank.find((t) => t.year === 2023).key
          : null;
    text += `\n### ${slot(q)} · ${q.topic}\n\n${q.why}\n\n${excerpt(q)} · [Paper](${q.reference})${key ? " · [Key](" + key + ")" : ""}\n`;
  }
  text += `
## Grading and interpretation

2021 CS-1 Q9 accepts C or D as separate single choices. The explanations discuss split versus separate in 2011 Q5, the nearest option to one third in 2012 Q8, distinct roots in 2014 CS-1 Q5, the interpretation of causality in 2015 CS-3 Q6, leading zeros in 2017 CS-1 Q5, positive quotients in 2018 Q4 and nonunit bases in 2018 Q7.

## Question ledger

| Paper | Chapter | Topic | Answer | Evidence |
|---|---|---|---|---|
`;
  for (const q of gaBank) {
    const evidence = [
      "[PracticePaper](" + q.source + ")",
      "[Paper](" + q.reference + ")",
      excerpt(q),
    ];
    if (q.key) evidence.push("[Key](" + q.key + ")");
    text += `| ${slot(q)} | ${gaChapters[q.chapter - 1]} | ${q.topic} | ${q.answer} | ${evidence.join(" ")} |\n`;
  }
  writeFileSync("GA-AUDIT.md", text);
}
