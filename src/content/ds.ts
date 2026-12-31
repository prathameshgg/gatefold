import data from "./ds.json";
import type { Question } from "../model";

export const ds = {
  id: "ds",
  name: "DS",
  full: "Data Structures",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Arrays",
      desc: "Layout, intervals, comparisons & search",
      rule: "Separate the cost of locating a position from the cost of moving the elements that follow it.",
      formula:
        "Row-major offset = ((i − rowBase) × columns + j − colBase) × item size",
      rows: [
        [
          "Layout",
          "Consecutive positions are one item width apart. For column-major layout interchange the roles of row and column. In C, incrementing a pointer to a row advances by the size of the entire row.",
        ],
        [
          "Update cost",
          "Indexing is constant time. Inserting before zero-based index i shifts n−i items in a packed array. Removing i shifts n−i−1. If order is irrelevant, overwrite the removed item with the last one.",
        ],
        [
          "Growth",
          "Doubling capacity occasionally copies the entire array. Over n appends the copied lengths form a geometric sum below 2n. A single append can cost Θ(n), while the amortized cost is constant.",
        ],
        [
          "Intervals",
          "An inclusive interval [l,r] contains r−l+1 entries. Store prefix sums with P[0] = 0. Then sum(l,r) = P[r+1] − P[l]. A subarray is contiguous. A subsequence may skip positions.",
        ],
        [
          "Boundary search",
          "When a predicate changes from false to true, keep the first true index in a shrinking interval. On true retain mid as a candidate. On false discard through mid. An all-false input needs an explicit sentinel.",
        ],
        [
          "Comparison counts",
          "Finding one extreme takes n−1 comparisons. For both extremes, compare pairs, then compare each loser with the current minimum and each winner with the maximum. This saves roughly one comparison per pair.",
        ],
      ],
      example:
        "For a 3 × 5 array of four-byte entries starting at 1000, zero-based A[2][3] is at 1000 + 4(2×5 + 3) = 1052. Its column neighbor A[1][3] is 20 bytes earlier.",
    },
    {
      name: "Stacks",
      desc: "LIFO traces, expressions & auxiliary stacks",
      rule: "Write the stack from bottom to top. At each pop, cross out the rightmost available item.",
      formula:
        "next free slot = top   ·   empty when top = 0   ·   full when top = capacity",
      rows: [
        [
          "Index convention",
          "With top at the next free slot, push writes then advances. Pop retreats then reads. If top denotes the last occupied slot instead, an empty zero-based stack commonly starts at −1.",
        ],
        [
          "Permutations",
          "For a required output x, push unread inputs through x, then pop it. If x is buried under another item and no auxiliary storage is permitted, the permutation is impossible.",
        ],
        [
          "Capacity",
          "Count the largest simultaneous occupancy, including temporary entries. Delaying k items above a wanted item requires k available places elsewhere.",
        ],
        [
          "Postfix",
          "Push operands. At a binary operator pop the right operand first, then the left. Push left op right. A valid complete expression ends with exactly one value and never underflows.",
        ],
        [
          "Infix",
          "Pop tighter operators before pushing the incoming operator. Pop equal precedence only for a left-associative incoming operator. Parentheses delay reduction until the matching close.",
        ],
        [
          "Augmentation",
          "Save the minimum so far alongside every pushed value. A pop reveals the previous minimum. With a separate minima stack retain equal minima or record multiplicities.",
        ],
      ],
      example:
        "For input 1, 2, 3 and target output 2, 3, 1, push 1 and 2, pop 2, push 3, pop 3 and pop 1. The peak occupancy is two. The target 3, 1, 2 fails because 2 blocks 1.",
    },
    {
      name: "Queues",
      desc: "FIFO, circular buffers, linked queues & batches",
      rule: "Label the front and rear before tracing. Check if rear means the last item or the next insertion slot.",
      formula:
        "Reserved-slot queue of size m → count = (rear − front + m) mod m",
      rows: [
        [
          "FIFO",
          "Enqueue at the rear and dequeue at the front. Peeking changes neither index. Moving one front item to the rear rotates the queue once.",
        ],
        [
          "One spare slot",
          "With front at the next removal and rear at the next insertion, equality means empty. The queue is full when (rear + 1) mod m = front. Usable capacity is m−1.",
        ],
        [
          "All slots usable",
          "With an explicit count or full flag, equal indices can also mean full. The test for a reserved slot cannot be applied unchanged. Always follow the stated representation.",
        ],
        [
          "Linked endpoints",
          "Append at the tail and remove at the head of a singly linked list in constant time. Removing the last element must clear both endpoints. For a circular list the rear link identifies the front.",
        ],
        [
          "Two stacks",
          "Push new entries onto an input stack. When the output stack is empty, transfer everything to it. Each item crosses once, so a single removal can be linear but a sequence has constant amortized cost per operation.",
        ],
        [
          "Batch removal",
          "Charge each successful removal to its earlier insertion. Beginning empty, a sequence of n operations removes at most n items even if a single command can empty the queue.",
        ],
      ],
      example:
        "With m = 6, front = 4 and rear = 2, occupied positions are 4, 5, 0, 1. Count is (2 − 4 + 6) mod 6 = 4. One enqueue moves rear to 3. The next slot is front, so the reserved-slot queue is full.",
    },
    {
      name: "Linked Lists",
      desc: "Pointers, splicing, deletion & reversal",
      rule: "Draw all links that must survive. Save the next unprocessed node before overwriting a link.",
      formula:
        "Reverse one node → save next → point back → advance previous and current",
      rows: [
        [
          "Access",
          "Following k links takes Θ(k) time. A sorted list reduces the number of key comparisons possible with binary search but lacks constant-time midpoint access.",
        ],
        [
          "Insertion",
          "After a known node p, first attach the new node to the old successor. Then set p.next to the new node. Reversing these assignments without saving the successor can create a self-loop.",
        ],
        [
          "Deletion",
          "A singly linked node normally needs its predecessor for physical removal. Copying successor data changes identity and fails at the tail. A doubly linked node exposes both neighbors.",
        ],
        [
          "Endpoints",
          "Check empty, singleton, head and tail cases. In a circular list termination is usually a return to the starting node. A null test alone can loop forever.",
        ],
        [
          "Meld",
          "Joining two unsorted chains takes constant time given the first tail and second head. Set the reverse link too for a doubly linked list. Sorted merging may require comparing every element.",
        ],
        [
          "Storage",
          "A node has data and one or more links plus possible padding. Bypassing a node removes it from traversal but does not free dynamically allocated storage. Never follow a link after freeing its owner.",
        ],
      ],
      example:
        "Reverse A → B → C with previous initially null. Save B and redirect A to null. Save C and redirect B to A. Redirect C to B. The previous pointer now identifies C → B → A. Time is Θ(n) and extra space is constant.",
    },
    {
      name: "Trees",
      desc: "Shape, node counts, traversals & reconstruction",
      rule: "Check the definition of height and the meaning of full in the question. Count edges unless the question specifies levels.",
      formula: "n₀ = n₂ + 1   ·   h + 1 ≤ n ≤ 2^(h+1) − 1",
      rows: [
        [
          "Shape",
          "A full or proper binary tree normally allows zero or two children. A complete tree fills the last level from the left. A perfect tree fills every level. Some papers explicitly use full to mean perfect.",
        ],
        [
          "Counting",
          "For a nonempty tree, n−1 parent edges equal n₁ + 2n₂, where nᵢ counts nodes with i children. Subtract from n = n₀ + n₁ + n₂ to obtain the leaf identity. A binary tree with n nodes also has n+1 null child links.",
        ],
        [
          "Depth",
          "At depth d there are at most 2ᵈ nodes. A chain attains height n−1. In a proper binary tree the deepest path needs one additional off-path child for each edge, so n ≥ 2h + 1.",
        ],
        [
          "Traversal",
          "Preorder visits root, left, right. Inorder visits left, root, right. Postorder visits left, right, root. Level order uses a queue. Recursive depth-first traversals retain O(h+1) active frames.",
        ],
        [
          "Reconstruction",
          "With distinct labels, preorder first or postorder last gives the root. Split inorder at that root and use the left block size to partition the other traversal. Preorder and postorder alone cannot distinguish a lone left child from a lone right child.",
        ],
        [
          "Subtree summaries",
          "Postorder lets a parent combine completed child results. For height use null = −1 and one plus the larger child height. For size use null = 0 and one plus both sizes.",
        ],
      ],
      example:
        "Preorder A B D C and inorder D B A C place A at the root. D B is the left block, rooted at B with D on the left. C is the right child of A. Postorder is D B C A and height is 2.",
    },
    {
      name: "Binary Search Trees",
      desc: "Ordering, height, updates & range queries",
      rule: "Maintain the allowable key interval from every ancestor. Checking only the immediate parent can miss a violation.",
      formula:
        "Search and update = O(h + 1)   ·   range reporting = O(h + 1 + k)",
      rows: [
        [
          "Order",
          "For distinct keys every left descendant is smaller and every right descendant larger. Inorder must be strictly increasing. A given ordered shape therefore admits exactly one valid assignment of a fixed distinct key set.",
        ],
        [
          "Construction",
          "For preorder the first key is root. The smaller block belongs to the left and the larger block to the right. A later key below an already crossed lower bound signals an invalid preorder.",
        ],
        [
          "Successor",
          "With a right subtree take its leftmost node. Otherwise climb until leaving a left child. If no such ancestor exists the key is maximum. Reverse left and right for the predecessor.",
        ],
        [
          "Deletion",
          "Detach a leaf or promote the only child. With two children replace the key by its inorder successor or predecessor, then remove that replacement from its original position. It has at most one child.",
        ],
        [
          "Balancing",
          "A plain BST can become a chain. AVL trees keep child heights within one at every node. A single rotation repairs an outside imbalance and a double rotation repairs an inside imbalance. Rotations preserve inorder.",
        ],
        [
          "Range",
          "Skip a left subtree when the node is already below the lower bound. Skip a right subtree above the upper bound. In a balanced tree two boundary paths plus k results cost O(log n + k).",
        ],
      ],
      example:
        "Insert 8, 3, 10, 6, 4, 7. The successor of 3 is 4, the leftmost key under 6. The successor of 7 is 8 because climbing from 7 first leaves a left subtree at 8. The maximum 10 has no successor.",
    },
    {
      name: "Binary Heaps",
      desc: "Array indices, priority queues & heap construction",
      rule: "Check completeness first, then compare each parent with its children. Siblings have no required order.",
      formula:
        "1-based children = 2i, 2i+1   ·   0-based children = 2i+1, 2i+2",
      rows: [
        [
          "Indices",
          "For a nonroot node the parent index is ⌊i/2⌋ with one-based storage or ⌊(i−1)/2⌋ with zero-based storage. A nonempty n-node heap has height ⌊log₂ n⌋.",
        ],
        [
          "Leaves",
          "One-based internal indices run from 1 to ⌊n/2⌋. The remaining ⌈n/2⌉ entries are leaves. In a min-heap with distinct keys the maximum can be any leaf. Finding it takes ⌈n/2⌉−1 comparisons.",
        ],
        [
          "Updates",
          "Append then sift up to insert. For extraction replace the root with the last key, shrink, then sift down toward the more extreme child. Peeking costs O(1). Either update costs O(log n) in the worst case.",
        ],
        [
          "Arbitrary deletion",
          "A known index avoids searching. Replace by the final key, then check the parent to choose upward or downward repair. Locating a given value without its index may take linear time.",
        ],
        [
          "Construction",
          "Bottom-up heapify begins at the last internal node. At most about n/2^(k+1) nodes have height k, so the sum of all sift distances is linear. Repeated insertion can instead cost Θ(n log n).",
        ],
        [
          "Ranks",
          "For distinct keys in a min-heap, the r-th smallest has at most r−1 ancestors. A second minimum must be a root child. The corresponding statements reverse for a max-heap.",
        ],
      ],
      example:
        "Insert 14 into the one-based max-heap [12,9,10,3,7]. It starts at 6, rises above 10 at 3, then above 12 at 1. The final array is [14,9,12,3,7,10]. Only one path changed.",
    },
    {
      name: "Graphs",
      desc: "Adjacency structures, matrix powers & traversal state",
      rule: "Identify directedness and representation before counting entries or estimating traversal time.",
      formula: "Matrix space Θ(V²)   ·   adjacency-list space Θ(V + E)",
      rows: [
        [
          "Matrix",
          "A[i][j] represents i → j under the row-source convention. A simple undirected graph has a symmetric matrix with zero diagonal. Testing an edge is constant time, but enumerating neighbors scans a row.",
        ],
        [
          "Lists",
          "Store outgoing neighbors for each vertex. A directed edge contributes one record. A simple undirected edge contributes two. Searching an unsorted list costs O(degree), while scanning every list costs Θ(V + E).",
        ],
        [
          "Degree",
          "In an undirected graph the sum of degrees is 2E. In a directed graph the indegrees sum to E and so do the outdegrees. Row and column sums of a directed zero-one matrix give outdegree and indegree.",
        ],
        [
          "Powers",
          "Under ordinary arithmetic, entry (i,j) of Aᵏ counts walks of length k, allowing repeated vertices. A positive entry of A² means at least one two-step connection. Boolean products record existence alone.",
        ],
        [
          "Queue",
          "BFS marks a vertex when it enters the queue. In an unweighted graph vertices leave in nondecreasing distance from the start. Neighbor order can change ties, but a later parent cannot jump ahead of an earlier parent’s queued children.",
        ],
        [
          "Stack",
          "DFS follows a branch until it runs out of undiscovered neighbors, then backtracks. Use a visited set on cyclic graphs. A full traversal scans Θ(V²) matrix positions or Θ(V + E) list entries including the vertex array.",
        ],
      ],
      example:
        "For edges A → B, A → C, B → D and C → D there are four outgoing list entries. The A,D entry of the squared matrix is 2. BFS enqueues D once, even though two shortest walks reach it.",
    },
  ],
};
