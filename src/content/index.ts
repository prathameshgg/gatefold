import { ga } from "./ga";
import { ps } from "./ps";
import { calc } from "./calc";
import { la } from "./la";
import { dm } from "./dm";
import { cd } from "./cd";
import { toc } from "./toc";
import { daa } from "./daa";
import { ds } from "./ds";
import { cProgramming } from "./c";
import { dl } from "./dl";
import { coa } from "./coa";
import { cn } from "./cn";
import { os } from "./os";
import data from "./dbms.json";
import type { Question } from "../model";

export const subjects = [
  {
    id: "dbms",
    name: "DBMS",
    full: "Database Management Systems",
    bank: data as Question[],
    syllabus:
      "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
    chapters: [
      {
        name: "ER Model",
        desc: "Entities, relationships & ER diagrams",
        rule: "Read the minimum participation and the maximum cardinality separately.",
        formula: "1:N → foreign key on N   ·   M:N → separate relation",
        rows: [
          [
            "Entities",
            "Rectangle for an entity, diamond for a relationship, oval for an attribute. Underline key attributes. Double ovals denote multivalued attributes and dashed ovals denote derived ones.",
          ],
          [
            "Participation",
            "Double line means every entity participates at least once. A key constraint caps the number of partners. Total participation alone does not make the relationship one-to-one.",
          ],
          [
            "Weak entities",
            "Use a double rectangle and identifying double diamond. The owner key plus the partial key identifies a dependent. The weak side participates totally.",
          ],
          [
            "Mapping",
            "Flatten composite attributes. Map a multivalued attribute to a new relation with the owner key. A 1:1 link can use a UNIQUE foreign key, preferably on a total side.",
          ],
          [
            "Relationship data",
            "For M:N store the participating keys and relationship attributes together. An n-ary fact need not be reconstructible from binary projections.",
          ],
        ],
        example:
          "Students take many courses and each course has many students. Use Student, Course and Enrolment(student, course, grade). The grade belongs to the pair.",
      },
      {
        name: "Relational Model",
        desc: "Relational algebra, tuple calculus & SQL",
        rule: "Algebra uses sets. SQL keeps duplicates unless DISTINCT or a set operator removes them.",
        formula: "R ÷ S = πₓ(R) − πₓ((πₓ(R) × S) − R)",
        rows: [
          [
            "Schema",
            "Degree counts attributes. Cardinality counts tuples. A relation is a set of tuples over attribute domains. Rename with ρ before a self join.",
          ],
          [
            "Operators",
            "σ filters rows, π chooses columns. Product pairs every row. Union, intersection and difference need compatible schemas. UNION ALL keeps duplicates.",
          ],
          [
            "Joins",
            "Natural join equates all shared names and keeps one copy of each shared column. A value appearing m and n times contributes mn pairs. Outer joins retain unmatched rows with NULL padding.",
          ],
          [
            "Division",
            "For R(X,Y) ÷ S(Y), start with all X in R. Remove each X missing a required Y. Translate “for all” as NOT EXISTS a missing case.",
          ],
          [
            "Tuple calculus",
            "{t | P(t)} specifies the result predicate. ∃ requires one witness. ∀y P(y) is ¬∃y ¬P(y). Restrict outputs to the active domain for safe queries.",
          ],
          [
            "SQL order",
            "FROM → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY. WHERE filters rows. HAVING filters groups, including the implicit single group without GROUP BY.",
          ],
          [
            "NULL",
            "Comparisons with NULL give UNKNOWN. WHERE retains only TRUE. COUNT(*) counts rows, COUNT(x) and AVG(x) ignore NULL. With no values COUNT is zero but SUM is NULL.",
          ],
          [
            "Nested queries",
            "EXISTS tests row presence. IN behaves like = ANY. NOT IN can become UNKNOWN when NULL occurs. ALL on an empty set is true and ANY is false. Correlated subqueries refer to the outer row.",
          ],
        ],
        example:
          "If R = {(A,1),(A,2),(B,1)} and S = {1,2}, B lacks 2. Division returns only A. Additional matches would not disqualify A.",
      },
      {
        name: "Integrity Constraints",
        desc: "Keys, domains & referential integrity",
        rule: "A candidate key is a minimal superkey. Test minimality by removing one attribute at a time.",
        formula:
          "One unique candidate key of size k among n attributes → 2ⁿ⁻ᵏ superkeys",
        rows: [
          [
            "Domain",
            "Types and CHECK restrict allowed values. SQL CHECK rejects FALSE, so pair it with NOT NULL when UNKNOWN must also be excluded.",
          ],
          [
            "Entity integrity",
            "The primary key is one chosen candidate key. Its components are unique as a tuple and individually non-null. UNIQUE may permit nulls.",
          ],
          [
            "Foreign keys",
            "Non-null referencing values must match a referenced unique key. A table can have multiple foreign keys or reference itself. Match the order and arity of composite keys.",
          ],
          [
            "Actions",
            "CASCADE propagates deletion or key changes. SET NULL retains the child if nullable. RESTRICT blocks the parent operation when references exist. Follow arrows from the changed parent.",
          ],
          [
            "Counting",
            "Every superset of a key is a superkey. For overlapping keys use inclusion–exclusion. Instance uniqueness alone cannot establish a schema constraint.",
          ],
        ],
        example:
          "With only AB and AC as keys in ABCD, each contributes four supersets. ABC and ABCD overlap, giving 4 + 4 − 2 = 6.",
      },
      {
        name: "Normal Forms",
        desc: "Functional dependencies & decomposition",
        rule: "For each nontrivial X → A, BCNF requires X to be a superkey. 3NF also permits prime A.",
        formula: "Lossless binary split ⇔ R₁ ∩ R₂ determines R₁ or R₂ under F⁺",
        rows: [
          [
            "FD and closure",
            "X → Y means agreement on X forces agreement on Y. Start X⁺ at X. Append right sides whose determinants are present until stable. A full closure proves a superkey.",
          ],
          [
            "Keys",
            "Start with columns absent from all right sides. Add attributes until closure covers the schema, discarding nonminimal choices. Prime means in at least one candidate key.",
          ],
          [
            "Armstrong",
            "Reflexivity gives X → any subset of X. Augmentation adds Z to both sides. Transitivity chains arrows. Split or unite right sides with a common determinant, never split a left side arbitrarily.",
          ],
          [
            "Minimal cover",
            "Split right sides. Remove a left attribute when the smaller determinant still implies the right side. Remove a dependency only if the remaining dependencies imply it.",
          ],
          [
            "1NF and 2NF",
            "Atomic fields give 1NF. 2NF additionally forbids a non-prime attribute depending on a proper subset of any candidate key. All singleton keys make that test automatic.",
          ],
          [
            "3NF and BCNF",
            "Check the projected dependencies of each component. BCNF implies 3NF, then 2NF and 1NF. All-prime implies 3NF but does not force BCNF.",
          ],
          [
            "Decomposition",
            "For a violating X → Y, split into XY and R − (Y − X). This is lossless. For preservation compute closures using only projected dependencies and test each original FD.",
          ],
          [
            "Synthesis",
            "Build a schema per determinant and its dependents from a minimal cover. Drop contained schemas and add a candidate key relation if needed. This gives lossless, dependency-preserving 3NF.",
          ],
        ],
        example:
          "In ABC with A → B and B → C, A is the sole key. B → C violates 3NF. Splitting AB and BC preserves both dependencies and is lossless because B determines BC.",
      },
      {
        name: "File Organization",
        desc: "Record storage, blocking & file structures",
        rule: "Round records per block down, then round the number of blocks up.",
        formula:
          "[latex]bfr=\\lfloor B/R\\rfloor,\\quad b=\\lceil n/bfr\\rceil[/latex]",
        rows: [
          [
            "Fixed records",
            "For block size B and record size R, subtract headers from B first. An unspanned record cannot cross blocks. Spanning may reduce waste but can require two reads.",
          ],
          [
            "Heap",
            "No key order. Inserts can use free space. Full scans visit all b blocks. A successful linear search for one uniformly located row averages about (b+1)/2 reads.",
          ],
          [
            "Sorted file",
            "Ordered blocks support binary search and consecutive range reads. Inserts may need overflow space or reorganization. A sparse primary index can point to block anchors.",
          ],
          [
            "Hash file",
            "A hash function chooses a bucket. Equality probes may be cheap, but collisions cause overflow and range queries do not benefit from order.",
          ],
          [
            "I/O accounting",
            "Count index and data reads separately. Identifying a data block can stop before fetching it. A full unclustered scan may revisit data blocks.",
          ],
        ],
        example:
          "With 1,024-byte blocks and 100-byte records, 10 fit and 24 bytes remain per full block. Storing 101 unspanned records takes 11 blocks.",
      },
      {
        name: "Indexing",
        desc: "Primary indexes, B-trees & B+ trees",
        rule: "An internal node with p child pointers stores p − 1 separators. Check whether order means children or keys.",
        formula:
          "[latex]pP+(p-1)K\\le B,\\quad L(K+P_r)+P_{next}\\le B[/latex]",
        rows: [
          [
            "Index choice",
            "Primary follows the ordering key. A clustered index follows physical order. Secondary indexes on other attributes typically need dense coverage. Sparse indexes can point to the first key of each ordered block.",
          ],
          [
            "B-tree",
            "Sorted keys separate child ranges. Records or record pointers can occur in internal nodes. Leaves have equal depth. For order m, a non-root internal node has at least ⌈m/2⌉ children.",
          ],
          [
            "B+ tree",
            "Record entries are at linked leaves. Internal nodes guide the descent. In the formula P is child pointer size, K key size, L leaf entries and Pᵣ record pointer size. Check the stated leaf convention.",
          ],
          [
            "Insertion",
            "Find the target leaf, insert in order and split on overflow. Copy the right leaf minimum up under the usual separator convention. Promote an internal middle key on internal splits. A root split adds a level.",
          ],
          [
            "Deletion",
            "After removal, update affected separators. On underflow borrow from a sibling with spare entries or merge and remove a parent separator. A root with one child can shrink.",
          ],
          [
            "Height",
            "Start with ⌈records / leaf capacity⌉ leaves at full packing. Repeatedly divide by fanout and round up until one root remains. Count levels for a cold lookup and add the data read if required.",
          ],
        ],
        example:
          "With 8-byte keys and 2-byte pointers, 2p + 8(p − 1) ≤ 512. An internal node fits 52 children and 51 keys.",
      },
      {
        name: "Transactions",
        desc: "ACID properties & recoverable schedules",
        rule: "Trace the last preceding write for every read. A reader must not commit before the writer it depends on.",
        formula: "Strict ⇒ cascadeless ⇒ recoverable",
        rows: [
          [
            "ACID",
            "Atomicity means all changes or none. Consistency preserves constraints. Isolation controls interference. Durability preserves committed results across failures.",
          ],
          [
            "Schedule",
            "Preserve each transaction’s program order. A serial schedule has no interleaving. Serializable means equivalent to some serial order under the chosen test.",
          ],
          [
            "Recoverability",
            "If Tj reads Ti’s value, Tj can commit only after Ti commits. Dirty reads may still require cascading rollback. A mere write–write conflict creates no read dependency.",
          ],
          [
            "Cascadeless",
            "A transaction can read a written value only after its writer commits. Strict schedules additionally prevent overwriting the item before the writer commits or aborts.",
          ],
          [
            "Anomalies",
            "A lost update overwrites a concurrent change. A dirty read sees uncommitted data. Re-reading a changed row and re-running a predicate with changed membership are distinct anomalies.",
          ],
        ],
        example:
          "w₁(X), r₂(X), c₁, c₂ is recoverable but permits a dirty read. Swap the commits and it becomes unrecoverable. Move c₁ before r₂ for strictness.",
      },
      {
        name: "Concurrency Control",
        desc: "Serializability, locking & timestamps",
        rule: "Add an edge for each ordered conflict. Acyclicity is necessary and sufficient for conflict serializability.",
        formula:
          "Different transactions + same item + at least one write → conflict",
        rows: [
          [
            "Precedence graph",
            "Create one vertex per transaction. For each earlier conflicting operation draw an edge to the later transaction. Every topological ordering gives a conflict-equivalent serial order.",
          ],
          [
            "View serializability",
            "Preserve initial reads, reads-from writers and each final writer. Conflict serializability implies view serializability. Blind writes can make the converse fail.",
          ],
          [
            "Locks",
            "Shared locks coexist with shared locks. Exclusive locks conflict with both modes. Upgrade during growth and downgrade during shrinking.",
          ],
          [
            "2PL",
            "Acquire in the growing phase and release in shrinking. Basic 2PL guarantees conflict serializability but allows deadlock. Strict 2PL keeps exclusive locks until completion. Rigorous 2PL keeps all locks.",
          ],
          [
            "Deadlocks",
            "A waits-for edge points from requester to holder. Global lock order prevents cycles. In wait-die an older requester waits and a younger one aborts. In wound-wait the older requester aborts the younger holder.",
          ],
          [
            "Timestamps",
            "Reject a read older than the latest write. Reject a write older than a recorded read or write in basic timestamp ordering. Thomas’ rule may skip obsolete writes after checking the read timestamp.",
          ],
        ],
        example:
          "r₁(X), r₂(Y), w₁(Y), w₂(X) forces 1 → 2 on X and 2 → 1 on Y. The cycle rules out a conflict-equivalent serial schedule.",
      },
    ],
  },
  os,
  cn,
  coa,
  dl,
  cProgramming,
  ds,
  daa,
  toc,
  cd,
  dm,
  la,
  calc,
  ps,
  ga,
];
