# C question-bank audit

97 scored questions worth 157 marks. 44 have official answer keys. The remaining 53 use secondary sources and worked checks. Missing years — none. No unresolved answer keys in the scored set.

The scope follows [Section 4 of the 2027 CS syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf). Candidate lists came from [PracticePaper C Programming](https://practicepaper.in/gate-cse/c-programming), [data structures](https://practicepaper.in/gate-cse/data-structure), [algorithms](https://practicepaper.in/gate-cse/algorithm) and [compiler design](https://practicepaper.in/gate-cse/compiler-design). The [official archive](https://gate2026.iitg.ac.in/download.html) and [2026 papers](https://gate2026.iitg.ac.in/QPs-answer-keys.html) supply the linked master keys. A verified answer here means it was checked against a key or independently worked from a question corroborated by another source. This is not a certification of exact transcription or an exhaustive census of all papers.

## Coverage

| Year | Scored | CS papers and question numbers | Official keys | Secondary only |
|---|---:|---|---:|---:|
| 2010 | 3 | CS · 11, 35, 36 | 0 | 3 |
| 2011 | 3 | CS · 22, 48, 49 | 0 | 3 |
| 2012 | 3 | CS · 3, 48, 49 | 0 | 3 |
| 2013 | 1 | CS · 31 | 0 | 1 |
| 2014 | 7 | CS-1 · 10, 41<br>CS-2 · 10, 11, 42<br>CS-3 · 41, 42 | 0 | 7 |
| 2015 | 12 | CS-1 · 11, 31, 35<br>CS-2 · 11, 15, 38<br>CS-3 · 7, 26, 30, 39, 48, 54 | 0 | 12 |
| 2016 | 7 | CS-1 · 12, 15, 34, 35<br>CS-2 · 12, 35, 37 | 0 | 7 |
| 2017 | 12 | CS-1 · 8, 13, 35, 36, 53, 55<br>CS-2 · 2, 14, 37, 43, 54, 55 | 0 | 12 |
| 2018 | 5 | CS · 2, 21, 29, 32, 45 | 0 | 5 |
| 2019 | 6 | CS · 18, 24, 26, 27, 52, 53 | 6 | 0 |
| 2020 | 3 | CS · 22, 46, 48 | 3 | 0 |
| 2021 | 6 | CS-1 · 37, 48<br>CS-2 · 10, 23, 35, 49 | 6 | 0 |
| 2022 | 3 | CS · 21, 43, 44 | 3 | 0 |
| 2023 | 3 | CS · 35, 36, 47 | 3 | 0 |
| 2024 | 7 | CS-1 · 18, 19, 48<br>CS-2 · 13, 33, 36, 42 | 7 | 0 |
| 2025 | 8 | CS-1 · 34, 61, 62, 63<br>CS-2 · 19, 33, 62, 63 | 8 | 0 |
| 2026 | 8 | CS-1 · 27, 34, 39, 61<br>CS-2 · 17, 19, 60, 61 | 8 | 0 |

## Syllabus mapping

| Chapter | Scored | MCQ | MSQ | NAT |
|---|---:|---:|---:|---:|
| Types & Expressions | 7 | 3 | 0 | 4 |
| Control Flow & Loops | 12 | 7 | 1 | 4 |
| Functions & Scope | 15 | 8 | 0 | 7 |
| Recursion | 19 | 10 | 0 | 9 |
| Arrays & Matrices | 11 | 8 | 0 | 3 |
| Pointers | 14 | 5 | 0 | 9 |
| Strings & I/O | 10 | 6 | 2 | 2 |
| Structures & Allocation | 9 | 8 | 0 | 1 |

## Source limitations and decisions

- 2010–2018 official key coverage is missing here. The linked GATE Overflow records corroborate PracticePaper questions. 2015 page titles use a different order from legacy URLs. Both identifiers are retained below. Original 2015 numbering is unconfirmed against a master paper.
- All 27 CS papers are represented. There are no missing years. 2019–2021 use CS section numbers. The 29 local 2022–2026 excerpts use full master numbers. External sources require a connection.
- This covers programming in C and recursion within Section 4, including code tracing on arrays, lists and trees and recursive pseudocode traces. Standalone data structure theory, language-specific non-C scoping rules, general algorithm pseudocode and OS-specific calls are outside this bank.
- **Unverified for scoring** [2014 CS-2 Q40](https://gateoverflow.in/2000/gate2014-2-40) uses abs in a floating-point test and the reported numerical range does not follow from the real-valued inequality. [2015 CS-2 Q45](https://gateoverflow.in/8243/gate2015-2-39) has a partition count versus index discrepancy. Both are excluded. [2013 Q42](https://gateoverflow.in/60/gate2013-42) uses a reference parameter outside C and depends on evaluation order. It is excluded too.
- Exam conventions are described in the relevant solutions. Examples include row crossing in 2021 CS-2 Q10, unspecified sibling order in 2023 Q47 and intermediate pointer bounds in the 2011 and 2017 string questions. Code layout, operator spacing and transcription errors were normalized. In the 2017 list join the self-reference uses struct node. Treat historical fragments as exam prompts, not portable compilable programs.

## Question ledger

| Paper | Chapter | Topic | Answer | Evidence |
|---|---|---|---|---|
| 2010 CS Q11 | Pointers | Pointer reassignment | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=29) [GATE Overflow](https://gateoverflow.in/2184/gate2010-11)   |
| 2010 CS Q35 | Recursion | Return order | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=29) [GATE Overflow](https://gateoverflow.in/2336/gate2010-35)   |
| 2010 CS Q36 | Structures & Allocation | Moving the tail | D | [PracticePaper](https://practicepaper.in/gate-cse/data-structure?page_no=31) [GATE Overflow](https://gateoverflow.in/2337/gate2010-36)   |
| 2011 CS Q22 | Strings & I/O | String offsets | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=28) [GATE Overflow](https://gateoverflow.in/2124/gate2011-22)   |
| 2011 CS Q48 | Recursion | Decimal digit sum | B | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=28) [GATE Overflow](https://gateoverflow.in/2154/gate2011-48)   |
| 2011 CS Q49 | Recursion | Binary digit sum | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=28) [GATE Overflow](https://gateoverflow.in/43324/gate2011-49)   |
| 2012 CS Q3 | Control Flow & Loops | Case labels | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=27) [GATE Overflow](https://gateoverflow.in/35/gate2012-3)   |
| 2012 CS Q48 | Functions & Scope | Persistent lifetime | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=27) [GATE Overflow](https://gateoverflow.in/2176/gate2012-48)   |
| 2012 CS Q49 | Functions & Scope | Automatic lifetime | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=27) [GATE Overflow](https://gateoverflow.in/43314/gate2012-49)   |
| 2013 CS Q31 | Control Flow & Loops | Returned value versus work | B | [PracticePaper](https://practicepaper.in/gate-cse/algorithm?page_no=25) [GATE Overflow](https://gateoverflow.in/1542/gate2013-31)   |
| 2014 CS-1 Q10 | Strings & I/O | Formatted input | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=26) [GATE Overflow](https://gateoverflow.in/1770/gate2014-1-10)   |
| 2014 CS-1 Q41 | Arrays & Matrices | Contiguous subarrays | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=25) [GATE Overflow](https://gateoverflow.in/1919/gate2014-1-41)   |
| 2014 CS-2 Q10 | Types & Expressions | Shift count | 9 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=25) [GATE Overflow](https://gateoverflow.in/1964/gate2014-2-10)   |
| 2014 CS-2 Q11 | Types & Expressions | Intermediate overflow | B | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=25) [GATE Overflow](https://gateoverflow.in/1965/gate2014-2-11)   |
| 2014 CS-2 Q42 | Recursion | Repeated arguments | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=24) [GATE Overflow](https://gateoverflow.in/2008/gate2014-2-42)   |
| 2014 CS-3 Q41 | Recursion | Recursion over siblings | D | [PracticePaper](https://practicepaper.in/gate-cse/data-structure?page_no=26) [GATE Overflow](https://gateoverflow.in/2075/gate2014-3-41)   |
| 2014 CS-3 Q42 | Arrays & Matrices | Binary search bounds | B | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=24) [GATE Overflow](https://gateoverflow.in/2076/gate2014-3-42)   |
| 2015 CS-1 Q11 (legacy Q24) | Pointers | Swapping values | -5 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=23) [GATE Overflow](https://gateoverflow.in/8185/gate2015-1-24)   |
| 2015 CS-1 Q31 (legacy Q54) | Control Flow & Loops | Nested logarithms | D | [PracticePaper](https://practicepaper.in/gate-cse/algorithm?page_no=21) [GATE Overflow](https://gateoverflow.in/8263/gate2015-1-54)   |
| 2015 CS-1 Q35 (legacy Q52) | Arrays & Matrices | Row stride | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=23) [GATE Overflow](https://gateoverflow.in/8283/gate2015-1-52)   |
| 2015 CS-2 Q11 (legacy Q14) | Recursion | Recurrence table | 51 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=22) [GATE Overflow](https://gateoverflow.in/8060/gate2015-2-14)   |
| 2015 CS-2 Q15 (legacy Q11) | Strings & I/O | Recursive word reversal | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=22) [GATE Overflow](https://gateoverflow.in/8086/gate2015-2-11)   |
| 2015 CS-2 Q38 (legacy Q42) | Functions & Scope | Shadowed stack state | 15 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=22) [GATE Overflow](https://gateoverflow.in/8164/gate2015-2-42)   |
| 2015 CS-3 Q7 (legacy Q1) | Strings & I/O | Character versus terminator | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=22) [GATE Overflow](https://gateoverflow.in/8401/gate2015-3-1)   |
| 2015 CS-3 Q26 (legacy Q33) | Pointers | Pointer arrays | 140 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=21) [GATE Overflow](https://gateoverflow.in/8478/gate2015-3-33)   |
| 2015 CS-3 Q30 (legacy Q40) | Arrays & Matrices | Access order | C | [PracticePaper](https://practicepaper.in/gate-cse/data-structure?page_no=21) [GATE Overflow](https://gateoverflow.in/8486/gate2015-3-40)   |
| 2015 CS-3 Q39 (legacy Q28) | Recursion | Invocation count | B | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=21) [GATE Overflow](https://gateoverflow.in/8498/gate2015-3-28)   |
| 2015 CS-3 Q48 (legacy Q43) | Control Flow & Loops | Switch fall-through | 10 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=21) [GATE Overflow](https://gateoverflow.in/8557/gate2015-3-43)   |
| 2015 CS-3 Q54 (legacy Q32) | Functions & Scope | Independent bindings | 230 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=21) [GATE Overflow](https://gateoverflow.in/8563/gate2015-3-32)   |
| 2016 CS-1 Q12 | Functions & Scope | Function prototypes | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=18) [GATE Overflow](https://gateoverflow.in/39638/gate2016-1-12)   |
| 2016 CS-1 Q15 | Pointers | Swapping addresses | 2016 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=18) [GATE Overflow](https://gateoverflow.in/39642/gate2016-1-15)   |
| 2016 CS-1 Q34 | Arrays & Matrices | Shrinking interval | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=18) [GATE Overflow](https://gateoverflow.in/39704/gate2016-1-34)   |
| 2016 CS-1 Q35 | Functions & Scope | Static local in recursion | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=18) [GATE Overflow](https://gateoverflow.in/39730/gate2016-1-35)   |
| 2016 CS-2 Q12 | Pointers | Scalar and pointer arguments | 30 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=17) [GATE Overflow](https://gateoverflow.in/39565/gate2016-2-12)   |
| 2016 CS-2 Q35 | Control Flow & Loops | Exponentiation invariant | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=17) [GATE Overflow](https://gateoverflow.in/39578/gate2016-2-35)   |
| 2016 CS-2 Q37 | Recursion | Suffix maximum | 3 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=17) [GATE Overflow](https://gateoverflow.in/39602/gate2016-2-37)   |
| 2017 CS-1 Q8 | Structures & Allocation | Null list heads | B | [PracticePaper](https://practicepaper.in/gate-cse/data-structure?page_no=17) [GATE Overflow](https://gateoverflow.in/118711/gate2017-1-8)   |
| 2017 CS-1 Q13 | Structures & Allocation | Lost allocation | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=16) [GATE Overflow](https://gateoverflow.in/118293/gate2017-1-13)   |
| 2017 CS-1 Q35 | Recursion | Mutual recursion | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=15) [GATE Overflow](https://gateoverflow.in/118317/gate2017-1-35)   |
| 2017 CS-1 Q36 | Recursion | Recursion versus iteration | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=15) [GATE Overflow](https://gateoverflow.in/118319/gate2017-1-36)   |
| 2017 CS-1 Q53 | Strings & I/O | Unsigned lengths | 3 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=15) [GATE Overflow](https://gateoverflow.in/118473/gate2017-1-53)   |
| 2017 CS-1 Q55 | Types & Expressions | Counting set bits | 23 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=15) [GATE Overflow](https://gateoverflow.in/118442/gate2017-1-55)   |
| 2017 CS-2 Q2 | Functions & Scope | Storage classes | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=15) [GATE Overflow](https://gateoverflow.in/118171/gate2017-2-2)   |
| 2017 CS-2 Q14 | Pointers | Copies and aliases | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=14) [GATE Overflow](https://gateoverflow.in/118245/gate2017-2-14)   |
| 2017 CS-2 Q37 | Control Flow & Loops | Division invariant | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=14) [GATE Overflow](https://gateoverflow.in/118381/gate2017-2-37)   |
| 2017 CS-2 Q43 | Arrays & Matrices | Adjacent exchanges | 3 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=14) [GATE Overflow](https://gateoverflow.in/118388/gate2017-2-43)   |
| 2017 CS-2 Q54 | Types & Expressions | Prefix and postfix | 0 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=14) [GATE Overflow](https://gateoverflow.in/118272/gate2017-2-54)   |
| 2017 CS-2 Q55 | Strings & I/O | Subscript symmetry | 2 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=14) [GATE Overflow](https://gateoverflow.in/118335/gate2017-2-55)   |
| 2018 CS Q2 | Structures & Allocation | Structure layout | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=12) [GATE Overflow](https://gateoverflow.in/204076/gate2018-2)   |
| 2018 CS Q21 | Recursion | Call depth | 4 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=12) [GATE Overflow](https://gateoverflow.in/204095/gate2018-21)   |
| 2018 CS Q29 | Pointers | Double indirection | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=12) [GATE Overflow](https://gateoverflow.in/204103/gate2018-29)   |
| 2018 CS Q32 | Control Flow & Loops | Successive halvings | B | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=11) [GATE Overflow](https://gateoverflow.in/204106/gate2018-32)   |
| 2018 CS Q45 | Recursion | Nested recursion | 10230 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=11) [GATE Overflow](https://gateoverflow.in/204120/gate2018-45)   |
| 2019 CS Q18 | Functions & Scope | Parameter binding | 26 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=9) [GATE Overflow](https://gateoverflow.in/302830/gate2019-cs-18) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2019 CS Q24 | Pointers | Relative indexing | 6 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=9) [GATE Overflow](https://gateoverflow.in/302824/gate2019-cs-24) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2019 CS Q26 | Recursion | Unreachable base case | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=9) [GATE Overflow](https://gateoverflow.in/302822/gate2019-cs-26) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2019 CS Q27 | Functions & Scope | Side effects in for loops | B | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=9) [GATE Overflow](https://gateoverflow.in/302821/gate2019-cs-27) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2019 CS Q52 | Control Flow & Loops | Strict loop guards | 5 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=8) [GATE Overflow](https://gateoverflow.in/302796/gate2019-cs-52) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2019 CS Q53 | Pointers | Address versus value | 10 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=8) [GATE Overflow](https://gateoverflow.in/302795/gate2019-cs-53) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2020 CS Q22 | Arrays & Matrices | Pointer to a row | 19 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=8) [GATE Overflow](https://gateoverflow.in/333209/gate2020-cs-22) [Key](https://gate2026.iitg.ac.in/doc/download/2020/cs_2020.pdf)  |
| 2020 CS Q46 | Functions & Scope | Persistent counters | 55 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=8) [GATE Overflow](https://gateoverflow.in/333185/gate2020-cs-46) [Key](https://gate2026.iitg.ac.in/doc/download/2020/cs_2020.pdf)  |
| 2020 CS Q48 | Types & Expressions | Binary exponentiation | 81 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=8) [GATE Overflow](https://gateoverflow.in/333183/gate2020-cs-48) [Key](https://gate2026.iitg.ac.in/doc/download/2020/cs_2020.pdf)  |
| 2021 CS-1 Q37 | Types & Expressions | Short-circuit evaluation | B | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=6) [GATE Overflow](https://gateoverflow.in/357414/gate-cse-2021-set-1-question-37) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-1 Q48 | Arrays & Matrices | Horner evaluation | 1023 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=6) [GATE Overflow](https://gateoverflow.in/357403/gate-cse-2021-set-1-question-48) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-2 Q10 | Arrays & Matrices | Row boundaries | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=6) [GATE Overflow](https://gateoverflow.in/357530/gate-cse-2021-set-2-question-10) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-2 Q23 | Recursion | Euclidean recursion | 15 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=6) [GATE Overflow](https://gateoverflow.in/357517/gate-cse-2021-set-2-question-23) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-2 Q35 | Structures & Allocation | Uninitialized links | D | [PracticePaper](https://practicepaper.in/gate-cse/data-structure?page_no=8) [GATE Overflow](https://gateoverflow.in/357505/gate-cse-2021-set-2-question-35) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-2 Q49 | Recursion | Counting base cases | 60 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=5) [GATE Overflow](https://gateoverflow.in/357488/gate-cse-2021-set-2-question-49) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2022 CS Q21 | Pointers | Array aliases | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=5) [Paper](https://gate2026.iitg.ac.in/doc/download/2022/cs_2022.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/cs_2022.pdf) [Excerpt](public/questions/cp23.png) |
| 2022 CS Q43 | Arrays & Matrices | Three-dimensional indexing | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=5) [Paper](https://gate2026.iitg.ac.in/doc/download/2022/cs_2022.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/cs_2022.pdf) [Excerpt](public/questions/cp22.png) |
| 2022 CS Q44 | Types & Expressions | Character bit masks | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=5) [Paper](https://gate2026.iitg.ac.in/doc/download/2022/cs_2022.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/cs_2022.pdf) [Excerpt](public/questions/cp21.png) |
| 2023 CS Q35 | Functions & Scope | Static local state | 7 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=5) [Paper](https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf) [Excerpt](public/questions/cp20.png) |
| 2023 CS Q36 | Recursion | Activation tree | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf) [Excerpt](public/questions/cp19.png) |
| 2023 CS Q47 | Structures & Allocation | Subtree sums | C | [PracticePaper](https://practicepaper.in/gate-cse/data-structure?page_no=7) [Paper](https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf) [Excerpt](public/questions/cp94.png) |
| 2024 CS-1 Q18 | Control Flow & Loops | Fixed point | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS124S5.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS1FinalAnswerKey.pdf) [Excerpt](public/questions/cp18.png) |
| 2024 CS-1 Q19 | Strings & I/O | Recursive input | C | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS124S5.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS1FinalAnswerKey.pdf) [Excerpt](public/questions/cp17.png) |
| 2024 CS-1 Q48 | Control Flow & Loops | Linear recurrence | BD | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS124S5.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS1FinalAnswerKey.pdf) [Excerpt](public/questions/cp16.png) |
| 2024 CS-2 Q13 | Functions & Scope | Argument evaluation | A | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS224S6.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf) [Excerpt](public/questions/cp15.png) |
| 2024 CS-2 Q33 | Strings & I/O | Length by traversal | ABD | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=3) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS224S6.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf) [Excerpt](public/questions/cp14.png) |
| 2024 CS-2 Q36 | Pointers | Pointer differences | B | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=3) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS224S6.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf) [Excerpt](public/questions/cp13.png) |
| 2024 CS-2 Q42 | Arrays & Matrices | Sliding suffix | B | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=3) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS224S6.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf) [Excerpt](public/questions/cp12.png) |
| 2025 CS-1 Q34 | Pointers | Pointer arguments | 25 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=3) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS12025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf) [Excerpt](public/questions/cp10.png) |
| 2025 CS-1 Q61 | Recursion | Runs in an array | 5 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS12025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf) [Excerpt](public/questions/cp9.png) |
| 2025 CS-1 Q62 | Structures & Allocation | Deleting successors | 5 | [PracticePaper](https://practicepaper.in/gate-cse/data-structure?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS12025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf) [Excerpt](public/questions/cp93.png) |
| 2025 CS-1 Q63 | Control Flow & Loops | Decimal digit scan | 46 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS12025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf) [Excerpt](public/questions/cp8.png) |
| 2025 CS-2 Q19 | Strings & I/O | Overlapping strings | D | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf) [Excerpt](public/questions/cp7.png) |
| 2025 CS-2 Q33 | Control Flow & Loops | Subtractive GCD | 21 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf) [Excerpt](public/questions/cp6.png) |
| 2025 CS-2 Q62 | Pointers | Increment and indirection | 111 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf) [Excerpt](public/questions/cp5.png) |
| 2025 CS-2 Q63 | Functions & Scope | Function composition | 46 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf) [Excerpt](public/questions/cp4.png) |
| 2026 CS-1 Q27 | Strings & I/O | String literal diagnostics | C | [PracticePaper](https://practicepaper.in/gate-cse/compiler-design?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf) [Excerpt](public/questions/cp101.png) |
| 2026 CS-1 Q34 | Functions & Scope | Block scope | 9 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf) [Excerpt](public/questions/cp3.png) |
| 2026 CS-1 Q39 | Structures & Allocation | List recursion | B | [PracticePaper](https://practicepaper.in/gate-cse/data-structure?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf) [Excerpt](public/questions/cp92.png) |
| 2026 CS-1 Q61 | Recursion | Nested logarithms | 65536 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf) [Excerpt](public/questions/cp2.png) |
| 2026 CS-2 Q17 | Structures & Allocation | Allocation duration | C | [PracticePaper](https://practicepaper.in/gate-cse/compiler-design?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf) [Excerpt](public/questions/cp100.png) |
| 2026 CS-2 Q19 | Functions & Scope | Redeclaration | A | [PracticePaper](https://practicepaper.in/gate-cse/compiler-design?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf) [Excerpt](public/questions/cp99.png) |
| 2026 CS-2 Q60 | Pointers | Changing the pointee | 9 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf) [Excerpt](public/questions/cp1.png) |
| 2026 CS-2 Q61 | Recursion | Recursion by residue | 1 | [PracticePaper](https://practicepaper.in/gate-cse/c-programming?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf) [Excerpt](public/questions/cp0.png) |
