import data from "./cd.json";
import type { Question } from "../model";

export const cd = {
  id: "cd",
  name: "CD",
  full: "Compiler Design",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Lexical Analysis",
      desc: "Compiler phases, tokens, automata and symbol tables",
      rule: "Start at the first unread character. Remember the last accepting position as you scan, then emit the longest matching prefix and resume immediately after it.",
      formula: "Characters → tokens → syntax tree → checked IR → target code",
      rows: [
        [
          "Vocabulary",
          "A token is a category such as ID. A lexeme is the actual text, such as count7. The pattern describes all valid lexemes for that category. A token attribute can refer to a symbol-table entry.",
        ],
        [
          "Recognizers",
          "Compile regular expressions to an ε-NFA, use subsets to form a DFA, then minimize while preserving distinct token outputs. A scanner may pass an accepting state and later need to back up.",
        ],
        [
          "Ties",
          "Longest match wins first. Apply the specified priority only among equally long matches. A keyword rule can beat an identifier on if, but ifx remains one identifier.",
        ],
        [
          "Counting",
          "Skip comments and whitespace when the specification discards them. A quoted literal can contain spaces and operators. A multi-character operator such as <= normally forms a single token.",
        ],
        [
          "Error phase",
          "An unterminated string can fail scanning. A missing operand between two binary operators fails parsing. An undeclared variable or incompatible argument requires semantic information.",
        ],
        [
          "Symbol table",
          "Intern names and track declarations, types, scopes and offsets. A stack of scope maps supports shadowing. Later phases use these records for type checks and address calculation.",
        ],
      ],
      example:
        "With ID = letter(letter|digit)* and NUM = digit⁺, the text a3 45bc ifx yields ID(a3), NUM(45), ID(bc), ID(ifx). A letter may follow a number without belonging to it.",
    },
    {
      name: "Grammars & Ambiguity",
      desc: "Derivations, parse trees, association and precedence",
      rule: "Read binding strength from the shape of the parse tree. Test ambiguity by finding two trees for one complete terminal string.",
      formula:
        "One word + two distinct leftmost derivations ⇒ ambiguous grammar",
      rows: [
        [
          "Derivation",
          "Replace one variable at a time. A leftmost derivation always expands the leftmost remaining variable. Reading terminal leaves left to right gives the yield, ignoring ε.",
        ],
        [
          "Ambiguity",
          "Expanding independent siblings in different orders can describe one tree. Compare two leftmost derivations or two rightmost derivations. LL and LR grammars are unambiguous, but the converse fails.",
        ],
        [
          "Precedence",
          "In E → E+T | T and T → T*F | F, a product forms within T before addition combines terms at E. A parenthesized factor can recursively hold an entire E.",
        ],
        [
          "Association",
          "E → E−T builds (a−b)−c. E → T−E builds a−(b−c). The result matters for subtraction and division, even when both grammars accept the same unparenthesized words.",
        ],
        [
          "Dangling else",
          "For nested conditionals, try two if tokens and one else. A grammar with unrestricted statements can attach else to either if. A nearest-if policy selects a parse without changing the original grammar’s ambiguity.",
        ],
        [
          "Language checks",
          "Compute the shortest yields, then identify what each recursive step adds. Test missing base cases, extra separators and repeated dimensions before claiming two grammars generate the same language.",
        ],
      ],
      example:
        "E → E+E | E*E | id gives trees rooted at + and at * for id+id*id. Splitting expressions into sums of terms and terms into products removes that choice.",
    },
    {
      name: "Predictive Parsing",
      desc: "FIRST, FOLLOW, LL(1) tables and grammar rewrites",
      rule: "Work to a fixed point. A nullable symbol lets a scan continue through a right side. It never contributes ε to a FOLLOW set.",
      formula:
        "SELECT(A → α) = FIRST(α) ∖ {ε}, plus FOLLOW(A) if α is nullable",
      rows: [
        [
          "Nullable",
          "Seed variables with an empty alternative. Add a variable when every symbol on some right side can disappear. A terminal prevents that alternative from being nullable.",
        ],
        [
          "FIRST",
          "Scan a sequence from the left and collect nonempty starters. Stop at the first nonnullable symbol. Include ε only when the entire sequence can vanish.",
        ],
        [
          "FOLLOW",
          "Seed the start variable with $. For A → αBβ add FIRST(β) without ε to FOLLOW(B). If β can vanish, also add FOLLOW(A). Revisit earlier rules after changes.",
        ],
        [
          "Table",
          "Enter a production in its variable’s row for every terminal in its SELECT set. A cell with two distinct rules is a conflict. An empty cell signals an error for that lookahead.",
        ],
        [
          "Left recursion",
          "For A → Aα | β with nonnullable α, write A → βR and R → αR | ε. To expose indirect recursion, substitute leading variables first. Preserve intended evaluation order with semantic actions.",
        ],
        [
          "Factoring",
          "Replace A → xy | xz by A → xR and R → y | z. This defers the decision until after x. Recheck SELECT intersections because nullable tails can still conflict.",
        ],
      ],
      example:
        "For S → AB, A → a | ε and B → b | ε, FIRST(S)={a,b,ε}. FOLLOW(A)={b,$}. On b the parser expands S into AB, erases A and matches b through B.",
    },
    {
      name: "Bottom-Up Parsing",
      desc: "Handles, LR items, ACTION tables and conflicts",
      rule: "Separate the state construction from the reduction rule. A conflict requires two different actions in the same state and terminal column.",
      formula: "LR(0) ⊆ SLR(1) ⊆ LALR(1) ⊆ canonical LR(1)",
      rows: [
        [
          "Stack",
          "Shift consumes a token. Reduce replaces a handle by its left side, then follows GOTO from the uncovered state. Stack symbols form a viable prefix. Reductions undo a rightmost derivation.",
        ],
        [
          "Closure",
          "Augment with S′ → S. When a dot precedes B, add each B rule with its dot at the beginning. Repeat to saturation and count distinct items. An ε rule is already complete.",
        ],
        [
          "GOTO",
          "Move the dot across the specified symbol in every eligible item, discard the rest and close the resulting kernel. A terminal move gives a shift. A nonterminal move supplies a GOTO entry.",
        ],
        [
          "Reduction columns",
          "LR(0) reduces a completed ordinary item on every input column. SLR restricts reductions to FOLLOW of its left side. S′ → S· accepts only on the end marker.",
        ],
        [
          "LR(1)",
          "For an item A → α·Bβ with lookahead a, use FIRST(βa) as lookaheads of new B starters. Context-specific reductions can avoid collisions introduced by global FOLLOW sets.",
        ],
        [
          "LALR",
          "Merge canonical states with identical LR(0) cores, unioning corresponding lookaheads. Merging conflict-free LR(1) states can introduce reduce-reduce conflicts. Shifts depend only on the core, so no new shift-reduce conflict appears.",
        ],
      ],
      example:
        "For S → Aa and A → bA | ε, initial closure contains S′ → ·S, S → ·Aa, A → ·bA and A → ·. LR(0) conflicts on b. SLR reduces A → ε only on a, resolving that collision.",
    },
    {
      name: "Syntax-Directed Translation",
      desc: "Attribute dependencies, types and semantic actions",
      rule: "Draw an edge from each input attribute to the value it computes. A legal evaluation must respect every edge, including those between siblings.",
      formula:
        "S-attributed ⊆ L-attributed    ·    child results before parent synthesis",
      rows: [
        [
          "Definition and scheme",
          "An SDD associates equations with productions. A translation scheme embeds actions at specific positions in right sides. Moving a print action across a child changes the output order.",
        ],
        [
          "Synthesized",
          "Information rises from children to the parent. An S-attributed definition uses only these attributes. A bottom-up parser can compute them when reducing a handle.",
        ],
        [
          "Inherited",
          "Information reaches a child from its context. In D → TL, a synthesized T.type can initialize an inherited L.type. The list passes the type to each declared name.",
        ],
        [
          "L-attributed",
          "In the usual left-to-right scheme, inherited inputs come from the parent’s inherited attributes and earlier siblings. A dependency on a later sibling fails this test. Evaluate inherited inputs on descent and synthesized results on return.",
        ],
        [
          "Type checks",
          "On an identifier leaf read the declared type from its binding. For a parent operator validate operand types and compute the result type, accounting for allowed conversions.",
        ],
        [
          "Numerical actions",
          "Start from the semantic base value even on ε branches. For left-recursive rules update an accumulator in input order. Evaluate right-recursive tails from the deepest child back out.",
        ],
      ],
      example:
        "With E → E₁ + T {print +}, E → T and T → id {print id}, parsing x+y+z prints x y + z +. The first addition reduces before the third operand enters the second sum.",
    },
    {
      name: "Runtime Environments",
      desc: "Activation records, scope, access links and storage",
      rule: "Draw the declaration tree separately from the call tree. The access link follows lexical nesting and the control link follows the actual caller.",
      formula: "Calls = preorder    ·    returns = postorder",
      rows: [
        [
          "Storage classes",
          "Static storage lasts through execution. Ordinary stack storage follows nested invocation lifetimes. Heap allocation permits objects to survive a return and be released in a different order.",
        ],
        [
          "Frame contents",
          "A frame may hold parameters, a return address, saved registers, links, locals and temporaries. Some values remain in registers according to the calling convention.",
        ],
        [
          "Recursion",
          "Each active non-tail call needs distinct saved state. A single fixed frame for a procedure cannot support arbitrary recursive nesting. A runtime stack suffices for ordinary recursive calls.",
        ],
        [
          "Lexical scope",
          "Find the nearest enclosing declaration in the program text. Follow static links to reach the active frame at the required lexical level. Recursive invocations of sibling procedures can share the same lexical parent.",
        ],
        [
          "Dynamic scope",
          "Follow active callers to the nearest binding instead. A dynamic link names the caller even when it differs from the lexical parent. A display can speed lexical access by indexing active nesting levels.",
        ],
        [
          "Lifetimes",
          "A stack pointer can become invalid after a return even though its value was copied. A local pointer to a heap object can disappear without deallocating the object. Track pointer and pointee separately.",
        ],
      ],
      example:
        "Main declares P and Q. Q declares R. For Main → P → Q → R → P, the latest P has a control link to R and an access link to Main. R has both links to Q.",
    },
    {
      name: "Intermediate Code",
      desc: "Three-address code, triples, SSA and backpatching",
      rule: "Trace each use to its defining value before renaming or sharing anything. A reassigned source variable can denote several different intermediate values.",
      formula: "Row-major offset of A[i,j,k] = w((iN₂+j)N₃+k)",
      rows: [
        [
          "Representations",
          "An AST removes punctuation while retaining operator structure. A DAG can share equal computations. Three-address code breaks complex expressions into simple operations and explicit control transfers.",
        ],
        [
          "Quadruples and triples",
          "A quadruple stores operator, two inputs and result. A triple names the result by its instruction position. Indirect triples introduce an ordering list so instructions can move without renumbering every reference.",
        ],
        [
          "SSA",
          "Give each definition a distinct name and update uses to the reaching version. At a join, a φ function chooses the version supplied by the incoming edge. Do not count multiple uses as new definitions.",
        ],
        [
          "Addressing",
          "In row-major layout the last subscript varies fastest. Divide consecutive byte strides to recover trailing dimensions. For nonzero lower bounds subtract each lower bound before multiplying by its stride.",
        ],
        [
          "Short circuit",
          "In A && B jump to B only when A succeeds. In A || B jump to B only when A fails. Preserve this evaluation order when B has side effects or might trap.",
        ],
        [
          "Backpatching",
          "Record unresolved target positions in true, false and next lists. Merge lists sharing a destination. When the destination becomes known, patch the saved instructions without a second parse.",
        ],
      ],
      example:
        "For x=(a+b)*(a+b), emit t₁=a+b and x=t₁*t₁ when operands are unchanged and pure. The corresponding two triples can represent the product by (*, (0), (0)), reusing the first result twice.",
    },
    {
      name: "Basic Blocks & Control Flow",
      desc: "Leaders, edges, paths and graph conventions",
      rule: "Mark leaders before drawing edges. Keep a branch inside the block that ends with it. A label and a fall-through can mark the same leader.",
      formula:
        "Leaders = {entry} ∪ targets ∪ instructions immediately after branches",
      rows: [
        [
          "Basic block",
          "A maximal straight-line region has entry at its first instruction and no internal control transfer. End each block just before the next leader or at the end of the code.",
        ],
        [
          "Branch edges",
          "A conditional has a target and a fall-through when both exist. An unconditional jump has only its target. A return has no ordinary successor. Count a repeated destination once in a simple graph.",
        ],
        [
          "Boundary nodes",
          "Some questions include artificial entry and exit vertices. List executable blocks first, then count the added vertices and their incident edges separately. Never infer an extra instruction after the last branch.",
        ],
        [
          "Loops",
          "A back edge to a dominating header identifies a natural loop. A node dominates another when every path from entry to that node passes through the dominator. A self-loop is a legitimate graph edge.",
        ],
        [
          "Paths",
          "Independent sequential decisions multiply structural path counts. Alternatives that do not rejoin before the next decision may require addition instead. Correlated tests can rule out some structural paths at runtime.",
        ],
        [
          "Flow versus syntax",
          "A parse tree expresses nesting. A CFG expresses possible next execution points. A loop can return to an earlier block and a multiway branch can have more than two successors.",
        ],
      ],
      example:
        "For lines 1 initialize, 2 increment, 3 branch to 2 if small, 4 return, the leaders are 1, 2 and 4. The middle block contains 2–3 and has a self-loop plus an edge to the final block.",
    },
    {
      name: "Local Optimization",
      desc: "Value numbering, constants, availability and code motion",
      rule: "Reuse a result only when the same operand values reach the new computation and the transformation preserves observable behavior.",
      formula: "Available IN = intersection of predecessor OUT sets",
      rows: [
        [
          "Local DAG",
          "Start with one leaf per incoming value. Index operations by operator and current operand nodes. Assignment changes the variable’s label, leaving earlier nodes intact for other uses.",
        ],
        [
          "Constant folding",
          "Evaluate constant-only operations at compile time. Propagation instead replaces a use by a known constant. Propagating x=4 into y=x*5 enables the subsequent fold y=20.",
        ],
        [
          "Common expressions",
          "Within a block compare value numbers. Across a join a prior computation must be available along every path. An assignment to an operand kills the old expression. Retain a usable result or arrange a merged temporary.",
        ],
        [
          "Strength reduction",
          "Replace repeated expensive work by cheaper equivalent operations. If i increases by one and t tracks 4i, initialize t once and add four per iteration. Respect overflow and language semantics.",
        ],
        [
          "Motion",
          "A loop-invariant expression has unchanged inputs. Hoisting it also requires safety on paths where the original may never execute. Moving a possible divide by zero before a zero-trip loop can introduce a fault.",
        ],
        [
          "Memory effects",
          "An intervening store through an alias or a call may change a loaded value. Volatile reads and observable writes cannot be silently discarded. Reassociation of floating-point operations can change rounding.",
        ],
      ],
      example:
        "In t=a+b, u=a+b, a=c, v=a+b, the first two additions share a node. The third uses the new binding of a. Without evidence that c equals the old a, computing v requires a new addition.",
    },
    {
      name: "Data Flow & Registers",
      desc: "Constant propagation, liveness, interference and spills",
      rule: "Choose direction and merge operator from the question. One future use makes a value live. A known constant or reusable expression needs agreement along every reaching path.",
      formula:
        "OUT[B] = ⋃ IN[successors]    ·    IN[B] = USE[B] ∪ (OUT[B] ∖ DEF[B])",
      rows: [
        [
          "Local sets",
          "USE contains reads before the first local definition. DEF contains assignments. In x=x+1, the incoming x is read before being overwritten, so x can belong to both sets.",
        ],
        [
          "Liveness",
          "Work backward, using the stated exit boundary or an empty set when no value escapes. At a branch take the union. Iterate around loops until no set changes. A dead assignment can be removed only when its evaluation has no required effects.",
        ],
        [
          "Constant propagation",
          "Work forward. Ignore unreachable predecessors and retain a constant only when all feasible incoming values agree. Distinguish an as-yet unknown value from one already known to vary. Evaluate assignments to update the outgoing state.",
        ],
        [
          "Available expressions",
          "This forward must analysis starts with no available expression at entry. Intersect predecessor results and use OUT=GEN ∪ (IN ∖ KILL). GEN includes only evaluations surviving to block exit.",
        ],
        [
          "Register allocation",
          "Connect simultaneously needed distinct values in an interference graph. Adjacent vertices require different colors. A dead source register can hold the new result when the machine permits. A spill saves a value to memory and a reload reads it back.",
        ],
        [
          "Expression trees",
          "With register-only operands and a reusable input register, label each leaf 1. For unequal child labels use the larger and evaluate that child first. Equal labels k require k+1. Immediate operands and shared DAG nodes change this model.",
        ],
      ],
      example:
        "If two incoming paths assign x=4 and x=7, the join cannot fold x+1 to a single number. If only the first successor later reads x before overwriting it, x is still live at the branch. These different answers follow from agreement versus union.",
    },
  ],
};
