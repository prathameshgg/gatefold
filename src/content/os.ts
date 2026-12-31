import data from "./os.json";
import type { Question } from "../model";

export const os = {
  id: "os",
  name: "OS",
  full: "Operating Systems",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "System Calls & Processes",
      desc: "Kernel entry, process states & fork",
      rule: "A mode switch changes privilege. A context switch changes the running task. An interrupt can return to the interrupted process.",
      formula:
        "n unconditional successful forks on every path → 2ⁿ processes, 2ⁿ − 1 children",
      rows: [
        [
          "Process image",
          "A process is a running instance of a program. Its address space contains code, data, heap and stack. The process control block records state, identity, saved context and resource references.",
        ],
        [
          "Transitions",
          "Admit → ready → running. Preemption returns a task to ready. A blocking request moves it to waiting. Completion moves it to ready, from which dispatch is still required.",
        ],
        [
          "System calls",
          "A controlled entry transfers execution to a kernel handler. A page fault is a synchronous exception. Device interrupts are asynchronous. A normal function call needs neither. Library routines such as malloc may serve requests without kernel entry.",
        ],
        [
          "fork, exec, wait",
          "A successful fork returns zero to the child and a positive child ID to the parent. Each continues after the call with its own logical copy of variables. Successful exec replaces the image. wait can block the parent and collects a child’s exit status.",
        ],
        [
          "Counting prints",
          "Draw branches for return-value tests, break and continue. For a print inside a loop, sum visits across iterations. Count printf executions separately from bytes flushed by inherited buffers.",
        ],
        [
          "Exit",
          "A zombie is a terminated child with uncollected status. An orphan is a live child whose parent has exited. Neither term means blocked on I/O.",
        ],
      ],
      example:
        "With three iterations, if each parent breaks immediately after fork and only the child continues, there is just one new process per iteration. Four processes reach the final print.",
    },
    {
      name: "Threads & IPC",
      desc: "Thread context, shared memory & message passing",
      rule: "Separate execution state from process-wide resources. A private stack normally lives inside the shared address space.",
      formula:
        "Same process → shared code, globals, heap and open files · separate PC, stack pointer and registers",
      rows: [
        [
          "Thread switches",
          "Save the running thread’s registers, program counter and stack pointer. Switching between threads of the same process normally leaves the page-table base unchanged.",
        ],
        [
          "User and kernel threads",
          "A many-to-one runtime schedules several user threads on one kernel thread. A blocking kernel call can stop all of them. One-to-one mapping lets the kernel schedule threads independently and in parallel.",
        ],
        [
          "Shared memory",
          "Processes map common physical pages, possibly at different virtual addresses. After setup they communicate via loads and stores. A shared mapping alone imposes no mutual exclusion or ordering.",
        ],
        [
          "Message passing",
          "Communication uses send and receive. Blocking receive waits for data. A zero-capacity channel requires a rendezvous. A bounded queue can block a sender when full. Check buffering before inferring an execution order.",
        ],
        [
          "Pipes",
          "Ordinary pipes are byte streams with read and write ends. A read on an empty pipe waits if writers remain. Once all write descriptors are closed and data is drained, the reader observes EOF.",
        ],
        [
          "Scope trap",
          "After fork, ordinary global variables in the two processes are logically separate. Threads created within a process share its globals. An automatic variable in each invocation has its own lifetime.",
        ],
      ],
      example:
        "Two processes each start x at zero and create three threads. Each thread increments x once under a process-local mutex. After joining the threads each process prints 3, because there are two independent counters.",
    },
    {
      name: "Concurrency & Synchronization",
      desc: "Critical sections, semaphores & races",
      rule: "Check mutual exclusion, progress and bounded waiting independently. For a race, split every non-atomic update into read, compute and write.",
      formula:
        "Permits available = initial permits + signals − successful waits",
      rows: [
        [
          "Safety and progress",
          "Mutual exclusion allows at most one entrant. Progress prevents uninterested tasks from delaying a decision. Bounded waiting limits overtaking after a request. Strict alternation can satisfy exclusion while failing progress.",
        ],
        [
          "Semaphore operations",
          "P or wait consumes a permit atomically or blocks. V or signal supplies a permit or wakes a waiter. With a binary semaphore two signals before any wait may collapse into one. A mutex normally has ownership.",
        ],
        [
          "Producer and consumer",
          "For N slots initialize free = N, used = 0 and mutex = 1. Producer waits free, locks, inserts, unlocks and signals used. Consumer reverses the counts. Waiting for space while holding the mutex can deadlock.",
        ],
        [
          "Event order",
          "For X before Y, start a semaphore at zero. Signal after X and wait before Y. A reusable handshake needs a return signal. At a barrier, open the gate only after counting the last arrival.",
        ],
        [
          "Atomicity",
          "An atomic test-and-set protects only the operation itself. Examine every later assignment. A stale store can overwrite a newer update. For extrema, exhibit a legal trace and bound what any last writer could have read.",
        ],
        [
          "Classic trap",
          "A counting semaphore initialized to two permits two entrants. It cannot by itself protect a read-modify-write operation. Conversely, calling wait twice may consume all permits before any worker can finish.",
        ],
      ],
      example:
        "With x = 5 two unsynchronized increments can both read 5 and both store 6. A serial execution ends at 7. Mutual exclusion around both the load and store forces 7.",
    },
    {
      name: "Deadlock",
      desc: "Resource graphs, prevention & Banker’s algorithm",
      rule: "A safe sequence proves completion is possible. An unsafe allocation may lead to deadlock without being deadlocked now.",
      formula:
        "[latex]Need=Max-Allocation,\\qquad R_{safe}=1+\\sum_i (m_i-1)[/latex]",
      rows: [
        [
          "Four conditions",
          "Mutual exclusion, hold-and-wait, no preemption and circular wait must coexist for deadlock. Prevent it by breaking at least one, for example with an increasing global resource order.",
        ],
        [
          "Graphs",
          "P → R means a request. R → P means assignment. For one instance per type, a cycle of outstanding requests and assignments proves deadlock. With multiple instances a cycle alone is insufficient.",
        ],
        [
          "Safety test",
          "Initialize Work = Available. Find an unfinished process whose remaining Need fits Work componentwise. Pretend it completes and add its current Allocation to Work. Repeat until all finish or no candidate remains.",
        ],
        [
          "New requests",
          "Check Request ≤ Need and Request ≤ Available. Provisionally assign, subtract from both Available and Need, then rerun safety. For independent alternatives always start from the original snapshot.",
        ],
        [
          "Identical units",
          "The bound above assumes one resource type, each process may hold up to mᵢ − 1 while waiting for another, and completion releases units. Construct the worst case at one less unit to show the minimum.",
        ],
        [
          "Liveness",
          "Deadlock involves blocked tasks. Livelock involves activity without completion. Starvation can delay one task while others progress. A thread reacquiring its own non-reentrant lock can block itself.",
        ],
      ],
      example:
        "With maxima 3, 2 and 4, the jobs could hold 2 + 1 + 3 = 6 units and each wait for one. Seven units guarantee at least one job can finish.",
    },
    {
      name: "CPU Scheduling",
      desc: "FCFS, SJF, SRTF, priority & round robin",
      rule: "Draw a timeline using arrivals, completions and quantum boundaries. Compare only ready jobs. Subtract all I/O time when computing ready-queue wait.",
      formula:
        "Turnaround = finish − arrival · Waiting = turnaround − CPU − blocked time · Response = first start − arrival",
      rows: [
        [
          "FCFS",
          "Run in arrival order until blocking or completion. Start is the later of arrival and the previous completion. A long leading CPU burst can delay many short jobs.",
        ],
        [
          "SJF and SRTF",
          "Non-preemptive SJF picks the shortest ready burst on dispatch. SRTF rechecks remaining times on arrivals. With simultaneous arrivals and known bursts both minimize mean waiting in the single-burst model.",
        ],
        [
          "Round robin",
          "Run for min(quantum, remaining burst) and append unfinished jobs to the queue. Insert arrivals as they occur. A large quantum approaches FCFS. Check whether the question counts dispatch after exit as a context switch.",
        ],
        [
          "Priority",
          "Confirm whether a smaller number means higher priority. Preempt only if policy permits it. Ageing raises waiting jobs’ priority to reduce starvation. For inverse-period priority, release a new job at every period.",
        ],
        [
          "Accounting",
          "CPU utilization is busy time divided by elapsed time. Throughput is completed jobs per unit time. Time to first service differs from time to completion. Add overhead only where specified.",
        ],
        [
          "Multiple CPUs",
          "At each completion remove already running jobs from consideration. A job cannot run on both CPUs simultaneously. A process doing I/O usually leaves the ready queue, permitting CPU and I/O overlap.",
        ],
      ],
      example:
        "A arrives at 0 with burst 6 and B at 2 with burst 2. SRTF runs A 0–2, B 2–4 and A 4–8. Waits are 2 and 0. FCFS makes B wait 4, raising mean wait from 1 to 2.",
    },
    {
      name: "Memory Management",
      desc: "Allocation, fragmentation & address translation",
      rule: "Choose a fitting hole before splitting it. For address translation, change the page number and retain the offset.",
      formula:
        "[latex]p=\\lfloor VA/S\\rfloor,\\quad d=VA\\bmod S,\\quad PA=frame[p]\\cdot S+d[/latex]",
      rows: [
        [
          "Contiguous placement",
          "First fit takes the first sufficient hole. Best fit takes the smallest sufficient one. Worst fit takes the largest. Subtract the request and remove exact matches. Merge only adjacent free areas.",
        ],
        [
          "Fragmentation",
          "Internal waste lies inside allocated units. External fragmentation leaves enough free space in total but no large enough run. Paging removes frame-level external fragmentation. Larger pages may increase internal waste.",
        ],
        [
          "Base and limit",
          "For a logical offset d check 0 ≤ d < limit, then add the relocation base. Segmentation uses a separate base and limit per logical segment and can suffer external fragmentation.",
        ],
        [
          "Address units",
          "A byte-addressed system has one address per byte. For word addressing divide the page size in bytes by bytes per word before finding offset bits. Use consistent units for addresses and page size S.",
        ],
        [
          "Protection",
          "The OS sets mappings and permissions. The MMU translates addresses and checks access. A missing mapping or forbidden write traps to the OS. A protection violation need not be resolved by fetching a page.",
        ],
      ],
      example:
        "Given holes 16, 9 and 12 KiB, a request for 8 leaves 8 KiB under first fit and 1 KiB under best fit. For a second request, include that remainder in the next search.",
    },
    {
      name: "Virtual Memory",
      desc: "Paging, TLBs, replacement & fault rates",
      rule: "A TLB miss requires translation lookup. A page fault means the required page is not resident in the demand-paging model. Count these costs separately.",
      formula:
        "[latex]N_{pages}=2^{v-p},\\quad E=2^p/\\mathrm{PTEsize},\\quad L=\\lceil(v-p)/\\log_2 E\\rceil[/latex]",
      rows: [
        [
          "Page tables",
          "For byte addresses of v bits and pages of 2ᵖ bytes, a flat table uses N pages’ worth of entries, one per virtual page. Each entry stores the physical frame number and flags. Round up to the specified storage granularity.",
        ],
        [
          "Multiple levels",
          "For page-sized tables holding E entries each, each full level resolves log₂ E bits. The top level may be shorter. With demand allocation, pack or scatter valid entries to find minimum or maximum table pages. Count the root.",
        ],
        [
          "TLB",
          "Reach = entries × page size for equal pages. Set index bits = log₂(number of sets). Tag bits = virtual page bits − index bits, excluding any separate process ID. An inverted table instead indexes physical frames.",
        ],
        [
          "Expected time",
          "For serial TLB lookup t, memory m, hit probability h and one-level tables without faults, mean time is t + m + (1 − h)m. A conditional fault probability must be multiplied by the miss probability. Weight dirty write-back separately.",
        ],
        [
          "Replacement",
          "FIFO removes the oldest load, LRU the oldest use and OPT the farthest next use. Update recency on hits for LRU but never reorder FIFO on hits. More frames can hurt FIFO. Stack algorithms preserve inclusion.",
        ],
        [
          "Locality",
          "Fault rate = faults/references, counting initial loads unless told otherwise. For row-major arrays compute elements per page before tracing the loop order. Repeating a cycle larger than available frames can fault on every page under LRU.",
        ],
        [
          "Thrashing",
          "The working set contains recently referenced pages. If active working sets exceed available frames, frequent paging can keep the CPU idle. A high fault rate alone does not identify the replacement policy.",
        ],
      ],
      example:
        "With 32-bit virtual addresses, 4 KiB pages and four-byte entries, the offset uses 12 bits. A flat table takes 2²⁰ × 4 bytes = 4 MiB. Two page-sized levels use a 10/10/12 split.",
    },
    {
      name: "I/O Scheduling",
      desc: "Disk queues, seek distance & scan policies",
      rule: "Track the current cylinder and direction after every service. Distinguish a physical disk endpoint from the last outstanding request.",
      formula:
        "[latex]D=\\sum_{i=1}^{n}|x_i-x_{i-1}|[/latex] · Mean rotational latency = 30,000 / RPM ms",
      rows: [
        [
          "FCFS and SSTF",
          "FCFS follows arrival order. SSTF selects the nearest pending cylinder at each step. Recompute distance after the move. Sustained nearby arrivals can starve a distant request.",
        ],
        [
          "SCAN and LOOK",
          "SCAN sweeps to the specified disk endpoint before reversing. LOOK reverses at the furthest pending request. Check the initial direction and whether tracks are numbered from zero.",
        ],
        [
          "Circular policies",
          "C-SCAN services in one direction and wraps between endpoints. C-LOOK jumps between extreme pending requests. Count the jump as head travel unless the question explicitly excludes it.",
        ],
        [
          "I/O time",
          "Separate queueing, seek, rotational delay and transfer. Cylinder distance alone does not include rotational delay. Ignore sector or platter fields if the cost model counts only cylinder movement.",
        ],
        [
          "Counting traps",
          "A request at the starting cylinder has zero movement but still counts as a request. Count a direction change only when successive nonzero displacements have opposite signs.",
        ],
      ],
      example:
        "At 40 moving upward with requests 10, 50 and 70, LOOK travels 10 + 20 + 60 = 90 tracks. SCAN on tracks 0–99 instead travels 59 + 89 = 148 before the final service.",
    },
    {
      name: "File Systems",
      desc: "Directories, file allocation, inodes & FAT",
      rule: "Separate data blocks from pointer blocks. Pointer blocks contribute to I/O and disk usage but not to file payload.",
      formula:
        "[latex]f=\\lfloor B/P\\rfloor,\\quad size_{max}=B(d+f+f^2)[/latex] for d direct, one single and one double indirect pointer",
      rows: [
        [
          "Directories",
          "Map a name to metadata or an inode number. An unordered list can stop at a match. To prove a new name absent it must inspect every entry. Removing a name and freeing its data are separate operations.",
        ],
        [
          "Contiguous",
          "A start and length give direct access. Growth may require relocation. Inserting in the middle can require reading and writing every shifted block. Free space must contain a long enough run.",
        ],
        [
          "Linked and FAT",
          "An in-block link of P bytes leaves B − P usable bytes, including in the final block if a null pointer is stored. FAT keeps links in a separate table. Deduct table overhead only once.",
        ],
        [
          "Indexed files",
          "A pointer block holds f addresses. Double indirection reaches f² data blocks. For a cold double-indirect read count two pointer reads and one data read, plus inode access only if required.",
        ],
        [
          "Free space",
          "A bitmap needs one bit per covered block. A linked block of free block numbers reserves space for its next pointer. Round capacity down and required list blocks up.",
        ],
        [
          "Units",
          "Convert bit widths to bytes before dividing. Distinguish decimal powers explicitly given in a question from binary KiB, MiB and GiB. Count unfilled space separately from pointer overhead.",
        ],
      ],
      example:
        "With 1,024-byte blocks and 4-byte pointers, one indirect block addresses 256 data blocks. A file using eight direct pointers and one single-indirect pointer can hold 264 KiB of data.",
    },
  ],
};
