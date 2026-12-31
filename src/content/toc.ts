import data from "./toc.json";
import type { Question } from "../model";

export const toc = {
  id: "toc",
  name: "TOC",
  full: "Theory of Computation",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Regular Expressions",
      desc: "Language operations, counting and path equations",
      rule: "Read a regular expression as a set of words. A word with several decompositions still counts once.",
      formula: "R* = {ε} ∪ RR*    ·    R⁺ = RR*",
      rows: [
        [
          "Precedence",
          "Apply star first, concatenation next and union last. In 01*+10*, the first branch needs exactly one initial zero and the second exactly one initial one.",
        ],
        [
          "Zero copies",
          "∅ contains no words and {ε} contains one. Concatenating with ∅ destroys a language. Concatenating with {ε} preserves it. Both ∅* and {ε}* give {ε}.",
        ],
        [
          "Length counts",
          "Over k letters there are kⁿ length-n words. Include the length-zero term when the question says at most n. Use inclusion–exclusion for overlapping alternatives.",
        ],
        [
          "Arden’s lemma",
          "X = AX ∪ B has least solution A*B, unique if ε is absent from A. When the recurrence is X = XA ∪ B the repetitions go on the right.",
        ],
        [
          "Elimination",
          "When deleting state k, retain each existing i to j path and add Rᵢₖ(Rₖₖ)*Rₖⱼ. Use fresh entry and exit states so a start or final loop is preserved.",
        ],
        [
          "Testing choices",
          "Try ε, a shortest valid word, a trailing extra character and two adjacent repetitions. Finding one word accepted by just one expression disproves equivalence.",
        ],
      ],
      example:
        "For odd ones, read arbitrary leading zeros and one 1. Every later pair permits arbitrary zeros in each gap. This gives 0*10*(10*10*)*. At length four exactly 8 strings qualify by pairing each word with its first-bit flip.",
    },
    {
      name: "Finite Automata",
      desc: "DFA, NFA, silent moves and output machines",
      rule: "Name the information each state stores after the prefix read so far. Check both transitions against that invariant.",
      formula: "Next(S,a) = ε-closure(⋃ δ(q,a) for q in S)",
      rows: [
        [
          "DFA",
          "A complete DFA has exactly one destination per state and letter. Supply a rejecting sink for missing edges. Test acceptance only after consuming the entire input.",
        ],
        [
          "NFA",
          "Maintain a set of possible states. One surviving accepting run suffices. Missing transitions discard individual runs, and the empty set remains empty.",
        ],
        [
          "Silent moves",
          "Take ε-closure before reading the first letter and after every move. Include the source itself. Use a visited set because silent cycles need no input.",
        ],
        [
          "Suffix tracking",
          "For a required ending, store the longest suffix that is also a pattern prefix. For a contains test make the full-match state absorbing. These two tests differ after the match.",
        ],
        [
          "Residues",
          "Reading digit d in base b changes residue r to (br+d) mod m. Count occurrences instead by incrementing only on the relevant symbol. Track independent constraints by pairs.",
        ],
        [
          "Output",
          "A Mealy output sits on a transition and depends on both state and input. A Moore output belongs to a state. Compare the timing of the first output when translating.",
        ],
      ],
      example:
        "To test binary divisibility by three start at residue 0. Reading 110 gives 0 → 1 → 0 → 0, so 6 passes. Appending a 1 takes the run to 1, correctly rejecting 13.",
    },
    {
      name: "DFA Minimization",
      desc: "Reachability, equivalence and lower bounds",
      rule: "Constructing k states proves an upper bound. To prove minimality, exhibit k reachable prefixes with pairwise different acceptance futures.",
      formula: "x ≡ y  iff  for every z, xz ∈ L ⇔ yz ∈ L",
      rows: [
        [
          "Remove unreachable states",
          "Search from the initial state using every symbol. An accessible rejecting sink counts even when it can never reach a final state.",
        ],
        [
          "Refinement",
          "Begin with final and nonfinal blocks. Split a block whenever two states lead to different blocks on a letter. Repeat until stable, then collapse each block.",
        ],
        [
          "Witnesses",
          "A final and a nonfinal state differ on ε. If destinations on a differ on z, the original states differ on az. Propagate marks backward in a pair table.",
        ],
        [
          "Myhill–Nerode",
          "Prefixes are equivalent when every suffix gives the same membership result. The number of classes equals the minimum complete DFA size. Infinitely many classes disprove regularity.",
        ],
        [
          "Subset bound",
          "An n-state NFA gives at most 2ⁿ DFA subsets, including ∅. Many may be unreachable or equivalent. A bit k places from the end can require remembering all k bits.",
        ],
        [
          "Complement",
          "Exchange final and nonfinal states after completing the DFA. Every distinguishing word still distinguishes, so minimal size is unchanged. This argument fails for merely swapping NFA flags.",
        ],
      ],
      example:
        "Avoiding 111 needs safe states for trailing runs of length 0, 1 and 2 plus a sink. To distinguish safe runs i<j append 3−j ones. The larger run fails and the smaller survives. The sink differs on ε.",
    },
    {
      name: "Regular Languages",
      desc: "Closure, decision tests and counterexamples",
      rule: "Try a finite-state construction for positive claims. For a negative claim, strip away distractions with a regular restriction or find infinitely many distinguishable prefixes.",
      formula: "A ∖ B = A ∩ Bᶜ    ·    A = B iff A △ B = ∅",
      rows: [
        [
          "Boolean operations",
          "Track a pair of DFA states and combine final flags with AND, OR, XOR or AND-NOT. The product has at most mn states before minimization.",
        ],
        [
          "Concatenation and star",
          "Connect endpoints with silent transitions. For star allow immediate acceptance and a restart after each completed factor. Determinize only if required.",
        ],
        [
          "Reversal",
          "Reverse every edge and exchange entry and exit roles. With several old final states use a fresh start and silent branches. Reversal preserves regularity, copying the same word need not.",
        ],
        [
          "Prefix and suffix",
          "For prefixes make every state that can still reach acceptance final. For suffixes nondeterministically start at any reachable state. Both constructions remain finite.",
        ],
        [
          "Graph tests",
          "Emptiness asks whether a final state is reachable. Infinitude requires a reachable cycle consuming input with a route to acceptance. Equivalence tests emptiness of symmetric difference.",
        ],
        [
          "Union traps",
          "Closure applies to finite unions. Every language is a union of singleton words. A regular union tells little about the individual pieces because a language and its complement always cover Σ*.",
        ],
      ],
      example:
        "Suppose unequal blocks aⁱbʲ with i≠j were regular. Subtract them from a*b*. The result aⁿbⁿ would be regular. Yet prefixes aⁱ and aʲ are separated by bⁱ for every i≠j, giving infinitely many classes.",
    },
    {
      name: "Context-Free Grammars",
      desc: "Derivations, ambiguity and normal forms",
      rule: "Identify the base yield and the change caused by each recursive rule. Prove both that every derivation obeys the pattern and that every required word has a derivation.",
      formula: "CNF for a nonempty word of length n uses 2n−1 steps",
      rows: [
        [
          "Derivations",
          "A step replaces one variable by a production right side. Leftmost and rightmost refer to which variable is expanded. Different expansion orders can describe the very same tree.",
        ],
        [
          "Ambiguity",
          "Find one word with two parse trees, or two distinct leftmost derivations. A particular ambiguous grammar does not show that the language is inherently ambiguous.",
        ],
        [
          "Recursion",
          "A → aAb wraps matched letters. A → abA appends independent pairs. When S → XY, choices made by X and Y are independent unless a surrounding production links them.",
        ],
        [
          "Normal form",
          "CNF uses A → BC or A → a with an optional isolated start rule for ε. A full binary tree with n terminal-producing leaves has n−1 binary nodes.",
        ],
        [
          "Productivity",
          "Mark variables that yield terminal words, including ε. Repeat when every variable on a right side is marked. An unmarked start means emptiness. Reachability from the start is a separate test.",
        ],
        [
          "Counting leaves",
          "Track pending variables. A binary expansion of one variable adds one pending variable. A terminal-only expansion removes one. At termination the pending count is zero.",
        ],
      ],
      example:
        "S → aSb | T and T → cT | ε generate aⁱcʲbⁱ. To derive aaccbb, wrap twice, switch to T, produce c twice and erase T. Setting both counts to zero also gives ε.",
    },
    {
      name: "Pushdown Automata",
      desc: "Stack traces, acceptance modes and determinism",
      rule: "Record state, unread input and stack after each move. A transition may consume no input yet still test and replace the stack top.",
      formula: "NPDA languages = CFL    ·    DCFL ⊊ CFL",
      rows: [
        [
          "Stack actions",
          "In a conventional label a,X → γ, consume a and replace top X by γ. Replacing X by ε pops it. Check the diagram legend for the stack orientation and bottom marker.",
        ],
        [
          "Acceptance",
          "Final-state acceptance requires exhausted input and a final state. Empty-stack acceptance requires exhausted input and removal of the bottom symbol too. An NPDA can be converted between the two conventions.",
        ],
        [
          "Determinism",
          "For a state and stack top, at most one move is permitted per input. If an ε move is enabled, no input-consuming alternative may compete at that same state and top.",
        ],
        [
          "Marked mirror",
          "Push the first part of wcwᴿ and switch at c. Compare every later symbol with the stack top. Without the separator an NPDA can guess the middle of wwᴿ, a language outside deterministic CFLs.",
        ],
        [
          "CFG simulation",
          "Start with the grammar start variable on the stack. Guess a production when a variable is on top, arranging its first symbol to be processed first. Match terminal tops against input.",
        ],
        [
          "Inequalities",
          "For aⁱbʲ push per a and pop per b. Underflow detects j>i, and leftover markers detect i>j. Enforce block order separately even after the comparison is decided.",
        ],
      ],
      example:
        "For a³b² push three A markers above Z. Two pops leave AZ. A silent exit requiring A succeeds, while an exit requiring Z fails. On a³b³ those outcomes reverse.",
    },
    {
      name: "Context-Free Languages",
      desc: "Closure, nested comparisons and recognition",
      rule: "Decide which comparisons must coexist. A stack works naturally for nested or consecutive checks. For a negative result supply a proof beyond the stack intuition.",
      formula: "CFL ∩ regular is CFL    ·    CFL ∩ CFL may fail",
      rows: [
        [
          "Positive closure",
          "Rename grammar variables to avoid collisions. A fresh start choosing S₁ or S₂ gives union, S₁S₂ gives concatenation and S₁S or ε gives star. Reverse production right sides for reversal.",
        ],
        [
          "Regular filters",
          "Store the DFA state alongside the PDA state. Update it only on input-consuming moves. This handles intersection with a regular set and subtraction of a regular language from a CFL.",
        ],
        [
          "Failed closure",
          "Inside a*b*c* compare a with b in one language and b with c in another. Their intersection forces three equal blocks. Complement closure would imply intersection closure by De Morgan.",
        ],
        [
          "Deterministic case",
          "DCFLs are closed under complement using a normalized terminating decision procedure. Arbitrarily flipping a PDA’s final states can fail due to missing moves, silent loops and competing branches.",
        ],
        [
          "Membership",
          "In CNF, fill a table of variables generating each substring. Initialize single letters, then try each split and binary rule. For fixed grammar this CYK algorithm takes O(n³) time and O(n²) space.",
        ],
        [
          "Existential splits",
          "If some decomposition suffices, test the shortest legal witness before assuming unbounded memory. An unrestricted empty factor can collapse a seemingly difficult condition to Σ*.",
        ],
      ],
      example:
        "For wxwᴿ with w and x nonempty, a match forces equal endpoints and at least three symbols. Conversely choose w to be the first letter and x the interior. A finite machine can test these conditions.",
    },
    {
      name: "Pumping Lemmas",
      desc: "Quantifiers, witnesses and block arguments",
      rule: "After receiving p choose a long word. The opponent chooses the legal decomposition. You must defeat every such decomposition, choosing the repetition count after seeing it.",
      formula: "Regular  xyⁱz    ·    CFL  uvⁱxyⁱz    ·    i ≥ 0",
      rows: [
        [
          "Regular form",
          "For |w|≥p write w=xyz with |xy|≤p and |y|>0. A repeated state among the first p+1 visited positions supplies the loop. All nonnegative repetitions must stay inside.",
        ],
        [
          "CFL form",
          "Write w=uvxyz with |vxy|≤p and |vy|>0. Repeated variables along a parse-tree path allow synchronized repetition of v and y. Either can be empty, never both.",
        ],
        [
          "Picking words",
          "Use blocks of length at least p to confine the pump. In aⁿbⁿ a regular pump is confined to a. A CFL pump may change both blocks equally, explaining why that proof does not exclude CFLs.",
        ],
        [
          "Changing the exponent",
          "Try removing the pump or doubling it. For prime lengths q and positive increment d, repeating 1+q times gives q(1+d), necessarily composite.",
        ],
        [
          "Order matters",
          "If repeating a mixed fragment creates a forbidden reversal of block order, the witness already fails. Otherwise track the change in each block and show which equality breaks.",
        ],
        [
          "Limits",
          "These are necessary conditions. Passing a pumping test does not construct an automaton or grammar. A proposed pumping length must work for every sufficiently long member, including boundary lengths.",
        ],
      ],
      example:
        "For aᵖbᵖcᵖ the window vxy cannot reach both a and c. Removing v and y changes at least one count and leaves another at p. Equality fails for every legal decomposition, excluding context-freeness.",
    },
    {
      name: "Turing Machines",
      desc: "Deciders, recognizers, simulation and enumeration",
      rule: "Ask what happens on a no instance. A recognizer may run forever there. A decider must halt and give the right answer on every input.",
      formula: "Recursive = RE ∩ co-RE",
      rows: [
        [
          "Configuration",
          "A configuration records the current state, tape contents and head position. One move reads, writes, changes state and moves according to the transition rule. An unbounded tape need only have finitely many visited cells at any finite time.",
        ],
        [
          "Recognition",
          "A recognizer accepts every member and never accepts a nonmember. A decider additionally halts on all inputs. A language is recursively enumerable exactly when some machine lists its members.",
        ],
        [
          "Parallel simulation",
          "To decide L given recognizers for both sides, alternate one step of each. Accept if the first accepts and reject if the second accepts. Exactly one must eventually succeed.",
        ],
        [
          "Nondeterminism",
          "Explore finite computation levels breadth first. A finite accepting branch will be found even if other branches loop. Multiple tapes can also be encoded on one tape, with a time overhead.",
        ],
        [
          "Bounded time",
          "In t steps a head moving one cell per step sees at most an initial t+1 cells when started at the left. Testing all short strings and representative longer prefixes turns fixed-time quantifiers into finite checks.",
        ],
        [
          "Cardinality",
          "Finite strings over finite alphabets can be listed by length. Programs are finite strings. Over a nonempty alphabet all languages form an uncountable power set, leaving some languages without recognizers.",
        ],
      ],
      example:
        "To recognize machines accepting a word of length four, simulate all sixteen binary inputs in rounds. A single success suffices. If all loop, no round settles the question, even though the input list is finite.",
    },
    {
      name: "Undecidability",
      desc: "Mapping reductions, Rice’s theorem and decision problems",
      rule: "To prove a target hard, transform instances of a known undecidable problem into the target. Write down the yes-if-and-only-if-yes argument before concluding.",
      formula: "A ≤ₘ B  means  x ∈ A ⇔ f(x) ∈ B for total computable f",
      rows: [
        [
          "Direction",
          "A decider or recognizer for B pulls back to A by computing f first. If A is undecidable then B is undecidable. An easy source says nothing about the difficulty of its target.",
        ],
        [
          "Acceptance",
          "TM acceptance is recognizable by simulation. A supposed decider permits a diagonal machine that rejects exactly when the supplied machine accepts its own description. Running this construction on itself gives a contradiction.",
        ],
        [
          "Rice’s theorem",
          "Every nontrivial property depending only on the recognized language is undecidable for arbitrary TM descriptions. Exhibit one recognizable language with the property and another without it.",
        ],
        [
          "Outside Rice",
          "Number of states, visiting a particular state and time taken describe a machine implementation. Rice gives no conclusion for those tests. A fixed step bound can be simulated explicitly.",
        ],
        [
          "Grammar tests",
          "CFG membership, emptiness and finiteness are decidable. General ambiguity, universality, equivalence and emptiness of the intersection of two CFGs are undecidable. Equality with a regex already includes universality.",
        ],
        [
          "Finite machines",
          "For regular languages, determinization, complementation and product reachability decide containment, equality and universality. Always identify the representation before using an undecidability result.",
        ],
      ],
      example:
        "Given M and w, build N that ignores its own input, simulates M on w and accepts only if that simulation accepts. L(N) is Σ* on a yes instance and empty otherwise. An emptiness decider with its answer inverted would decide TM acceptance.",
    },
  ],
};
