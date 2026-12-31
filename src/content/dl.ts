import data from "./dl.json";
import type { Question } from "../model";

export const dl = {
  id: "dl",
  name: "DL",
  full: "Digital Logic",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Boolean Algebra",
      desc: "Identities, canonical forms, duality & parity",
      rule: "Fix the variable order before numbering rows. A sum of minterms lists the ones. A product of maxterms lists the zeros.",
      formula: "X + X′Y = X + Y   ·   XY + X′Z + YZ = XY + X′Z",
      rows: [
        [
          "Reading notation",
          "A prime or overbar complements its entire scope. Juxtaposition means AND, + means OR, ⊕ means XOR. Parenthesize mixed operators when converting an expression into gates.",
        ],
        [
          "Core laws",
          "X+0 = X and X·1 = X. Also X+1 = 1 and X·0 = 0. Repetition gives X+X = XX = X. Complements give X+X′ = 1 and XX′ = 0.",
        ],
        [
          "De Morgan",
          "(XY)′ = X′+Y′ and (X+Y)′ = X′Y′. Moving an inversion through a gate exchanges AND and OR and complements every input. Two inversions cancel.",
        ],
        [
          "Canonical rows",
          "For ABC = 101 the minterm is AB′C and the maxterm is A′+B+C′. A missing variable in a product expands using X+X′. The same index can occur only once in the final on-set.",
        ],
        [
          "XOR",
          "X⊕Y = X′Y+XY′. XOR of many bits is one for odd parity. Equal terms cancel in pairs. XOR with one complements the result. Two-input XNOR tests equality.",
        ],
        [
          "Duality",
          "Swap AND with OR and zero with one, keeping variable polarities. A self-dual function takes opposite values on complementary rows. For n ≥ 1, the 2ⁿ rows make 2^(n−1) independent pairs.",
        ],
        [
          "Checking options",
          "To disprove an identity it suffices to find one assignment giving different results. For MSQs, check each option separately. Distinct expressions can describe the same truth table.",
        ],
      ],
      example:
        "F(A,B,C) = Σ(1,3,5,7) contains every odd row, so only C matters. Its maxterm form is Π(0,2,4,6) and its complement is C′.",
    },
    {
      name: "Logic Minimization",
      desc: "Algebraic simplification, K-maps & tabular method",
      rule: "Find maximal legal groups first. An essential prime covers a required cell that no other prime covers.",
      formula: "A group of 2ᵏ cells in an n-variable map leaves n−k literals",
      rows: [
        [
          "Algebraic method",
          "Use absorption X+XY = X, adjacency XY+XY′ = X and distribution X+YZ = (X+Y)(X+Z). A consensus term YZ in XY+X′Z+YZ is redundant for the steady-state function.",
        ],
        [
          "Karnaugh map",
          "Label each two-bit axis 00,01,11,10. Adjacent cells differ in one bit. Join rectangular groups of 1,2,4,8… cells. Edges wrap, including all four corners. Diagonal contact alone is insufficient.",
        ],
        [
          "SOP and POS",
          "For a sum of products group ones and retain fixed ones as positive literals. For a product of sums group zeros and retain fixed zeros as positive literals. In either case omit changing variables.",
        ],
        [
          "Don’t-cares",
          "An X may enlarge a group but can be ignored. Never force a term solely to cover X. Groups may overlap. Cover every required cell while avoiding the opposite value.",
        ],
        [
          "Tabular method",
          "In Quine–McCluskey, group minterms and optional terms by count of ones. Merge pairs with identical dash positions that differ in one fixed bit. Replace that bit with a dash. Mark both parents used, deduplicate and repeat.",
        ],
        [
          "Prime chart",
          "Unmerged terms are prime candidates. Use only required minterms as columns. Pick rows that uniquely cover a column, cross out covered columns, then compare complete covers of the rest. Count products and literal occurrences separately.",
        ],
        [
          "Residual cover",
          "For each uncovered column write a sum of the prime labels covering it. Multiply these sums and absorb supersets. Each surviving product names a cover. This is Petrick’s method.",
        ],
      ],
      example:
        "For Σ(0,1,2,3,7), combine 000 with 001 and 010 with 011. Merge 00– and 01– to get 0––, or A′. Pair 011 and 111 for BC. Minterms 0 and 7 force both primes, so F = A′ + BC.",
    },
    {
      name: "Combinational Logic",
      desc: "Universal gates, adders, comparators & delays",
      rule: "Label each internal wire. Evaluate gates in dependency order and use the latest arriving input to compute worst-case output time.",
      formula: "Full adder S = A ⊕ B ⊕ Cin   ·   Cout = AB + (A ⊕ B)Cin",
      rows: [
        [
          "Functional completeness",
          "NAND and NOR are each universal. Tie a gate’s inputs to obtain inversion. Invert a NAND result for AND, or feed it inverted inputs for OR. To test an unfamiliar function, try tying some inputs together.",
        ],
        [
          "Two-level design",
          "An SOP can use NAND on each product followed by a NAND combining their complements. A POS can use NOR for each sum and a final NOR. Count extra inverters if complemented inputs are unavailable.",
        ],
        [
          "Adder and subtractor",
          "A half adder gives sum A⊕B and carry AB. Two half adders and an OR form a full adder. For A−B−Bin the difference is A⊕B⊕Bin and borrow is A′B + (A⊕B)′Bin.",
        ],
        [
          "Comparison",
          "Equality is an AND of bitwise XNORs. For unsigned greater-than, inspect the most significant unequal pair. Lower bits matter only while all higher pairs match.",
        ],
        [
          "Delay",
          "Arrival at a gate output is its delay plus the maximum arrival time of its inputs. Independent paths may run in parallel. In ripple addition distinguish operand-to-carry delay from carry-in to carry-out delay.",
        ],
        [
          "Hazards",
          "A variable and its delayed complement can briefly agree. A static-zero hazard briefly produces one. A static-one hazard briefly produces zero. A redundant consensus term can bridge adjacent SOP cells during a single-input transition.",
        ],
      ],
      example:
        "For F = AB + A′C with B = C = 1, the ideal output stays high as A changes. Unequal gate delays may leave both products low briefly. Adding BC keeps the output high throughout.",
    },
    {
      name: "Multiplexers & Decoders",
      desc: "Selection, expansion, encoding & one-hot outputs",
      rule: "Read the actual order of the select wires. For each selector code, reduce the desired function to the remaining data variables.",
      formula:
        "2-to-1 mux Y = S′I₀ + SI₁   ·   k select lines address 2ᵏ inputs",
      rows: [
        [
          "Shannon expansion",
          "F = X′F(0,…) + XF(1,…). Connect the two cofactors to inputs zero and one. With one data variable left, the only possible cofactors are 0, 1, that variable and its complement.",
        ],
        [
          "Mux trees",
          "A final selector chooses a bank. Lower selectors choose a position within the bank. For eight inputs, two 4-to-1 muxes feed one 2-to-1 mux. Follow wire labels even when the bank bit is drawn last.",
        ],
        [
          "Decoder",
          "An enabled n-to-2ⁿ active-high decoder produces one minterm per output. OR selected lines to implement an on-set. With active-low outputs, NAND the selected lines instead. Check enable polarity.",
        ],
        [
          "Encoder",
          "A basic encoder expects a single asserted line. A priority encoder reports the winning asserted input even when several are high. A valid bit distinguishes no request from a request on line zero.",
        ],
        [
          "Demultiplexer",
          "A demux routes one data input to a selected output. An enabled decoder can implement it by using the enable as the data input. Inactive outputs depend on polarity.",
        ],
        [
          "Counting inputs",
          "Partition assignments by select code. A selected constant one accepts every remaining assignment. A single minterm accepts one. Only selected paths affect the output.",
        ],
      ],
      example:
        "Realize F(A,B,C) = Σ(1,2,6,7) with AB as selectors. For AB = 00,01,10,11 the output pairs at C = 0,1 are 01,10,00,11. Connect C, C′, 0 and 1 in that order.",
    },
    {
      name: "Latches & Flip-Flops",
      desc: "Storage, excitation, triggering & timing",
      rule: "On a shared active edge, calculate every next value from the old state before updating any output.",
      formula: "D = Q⁺   ·   T = Q ⊕ Q⁺   ·   JK gives Q⁺ = JQ′ + K′Q",
      rows: [
        [
          "Latch versus edge",
          "A transparent D latch follows data during its active enable level and holds otherwise. A D flip-flop samples on its specified clock edge. A clock triangle denotes edge triggering and a bubble reverses polarity.",
        ],
        [
          "SR and JK",
          "For an active-high SR latch, 00 holds, 01 resets, 10 sets and 11 is forbidden. The active-low NAND latch reverses the active levels. A JK flip-flop toggles at 11.",
        ],
        [
          "Excitation table",
          "For transitions 0→0, 0→1, 1→0, 1→1 the JK requirements are 0X, 1X, X1, X0. X means either value is acceptable. T toggles at one and holds at zero.",
        ],
        [
          "Setup and hold",
          "Data must be stable before and after the sampling edge. With zero skew, the period must cover maximum clock-to-Q, maximum logic delay and setup. Minimum clock-to-Q plus minimum logic delay must meet hold time.",
        ],
        [
          "Asynchronous inputs",
          "Preset and clear can override clocked operation. Check whether the pin is active low before tracing the first state. A slower clock can ease setup timing but does not repair a short hold path.",
        ],
        [
          "Race-around",
          "A level-sensitive JK circuit with both inputs high may toggle repeatedly during a long active pulse. Edge-triggered or master-slave arrangements separate sampling from feedback.",
        ],
      ],
      example:
        "Let A be a D output driven by B and B a T output driven by A. At AB = 10, D sees zero while T sees one. The next pair is 01. Updating A first would incorrectly make B hold.",
    },
    {
      name: "Counters & State Machines",
      desc: "Synchronous and ripple counters, registers & FSMs",
      rule: "Count distinguishable internal states. Identical displayed values can require different states when their future sequences differ.",
      formula:
        "m states need at least ⌈log₂m⌉ flip-flops · n-stage binary divider gives fᵢₙ / 2ⁿ",
      rows: [
        [
          "State tracing",
          "List inputs, present bits, excitation values, next bits and outputs. Follow the reset path until a state repeats under the same input pattern. A self-loop satisfies Q⁺ = Q. Other states may lie outside that cycle.",
        ],
        [
          "Synchronous counter",
          "All stages use the same clock. For an up counter, bit i toggles when every lower bit is one. For down counting use lower zeros. A saturating counter stays at the endpoint instead of wrapping.",
        ],
        [
          "Ripple counter",
          "A previous output clocks the next stage. Check rising or falling edges and whether Q or Q′ is connected. Propagation delays accumulate, so intermediate codes can appear briefly.",
        ],
        [
          "Shift registers",
          "A ring counter circulates its seed. A one-hot seed has n positions. A Johnson counter feeds the inverted last bit back and visits 2n states from zero. Shift direction changes the displayed decimal sequence.",
        ],
        [
          "Moore and Mealy",
          "Moore outputs depend on present state. Mealy outputs also depend on current inputs. For state reduction compare outputs and successor classes under every input. A difference on any future input string distinguishes states.",
        ],
        [
          "Design",
          "Assign state codes, build a transition table, obtain flip-flop excitations, then minimize each input function. Check behavior from unused codes if recovery is required.",
        ],
      ],
      example:
        "A mod-5 counter needs three bits. For 000 → 001 → 010 → 011 → 100 → 000, the transition 011 → 100 changes every bit, so T2T1T0 = 111 at state 011.",
    },
    {
      name: "Number Representation",
      desc: "Radices, signed codes, fixed point & byte order",
      rule: "Write down the width, signed convention and binary-point position before interpreting any bits.",
      formula:
        "n unsigned bits with f fractional bits → step 2⁻ᶠ, maximum 2^(n−f) − 2⁻ᶠ",
      rows: [
        [
          "Radix",
          "A digit at position i contributes digit × baseⁱ, with negative powers after the point. Every digit must be smaller than the base. For an unknown radix, expand both sides and reject illegal roots.",
        ],
        [
          "Conversion",
          "Use repeated division for integer digits and repeated multiplication for fractional digits. Binary groups of three form octal, groups of four form hexadecimal. Group outward from the point, padding only at the outer ends.",
        ],
        [
          "Signed codes",
          "Sign-magnitude and one’s complement have two zeros and maximum magnitude 2^(n−1)−1. Two’s complement assigns the top bit weight −2^(n−1) and has one zero. A negative code with unsigned value U means U−2ⁿ.",
        ],
        [
          "Widening",
          "Zero-extend unsigned values. Replicate the leading bit for two’s complement. For sign-magnitude, preserve the sign in its new high position and pad only the magnitude.",
        ],
        [
          "Fixed point",
          "Interpret the stored integer first and divide by 2ᶠ. For a signed two’s complement code the minimum is −2^(n−1−f) and maximum is 2^(n−1−f)−2⁻ᶠ. Exact representation requires an in-range integer after scaling.",
        ],
        [
          "Endianness",
          "Little endian stores the least significant byte at the lowest address. Big endian stores the most significant byte there. Reorder bytes as units while keeping the bit order within each byte.",
        ],
      ],
      example:
        "For signed 8-bit fixed point with three fractional bits, 11110100 represents (244−256)/8 = −1.5. Adjacent values differ by 0.125. Decimal 0.1 cannot be stored exactly.",
    },
    {
      name: "Binary Arithmetic",
      desc: "Addition, overflow, subtraction & Booth recoding",
      rule: "Compute the exact mathematical result before truncation. Compare it with the range of the required output representation.",
      formula:
        "Signed overflow = carry into sign bit ⊕ carry out · A − B = A + B′ + 1",
      rows: [
        [
          "Addition",
          "For each bit, sum = A⊕B⊕carry-in. Generate = AB and propagate = A⊕B. Carry-out = generate OR (propagate AND carry-in). A run of propagate bits extends a ripple path.",
        ],
        [
          "Overflow",
          "For signed addition equal input signs and an opposite output sign indicate overflow. For subtraction check opposite input signs and a result sign different from the minuend. An unsigned carry-out alone cannot diagnose signed overflow.",
        ],
        [
          "Negation",
          "Complement all bits and add one at the chosen width. The most negative two’s complement number has no positive counterpart at that width. Widen it before taking its magnitude.",
        ],
        [
          "Shifts",
          "Left shift by k multiplies by 2ᵏ before truncation. Logical right shift introduces zeros. Arithmetic right shift repeats the sign and rounds negative values toward minus infinity.",
        ],
        [
          "Products",
          "Two n-bit operands can require a 2n-bit product. Fixed-point fractional widths add during multiplication. Align binary points before addition and account for any rounding after rescaling.",
        ],
        [
          "Booth algorithm",
          "Append Q₋₁ = 0 to the multiplier. Inspect Q₀Q₋₁ at each iteration. Add the multiplicand for 01, subtract for 10 and do nothing for 00 or 11. Arithmetic-shift the combined accumulator and multiplier. Count changes over exactly n pairs.",
        ],
      ],
      example:
        "For four-bit Q = 0111, append zero. From the right the pairs are 10, 11, 11, 01. One subtraction and one addition encode 7M as 8M−M.",
    },
    {
      name: "Floating Point",
      desc: "IEEE 754 fields, normalization, arithmetic & rounding",
      rule: "Classify the exponent field first. Restore the hidden one only for a normal number.",
      formula: "Normal binary32 = (−1)ˢ × (1 + fraction / 2²³) × 2^(E−127)",
      rows: [
        [
          "Fields",
          "Binary32 uses 1 sign, 8 exponent and 23 fraction bits, bias 127. Binary64 uses 1, 11 and 52 bits, bias 1023. Expand hexadecimal into bits before splitting because field boundaries cross hex digits.",
        ],
        [
          "Normal range",
          "For binary32, exponent fields 1 through 254 give actual exponents −126 through 127. Minimum positive normal is 2⁻¹²⁶. Maximum finite is (2−2⁻²³) × 2¹²⁷.",
        ],
        [
          "Special values",
          "E = 0 with zero fraction gives signed zero. A nonzero fraction at E = 0 gives a subnormal with leading zero and exponent −126. Its smallest positive value is 2⁻¹⁴⁹. All exponent bits set give infinity for zero fraction and NaN otherwise.",
        ],
        [
          "Addition",
          "Unbias and align exponents by shifting the smaller significand right. Add or subtract according to signs, normalize and round. Cancellation can require several left shifts. A very small operand may disappear after rounding.",
        ],
        [
          "Multiply and divide",
          "XOR the sign bits. Add actual exponents for multiplication or subtract for division. Combine significands, normalize, round and rebias. Scaling by a power of two preserves the fraction if the result remains normal and finite.",
        ],
        [
          "Precision",
          "Within the normal interval from 2ᵉ up to 2^(e+1), binary32 spacing is 2^(e−23). The default nearest-even rule chooses the endpoint whose retained low bit is zero at an exact tie.",
        ],
      ],
      example:
        "Encode −5.5 as −101.1₂ = −1.011₂ × 2². Sign is one, E = 129 and the fraction begins 011. The resulting binary32 word is 0xC0B00000.",
    },
  ],
};
