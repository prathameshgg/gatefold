import data from "./daa.json";
import type { Question } from "../model";

export const daa = {
  id: "daa",
  name: "DAA",
  full: "Algorithms",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Asymptotic Analysis",
      desc: "Growth rates, loop counts & worst-case space",
      rule: "Define the input size and what you are counting before writing a bound. A returned value can grow faster than the work that computes it.",
      formula: "O = upper bound   ·   Ω = lower bound   ·   Θ = both",
      rows: [
        [
          "Definitions",
          "For eventually positive functions, f ∈ O(g) means f ≤ cg for fixed c > 0 beyond some threshold. Reverse the inequality for Ω. A tight bound uses both. Worst case maximizes over inputs of each size.",
        ],
        [
          "Limits",
          "If f/g tends to zero, f ∈ o(g). If the ratio tends to infinity, f ∈ ω(g). A finite positive limit proves Θ. When the limit fails, look for subsequences or bound the ratio above and below.",
        ],
        [
          "Ordering",
          "For fixed positive a,b and c > 1, (log n)ᵃ grows more slowly than nᵇ, which grows more slowly than cⁿ. Compare large powers by taking logs. In particular log(n!) = Θ(n log n).",
        ],
        [
          "Loop counts",
          "Sum the actual trips of the inner loop. A stride i over n positions costs about n/i and summing over i gives Θ(n log n). Doubling a counter gives logarithmically many iterations.",
        ],
        [
          "Series",
          "The first n integers sum to n(n+1)/2. The squares sum to n(n+1)(2n+1)/6. A decreasing geometric sum with fixed ratio below one is within a constant factor of its first term.",
        ],
        [
          "Auxiliary space",
          "Count the peak simultaneously live temporary storage. Recursive calls that return before the next call begins do not all coexist. A binary recursion tree can have Θ(n) calls but only Θ(log n) active frames.",
        ],
        [
          "Common trap",
          "Expected cost averages over a stated distribution or random choices. Amortized cost bounds a sequence of operations without assuming random input. Neither is a worst-case bound on one operation.",
        ],
      ],
      example:
        "For i = 1, 2, 4, … up to n, let the body scan i entries. The work is 1 + 2 + 4 + … ≤ 2n, so it is Θ(n). Reusing one counter costs constant extra space.",
    },
    {
      name: "Searching & Selection",
      desc: "Binary search, extrema & order statistics",
      rule: "Write down which part can still contain the answer. Prove that every update preserves it and shrinks the interval.",
      formula:
        "First true in [lo,hi) → true moves hi to mid, false moves lo to mid + 1",
      rows: [
        [
          "Linear search",
          "An unsorted array can hide the wanted entry in the final unchecked position. Worst-case membership needs n inspections. An unsuccessful search is a useful lower-bound example.",
        ],
        [
          "Binary search",
          "On a sorted array halve the candidate interval each step. The maximum comparisons for ordinary successful search on n ≥ 1 keys is ⌊log₂ n⌋ + 1. Iteration uses constant extra space, ordinary recursion logarithmic stack space.",
        ],
        [
          "Duplicates",
          "For the first key ≥ x, search for the first true value of A[i] ≥ x. For the first key > x, change the predicate. Subtract the two positions to count copies. The end index is a valid sentinel.",
        ],
        [
          "Selection",
          "If the pivot ends at zero-based p, its one-based rank is p+1. For rank k below that search the left side. On the right subtract p+1 from k. Only one side remains active.",
        ],
        [
          "Bounds",
          "Quickselect with random pivots takes expected linear time and quadratic worst-case time. Median of medians uses groups of five to discard a fixed fraction, guaranteeing linear worst-case selection.",
        ],
        [
          "Extrema",
          "For both minimum and maximum, compare pairs first. Compare only winners for the maximum and losers for the minimum. The optimal worst-case count is ⌈3n/2⌉ − 2.",
        ],
      ],
      example:
        "Find the first 1 in [0,0,0,1,1,1]. Start with [0,6). Index 3 is true, so hi becomes 3. Indices 1 and 2 are false, moving lo to 2 then 3. The answer is index 3.",
    },
    {
      name: "Sorting",
      desc: "Comparisons, stability, partitioning & inversions",
      rule: "Distinguish comparisons from swaps. Check the pivot rule, equality handling and early-exit condition.",
      formula:
        "Comparison sorting needs at least ⌈log₂(n!)⌉ comparisons in the worst case",
      rows: [
        [
          "Lower bound",
          "A binary decision tree for n distinct elements must distinguish n! permutations. Its height is Ω(n log n). Counting and radix sorts can use key structure and are outside this comparison model.",
        ],
        [
          "Insertion",
          "Shifting larger items right to insert each key gives linear time on sorted data and quadratic time on reverse order. The shift count equals the inversion count. Leave equal keys in original order for stability.",
        ],
        [
          "Selection and bubble",
          "Selection uses n(n−1)/2 comparisons but at most n−1 swaps. Adjacent bubble swaps each remove one inversion. A no-swap pass permits early termination on sorted data.",
        ],
        [
          "Merge",
          "Merging lengths a and b needs at most a+b−1 comparisons. Standard merge sort takes Θ(n log n) time and Θ(n) array workspace. Take from the left on equal keys to preserve stability.",
        ],
        [
          "Quicksort",
          "Balanced splits give Θ(n log n). Repeated extreme pivots give Θ(n²). Random pivots give expected Θ(n log n) for distinct keys. Recursing on the smaller side and iterating on the larger bounds the stack by O(log n).",
        ],
        [
          "Heap and counting",
          "Bottom-up heap construction is linear. Repeated extraction gives Θ(n log n) worst-case heap sort with constant auxiliary space using iterative repair. It is usually unstable. Counting sort on range k costs Θ(n+k).",
        ],
      ],
      example:
        "In [3,1,2], the inverted pairs are (3,1) and (3,2). Two adjacent swaps suffice. Merge sort on sorted halves [1,3] and [2,4] compares 1 with 2, 3 with 2, then 3 with 4, attaining the three-comparison bound.",
    },
    {
      name: "Hashing",
      desc: "Chaining, probing, load factor & collisions",
      rule: "Write the slots with their actual indices. Start at probe zero and reduce every subsequent address modulo the table size.",
      formula: "α = n/m   ·   double hashing h(k,i) = (h₁(k) + i h₂(k)) mod m",
      rows: [
        [
          "Chaining",
          "With n records and m buckets the mean chain length is n/m, counting empty buckets. Under simple uniform hashing expected search takes Θ(1+α). The worst case is a single chain of length n.",
        ],
        [
          "Linear probing",
          "Try the home slot, then advance by one with wraparound. Contiguous clusters attract more collisions. During search a never-used slot ends the probe. A deletion marker must be skipped.",
        ],
        [
          "Double hashing",
          "Use a key-dependent step. The number of distinct reachable slots is m/gcd(step,m). For prime m any step from 1 through m−1 reaches every slot. A zero step never leaves home.",
        ],
        [
          "Occupancy",
          "In open addressing each occupied slot holds one key, so α ≤ 1. With independent uniform placement into chains, a particular bucket stays empty with probability (1−1/m)ⁿ.",
        ],
        [
          "Reverse traces",
          "If a key ended beyond its home, each earlier probe position was occupied when it arrived, assuming no deletions. Draw those precedence constraints before counting insertion sequences.",
        ],
        [
          "Universal hashing",
          "Choose a function randomly from a family where any two distinct fixed keys collide with probability at most 1/m. This is a distributional guarantee over function choice.",
        ],
      ],
      example:
        "For m = 7, home = 5 and step = 3, the probes are 5, 1, 4, 0, 3, 6, 2. If 5 and 1 are occupied and 4 is empty, insertion succeeds on the third inspection, probe number 2.",
    },
    {
      name: "Divide & Conquer",
      desc: "Recurrences, recursion trees & substitutions",
      rule: "Count recursive calls on the same execution path. Add sequential calls and take the maximum across mutually exclusive alternatives.",
      formula: "T(n) = aT(n/b) + f(n)   ·   critical exponent p = logᵦ a",
      rows: [
        [
          "Expansion",
          "At depth i there are aⁱ subproblems of size n/bⁱ. Multiply their count by the nonrecursive cost per call. Include the leaves before simplifying the sum.",
        ],
        [
          "Leaves dominate",
          "If f(n) = O(n^(p−ε)) for fixed ε > 0, T(n) = Θ(nᵖ) under constant base work. A logarithmic toll can be smaller than a positive power.",
        ],
        [
          "Equal levels",
          "If f(n) = Θ(nᵖ), each level contributes Θ(nᵖ), giving Θ(nᵖ log n). More generally a toll Θ(nᵖ logᵏ n) with k ≥ 0 adds one log factor.",
        ],
        [
          "Root dominates",
          "If f(n) = Ω(n^(p+ε)) and a f(n/b) ≤ c f(n) eventually for c < 1, the total is Θ(f(n)). Check the regularity condition.",
        ],
        [
          "Other shapes",
          "For T(n−1) expand a sum. For T(√n) substitute m = log n so the new size is m/2. For unequal fractions sum the children’s total sizes to see whether level costs shrink.",
        ],
        [
          "Space",
          "Recursive binary search uses one active path. Standard merge sort uses a reusable linear buffer and logarithmic frame depth. Total calls are a time measure, not peak stack space.",
        ],
      ],
      example:
        "For T(n) = 3T(n/4) + n, the work by level is n, 3n/4, 9n/16 and so on. The sum is below 4n and the root already costs n, giving Θ(n).",
    },
    {
      name: "Greedy Algorithms",
      desc: "Exchange arguments, scheduling & Huffman coding",
      rule: "Prove that some optimum contains the proposed first choice. A locally best score alone does not establish optimality.",
      formula:
        "Huffman cost = sum of all merge weights = Σ frequency × code length",
      rows: [
        [
          "Exchange",
          "Take an optimal solution. Replace its first differing decision with the greedy one and show that feasibility remains and cost does not worsen. Repeat on the residual problem.",
        ],
        [
          "Activities",
          "For maximum count of compatible unweighted intervals, take the earliest finishing compatible activity. Replacing the first activity of an optimum by this choice leaves at least as much time. Weighted profits can invalidate the rule.",
        ],
        [
          "Knapsack",
          "With divisible items, take descending value per unit weight, using a fraction of the final item if needed. When items are indivisible, a better combination can exclude the highest-density choice.",
        ],
        [
          "Huffman",
          "Combine the two smallest weights, reinsert their sum and repeat until one remains. Every merge increases the depth of all leaves below it by one. Ties can produce several optimal codes.",
        ],
        [
          "Optimal merging",
          "To merge multiple sorted files two at a time, repeatedly combine the two shortest. For worst-case comparisons subtract one per merge from the sum of combined lengths. There are k−1 merges for k files.",
        ],
        [
          "Graph choices",
          "Kruskal picks a safe edge joining components. Prim grows one connected tree across a cut. Dijkstra settles the smallest tentative distance under nonnegative weights. Their correctness arguments depend on different invariants.",
        ],
      ],
      example:
        "For frequencies 2, 3, 7, 8 merge to 5, then 12, then 20. The code uses 5 + 12 + 20 = 37 bits for these 20 symbols. The average is 1.85 bits per symbol.",
    },
    {
      name: "Dynamic Programming",
      desc: "States, transitions, tabulation & reconstruction",
      rule: "Define exactly what a cell means, including its allowed choices. Fill a cell only after all states it reads are ready.",
      formula: "Running time = sum of transition costs over reachable states",
      rows: [
        [
          "Design",
          "Describe the last decision, list legal predecessors and define the empty case. Memoization evaluates needed states on demand. Tabulation chooses a dependency order. Store decisions to reconstruct a witness.",
        ],
        [
          "0/1 knapsack",
          "For item i and capacity w, compare skipping it with taking its value plus the previous row at w−weight. O(nW) is pseudopolynomial in numeric capacity W. With one row update from high capacity to low to prevent reuse.",
        ],
        [
          "LCS",
          "For prefixes ending in equal characters add one to the diagonal. Otherwise take the larger of top and left. Empty prefixes have length zero. Different backtracking paths can generate the same subsequence.",
        ],
        [
          "Matrix chains",
          "For matrices Aᵢ of shape pᵢ₋₁ × pᵢ, split i…j after k. Add the two optimal subcosts and pᵢ₋₁ pₖ pⱼ. Single matrices cost zero. Fill increasing lengths in Θ(n³) time and Θ(n²) space.",
        ],
        [
          "Maximum subarray",
          "The best nonempty sum ending at i is max(A[i], A[i] + previous). Keep a separate global maximum. Starting with the first entry handles all-negative inputs.",
        ],
        [
          "Rod cutting",
          "Set R(0) = 0. For each length n maximize price[i] + R(n−i) over first pieces 1 ≤ i ≤ n. Include i = n so that leaving the rod intact remains possible.",
        ],
      ],
      example:
        "For A of size 5×10, B of size 10×3 and C of size 3×8, (AB)C costs 150 + 120 = 270. A(BC) costs 240 + 400 = 640. Both results have shape 5×8, so only the cost changes.",
    },
    {
      name: "Graph Traversals",
      desc: "BFS, DFS, topological order & articulation points",
      rule: "Track when a vertex is discovered separately from when its processing finishes.",
      formula: "Full traversal with lists Θ(V + E)   ·   with a matrix Θ(V²)",
      rows: [
        [
          "BFS",
          "Mark on enqueue to avoid duplicates. A FIFO queue discovers vertices in nondecreasing unweighted distance. A parent pointer records one shortest path. Adjacency order resolves ties.",
        ],
        [
          "Level test",
          "An undirected edge joins vertices at equal or neighboring BFS depths. For a directed arc u → v with reachable u, d(v) ≤ d(u)+1, but a large backward jump is possible.",
        ],
        [
          "DFS",
          "Enter a vertex, recursively visit unmarked neighbors and record its finish. Discovery-to-finish intervals are disjoint or nested. Active recursion is a simple path and uses at most V frames.",
        ],
        [
          "Edges",
          "In an undirected DFS, non-tree edges connect ancestors and descendants. Directed DFS also permits cross edges. A directed edge to an active ancestor closes a cycle.",
        ],
        [
          "Topological order",
          "In a DAG reverse DFS finishing order is topological. Alternatively repeatedly remove a zero-indegree vertex and decrement outgoing neighbors. If vertices remain but none is ready, the graph contains a directed cycle.",
        ],
        [
          "Articulation",
          "A DFS root is a cut vertex exactly when it has at least two DFS children. A nonroot u qualifies when some child v has low[v] ≥ discovery[u]. Low records the earliest ancestor reachable through the subtree and at most one back edge.",
        ],
      ],
      example:
        "With arcs A → B, A → C, B → D and C → D, only A starts ready. Either B or C can come next, but both must precede D. The two topological orders are ABCD and ACBD.",
    },
    {
      name: "Minimum Spanning Trees",
      desc: "Cuts, cycles, Kruskal, Prim & sensitivity",
      rule: "Use a unique lightest crossing edge to force inclusion and a unique heaviest cycle edge to force exclusion.",
      formula:
        "Every spanning tree has V − 1 edges   ·   uniform shift c adds (V − 1)c",
      rows: [
        [
          "Objective",
          "Connect all vertices of a weighted undirected connected graph at minimum total edge weight. Negative weights are allowed. Disconnected input yields a minimum spanning forest.",
        ],
        [
          "Cut property",
          "A lightest crossing edge belongs to some MST. If strictly lightest it belongs to every MST. Add it to a tree missing it and exchange another crossing edge on the resulting cycle.",
        ],
        [
          "Cycle property",
          "A strictly heaviest cycle edge cannot occur in an MST. With tied heaviest edges one can be omitted, but excluding them all may disconnect the graph.",
        ],
        [
          "Kruskal",
          "Process edges in nondecreasing weight. Accept an edge exactly when its endpoints are in different components. Disjoint sets with path compression and union by rank make sorting the dominant O(E log E) cost.",
        ],
        [
          "Prim",
          "Maintain the cheapest edge from the current tree to each outside vertex. With an adjacency matrix use O(V²) time. A binary heap with lists gives O((V+E) log V). Keys are single edge costs.",
        ],
        [
          "Updates and ties",
          "For an added edge compare its weight with the maximum on the existing tree path. A smaller value improves the tree and equality allows an alternative. For counting, contract components formed by strictly lighter edges before analyzing a tied group.",
        ],
      ],
      example:
        "A triangle has weights 2, 3 and 5. The tree using 2 and 3 is unique. Reducing 5 to 3 creates two optimal trees, each of weight 5. Reducing it to 1 forces replacement of the old weight-3 edge.",
    },
    {
      name: "Shortest Paths",
      desc: "Relaxation, Dijkstra, Bellman–Ford & all pairs",
      rule: "Choose the algorithm from the weight restrictions, direction, presence of cycles and number of sources.",
      formula: "Relax u → v when d[u] + w(u,v) < d[v]",
      rows: [
        [
          "Initialization",
          "Set d[source] to zero and other distances to infinity. A successful relaxation updates the distance and predecessor. With strict improvement, an equal-length route leaves the old predecessor intact.",
        ],
        [
          "Unit weights and DAGs",
          "BFS gives fewest edges. For a directed acyclic graph process vertices in topological order, relaxing outgoing edges once. Both take Θ(V+E) with adjacency lists. The DAG method permits negative weights.",
        ],
        [
          "Dijkstra",
          "With nonnegative edges settle the vertex of minimum tentative distance. A later detour cannot improve it. A binary heap gives O((V+E) log V) time. Unlike Prim, the priority includes the entire path from the source.",
        ],
        [
          "Bellman–Ford",
          "After V−1 full rounds all finite shortest simple paths have been covered. Another improvement from a reachable vertex reveals a reachable negative cycle. Standard worst-case time is O(VE).",
        ],
        [
          "Edge limits",
          "For at most k edges, retain the previous distance or extend a previous-round path by one edge. Read only the previous row during a round. Updating in place can silently use too many edges.",
        ],
        [
          "Floyd–Warshall",
          "Initialize the diagonal to zero and direct edges to their weights, keeping any cheaper self-loop. With k outermost update D[i,j] by the minimum of itself and D[i,k] + D[k,j]. Time is Θ(V³), space Θ(V²). A negative diagonal indicates a negative cycle.",
        ],
        [
          "Reweighting",
          "Adding a constant per edge penalizes long paths. Adding a vertex potential difference f(u) − f(v) instead telescopes to the same shift for every path with fixed endpoints.",
        ],
      ],
      example:
        "With S → A of cost 5, S → B of cost 2 and B → A of cost 1, one edge gives distance 5 to A. Allowing two gives 3 via B. Dijkstra settles B before A and improves A’s tentative value.",
    },
  ],
};
