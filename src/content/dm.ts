import data from "./dm.json";
import type { Question } from "../model";

export const dm = {
  id: "dm",
  name: "DM",
  full: "Discrete Mathematics",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Propositional Logic",
      desc: "Implication, equivalence and sound inference",
      rule: "To refute an implication, make its premise true and conclusion false. To prove validity, rule out every such assignment.",
      formula: "P → Q ≡ ¬P ∨ Q ≡ ¬Q → ¬P",
      rows: [
        [
          "Language",
          "P only if Q and Q if P both mean P → Q. P is sufficient for Q and Q is necessary for P. The sentence P unless Q is usually read as ¬Q → P.",
        ],
        [
          "Truth conditions",
          "An implication with a false antecedent holds. A biconditional accepts matching truth values. Exclusive OR accepts unequal values and extends to odd parity on more than two inputs.",
        ],
        [
          "Negation",
          "¬(P → Q) ≡ P ∧ ¬Q. De Morgan swaps conjunction and disjunction while negating the inputs. Apply the outside negation to the entire expression before simplifying.",
        ],
        [
          "Normal forms",
          "Eliminate arrows and push negation down to literals. Distribute OR over AND for CNF and AND over OR for DNF. Canonical DNF has a minterm for each true row.",
        ],
        [
          "Inference",
          "From P → Q and P infer Q. From P → Q and ¬Q infer ¬P. Knowing Q alone need not establish P. To check entailment, search for a model of the premises together with the negated conclusion.",
        ],
        [
          "Classification",
          "A tautology is true on every row. A contradiction has no true row. A contingent formula has both kinds. A false value at one assignment alone establishes neither a contradiction nor general equivalence.",
        ],
      ],
      example:
        "Does P → Q imply Q → P? Let P be false and Q true. The premise holds but the converse fails. The contrapositive ¬Q → ¬P, in contrast, agrees on all four rows.",
    },
    {
      name: "First-Order Logic",
      desc: "Quantifier order, witnesses, domains and negation",
      rule: "Choose witnesses in the order of the quantifiers. An existential may depend on earlier universal choices. Moving it to the front demands a single shared witness.",
      formula: "¬∀x P(x) ≡ ∃x ¬P(x)    ·    ¬∃x P(x) ≡ ∀x ¬P(x)",
      rows: [
        [
          "Restricted domains",
          "All A are B becomes ∀x(A(x) → B(x)). Some A is B becomes ∃x(A(x) ∧ B(x)). The universal can hold when there are no A. The existential requires an actual A.",
        ],
        [
          "Unique existence",
          "Write ∃y(P(y) ∧ ∀z(P(z) → z=y)). The first part guarantees existence. The second prevents another witness. For exactly one per x put ∀x outside this formula.",
        ],
        [
          "Countermodels",
          "Represent a binary predicate by a table. ∀x∃y R(x,y) requires a mark in every row. ∃y∀x R(x,y) requires a completely marked column. A two-by-two identity table separates these.",
        ],
        [
          "Distribution",
          "Universal quantification distributes over AND. Existential quantification distributes over OR. For the reverse pairings the witnesses or failing arguments can differ. Check whether a moved expression has a free occurrence of the variable.",
        ],
        [
          "Bound names",
          "Rename bound variables consistently to avoid capture. Two consecutive universal quantifiers commute, as do two existentials. Swapping different quantifier kinds requires a separate argument.",
        ],
        [
          "Domain checks",
          "Fix the universe before reasoning about largest elements, divisibility or induction. Switching from positive integers to all integers can introduce additional divisors. Standard exam domains are nonempty unless specified otherwise.",
        ],
      ],
      example:
        "Negate everyone likes someone. Starting with ∀x∃y Likes(x,y), push the negation inward. The result ∃x∀y ¬Likes(x,y) says that at least one person likes nobody.",
    },
    {
      name: "Sets & Functions",
      desc: "Power sets, maps, cardinality and composition",
      rule: "Write down the domain, codomain and image separately. For a function count, choose one image per input and then enforce any missing conditions.",
      formula: "|P(A)| = 2ⁿ    ·    maps A → B = mⁿ for |A|=n, |B|=m",
      rows: [
        [
          "Sets of sets",
          "X ∈ P(A) means X ⊆ A. X ⊆ P(A) means every member of X is a subset of A. The empty set belongs to P(A) even if it does not belong to A.",
        ],
        [
          "Counting membership",
          "For ordered nested subsets A⊆B of an n-element universe, each element has three possible states. For arbitrary ordered pairs there are four. Symmetric difference keeps elements appearing in exactly one set.",
        ],
        [
          "Injective maps",
          "Different inputs have different outputs. For n≤m there are m!/(m−n)! injections. For n>m none exist. Equal finite cardinalities make injectivity and surjectivity equivalent.",
        ],
        [
          "Surjective maps",
          "Every output is hit. Subtract maps that omit labels by inclusion–exclusion. Onto a two-element set there are 2ⁿ−2 maps for positive n. A bijection on n elements has n! possible tables.",
        ],
        [
          "Composition",
          "If f∘g is injective then g must be injective. If f∘g is onto then f must be onto. The other factor may lose information or miss inputs. Preimages preserve unions, intersections and complements.",
        ],
        [
          "Infinite sets",
          "Enumerate finite tuples of natural numbers diagonally. Finite subsets of the naturals are countable by encoding membership in an integer. Arbitrary infinite binary sequences are uncountable by diagonalization.",
        ],
      ],
      example:
        "For maps from four inputs onto three labels, start with 81 tables. Subtract 16 for each missing label, then restore three constant tables. This gives 36 surjections.",
    },
    {
      name: "Relations",
      desc: "Properties, equivalence classes and relation counting",
      rule: "Use the exact quantifiers in the property. One missing diagonal pair refutes reflexivity. One failed two-step chain refutes transitivity.",
      formula: "Relations on n elements = 2^(n²)    ·    reflexive = 2^(n²−n)",
      rows: [
        [
          "Representation",
          "A relation from A to B is a subset of A×B. Use one row per source and one column per destination. The inverse transposes the matrix. Composition uses Boolean matrix multiplication.",
        ],
        [
          "Diagonal",
          "Reflexive requires every loop. Irreflexive forbids every loop. A relation with some loops and some missing is neither. Fixing the diagonal leaves n²−n independent entries.",
        ],
        [
          "Symmetry",
          "Symmetric requires reverse pairs. Antisymmetric permits both directions only on the diagonal. For every unordered pair of distinct elements an antisymmetric relation permits three choices. Diagonal entries remain free.",
        ],
        [
          "Transitivity",
          "Whenever aRb and bRc hold, aRc must hold. A directed two-cycle therefore forces both loops. Compute transitive closure by adding every pair linked by a positive-length path.",
        ],
        [
          "Equivalence",
          "Reflexivity, symmetry and transitivity partition the domain into disjoint classes. Two classes that intersect are equal. Conversely a partition defines a relation by common block membership.",
        ],
        [
          "Functions on classes",
          "A rule on representatives is well defined only if equivalent inputs give identical outputs. For a map f, grouping by equal outputs gives a bijection from the classes to the image of f.",
        ],
      ],
      example:
        "On positive integers, aRb when a+b is even means the two integers have the same parity. The even and odd classes form a partition. All three equivalence properties follow from equality of parity.",
    },
    {
      name: "Partial Orders & Lattices",
      desc: "Hasse diagrams, linear extensions, joins and meets",
      rule: "For each pair find all common upper bounds, then ask whether one is below every other. Reverse the test for a greatest lower bound.",
      formula: "x ≤ y ⇔ x ∧ y = x ⇔ x ∨ y = y",
      rows: [
        [
          "Partial order",
          "Check reflexivity, antisymmetry and transitivity. Totality additionally compares every pair. A strict order drops the diagonal. A Hasse diagram removes loops and transitively implied edges.",
        ],
        [
          "Extrema",
          "Minimal means nothing strictly below. Least means below every element. There may be several minimal elements but at most one least. Dual statements hold for maximal and greatest.",
        ],
        [
          "Linear extensions",
          "Choose a currently minimal element first, delete it and recurse. Add counts over different choices. For two independent chains of lengths a,b, keep each chain ordered and choose its a positions among a+b.",
        ],
        [
          "Lattice",
          "Each pair must have both a join and a meet in the given set. For comparable elements these are the larger and smaller. Multiple incomparable minimal upper bounds prevent a join.",
        ],
        [
          "Standard models",
          "Under inclusion, a power set uses union and intersection. Under divisibility, positive divisors of a fixed number use lcm and gcd. Boolean vectors under coordinate comparison use maximum and minimum.",
        ],
        [
          "Distributivity",
          "Absorption holds in every lattice. Distributivity needs a separate test. In a diamond with three incomparable middle elements, taking all three distinct can make x∨(y∧z) differ from (x∨y)∧(x∨z).",
        ],
      ],
      example:
        "For divisors of 12 ordered by divisibility, the meet of 4 and 6 is 2 and their join is 12. Remove 12 from the set and no common upper bound remains for that pair.",
    },
    {
      name: "Monoids & Groups",
      desc: "Operation laws, inverses, cyclic groups and subgroups",
      rule: "Check closure and associativity before searching for a two-sided identity. Inverses must lie in the same set and use that identity.",
      formula: "Group order = subgroup order × index    ·    (ab)⁻¹ = b⁻¹a⁻¹",
      rows: [
        [
          "Hierarchy",
          "A closed associative operation forms a semigroup. Adding an identity gives a monoid. Inverses for every element give a group. Commutativity is an additional property and gives an Abelian group.",
        ],
        [
          "Counterexamples",
          "An operation table can reveal the identity by a row and column reproducing the labels. Symmetry across the diagonal shows commutativity. Associativity needs both groupings for every triple or a structural proof.",
        ],
        [
          "Cancellation",
          "Multiply on the appropriate side by the inverse. Do not reorder factors without proof. If every element is its own inverse then ab=(ab)⁻¹=ba, so the group is Abelian.",
        ],
        [
          "Order",
          "The order of g is the smallest positive k with gᵏ=e. In the additive group modulo n, the order of a is n/gcd(a,n). A cyclic group is generated by a single element.",
        ],
        [
          "Subgroups",
          "A nonempty subset closed under ab⁻¹ is a subgroup. Its cosets partition the finite group into equal-sized blocks, so its order divides the group order. Divisibility alone does not guarantee every divisor occurs in every group.",
        ],
        [
          "Products",
          "Operations and inverses in direct products work coordinatewise. The order of a tuple is the lcm of its coordinate orders. In an additive cyclic factor solve 2x=0 to count self-inverse elements.",
        ],
      ],
      example:
        "Nonnegative integers under addition have identity zero but no additive inverse for one. Switching to addition modulo six gives a group. Its element 2 generates {0,2,4}, a subgroup of order three and index two.",
    },
    {
      name: "Graph Structure",
      desc: "Degrees, walks, isomorphisms and plane drawings",
      rule: "Identify whether the graph is simple, directed or connected before applying a bound. Crossings without a marked vertex do not create extra edges.",
      formula: "Σ degree = 2m    ·    V−E+F = 1+c for c plane components",
      rows: [
        [
          "Degree checks",
          "The number of odd-degree vertices is even. In a simple graph every degree is at most n−1. For Havel–Hakimi remove the largest degree d, decrement the next d largest values, resort and repeat. Negative entries signal failure.",
        ],
        [
          "Adjacency powers",
          "Entry (i,j) of Aᵏ counts length-k walks including repeated vertices. In simple undirected graphs the diagonal of A² gives degrees and trace(A³)/6 counts triangles.",
        ],
        [
          "Isomorphism",
          "Compare order, size, sorted degrees, cycle lengths, components and neighbor degrees. A mismatch disproves isomorphism. To establish it, give a vertex pairing preserving adjacency or reconstruct both from the same structure.",
        ],
        [
          "Complements",
          "Degree d becomes n−1−d. A self-complementary graph needs n(n−1)/4 edges, hence n congruent to 0 or 1 modulo 4. This arithmetic condition alone does not identify a particular graph.",
        ],
        [
          "Planarity",
          "Euler counts the unbounded face too. Each edge contributes two incidences even if both touch the same face. A simple planar graph with at least three vertices has m≤3n−6, improved to 2n−4 if triangle-free.",
        ],
        [
          "Line graphs",
          "Make a vertex for each old edge. Two new vertices are adjacent when their old edges meet. A star becomes a clique and a cycle stays a cycle. A planar drawing of the input does not guarantee planarity of the result.",
        ],
      ],
      example:
        "A connected plane graph has eight vertices and twelve edges. Euler gives six faces, of which five are bounded. Its face lengths sum to 24, so their average is four.",
    },
    {
      name: "Connectivity & Trees",
      desc: "Paths, traversals, cuts and spanning trees",
      rule: "For reachability reason about paths. For BFS reason about shortest distances. For DFS track ancestors still on the recursion stack.",
      formula: "Forest edges = n−c    ·    radius ≤ diameter ≤ 2·radius",
      rows: [
        [
          "Trees",
          "A connected acyclic graph on n vertices has n−1 edges and a unique simple path between each pair. A forest has one tree per component. Adding a nontree edge to a spanning tree creates exactly one cycle.",
        ],
        [
          "Distance",
          "Eccentricity is the maximum distance from one vertex. Radius takes the minimum eccentricity and diameter the maximum. In a tree, BFS to a farthest vertex followed by another BFS from there finds the diameter.",
        ],
        [
          "BFS layers",
          "An undirected edge joins vertices whose root distances differ by at most one. Same-layer edges are possible. An adjacency list gives linear time in vertices plus edges. An adjacency matrix needs a full row scan per visited vertex.",
        ],
        [
          "DFS cuts",
          "An undirected DFS root is a cut vertex exactly when it has at least two children. A nonroot u is a cut vertex if some child v has low(v)≥disc(u). For a bridge the inequality is strict.",
        ],
        [
          "Directed graphs",
          "Strong connectivity requires paths in both directions. Reversing all edges preserves this property. Collapsing strongly connected components yields a DAG. A topological order exists exactly for acyclic directed graphs.",
        ],
        [
          "Spanning trees",
          "A bridge belongs to every spanning tree. On a cycle, exchanging a tree edge with a nontree edge can connect two solutions. A complete labelled graph has n^(n−2) spanning trees for n≥2 by Prüfer encoding.",
        ],
      ],
      example:
        "A graph with 12 vertices has a DFS forest of nine edges, so there are three components. A new edge joining two different components lowers the count to two. An edge inside a component instead creates a cycle.",
    },
    {
      name: "Matching & Coloring",
      desc: "Vertex and edge colors, matchings and covers",
      rule: "Give a lower bound and a construction attaining it. A successful coloring alone only proves that many colors suffice.",
      formula:
        "Clique number ≤ χ ≤ Δ+1    ·    maximum matching ≤ minimum vertex cover",
      rows: [
        [
          "Two colors",
          "A graph is bipartite exactly when there is no odd cycle. Alternate colors by BFS depth in each component. A same-color edge gives an odd cycle after removing the shared part of the root paths.",
        ],
        [
          "Chromatic bounds",
          "A clique forces different colors. Every color class is independent. The largest class has at least n/χ vertices. Greedy coloring avoids at most Δ colors when processing any vertex, though its result depends on the order.",
        ],
        [
          "Edge coloring",
          "Edges incident to a common vertex must differ, forcing at least Δ colors. Each color class is a matching. Bipartite graphs need exactly Δ edge colors. A simple graph needs at most Δ+1.",
        ],
        [
          "Matching",
          "A matching has no shared endpoints. Maximal means no extra edge can be added directly. Maximum means largest possible size. A perfect matching covers all vertices. An augmenting path alternates unused and matched edges with unmatched endpoints.",
        ],
        [
          "Bipartite tests",
          "Hall’s theorem matches every left vertex exactly when each left subset has at least as many neighbors as its size. In bipartite graphs the maximum matching size equals the minimum vertex cover size by König’s theorem.",
        ],
        [
          "Covers",
          "A vertex cover meets every edge. Its complement is independent. A cover of size k must contain each vertex of degree greater than k. Otherwise all its neighbors would have to be chosen.",
        ],
      ],
      example:
        "On the four-vertex path the middle edge alone is maximal. The two end edges form a maximum and perfect matching of size two. Taking the two internal vertices covers every edge, attaining the matching lower bound.",
    },
    {
      name: "Counting",
      desc: "Arrangements, distributions, inclusion–exclusion and symmetry",
      rule: "Decide which objects and positions are distinguishable and whether order matters. Count a small instance to catch an accidental permutation factor.",
      formula:
        "C(n,k) = n! / (k!(n−k)!)    ·    nonnegative sums = C(n+r−1,r−1)",
      rows: [
        [
          "Sum and product",
          "Add disjoint cases. Multiply the number of choices along a sequence of decisions. If later counts depend on earlier choices, split into cases before multiplying.",
        ],
        [
          "Permutations",
          "For n objects with repeated multiplicities divide n! by the product of the multiplicity factorials. For a cycle on n distinct labels fix a starting point. Divide by two again only when reversal identifies the same object and n>2.",
        ],
        [
          "Stars and bars",
          "Distribute n identical items among r labelled boxes by choosing r−1 dividers in n+r−1 slots. For positive occupancies give each box one first. For identical boxes count partitions, not ordered occupancy vectors.",
        ],
        [
          "Inclusion–exclusion",
          "For a union add individual sizes, subtract pair intersections, restore triple intersections and continue. Use complements for at least one. For divisibility intersections count multiples of the lcm.",
        ],
        [
          "Pigeonhole",
          "Among n objects assigned to k boxes some box has at least ⌈n/k⌉ objects. To force a load of r+1 use kr+1 objects. Equality examples show whether the bound is sharp.",
        ],
        [
          "Double counting",
          "Count incidences by each endpoint or choose a distinguished element first. For expected counts write the total as a sum of indicators. Linearity does not require the individual indicators to be independent.",
        ],
      ],
      example:
        "Count six identical balls in three positive labelled bins. Remove one from each and distribute the remaining three in C(5,2)=10 ways. For identical positive bins only 4+1+1, 3+2+1 and 2+2+2 remain.",
    },
    {
      name: "Recurrence Relations",
      desc: "Initial values, characteristic roots and growth rates",
      rule: "Derive disjoint cases before writing the recurrence. Check the base values and whether the coefficient of the fastest-growing term actually survives.",
      formula: "aₙ = p aₙ₋₁ + q aₙ₋₂    ⇒    r²−pr−q = 0",
      rows: [
        [
          "Building a recurrence",
          "Split by a first or last decision. A path matching either leaves the endpoint alone or uses its incident edge. Removing one or two vertices gives a Fibonacci recurrence with one empty matching.",
        ],
        [
          "Distinct roots",
          "For a homogeneous second-order recurrence with distinct roots r and s, write A rⁿ+B sⁿ. Substitute two initial values to solve for A and B. A zero coefficient can remove the larger root.",
        ],
        [
          "Repeated roots",
          "For a double root r use (A+Bn)rⁿ. More generally multiplicity k contributes a polynomial of degree at most k−1 times rⁿ.",
        ],
        [
          "Forcing terms",
          "Add a particular solution matching the forcing term. When its exponential base is already a root of multiplicity k, multiply the trial polynomial by nᵏ. Verify by substitution.",
        ],
        [
          "Normalization",
          "For T(n)=bT(n−1)+g(n), divide by bⁿ before telescoping. For a square-root argument, taking a logarithm converts successive square roots into successive halvings.",
        ],
        [
          "Divide and conquer",
          "For T(n)=aT(n/b)+f(n), compare f with n raised to log base b of a. A polynomially smaller toll gives the leaf order. A matching toll adds a log factor. A polynomially larger toll dominates under the regularity condition.",
        ],
      ],
      example:
        "For aₙ=5aₙ₋₁−6aₙ₋₂ the roots are 2 and 3. With a₀=1 and a₁=2, A+B=1 and 2A+3B=2 give A=1,B=0. The sequence is exactly 2ⁿ.",
    },
    {
      name: "Generating Functions",
      desc: "Ordinary series, shifts and coefficient extraction",
      rule: "Represent one choice by one factor. The exponent tracks the total and the coefficient counts the number of ways to reach it.",
      formula: "[xⁿ](1−x)⁻ʳ = C(n+r−1,r−1)",
      rows: [
        [
          "Ordinary series",
          "Write A(x)=a₀+a₁x+a₂x²+⋯. The constant term records the zero-size case. Equality of formal power series means equality of every coefficient.",
        ],
        [
          "Basic forms",
          "The geometric series 1/(1−x) has all coefficients one. Formal differentiation gives 1/(1−x)² with coefficient n+1 at xⁿ. Multiplying the derivative of A by x weights coefficient aₙ by n.",
        ],
        [
          "Shift",
          "Multiplication by xᵏ shifts every coefficient up k positions. Substituting x² puts values only at even exponents. Multiply by x again to put them at odd exponents.",
        ],
        [
          "Products",
          "The coefficient of xⁿ in AB is the sum of aᵢbₙ₋ᵢ over i from 0 to n. Independent labelled choices therefore multiply their generating functions.",
        ],
        [
          "Restrictions",
          "A variable with allowed values 2,3,4 contributes x²+x³+x⁴. An unrestricted variable at least two contributes x²/(1−x). Factor out mandatory powers before extracting coefficients.",
        ],
        [
          "Recurrence method",
          "Multiply the recurrence by xⁿ and sum only where it applies. For Fibonacci-type counts, subtract a₀ and a₁x from the full series on the left and adjust the shifted sums. Solve for the series, then expand.",
        ],
      ],
      example:
        "The coefficient of x⁷ in (x+x²+⋯)³ counts ordered positive triples of sum seven. Extract x³, then take [x⁴](1−x)⁻³=C(6,2)=15.",
    },
  ],
};
