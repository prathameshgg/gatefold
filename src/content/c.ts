import data from "./c.json";
import type { Question } from "../model";

export const cProgramming = {
  id: "c",
  name: "C",
  full: "C Programming",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Types & Expressions",
      desc: "Conversions, sequencing, masks & shifts",
      rule: "Determine the operand types before calculating. An assignment converts the result only after the expression runs.",
      formula:
        "bit k = (x >> k) & 1u   ·   clear lowest set bit = x & (x − 1u)",
      rows: [
        [
          "Conversions",
          "Small integer types usually promote to int. Mixed signed and unsigned operands of equal rank use unsigned arithmetic. Compare −1 with 1u by first converting −1 to UINT_MAX.",
        ],
        [
          "Division",
          "Integer division truncates toward zero. With representable quotient and nonzero divisor, a = (a/b)b + a%b. Casting after division cannot recover a fraction.",
        ],
        [
          "Precedence",
          "Postfix binds before unary, then multiplication before addition, shifts before comparisons, equality before bitwise AND. Use (x & 1) == 0 for evenness.",
        ],
        [
          "Side effects",
          "Prefix yields the new value, postfix the old. Logical && and || evaluate left first and skip unnecessary work. Bitwise operators evaluate both operands. An unsequenced write and read of i as in i++ + i is undefined.",
        ],
        [
          "Range",
          "Unsigned arithmetic wraps modulo 2ʷ at width w. Signed overflow is undefined. Widen an operand before multiplying. sizeof counts bytes and yields size_t.",
        ],
        [
          "Masks",
          "For unsigned x and a valid bit k, OR with 1u << k sets it, XOR toggles it and AND with the complemented mask clears it. A shift count outside 0 through width minus one is invalid.",
        ],
      ],
      example:
        "For unsigned x = 44 (101100₂), x − 1 = 101011₂. AND gives 101000₂ = 40. Repeating gives 32 then 0, so 44 has three set bits.",
    },
    {
      name: "Control Flow & Loops",
      desc: "Branches, tracing, invariants & bounds",
      rule: "Record the state just before each test. Include the final failed test when the guard changes state.",
      formula: "for → initialize once → test → body → update → test",
      rows: [
        [
          "Branching",
          "Zero is false. An else belongs to the nearest unmatched if. Assignment inside a condition yields the assigned value. Equality tests use ==.",
        ],
        [
          "Switch",
          "Jump to the matching case or default. Continue through later labels until a break, return or the end. Default can appear anywhere.",
        ],
        [
          "Loop order",
          "while tests before the body. do executes once before testing. A for-loop continue jumps to its update, while break leaves the nearest loop or switch.",
        ],
        [
          "Termination",
          "Look for a bounded quantity that moves strictly towards exit. Integer division can produce a fixed point. An unsigned countdown guarded by i ≥ 0 never fails.",
        ],
        [
          "Invariant",
          "Verify the initial relation, prove one iteration preserves it, then combine it with the negated guard. Check termination separately.",
        ],
        [
          "Counts",
          "For positive n, halving until 1 takes ⌊log₂ n⌋ steps. Doubling 1 until at least n takes ⌈log₂ n⌉. Distinguish executions of a statement from the amount added each time.",
        ],
      ],
      example:
        "Repeated subtraction with x = 17 and y = 5 starts at (q,r) = (0,17). Each step keeps 5q + r = 17. After (1,12), (2,7), (3,2) the guard fails, giving quotient 3 and remainder 2.",
    },
    {
      name: "Functions & Scope",
      desc: "Parameters, shadowing, linkage & storage",
      rule: "Give each declaration its own place in the trace. Mark which objects survive a return.",
      formula:
        "argument → value copy → parameter   ·   static local → one shared object",
      rows: [
        [
          "Binding",
          "Look in the innermost enclosing lexical block first. A caller’s locals are invisible in the called function. A nearer declaration can hide a file-scope object.",
        ],
        [
          "Duration",
          "Ordinary automatic locals have a fresh lifetime on each entry. An uninitialized automatic int has no reliable starting value. Static-duration arithmetic objects default to zero and pointers to null.",
        ],
        [
          "static",
          "A block static retains its value across calls, including recursive calls. File-scope static gives internal linkage. extern can declare an object defined in another translation unit.",
        ],
        [
          "Calls",
          "All C parameters receive values. A pointer parameter copies an address. Assigning through it changes the referenced object. A void function returns no usable value.",
        ],
        [
          "Order",
          "Argument positions determine parameter binding. C does not prescribe which argument is evaluated first. Apply an explicit exam order only where the prompt gives it.",
        ],
        [
          "Macros",
          "Macro expansion substitutes tokens. Parenthesize each parameter and the full expression. A macro that uses an argument twice can duplicate side effects even when its parentheses are correct.",
        ],
      ],
      example:
        "A function declares static int s = 2 and automatic int t = 2, increments both, then returns their sum. Calls return 6 and 7. On the second call s starts at 3 while t starts at 2 again.",
    },
    {
      name: "Recursion",
      desc: "Call trees, base cases, recurrence tables & output",
      rule: "Separate entry work from pending return work. Count base calls even when they print nothing.",
      formula:
        "calls = 1 + sum of child counts   ·   depth = 1 + maximum child depth",
      rows: [
        [
          "Base case",
          "Check every reachable argument, including zero and negatives. A base case at n < 0 is unreachable when nonnegative n is repeatedly halved.",
        ],
        [
          "Progress",
          "Trace the actual value passed. f(n--) passes the original n to the next frame. f(n−1) passes a smaller value without changing the caller’s n.",
        ],
        [
          "Stack",
          "Keep a row per active call with parameters, automatic locals and the pending operation. All frames can access the same static local. Print before a call on descent and after it on return.",
        ],
        [
          "Branching",
          "Draw one child per invocation. Equal arguments still generate separate calls unless the program caches results. Use a table of smaller return values for repeated subproblems.",
        ],
        [
          "Mutual calls",
          "Write both function name and input at each level. When a preincrement changes a local before a call, its new value is still present on return.",
        ],
        [
          "Digit recursion",
          "For nonnegative n and radix r ≥ 2, n % r extracts the final digit. Recursing on n/r discards it. Print the remainder after returning for most-significant digit first.",
        ],
      ],
      example:
        "With T(n) = 1 for n ≤ 1 and T(n) = 1 + T(n−1) + T(n−2) otherwise, T(2), T(3), T(4) are 3, 5, 9. The deepest path 4 → 3 → 2 → 1 contains only four frames.",
    },
    {
      name: "Arrays & Matrices",
      desc: "Row-major layout, indexing & array algorithms",
      rule: "Write each dimension above its index. The last index moves fastest in C.",
      formula: "A[R][C] → byte offset of A[i][j] = (iC + j) × sizeof A[0][0]",
      rows: [
        [
          "Initialization",
          "Indices run from 0 through n−1. With a partial initializer, remaining arithmetic elements become zero. Without any initializer an automatic array has indeterminate contents.",
        ],
        [
          "Decay",
          "In most expressions an array converts to a pointer to its first element. sizeof A measures the whole declared array. A parameter declared as an array adjusts to a pointer, so pass the length separately.",
        ],
        [
          "Rows",
          "For int A[R][C], A converts to a pointer to a row of C ints. A+1 advances C ints. A[0]+1 advances one int. An int ** is a different representation.",
        ],
        [
          "Bounds",
          "Rows are contiguous but each is an array with its own bounds. Carry a large column into the row index explicitly. A one-past pointer may be formed but cannot be dereferenced.",
        ],
        [
          "Search",
          "In a sorted inclusive interval, compare the middle value with the target. On a miss discard the middle too. Use low + (high − low)/2 to avoid overflow for valid nonnegative indices.",
        ],
        [
          "Intervals",
          "There are n(n+1)/2 nonempty contiguous intervals. When maximizing a sum, initializing to zero can wrongly select an empty interval for all-negative data.",
        ],
      ],
      example:
        "For int A[3][5] at byte address 1000 with four-byte ints, A[2][1] has offset (2×5 + 1)×4 = 44. Its address is 1044. Traversing a column jumps 20 bytes per row.",
    },
    {
      name: "Pointers",
      desc: "Aliasing, pointer arithmetic & indirection",
      rule: "Draw an arrow for each pointer. Assignment to p moves its arrow. Assignment to *p edits the object at the tip.",
      formula: "p[i] = *(p + i)   ·   &a[j] − &a[i] = j − i",
      rows: [
        [
          "Declarations",
          "Read outwards from the identifier. int *p[4] is an array of four pointers. int (*p)[4] points to an array of four ints. int (*f)(int) points to a function.",
        ],
        [
          "Stepping",
          "Adding k to a typed pointer advances k elements. Subtract pointers only within the same array including one past. The result has type ptrdiff_t and counts elements.",
        ],
        [
          "Precedence",
          "*p++ reads the old pointee and advances p. (*p)++ increments the pointed value. *++p advances first. ++*p increments the object and yields the new value.",
        ],
        [
          "Aliasing",
          "Two pointers to one int see each other’s writes. Copying the int into a separate variable captures its current value. Reassigning one pointer leaves the other unchanged.",
        ],
        [
          "Double pointer",
          "To replace a caller’s int pointer, pass its address to an int ** parameter. Assign *pp to replace that pointer and **pp to edit the target.",
        ],
        [
          "Lifetime",
          "Never dereference null, a one-past address or a pointer to an expired local. const int *p limits writes through p. int *const p fixes the address held by p.",
        ],
      ],
      example:
        "For a = {4,8,12} and p = a, evaluating *p++ yields 4 and leaves p at a[1]. A subsequent (*p)++ yields 8 and changes a[1] to 9. Now p − a is still 1.",
    },
    {
      name: "Strings & I/O",
      desc: "Character arrays, terminators & format strings",
      rule: "Locate the first zero byte before tracing string output. The digit '0' is a visible character.",
      formula:
        "strlen(s) = index of first '\\0'   ·   bytes needed ≥ length + 1",
      rows: [
        [
          "Storage",
          'char s[] = "abc" creates four writable bytes. A pointer initialized from a string literal must never be used to modify the literal. An array of exactly three chars can hold abc without a terminator.',
        ],
        [
          "Length",
          "strlen returns unsigned size_t and stops at the first zero. sizeof a declared array includes unused storage. Compare lengths directly to avoid wrapped subtraction.",
        ],
        [
          "Output",
          "%s starts at the supplied address and reads to a zero byte. %c emits one character. Use %d for int, %zu for size_t and %p with a void pointer.",
        ],
        [
          "Input",
          "scanf needs an address for each conversion. For char s[10] use %9s with s to allow a terminator. Check the assignment count. A %c conversion can consume pending whitespace.",
        ],
        [
          "Streams",
          "getchar returns int so it can distinguish every unsigned character from EOF. Check EOF before narrowing. fgets keeps a newline if it fits and the call reaches it.",
        ],
        [
          "Copying",
          "Copy the terminator too. Forward copying to a lower address can leave an old suffix if the terminator is skipped. For overlapping byte regions use memmove.",
        ],
      ],
      example:
        "For char s[8] = \"CAT\", sizeof s is 8 and strlen(s) is 3. Replacing s[1] by '0' yields C0T. Replacing it by '\\0' makes %s print just C.",
    },
    {
      name: "Structures & Allocation",
      desc: "Object layout, dynamic memory, lists & trees",
      rule: "Track ownership separately from reachability. Draw the links before changing any of them.",
      formula:
        "p->next = (*p).next   ·   allocate n objects with malloc(n * sizeof *p)",
      rows: [
        [
          "Members",
          "A structure stores members in declaration order with possible padding between and after them. sizeof includes padding. Union members share storage. A structure may contain a pointer to its own type.",
        ],
        [
          "Allocation",
          "Include stdlib.h, check the size product for overflow and test the returned pointer. malloc supplies uninitialized storage. calloc zeroes bytes. Explicitly set the final next pointer to NULL.",
        ],
        [
          "Release",
          "Free each allocation once using its original address. Losing the last address leaks memory. All aliases become unusable after free. For nonzero realloc requests use a temporary pointer to preserve the old block on failure.",
        ],
        [
          "Lists",
          "Check the head before dereferencing it. To delete a successor, save the victim, link around it and release it when owned. Recheck the new successor to handle consecutive removals.",
        ],
        [
          "Stack",
          "If top is the next free slot, push writes at top then increments. Pop decrements before reading. Test top against capacity and zero first. State kept in static locals survives operations.",
        ],
        [
          "Trees",
          "A subtree sum returns zero at NULL. Combine left and right totals with the node value. For a guaranteed left-to-right print order, evaluate the recursive calls in separate statements.",
        ],
      ],
      example:
        "To move the last node of A → B → C to the front, save B and C. Clear B’s next link, point C at A, then set the head to C. The result is C → A → B. Empty and singleton lists need no changes.",
    },
  ],
};
