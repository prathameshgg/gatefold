import data from "./ga.json";
import type { Question } from "../model";

export const ga = {
  id: "ga",
  name: "GA",
  full: "General Aptitude",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/GA_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Grammar & Usage",
      desc: "Agreement, tense, articles and connectors",
      rule: "Find the head of each subject, then place its action on a timeline. Read the whole sentence again after inserting the option.",
      formula:
        "Subject → finite verb · time cue → tense · relationship → connector",
      rows: [
        [
          "Agreement",
          "Ignore intervening phrases. Each of the players takes a turn. Two subjects joined by and usually take a plural verb.",
        ],
        [
          "Tense",
          "Use simple past for a finished event with a past date. Past perfect places an earlier action before another past event.",
        ],
        [
          "Articles",
          "A and an depend on sound. Compare a university with an hour. The signals an identifiable referent.",
        ],
        [
          "Modifiers",
          "Adjectives describe nouns. Adverbs modify actions, adjectives or other adverbs. A linking verb can take an adjective, as in feels cold.",
        ],
        [
          "Prepositions",
          "Learn the entire phrase, such as interested in or responsible for. Use since for a starting point and for for a duration.",
        ],
        [
          "Conjunctions",
          "Keep either…or and both…and parallel. Although introduces a concession, whereas because introduces a reason.",
        ],
      ],
      example:
        "The list of changes ___ already been sent. The subject is list, so choose has. Changes belongs to the prepositional phrase.",
    },
    {
      name: "Vocabulary & Idioms",
      desc: "Context, word families and fixed expressions",
      rule: "Predict the missing meaning in plain language before reading the choices. Substitute each plausible answer to check its tone and grammar.",
      formula: "Meaning in context = sense + grammatical role + tone",
      rows: [
        [
          "Contrast",
          "Signals such as yet and despite often reverse the expectation created by the first clause.",
        ],
        [
          "Restatement",
          "A definition, example or phrase following a dash may express the missing idea in different words.",
        ],
        [
          "Multiple senses",
          "A fine can be a penalty. Fine can also describe quality or texture. Identify the part of speech first.",
        ],
        [
          "Idioms",
          "Read the phrase as a unit. To take something with a pinch of salt means to treat it with some doubt.",
        ],
        [
          "Collocation",
          "Common combinations include make a decision, pay attention and draw a conclusion. A near synonym may sound unnatural here.",
        ],
        [
          "Word formation",
          "Prefixes can reverse or qualify a meaning. Suffixes often signal a noun, adjective or adverb. Verify the result in context.",
        ],
      ],
      example:
        "Despite the applause, the critic remained ___. The contrast suggests doubt. Sceptical fits better than enthusiastic.",
    },
    {
      name: "Reading & Sequencing",
      desc: "Inference, author stance and narrative order",
      rule: "Summarise the claim in one sentence. Test each option against the passage and preserve the strength of its language.",
      formula:
        "Background → event → consequence · claim → evidence → qualification",
      rows: [
        [
          "Main idea",
          "Look for a statement that explains why the examples appear. A true detail can still be too narrow.",
        ],
        [
          "Inference",
          "Try to imagine the passage being true while the option is false. A viable counterexample defeats a necessary inference.",
        ],
        [
          "Scope",
          "Some permits all. May expresses possibility. Replacing these words with only, always or must needs stronger evidence.",
        ],
        [
          "Voice",
          "Label reported views separately from the narrator’s view. Words like regrettably reveal evaluation.",
        ],
        [
          "Reference",
          "A sentence beginning with this change usually needs a prior description of the change. Link pronouns to matching nouns.",
        ],
        [
          "Sequencing",
          "Build pairs from dates, cause and effect, or question and response. Then check that the opening introduces its subjects.",
        ],
      ],
      example:
        "A says “It soon closed.” B says “The library opened in May.” C says “Repairs allowed it to reopen.” B introduces the library, A closes it and C presupposes closure, giving B–A–C.",
    },
    {
      name: "Ratios, Percentages & Rates",
      desc: "Proportion, growth, mixtures, speed and work",
      rule: "Write the base quantity beside each percentage. Convert all rates to consistent units before adding them.",
      formula:
        "New value = old × (1 + r) · work = rate × time · distance = speed × time",
      rows: [
        [
          "Ratio",
          "For a split a ∶ b of total T, one part is T/(a+b). Multiply by the corresponding weight.",
        ],
        [
          "Percentage change",
          "Divide the difference by the original value. Moving from 20% to 25% is a gain of 5 percentage points or 25% relative.",
        ],
        [
          "Successive changes",
          "Multiply growth factors. Reversing a fall of fraction r requires a rise of r/(1−r).",
        ],
        [
          "Mixtures",
          "Add the actual amounts of solute, then divide by total volume. Equal percentages receive equal weight only for equal volumes.",
        ],
        [
          "Travel",
          "Average speed is total distance over total time. For equal distances at positive speeds u and v, use 2uv/(u+v).",
        ],
        [
          "Work",
          "A worker finishing in t days completes 1/t per day. Add independent rates and subtract losses such as leaks.",
        ],
      ],
      example:
        "A price falls 20% then rises 25%. Start with 100, reduce to 80 and add 20. The final price is unchanged because the second base is smaller.",
    },
    {
      name: "Algebra & Number Systems",
      desc: "Equations, powers, logarithms, series and estimation",
      rule: "Record sign, integer and domain constraints before simplifying. Check candidate values in the original relation.",
      formula:
        "aᵐaⁿ = aᵐ⁺ⁿ · logₐ(xy) = logₐ x + logₐ y · 1 + … + n = n(n+1)/2",
      rows: [
        [
          "Powers",
          "For a positive base, a⁻ⁿ = 1/aⁿ and a^(1/n) is the positive nth root. A common base of 1 cannot determine an exponent.",
        ],
        [
          "Logarithms",
          "Arguments must be positive. The base is positive and differs from 1. For a base between 0 and 1 the logarithm decreases.",
        ],
        [
          "Equations",
          "Factor before cancelling so zero factors remain possible. Squaring both sides can introduce extraneous solutions.",
        ],
        [
          "Arithmetic series",
          "With first term a and difference d, term n is a+(n−1)d. Multiply n by the average of the first and last terms for the sum.",
        ],
        [
          "Geometric series",
          "With ratio r, the first n terms sum to a(1−rⁿ)/(1−r) for r ≠ 1. For r = 1 the sum is na.",
        ],
        [
          "Estimation",
          "Bound positive products by rounding both factors down and then up. Use the units digit or remainder to reject impossible integer answers.",
        ],
      ],
      example:
        "If log₂(x−1) + log₂(x+1) = 3, then x > 1 and x²−1 = 8. The roots are ±3. Only 3 satisfies the domain.",
    },
    {
      name: "Geometry & Mensuration",
      desc: "Lengths, angles, areas and volumes",
      rule: "Sketch the figure and mark known equalities. Convert every length to one unit before squaring or cubing.",
      formula: "Triangle area = bh/2 · circle area = πr² · circumference = 2πr",
      rows: [
        [
          "Triangles",
          "Angles sum to 180°. Use perpendicular height for area. In a right triangle the squared hypotenuse equals the sum of squared legs.",
        ],
        [
          "Polygons",
          "Triangulating a convex n-gon from one vertex gives n−2 triangles and interior angle sum (n−2)180°.",
        ],
        [
          "Similarity",
          "A length factor k gives area factor k² and volume factor k³. Corresponding angles stay fixed.",
        ],
        [
          "Circles",
          "A sector with central angle θ degrees takes θ/360 of the whole disk area and the same fraction of the circumference as its arc.",
        ],
        [
          "Solids",
          "A prism or cylinder has volume base area times perpendicular height. A pyramid or cone takes one third of that volume.",
        ],
        [
          "Coordinates",
          "Distance is √(Δx²+Δy²). Average corresponding coordinates for a midpoint. Break irregular regions into rectangles and triangles.",
        ],
      ],
      example:
        "A cylinder doubles its radius and halves its height. Its volume multiplier is 2² × ½ = 2, so volume doubles.",
    },
    {
      name: "Counting, Statistics & Probability",
      desc: "Arrangements, averages, spread and random outcomes",
      rule: "Define one outcome and decide whether order matters. Use equally likely outcomes when computing probability by counting.",
      formula: "P(A∪B) = P(A)+P(B)−P(A∩B) · mean = sum/count",
      rows: [
        [
          "Counting",
          "Multiply choices across stages. Add counts of disjoint cases. For repeated letters divide n! by each multiplicity factorial.",
        ],
        [
          "Selection",
          "Ordered samples of r distinct objects from n give n!/(n−r)!. Divide by r! for unordered groups.",
        ],
        [
          "Centre",
          "Sort before finding the median. For even size average the middle pair. The mode has maximum frequency.",
        ],
        [
          "Spread",
          "Population variance is mean square minus squared mean. Adding a constant leaves it unchanged. Scaling by k multiplies it by k².",
        ],
        [
          "Conditioning",
          "Restrict to B when computing P(A given B) = P(A∩B)/P(B) for positive P(B). Independence gives P(A∩B) = P(A)P(B).",
        ],
        [
          "Complement",
          "For at least one success, subtract the chance of zero successes from 1. Multiply failure probabilities only for independent trials.",
        ],
      ],
      example:
        "Two balls are drawn without replacement from three red and two blue. Both blue has probability (2/5)(1/4) = 1/10. Hence at least one red has probability 9/10.",
    },
    {
      name: "Data Interpretation",
      desc: "Charts, tables, maps and plots",
      rule: "Read units, scale, legend and totals before comparing values. Estimate the expected order of magnitude before calculating.",
      formula:
        "Share = part/total · sector angle = share × 360° · combined rate = total output/total input",
      rows: [
        [
          "Bars",
          "Read values from the tick labels. A truncated axis exaggerates differences. In stacked bars subtract adjacent boundaries for a segment.",
        ],
        [
          "Pie charts",
          "Convert each sector to a fraction of its own total. A smaller angle in a larger pie can represent a larger quantity.",
        ],
        [
          "Tables",
          "Trace column and row headings together. Check whether totals already include a subgroup before adding it.",
        ],
        [
          "Line plots",
          "A slope measures change per horizontal unit. Account for unequal time intervals. A peak in value need not have the fastest growth.",
        ],
        [
          "3D plots",
          "Identify the two input axes and the height or colour scale. Hold one coordinate fixed to compare a slice.",
        ],
        [
          "Maps",
          "Use the scale to convert distances. For area use the square of the conversion factor. Follow route segments for road distance.",
        ],
      ],
      example:
        "A sector of 72° in a total of 500 represents 100. A 90° sector in a total of 320 represents 80. The smaller sector represents 20 more.",
    },
    {
      name: "Logic & Deduction",
      desc: "Implications, sets, constraints and induction",
      rule: "Translate each statement into a constraint. To reject a claim of necessity, construct one arrangement satisfying the premises and violating the claim.",
      formula: "P ⇒ Q is equivalent to ¬Q ⇒ ¬P · P only if Q means P ⇒ Q",
      rows: [
        [
          "Conditions",
          "P is sufficient for Q when P guarantees Q. Q is then necessary for P. Observing Q alone leaves P undecided.",
        ],
        [
          "Quantifiers",
          "The negation of all A are B is some A is outside B. A universal statement alone does not prove an A exists.",
        ],
        [
          "Sets",
          "Draw containment for all and disjoint regions for none. Place a witness for some. Avoid assuming two witnesses are the same.",
        ],
        [
          "Ordering",
          "Draw arrows from earlier to later. Keep immediate neighbours together as a block. Test each remaining slot against every clue.",
        ],
        [
          "Truth cases",
          "For exactly one true statement, assume each candidate true in turn and require all other statements to be false.",
        ],
        [
          "Induction",
          "An observed pattern supports a hypothesis. Test it on new cases and distinguish support from a deductive guarantee.",
        ],
      ],
      example:
        "Every editor reads. Some readers teach. An editor and a teacher can be different readers, so the premises do not force an editor to teach.",
    },
    {
      name: "Analogies & Patterns",
      desc: "Word relationships, sequences and numerical reasoning",
      rule: "Describe the relation in a short phrase with a direction. Apply that exact relation to every pair before selecting a match.",
      formula: "A relates to B as C relates to D · Δₙ = aₙ₊₁ − aₙ",
      rows: [
        [
          "Word pairs",
          "Distinguish tool and use, object and material, part and whole, degree, synonym and opposite. Check the order of the pair.",
        ],
        [
          "Letters",
          "Convert A through Z to 1 through 26. Try constant shifts, reverse positions summing to 27 or alternating shifts.",
        ],
        [
          "Differences",
          "Constant first differences indicate arithmetic growth. Constant second differences suggest a quadratic pattern.",
        ],
        [
          "Alternation",
          "Separate odd and even positions if neighbouring terms behave differently. Verify both sequences.",
        ],
        [
          "Number grids",
          "Test the same operation across complete rows and columns. Preserve operand order for subtraction and division.",
        ],
        [
          "Digits",
          "A two-digit number with digits a,b equals 10a+b. Reversal changes it by a multiple of 9. Check whether a leading zero is allowed.",
        ],
      ],
      example:
        "For 2, 5, 10, 17, the successive gaps are 3, 5, 7. Continuing odd gaps gives 17+9 = 26, also matching n²+1.",
    },
    {
      name: "Spatial Aptitude",
      desc: "Transformations, folding, cutting and assembly in 2D and 3D",
      rule: "Track one distinctive corner and the order of its neighbours. Reverse folds one at a time, reflecting each cut across the active crease.",
      formula:
        "90° counterclockwise about origin → (−y,x) · vertical mirror x = a → (2a−x,y)",
      rows: [
        [
          "Translation",
          "Add the same displacement to each point. Relative positions, size and orientation stay fixed.",
        ],
        [
          "Rotation",
          "A half-turn about the origin sends (x,y) to (−x,−y). For another centre subtract its coordinates, rotate and add them back.",
        ],
        [
          "Mirroring",
          "A single reflection reverses clockwise order. Points on the mirror remain fixed. A rotation preserves clockwise order.",
        ],
        [
          "Scaling",
          "Multiply distances from the centre by the scale factor. Compare ratios of edges when sizes differ.",
        ],
        [
          "Folding and cutting",
          "Unfold in reverse order. A hole on a crease coincides with its reflection. Count only layers reached by the cut.",
        ],
        [
          "Assembly",
          "Match complementary edges and total area when grouping pieces. In a cube net trace adjacent faces around a corner. Opposite faces cannot share an edge.",
        ],
      ],
      example:
        "Fold a square along both midlines. A hole through all four layers away from either crease gives four holes after unfolding, one in each quadrant.",
    },
  ],
};
