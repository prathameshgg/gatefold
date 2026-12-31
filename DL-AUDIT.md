# DL question-bank audit

110 scored questions worth 159 marks. 53 have official answer keys. The remaining 57 use secondary sources and worked checks. Missing years — none. No unresolved answer keys in the scored set.

The scope follows [Section 2 of the 2027 CS syllabus](https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf). Candidate lists came from [PracticePaper Digital Logic](https://practicepaper.in/gate-cse/digital-logic). The [official archive](https://gate2026.iitg.ac.in/download.html) and [2026 papers](https://gate2026.iitg.ac.in/QPs-answer-keys.html) supply the linked master keys. A verified answer here means it was checked against a key or independently worked from a question corroborated by another source. This is not a certification of exact transcription or an exhaustive census of all papers.

## Coverage

| Year | Scored | CS papers and question numbers | Official keys | Secondary only |
|---|---:|---|---:|---:|
| 2010 | 5 | CS · 6, 8, 9, 31, 32 | 0 | 5 |
| 2011 | 5 | CS · 13, 14, 15, 50, 51 | 0 | 5 |
| 2012 | 3 | CS · 6, 7, 30 | 0 | 3 |
| 2013 | 3 | CS · 4, 5, 21 | 0 | 3 |
| 2014 | 11 | CS-1 · 7, 8, 45<br>CS-2 · 6, 7, 8, 45<br>CS-3 · 7, 8, 45, 55 | 0 | 11 |
| 2015 | 10 | CS-1 · 20, 37, 39<br>CS-2 · 7, 37, 48<br>CS-3 · 2, 35, 43, 44 | 0 | 10 |
| 2016 | 7 | CS-1 · 6, 7, 8, 30<br>CS-2 · 7, 8, 9 | 0 | 7 |
| 2017 | 9 | CS-1 · 7, 9, 21, 33<br>CS-2 · 1, 12, 27, 28, 42 | 0 | 9 |
| 2018 | 4 | CS · 4, 22, 33, 49 | 0 | 4 |
| 2019 | 5 | CS · 4, 6, 8, 30, 50 | 5 | 0 |
| 2020 | 4 | CS · 19, 20, 28, 29 | 4 | 0 |
| 2021 | 9 | CS-1 · 6, 24, 28, 42<br>CS-2 · 4, 5, 18, 44, 52 | 9 | 0 |
| 2022 | 2 | CS · 18, 41 | 2 | 0 |
| 2023 | 5 | CS · 21, 32, 43, 44, 45 | 5 | 0 |
| 2024 | 8 | CS-1 · 13, 28, 47, 64<br>CS-2 · 14, 30, 49, 50 | 8 | 0 |
| 2025 | 10 | CS-1 · 24, 25, 42, 60<br>CS-2 · 31, 32, 34, 43, 49, 50 | 10 | 0 |
| 2026 | 10 | CS-1 · 21, 22, 36, 37, 48<br>CS-2 · 16, 28, 34, 40, 59 | 10 | 0 |

## Syllabus mapping

| Chapter | Scored | MCQ | MSQ | NAT |
|---|---:|---:|---:|---:|
| Boolean Algebra | 17 | 12 | 5 | 0 |
| Logic Minimization | 15 | 7 | 3 | 5 |
| Combinational Logic | 11 | 6 | 3 | 2 |
| Multiplexers & Decoders | 12 | 8 | 0 | 4 |
| Latches & Flip-Flops | 4 | 4 | 0 | 0 |
| Counters & State Machines | 14 | 9 | 0 | 5 |
| Number Representation | 16 | 6 | 3 | 7 |
| Binary Arithmetic | 9 | 5 | 2 | 2 |
| Floating Point | 12 | 9 | 1 | 2 |

## Source limitations and decisions

- 2010–2018 official key coverage is missing here. The linked GATE Overflow records corroborate PracticePaper questions. 2015 page titles use a different order from legacy URLs. Both identifiers are retained below. Original 2015 numbering is unconfirmed against a master paper.
- All 27 CS papers are represented. For 2019–2021 the numbers refer to the CS section. For 2022–2026 the 35 local excerpts use master numbering. Circuit diagrams are available offline. External references require a connection.
- The bank includes logic minimization, circuits, representation and arithmetic. Tabular minimization is covered by the notes and an example even where no dedicated Quine–McCluskey question was identified. CPU datapaths and memory interfacing remain in COA.
- For 2025 CS-1 Q60 the official interval is 7–8. The solution shows the seven intermediate states and the full cycle of eight. For 2016 CS-1 Q8 the secondary range of 3–4 reflects whether output decoding is allowed.
- For 2015 CS-1 Q20 (legacy Q11), scoring uses D for a right shift. The [direction ambiguity](https://gate.nlplug.com/q/CS-2015-S1-Q21/) is explained because a left shift produces A. For CS-2 Q48 (legacy Q55), the [published answer](https://gateforumonline.com/wp-content/uploads/2021/09/CS-Gate-2015-Set-2.pdf#page=20) of 19.2 microseconds charges a full delay at every stage. The solution also derives 12 microseconds for concurrent propagate generation.
- In 2015 CS-1 Q37 option C follows GATE Overflow to correct a duplicated option B in the transcription. The two 2015 numbering systems are shown in the ledger. For 2024 CS-1 Q64 the four mux inputs follow the master paper. Spacing, notation and obvious transcription errors have been normalized. No other unresolved candidates were recorded.

## Question ledger

| Paper | Chapter | Topic | Answer | Evidence |
|---|---|---|---|---|
| 2010 CS Q6 | Boolean Algebra | Expanding minterms | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=34) [GATE Overflow](https://gateoverflow.in/2177/gate2010-6)   |
| 2010 CS Q8 | Binary Arithmetic | Signed shift | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=34) [GATE Overflow](https://gateoverflow.in/2179/gate2010-8)   |
| 2010 CS Q9 | Multiplexers & Decoders | Mux parity | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=34) [GATE Overflow](https://gateoverflow.in/2182/gate2010-9)   |
| 2010 CS Q31 | Combinational Logic | NOR network | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=34) [GATE Overflow](https://gateoverflow.in/2205/gate2010-31)   |
| 2010 CS Q32 | Counters & State Machines | Ripple transitions | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=34) [GATE Overflow](https://gateoverflow.in/2206/gate2010-32)   |
| 2011 CS Q13 | Combinational Logic | Gate equivalence | D | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=33) [GATE Overflow](https://gateoverflow.in/2115/gate2011-13)   |
| 2011 CS Q14 | Logic Minimization | Product simplification | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=33) [GATE Overflow](https://gateoverflow.in/2116/gate2011-14)   |
| 2011 CS Q15 | Counters & State Machines | Modulus and storage | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=33) [GATE Overflow](https://gateoverflow.in/2117/gate2011-15)   |
| 2011 CS Q50 | Latches & Flip-Flops | D inputs at an edge | D | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=33) [GATE Overflow](https://gateoverflow.in/2157/gate2011-50)   |
| 2011 CS Q51 | Counters & State Machines | Counter period | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=33) [GATE Overflow](https://gateoverflow.in/43318/gate2011-51)   |
| 2012 CS Q6 | Boolean Algebra | Reading a truth table | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=31) [GATE Overflow](https://gateoverflow.in/38/gate2012-6)   |
| 2012 CS Q7 | Floating Point | Stored versus actual exponent | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=31) [GATE Overflow](https://gateoverflow.in/39/gate2012-7)   |
| 2012 CS Q30 | Logic Minimization | K-map with don’t-cares | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=31) [GATE Overflow](https://gateoverflow.in/1615/gate2012-30)   |
| 2013 CS Q4 | Number Representation | Two’s complement minimum | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=31) [GATE Overflow](https://gateoverflow.in/1413/gate2013-4)   |
| 2013 CS Q5 | Multiplexers & Decoders | Priority encoder | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=30) [GATE Overflow](https://gateoverflow.in/1414/gate2013-5)   |
| 2013 CS Q21 | Boolean Algebra | XNOR equivalences | D | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=30) [GATE Overflow](https://gateoverflow.in/1532/gate2013-21)   |
| 2014 CS-1 Q7 | Logic Minimization | Absorption | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=28) [GATE Overflow](https://gateoverflow.in/1764/gate2014-1-7)   |
| 2014 CS-1 Q8 | Number Representation | Fractional radix | 5 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=28) [GATE Overflow](https://gateoverflow.in/1766/gate2014-1-8)   |
| 2014 CS-1 Q45 | Multiplexers & Decoders | Minimizing a mux output | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=28) [GATE Overflow](https://gateoverflow.in/1923/gate2014-1-45)   |
| 2014 CS-2 Q6 | Boolean Algebra | Self-dual functions | D | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=28) [GATE Overflow](https://gateoverflow.in/1958/gate2014-2-6)   |
| 2014 CS-2 Q7 | Multiplexers & Decoders | Decoder-driven sequence | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=27) [GATE Overflow](https://gateoverflow.in/1959/gate2014-2-7)   |
| 2014 CS-2 Q8 | Number Representation | Radix constraints | 3 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=27) [GATE Overflow](https://gateoverflow.in/1961/gate2014-2-8)   |
| 2014 CS-2 Q45 | Floating Point | Decimal to binary32 | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=27) [GATE Overflow](https://gateoverflow.in/2011/gate2014-2-45)   |
| 2014 CS-3 Q7 | Logic Minimization | Optional cells | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=27) [GATE Overflow](https://gateoverflow.in/2041/gate2014-3-7)   |
| 2014 CS-3 Q8 | Multiplexers & Decoders | Conditional selection | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=27) [GATE Overflow](https://gateoverflow.in/2042/gate2014-3-8)   |
| 2014 CS-3 Q45 | Counters & State Machines | JK state sequence | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=26) [GATE Overflow](https://gateoverflow.in/2079/gate2014-3-45)   |
| 2014 CS-3 Q55 | Boolean Algebra | XOR cancellation | D | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=26) [GATE Overflow](https://gateoverflow.in/2090/gate2014-3-55)   |
| 2015 CS-1 Q20 (legacy Q11) | Counters & State Machines | Johnson shift direction | D | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=25) [GATE Overflow](https://gateoverflow.in/8219/gate2015-1-11)   |
| 2015 CS-1 Q37 (legacy Q43) | Latches & Flip-Flops | Simultaneous edge updates | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=24) [GATE Overflow](https://gateoverflow.in/8287/gate2015-1-43)   |
| 2015 CS-1 Q39 (legacy Q33) | Combinational Logic | Functional completeness | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=24) [GATE Overflow](https://gateoverflow.in/8294/gate2015-1-33)   |
| 2015 CS-2 Q7 (legacy Q7) | Counters & State Machines | Repeated output states | 3 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=24) [GATE Overflow](https://gateoverflow.in/8054/gate2015-2-7)   |
| 2015 CS-2 Q37 (legacy Q45) | Logic Minimization | Algebraic reduction | 1 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=24) [GATE Overflow](https://gateoverflow.in/8162/gate2015-2-45)   |
| 2015 CS-2 Q48 (legacy Q55) | Combinational Logic | Ripple carry delay | 19.2 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=24) [GATE Overflow](https://gateoverflow.in/8250/gate2015-2-55)   |
| 2015 CS-3 Q2 (legacy Q6) | Combinational Logic | NAND properties | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=23) [GATE Overflow](https://gateoverflow.in/8393/gate2015-3-6)   |
| 2015 CS-3 Q35 (legacy Q49) | Number Representation | Unknown base | 5 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=23) [GATE Overflow](https://gateoverflow.in/8494/gate2015-3-49)   |
| 2015 CS-3 Q43 (legacy Q52) | Logic Minimization | Enumerating prime implicants | 3 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=23) [GATE Overflow](https://gateoverflow.in/8503/gate2015-3-52)   |
| 2015 CS-3 Q44 (legacy Q30) | Boolean Algebra | Canonical forms | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=23) [GATE Overflow](https://gateoverflow.in/8504/gate2015-3-30)   |
| 2016 CS-1 Q6 | Boolean Algebra | Identifying a binary operator | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=21) [GATE Overflow](https://gateoverflow.in/39629/gate2016-1-6)   |
| 2016 CS-1 Q7 | Number Representation | Two’s complement decoding | -11 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=20) [GATE Overflow](https://gateoverflow.in/39649/gate2016-1-7)   |
| 2016 CS-1 Q8 | Counters & State Machines | State encoding | 3–4 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=20) [GATE Overflow](https://gateoverflow.in/39670/gate2016-1-8)   |
| 2016 CS-1 Q30 | Multiplexers & Decoders | Cascaded mux algebra | D | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=20) [GATE Overflow](https://gateoverflow.in/39722/gate2016-1-30)   |
| 2016 CS-2 Q7 | Binary Arithmetic | Carry propagation | -1 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=20) [GATE Overflow](https://gateoverflow.in/39575/gate2016-2-7)   |
| 2016 CS-2 Q8 | Boolean Algebra | Even parity | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=20) [GATE Overflow](https://gateoverflow.in/39540/gate2016-2-8)   |
| 2016 CS-2 Q9 | Number Representation | Duplicate zero | 1 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=19) [GATE Overflow](https://gateoverflow.in/39546/gate2016-2-9)   |
| 2017 CS-1 Q7 | Number Representation | Fixed-point limits | D | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=17) [GATE Overflow](https://gateoverflow.in/118287/gate2017-1-7)   |
| 2017 CS-1 Q9 | Binary Arithmetic | Signed addition | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=17) [GATE Overflow](https://gateoverflow.in/118289/gate2017-1-9)   |
| 2017 CS-1 Q21 | Logic Minimization | Grouping optional cells | 1 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=17) [GATE Overflow](https://gateoverflow.in/118301/gate2017-1-21)   |
| 2017 CS-1 Q33 | Latches & Flip-Flops | Mixed flip-flops | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=16) [GATE Overflow](https://gateoverflow.in/118315/gate2017-1-33)   |
| 2017 CS-2 Q1 | Number Representation | Hexadecimal to octal | D | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=16) [GATE Overflow](https://gateoverflow.in/118337/gate2017-2-1)   |
| 2017 CS-2 Q12 | Floating Point | Estimating binary32 | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=16) [GATE Overflow](https://gateoverflow.in/118434/gate2017-2-12)   |
| 2017 CS-2 Q27 | Boolean Algebra | Counterexample by absorption | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=16) [GATE Overflow](https://gateoverflow.in/118494/gate2017-2-27)   |
| 2017 CS-2 Q28 | Logic Minimization | Minimum POS | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=16) [GATE Overflow](https://gateoverflow.in/118370/gate2017-2-28)   |
| 2017 CS-2 Q42 | Counters & State Machines | Counter excitation | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=15) [GATE Overflow](https://gateoverflow.in/118557/gate2017-2-42)   |
| 2018 CS Q4 | Boolean Algebra | XOR and XNOR | D | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=14) [GATE Overflow](https://gateoverflow.in/204078/gate2018-4)   |
| 2018 CS Q22 | Counters & State Machines | Self-loops | 2 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=14) [GATE Overflow](https://gateoverflow.in/204096/gate2018-22)   |
| 2018 CS Q33 | Number Representation | Fixed-point precision | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=14) [GATE Overflow](https://gateoverflow.in/204107/gate2018-33)   |
| 2018 CS Q49 | Logic Minimization | Essential prime implicants | 3 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=14) [GATE Overflow](https://gateoverflow.in/204124/gate2018-49)   |
| 2019 CS Q4 | Number Representation | Encoding a negative integer | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=12) [GATE Overflow](https://gateoverflow.in/302844/gate2019-cs-4) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2019 CS Q6 | Boolean Algebra | Testing identities | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=12) [GATE Overflow](https://gateoverflow.in/302842/gate2019-cs-6) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2019 CS Q8 | Binary Arithmetic | Difference width | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=12) [GATE Overflow](https://gateoverflow.in/302840/gate2019-cs-8) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2019 CS Q30 | Combinational Logic | XOR of on-sets | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=12) [GATE Overflow](https://gateoverflow.in/302818/gate2019-cs-30) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2019 CS Q50 | Combinational Logic | NOR implementation | 3 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=12) [GATE Overflow](https://gateoverflow.in/302798/gate2019-cs-50) [Key](https://gate2026.iitg.ac.in/doc/download/2019/cs_2019.pdf)  |
| 2020 CS Q19 | Multiplexers & Decoders | Select lines | 5 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=11) [GATE Overflow](https://gateoverflow.in/333212/gate2020-cs-19) [Key](https://gate2026.iitg.ac.in/doc/download/2020/cs_2020.pdf)  |
| 2020 CS Q20 | Multiplexers & Decoders | One-hot decoder | 1034 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=11) [GATE Overflow](https://gateoverflow.in/333211/gate2020-cs-20) [Key](https://gate2026.iitg.ac.in/doc/download/2020/cs_2020.pdf)  |
| 2020 CS Q28 | Combinational Logic | Reading a circuit | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=11) [GATE Overflow](https://gateoverflow.in/333203/gate2020-cs-28) [Key](https://gate2026.iitg.ac.in/doc/download/2020/cs_2020.pdf)  |
| 2020 CS Q29 | Floating Point | Floating division | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=11) [GATE Overflow](https://gateoverflow.in/333202/gate2020-cs-29) [Key](https://gate2026.iitg.ac.in/doc/download/2020/cs_2020.pdf)  |
| 2021 CS-1 Q6 | Number Representation | Radix conversion | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=9) [GATE Overflow](https://gateoverflow.in/357446/gate-cse-2021-set-1-question-6) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-1 Q24 | Floating Point | Signed significand | -7.75 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=9) [GATE Overflow](https://gateoverflow.in/357427/gate-cse-2021-set-1-question-24) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-1 Q28 | Counters & State Machines | T counter trace | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=9) [GATE Overflow](https://gateoverflow.in/357423/gate-cse-2021-set-1-question-28) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-1 Q42 | Boolean Algebra | Complementing a product | BCD | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=9) [GATE Overflow](https://gateoverflow.in/357409/gate-cse-2021-set-1-question-42) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-2 Q4 | Floating Point | Smallest normal | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=8) [GATE Overflow](https://gateoverflow.in/357536/gate-cse-2021-set-2-question-4) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-2 Q5 | Multiplexers & Decoders | Mux implementation | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=8) [GATE Overflow](https://gateoverflow.in/357535/gate-cse-2021-set-2-question-5) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-2 Q18 | Number Representation | Binary fractions | 3 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=8) [GATE Overflow](https://gateoverflow.in/357522/gate-cse-2021-set-2-question-18) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-2 Q44 | Number Representation | Byte ordering | AD | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=8) [GATE Overflow](https://gateoverflow.in/357496/gate-cse-2021-set-2-question-44) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2021 CS-2 Q52 | Logic Minimization | Literal count | 6 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=8) [GATE Overflow](https://gateoverflow.in/357485/gate-cse-2021-set-2-question-52) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2021/cs_merged_2021.pdf)  |
| 2022 CS Q18 | Binary Arithmetic | Two’s complement addition | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=7) [Paper](https://gate2026.iitg.ac.in/doc/download/2022/cs_2022.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/cs_2022.pdf) [Excerpt](public/questions/dl34.png) |
| 2022 CS Q41 | Floating Point | Binary32 comparisons | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=7) [Paper](https://gate2026.iitg.ac.in/doc/download/2022/cs_2022.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2022/cs_2022.pdf) [Excerpt](public/questions/dl33.png) |
| 2023 CS Q21 | Latches & Flip-Flops | Feedback latch | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=7) [Paper](https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf) [Excerpt](public/questions/dl32.png) |
| 2023 CS Q32 | Number Representation | Changing base | 110 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=7) [Paper](https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf) [Excerpt](public/questions/dl31.png) |
| 2023 CS Q43 | Counters & State Machines | Reachable states | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=7) [Paper](https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf) [Excerpt](public/questions/dl30.png) |
| 2023 CS Q44 | Multiplexers & Decoders | Truth table programming | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=6) [Paper](https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf) [Excerpt](public/questions/dl29.png) |
| 2023 CS Q45 | Floating Point | Scaling by powers of two | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=6) [Paper](https://gate2026.iitg.ac.in/doc/download/2023/cs_2023.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/Answer_keys2023/CS_ANS_GATE2023.pdf) [Excerpt](public/questions/dl28.png) |
| 2024 CS-1 Q13 | Binary Arithmetic | Range checking | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=6) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS124S5.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS1FinalAnswerKey.pdf) [Excerpt](public/questions/dl27.png) |
| 2024 CS-1 Q28 | Combinational Logic | Propagation glitch | AC | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=6) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS124S5.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS1FinalAnswerKey.pdf) [Excerpt](public/questions/dl26.png) |
| 2024 CS-1 Q47 | Logic Minimization | Majority cover | AB | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=6) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS124S5.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS1FinalAnswerKey.pdf) [Excerpt](public/questions/dl25.png) |
| 2024 CS-1 Q64 | Multiplexers & Decoders | Cascaded selectors | 4 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=5) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS124S5.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS1FinalAnswerKey.pdf) [Excerpt](public/questions/dl24.png) |
| 2024 CS-2 Q14 | Floating Point | Largest finite value | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=5) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS224S6.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf) [Excerpt](public/questions/dl23.png) |
| 2024 CS-2 Q30 | Boolean Algebra | Boolean laws | BC | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=5) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS224S6.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf) [Excerpt](public/questions/dl22.png) |
| 2024 CS-2 Q49 | Number Representation | Radix conversion | ABD | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=5) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS224S6.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf) [Excerpt](public/questions/dl21.png) |
| 2024 CS-2 Q50 | Combinational Logic | Combining truth sets | CD | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=5) [Paper](https://gate2026.iitg.ac.in/doc/download/2024/CS224S6.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2024/CS2FinalAnswerKey.pdf) [Excerpt](public/questions/dl20.png) |
| 2025 CS-1 Q24 | Boolean Algebra | Majority function | BD | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS12025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf) [Excerpt](public/questions/dl19.png) |
| 2025 CS-1 Q25 | Number Representation | Sign extension | BD | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS12025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf) [Excerpt](public/questions/dl18.png) |
| 2025 CS-1 Q42 | Logic Minimization | Essential groups | A | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS12025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf) [Excerpt](public/questions/dl17.png) |
| 2025 CS-1 Q60 | Counters & State Machines | Johnson counter | 7–8 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS12025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS1_Keys.pdf) [Excerpt](public/questions/dl16.png) |
| 2025 CS-2 Q31 | Combinational Logic | Logic gate reduction | ABC | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=4) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf) [Excerpt](public/questions/dl15.png) |
| 2025 CS-2 Q32 | Binary Arithmetic | Booth recoding | 13 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=3) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf) [Excerpt](public/questions/dl14.png) |
| 2025 CS-2 Q34 | Counters & State Machines | Frequency division | 250 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=3) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf) [Excerpt](public/questions/dl13.png) |
| 2025 CS-2 Q43 | Logic Minimization | Wraparound adjacency | AD | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=3) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf) [Excerpt](public/questions/dl12.png) |
| 2025 CS-2 Q49 | Floating Point | Register values | ABC | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=3) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf) [Excerpt](public/questions/dl11.png) |
| 2025 CS-2 Q50 | Boolean Algebra | Consensus and duality | BCD | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=3) [Paper](https://gate2026.iitg.ac.in/doc/download/2025/CS22025.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2025_Key/CS2_Keys.pdf) [Excerpt](public/questions/dl10.png) |
| 2026 CS-1 Q21 | Boolean Algebra | XOR identities | AC | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf) [Excerpt](public/questions/dl9.png) |
| 2026 CS-1 Q22 | Binary Arithmetic | Sign-magnitude overflow | BC | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf) [Excerpt](public/questions/dl8.png) |
| 2026 CS-1 Q36 | Floating Point | Exponent alignment | C | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf) [Excerpt](public/questions/dl7.png) |
| 2026 CS-1 Q37 | Counters & State Machines | Saturating counter | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf) [Excerpt](public/questions/dl6.png) |
| 2026 CS-1 Q48 | Logic Minimization | Alternative minimum covers | BD | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=2) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS1.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS1_Keys.pdf) [Excerpt](public/questions/dl5.png) |
| 2026 CS-2 Q16 | Boolean Algebra | Complement law | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf) [Excerpt](public/questions/dl4.png) |
| 2026 CS-2 Q28 | Binary Arithmetic | Signed overflow | BD | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf) [Excerpt](public/questions/dl3.png) |
| 2026 CS-2 Q34 | Floating Point | Decoding binary32 | -60.25 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf) [Excerpt](public/questions/dl2.png) |
| 2026 CS-2 Q40 | Logic Minimization | Eight-cell group | B | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf) [Excerpt](public/questions/dl1.png) |
| 2026 CS-2 Q59 | Multiplexers & Decoders | Decoder into multiplexer | 6 | [PracticePaper](https://practicepaper.in/gate-cse/digital-logic?page_no=1) [Paper](https://gate2026.iitg.ac.in/doc/download/2026/QPs/CS2.pdf) [Key](https://gate2026.iitg.ac.in/doc/download/2026/Keys/CS2_Keys.pdf) [Excerpt](public/questions/dl0.png) |
