import data from "./coa.json";
import type { Question } from "../model";

export const coa = {
  id: "coa",
  name: "COA",
  full: "Computer Organization and Architecture",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Instructions & Addressing",
      desc: "ISA, operand fields & effective addresses",
      rule: "Count explicit operands before assigning bits. Distinguish the address of an operand from the value at that address.",
      formula:
        "Field bits = ⌈log₂ choices⌉ · signed b-bit range = −2^(b−1) to 2^(b−1)−1",
      rows: [
        [
          "ISA",
          "Software sees the operation set, register names, data formats and addressing rules. The same ISA can run on machines with different clocks, caches and pipelines.",
        ],
        [
          "Instruction fields",
          "Reserve the opcode, addressing mode and each named register separately. A register used as both source and destination in a two-address form can share one field. Round to bytes only if the format requires it.",
        ],
        [
          "Expanding opcodes",
          "In an L-bit instruction an operation with b operand bits consumes 2ᵇ encodings. Subtract these groups from 2ᴸ. Each unused prefix can split into 2ᵏ longer opcodes when k operand bits become available.",
        ],
        [
          "Addressing",
          "Immediate supplies a literal. Register direct uses R. Register indirect reads memory at R. Direct memory uses address A. Memory indirect first reads the pointer at A, then reads through that pointer.",
        ],
        [
          "Base and index",
          "A record field sits at base plus a constant displacement. An array element sits at base plus index times stride. Check whether hardware already scales the index. In a load-store ISA arithmetic operates on registers.",
        ],
        [
          "PC and stack",
          "For PC-relative branches identify the PC value used and whether displacement counts bytes or instructions. For stacks mark the growth direction and whether SP denotes an occupied slot or the next free one.",
        ],
      ],
      example:
        "A 24-bit format supports 40 operations and two explicit registers out of 32. The immediate gets 24−6−5−5 = 8 bits, giving −128 through 127 if signed.",
    },
    {
      name: "ALU & Control Unit",
      desc: "Datapaths, control signals & microprograms",
      rule: "Trace where each input comes from, which circuit transforms it and which register captures the output on the clock edge.",
      formula:
        "A − B = A + complement(B) + 1 · signed overflow = carry into sign bit XOR carry out",
      rows: [
        [
          "One-bit slice",
          "With propagate p = A XOR B and generate g = A AND B, the sum is p XOR carry-in. Carry-out is g OR (p AND carry-in). Chaining slices ripples carry. Lookahead computes carry terms in parallel.",
        ],
        [
          "ALU design",
          "Compute arithmetic and logic candidates and select the result with a multiplexer. For subtraction, XOR every B bit with the subtract signal and use that signal as the initial carry. Zero checks all result bits and negative copies the sign bit.",
        ],
        [
          "Flags",
          "Carry indicates unsigned carry out. For signed addition, equal input signs and a different result sign indicate overflow. For example 0111 + 0001 gives 1000 in four bits, with overflow but no carry.",
        ],
        [
          "Single bus",
          "Only one source drives a bus at a time, though several registers can latch it. Save the first ALU operand in a temporary register, present the second on the bus, capture the result and then write it back.",
        ],
        [
          "Fetch",
          "PC supplies an instruction address to MAR. Memory returns data through MDR into IR. Advance the PC by instruction length unless a transfer redirects execution. Register transfers sharing a clock read the old state.",
        ],
        [
          "Hardwired control",
          "A finite-state controller combines the opcode, timing state and condition flags to assert enables, bus selects and ALU functions. The logic can be fast but changing the sequence requires redesign.",
        ],
        [
          "Microprogrammed control",
          "A micro-PC selects a control-store word. Its control fields drive the datapath and a sequencer chooses the next address using flags or opcode dispatch. Horizontal words directly expose many parallel controls. Encoded vertical fields save bits and need decoding.",
        ],
      ],
      example:
        "A store with 256 microinstructions needs eight next-address bits. If a word has 20 independent control bits and two condition bits as well, its width is 30 bits and the store needs 7680 bits.",
    },
    {
      name: "Processor Performance",
      desc: "Clock rate, instruction mix & CPI",
      rule: "Compare elapsed times for the same work. Weight CPI by executed instruction counts, including repeated loop iterations.",
      formula: "CPU time = instruction count × average CPI / clock frequency",
      rows: [
        [
          "Timing units",
          "Period is the reciprocal of frequency. At f GHz a cycle takes 1/f ns. Use powers of ten for clock rates and the stated convention for memory units.",
        ],
        [
          "Dynamic mix",
          "For class i multiply its dynamic count by its cycle cost. Sum these products for total cycles, then divide by total instructions for mean CPI. Fractions by instruction count differ from fractions of execution time.",
        ],
        [
          "Throughput",
          "For a single stream, mean instruction rate is frequency divided by CPI. Its reciprocal is the mean completion interval. An individual instruction can occupy several overlapping stages.",
        ],
        [
          "Stalls",
          "Start with ideal CPI. Add event frequency per instruction times cost per event. Multiply conditional probabilities along a path, such as fraction of loads times miss rate per load.",
        ],
        [
          "Speedup",
          "Divide baseline time by improved time. At fixed instruction count this is old CPI × new frequency divided by new CPI × old frequency. A 20% time reduction means speedup 1/0.8 = 1.25.",
        ],
      ],
      example:
        "A 2 GHz machine executes 60 million one-cycle operations and 40 million four-cycle operations. Total cycles are 220 million, CPI is 2.2 and elapsed time is 0.11 s.",
    },
    {
      name: "Instruction Pipelining",
      desc: "Stage timing, throughput & speedup",
      rule: "Find the slowest stage after every redesign. Count fill and drain once for a finite sequence.",
      formula:
        "Time = (k + n − 1 + stalls) × (maximum stage delay + latch delay)",
      rows: [
        [
          "Five stages",
          "A typical pipeline fetches, decodes and reads registers, executes, accesses memory and writes back. Use the actual stage order in the paper. Some designs read operands during EX.",
        ],
        [
          "Latency",
          "For k single-cycle stages, one instruction takes k periods to traverse the pipeline. With no stalls, each subsequent instruction completes one cycle later. The ideal steady CPI is one.",
        ],
        [
          "Stage balance",
          "A synchronous clock must accommodate the slowest combinational stage and register overhead. Splitting a stage helps frequency only until another stage becomes critical. More stages can increase branch recovery time.",
        ],
        [
          "Speedup",
          "For the same logic without intermediate registers, sequential latency can be the sum of stage delays. Divide by the pipeline period for long-run speedup. If given a baseline CPI and clock, use them instead.",
        ],
        [
          "Multicycle stages",
          "For a single non-overlapped execution unit, sum the occupancy of all operations. Add cycles before the first and after the last, then any extra idle gaps. A fully pipelined unit may accept new work before an earlier result is ready.",
        ],
        [
          "Parallel units",
          "Compute a lower bound from work per resource divided by available units. Draw the first and last batch to see whether dependencies and fill time allow the bound.",
        ],
      ],
      example:
        "For delays 2, 5 and 3 ns with 1 ns latch cost, the clock is 6 ns. Ten instructions require 12 cycles or 72 ns. Sequential execution takes 100 ns, giving finite speedup 1.39.",
    },
    {
      name: "Pipeline Hazards",
      desc: "Dependencies, bypass paths & branch stalls",
      rule: "Mark the cycle in which each value becomes available and the cycle in which its consumer needs it. Stall only for the uncovered gap.",
      formula:
        "Branch contribution to CPI = branch fraction × misprediction rate × penalty",
      rows: [
        [
          "RAW",
          "A younger instruction reads a result produced by an older writer. This is true data dependence. A bypass can route a ready result directly from a later pipeline register to the consumer.",
        ],
        [
          "Load-use",
          "In a conventional five-stage machine, ALU data is ready after EX but load data only after MEM. An immediate load consumer needing it at the start of EX typically stalls once even with forwarding.",
        ],
        [
          "WAR and WAW",
          "Writing before an older read is an anti-dependence hazard. Reversing two writes to the same name creates an output hazard. Renaming removes both name conflicts. It cannot manufacture missing RAW data.",
        ],
        [
          "Structural",
          "Two requests for one resource cannot both proceed. Check shared memory ports and long-running execution units. For a non-overlapped unit the extra cycles per use are ceil(operation time / period) − 1.",
        ],
        [
          "Control",
          "If a branch fetched in stage one resolves at the end of stage r and fetch waits, lose r−1 slots. With prediction, count the wrong-path slots actually flushed. A skipped source instruction is not automatically an extra lost cycle.",
        ],
        [
          "Reservation table",
          "Subtract occupied column numbers in the same row to get forbidden initiation gaps. Check cumulative separation from all still-active jobs. Alternating gaps can outperform a constant launch interval.",
        ],
      ],
      example:
        "A quarter of instructions are branches. A predictor is right 90% of the time and a wrong branch costs four cycles. Extra CPI is 0.25 × 0.10 × 4 = 0.10.",
    },
    {
      name: "Memory Interfacing",
      desc: "Chip layout, decoding, banks & refresh",
      rule: "Expand width by wiring chips in parallel. Expand depth by selecting separate banks. Identify which address wires reach each chip.",
      formula:
        "Chip count = ⌈required words / chip words⌉ × ⌈required width / chip width⌉",
      rows: [
        [
          "Address units",
          "A byte-addressable space with a address bits contains 2ᵃ bytes. Word-addressable memory instead contains 2ᵃ words. Account for byte selects when using wide memory on a byte-addressed bus.",
        ],
        [
          "Bank selection",
          "A 1K × 4 chip takes ten local address bits and outputs four bits. Eight such chips in parallel yield 1K × 32. All members of a width group share address and chip select.",
        ],
        [
          "Decoding",
          "A b-to-2ᵇ decoder activates a bank. For an AND gate, direct inputs must be one and inverted inputs zero to assert a high output. Undecoded address lines can produce aliases.",
        ],
        [
          "Interleaving",
          "High-order selection creates contiguous banks. Low-order selection distributes consecutive words across banks. A bank must be ready by its next request. The shared bus also sets a lower bound on request spacing.",
        ],
        [
          "DRAM",
          "A refresh restores one row across chips refreshed together. Multiply row count by time per refresh and divide by the retention interval for the unavailable fraction. SRAM does not require these periodic row refreshes.",
        ],
        [
          "ROM",
          "For an n-bit input and m-bit output lookup table use 2ⁿ words of m bits. Size the output for the largest possible result.",
        ],
      ],
      example:
        "Build 4K × 16 from 1K × 8 chips. Each bank uses two chips. Four banks need eight chips total. The upper two address bits select a bank and the lower ten select a word.",
    },
    {
      name: "Cache Mapping",
      desc: "Tags, sets, replacement & writes",
      rule: "Remove the block offset before taking the set number. Check for a valid matching tag in any way of that set.",
      formula:
        "Sets = capacity / (ways × block bytes) · tag bits = address bits − index bits − offset bits",
      rows: [
        [
          "Mapping",
          "For byte address a and block size B, block number is floor(a/B). Set = block number mod set count. Tag = floor(block number / set count). Direct mapping has one way and fully associative mapping has one set.",
        ],
        [
          "Bit shortcut",
          "For power-of-two sizes, offset needs log₂B bits. Index and offset together need log₂(capacity / ways) bits. Doubling ways at fixed capacity adds one tag bit.",
        ],
        [
          "Directory",
          "Multiply lines by tag and per-line metadata bits. Add per-set state separately. A valid flag distinguishes unused lines. Count dirty and replacement bits only as the design specifies.",
        ],
        [
          "LRU",
          "Maintain a separate recency order for each set. Move each hit or inserted block to most recent. A repeated block hits if fewer than A distinct other blocks have touched its A-way set since its last use, assuming allocation and no invalidations.",
        ],
        [
          "Miss types",
          "First references are compulsory. A later miss that a fully associative cache of equal capacity with LRU would avoid is a conflict miss. A working set too large even for that reference cache causes capacity misses.",
        ],
        [
          "Write policies",
          "Write-through updates the next level on each write. Write-back marks a changed line dirty and writes it out on eviction. Write allocate versus bypass is a separate decision on misses.",
        ],
      ],
      example:
        "A 16 KB four-way cache with 64-byte lines has 64 sets. A 32-bit address splits into 20 tag, six index and six offset bits. Addresses 4096 bytes apart share a set but can coexist in different ways.",
    },
    {
      name: "Memory Hierarchy",
      desc: "Access time, miss costs & storage",
      rule: "Identify whether a time is an extra penalty or already includes the failed lookup. Apply a local miss rate only to requests reaching that level.",
      formula: "Serial AMAT = t₁ + m₁ × (t₂ + m₂ × main memory penalty)",
      rows: [
        [
          "Access paths",
          "For total times measured from the start, weight each disjoint outcome by its probability. For incremental lookup costs, add each cost times the chance of reaching that level. The global two-level miss rate is m₁ × m₂.",
        ],
        [
          "Cache stalls",
          "Instruction misses occur per fetch. Data misses occur per load or store. Multiply each rate by references per instruction and the appropriate penalty to obtain extra CPI.",
        ],
        [
          "Block transfers",
          "Count words per block, then divide by words per bus transfer and round up. For burst timing with k words use first-word latency plus (k−1) subsequent intervals. Account for a dirty eviction if specified.",
        ],
        [
          "Disk layout",
          "A cylinder has one same-radius track per recording surface. Capacity is cylinders × surfaces × sectors per track × bytes per sector. The last index of n consecutive sectors is start + n − 1.",
        ],
        [
          "Disk timing",
          "A revolution takes 60,000/RPM milliseconds. Mean random rotation is half a turn. Add seek time and the fraction of a revolution occupied by transfer. Contiguous requests may share positioning cost.",
        ],
        [
          "Locality",
          "Repeated references exploit temporal locality. Nearby addresses exploit spatial locality. Larger blocks may improve spatial reuse but cost more to refill and reduce the number of resident lines.",
        ],
      ],
      example:
        "L1 takes 2 ns and misses 10%. L2 adds 8 ns and misses 25% locally. Memory adds 80 ns. The average is 2 + 0.1 × (8 + 0.25 × 80) = 4.8 ns.",
    },
    {
      name: "Interrupts & DMA",
      desc: "I/O interfaces, priorities & bus cycles",
      rule: "Separate CPU work from bus occupancy. DMA still needs setup and competes for memory bandwidth.",
      formula:
        "DMA bits/s = cycles/s × stolen fraction × bytes per stolen cycle × 8",
      rows: [
        [
          "Interface registers",
          "Software reads status for ready or error flags, writes control commands and exchanges data through a data register. Memory-mapped I/O uses ordinary addresses. Isolated I/O uses separate instructions.",
        ],
        [
          "Polling",
          "Multiply checks per second by time per check, then add processing time for actual events. Interrupt-driven I/O instead pays a service cost per event and lets the CPU work between events.",
        ],
        [
          "Interrupt entry",
          "At an interrupt boundary save the continuation PC and required status, identify the handler, run the service routine and restore context. A vector gives a handler address or table index. A common entry may require device identification.",
        ],
        [
          "Priority",
          "A daisy-chain grant reaches the nearest requesting device first. Polling order can also impose priority. Masking can defer selected interrupts while critical work completes.",
        ],
        [
          "DMA modes",
          "The CPU supplies a starting address, count and direction. The controller arbitrates for the bus. Cycle stealing interleaves individual transfers with CPU activity. Burst mode retains the bus for a group of transfers.",
        ],
        [
          "Transfer count",
          "Check whether the count register measures bytes, words or blocks and whether zero represents the maximum count. Round up the number of requests and include per-request overhead.",
        ],
      ],
      example:
        "At 5 MHz, stealing 2% of cycles gives 100,000 cycles/s. If each carries four bytes the device moves 400,000 bytes/s or 3.2 Mbit/s.",
    },
  ],
};
