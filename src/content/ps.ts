import data from "./ps.json";
import type { Question } from "../model";

export const ps = {
  id: "ps",
  name: "P&S",
  full: "Probability and Statistics",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Sample Spaces & Counting",
      desc: "Equiprobable outcomes, subsets and arrangements",
      rule: "Decide whether order matters and whether repetition is allowed. Count favorable and total outcomes using the same convention.",
      formula:
        "P(A) = |A| / |Ω| for equally likely outcomes    ·    C(n,k) = n! / [k!(n − k)!]",
      rows: [
        [
          "Sample space",
          "Label dice, draws or positions before counting. Two fair dice produce 36 equally likely ordered pairs. Their eleven possible sums have different probabilities.",
        ],
        [
          "With replacement",
          "Independent uniform choices from n objects give nᵏ ordered sequences of length k. Repeated objects are allowed. A random function from k labelled inputs to n outputs fits this model.",
        ],
        [
          "Without replacement",
          "Distinct ordered draws give n(n − 1)⋯(n − k + 1) outcomes. For an unordered sample divide by k!. A uniform random subset has C(n,k) possibilities.",
        ],
        [
          "Fixed composition",
          "For K marked objects among N, the probability of exactly r marked in a sample of k without replacement is C(K,r)C(N − K,k − r)/C(N,k). Check that both groups contain enough objects.",
        ],
        [
          "Inclusion and exclusion",
          "Count a union of three sets by adding individual counts, subtracting pair intersections and adding the triple intersection once. For none of the events use the complement.",
        ],
        [
          "Symmetry",
          "Pairing each outcome with an equally likely outcome of the opposite type proves probability 1/2 when the pairing has no fixed points. Check that the pairing is reversible.",
        ],
      ],
      example:
        "Choose three of eight servers uniformly, with two faulty. Exactly one faulty occurs in C(2,1)C(6,2) = 30 of C(8,3) = 56 samples. The probability is 15/28.",
    },
    {
      name: "Events & Independence",
      desc: "Unions, intersections, complements and repeated trials",
      rule: "Test independence by multiplying marginal probabilities. For disjoint events the intersection has probability zero.",
      formula: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B)    ·    P(Aᶜ) = 1 − P(A)",
      rows: [
        [
          "Four regions",
          "Start with the intersection. Subtract it from each marginal to obtain the two exclusive regions. Subtract the three occupied regions from one to find the probability of neither.",
        ],
        [
          "Feasible overlap",
          "The intersection lies between max(0, P(A) + P(B) − 1) and min(P(A), P(B)). These bounds follow because every region of the two-event table has nonnegative mass.",
        ],
        [
          "Independence",
          "A and B are independent exactly when P(A ∩ B) = P(A)P(B). Complementing either event preserves independence. Disjoint events of positive probability are dependent.",
        ],
        [
          "Multiple events",
          "Mutual independence requires the product rule for every subset of two or more events. For two fair bits, the events first bit is 1, second bit is 1 and bits differ are pairwise independent but cannot all occur.",
        ],
        [
          "At least one",
          "For independent events with probabilities pᵢ, the chance of no success is the product of the factors 1 − pᵢ. Subtract this from one. With dependent events use conditional factors.",
        ],
        [
          "Exactly one",
          "Partition by the identity of the sole success. For independent trials multiply that trial’s probability by the failure probabilities of all others, then add over the mutually exclusive choices.",
        ],
      ],
      example:
        "Independent links fail with probabilities 0.1 and 0.2. Both survive with probability 0.9 × 0.8 = 0.72. Exactly one fails with probability 0.1 × 0.8 + 0.9 × 0.2 = 0.26. Both fail with probability 0.02.",
    },
    {
      name: "Conditional Probability",
      desc: "Restricted outcomes, sequential draws and restarts",
      rule: "Treat the event after the conditioning bar as known. Restrict the sample space and renormalize its probability to one.",
      formula: "P(A | B) = P(A ∩ B)/P(B)    for P(B) > 0",
      rows: [
        [
          "Conditioning",
          "With equiprobable outcomes count A ∩ B and divide by the count of B. With unequal outcomes use probability masses. The denominator is the probability of the evidence.",
        ],
        [
          "Chain rule",
          "P(A ∩ B ∩ C) equals P(A)P(B | A)P(C | A ∩ B) when the conditionals exist. The order can be chosen to simplify the intermediate probabilities.",
        ],
        [
          "Sampling",
          "Without replacement update both the total and the relevant category after a draw. With reinforcement add the extra item as well as returning the original. Track the state before each draw.",
        ],
        [
          "Information",
          "At least one head and the first toss is heads impose different restrictions. The procedure that selects or reports an observation can change the conditional probability.",
        ],
        [
          "Complement",
          "P(Aᶜ | B) = 1 − P(A | B). Changing B to its complement changes the denominator. Probabilities conditioned on B and on Bᶜ generally do not sum to one.",
        ],
        [
          "Restart",
          "If one round succeeds with probability s, fails permanently with probability f and otherwise restarts independently, eventual success p solves p = s + (1 − s − f)p. Thus p = s/(s + f) when s + f > 0.",
        ],
      ],
      example:
        "Three distinct cards numbered 1 to 3 are drawn without replacement until two have been seen. Given that the first is odd, the possible pairs are (1,2), (1,3), (3,1), (3,2). Two have an even second card, so the conditional probability is 1/2.",
    },
    {
      name: "Total Probability & Bayes’ Theorem",
      desc: "Mixtures, reverse conditioning and noisy observations",
      rule: "Multiply each prior by the likelihood of the evidence. Divide the contribution of the desired cause by the sum of all contributions.",
      formula: "P(Hᵢ | E) = P(E | Hᵢ)P(Hᵢ) / Σⱼ P(E | Hⱼ)P(Hⱼ)",
      rows: [
        [
          "Partition",
          "Possible causes Hᵢ must be disjoint and exhaustive. Their probabilities sum to one. For a two-cause model use H and its complement.",
        ],
        [
          "Forward probability",
          "For each cause multiply its probability by the chance of the observation given that cause. Add these joint masses to obtain P(E). This is a weighted average of likelihoods.",
        ],
        [
          "Reverse probability",
          "Bayes’ theorem divides the target joint mass by P(E), which must be positive. A high P(E | H) can coexist with a low P(H | E) if H is rare.",
        ],
        [
          "Tables",
          "If rows are causes and columns are observations, check that each conditional row sums to one. Weight the requested column by the row priors before normalizing.",
        ],
        [
          "Repeated evidence",
          "When one coin is selected and tossed repeatedly, multiply the toss probabilities conditional on that coin. Average over the coins only after computing the full likelihood for each.",
        ],
        [
          "Noisy channels",
          "A received symbol can arise from a correct transmission or from a different symbol that was corrupted. Include every incoming path to that observation. A false positive rate is conditional on a negative source.",
        ],
      ],
      example:
        "A factory uses machine A for 80% of items and B for 20%. Their defect rates are 1% and 4%. Defective mass is 0.008 from each machine. Given a defect, the chance it came from B is 0.008/0.016 = 1/2.",
    },
    {
      name: "Random Variables & Expectation",
      desc: "Mass functions, CDFs, indicators and expected rewards",
      rule: "Write down the values a variable can take and how much probability each carries. For a count, try summing indicators.",
      formula: "F(x) = P(X ≤ x)    ·    E[g(X)] = Σₓ g(x)P(X = x)",
      rows: [
        [
          "Discrete mass",
          "A probability mass function assigns nonnegative values that sum to one. When different outcomes give the same value of X, add their masses before constructing the distribution.",
        ],
        [
          "Cumulative probability",
          "A CDF is nondecreasing and right-continuous. It approaches zero and one at the two extremes. The jump at x equals P(X = x). Subtract F(a) from F(b) to obtain P(a < X ≤ b).",
        ],
        [
          "Expectation",
          "For continuous X replace the sum by the integral of g(x)f(x). A nonlinear transformation generally requires averaging the transformed values. For example E[X²] differs from E[X]² by the variance.",
        ],
        [
          "Linearity",
          "E[aX + bY + c] = aE[X] + bE[Y] + c even under dependence, assuming finite expectations. Independence is sufficient for E[XY] = E[X]E[Y].",
        ],
        [
          "Indicator variables",
          "An indicator is one when its event occurs and zero otherwise. Its expectation equals the event probability. Add indicators for occupied slots, triangles or earned marks, even when their events overlap.",
        ],
        [
          "Condition first",
          "For a partition Hᵢ, average the conditional means E[X | Hᵢ] with weights P(Hᵢ). This helps when each branch has a simpler distribution or when the next state depends on the current one.",
        ],
      ],
      example:
        "Five independent keys are hashed uniformly into four slots. A particular slot stays empty with probability (3/4)⁵. Summing four indicators gives 4[1 − (3/4)⁵] ≈ 3.051 occupied slots on average.",
    },
    {
      name: "Descriptive Statistics & Variance",
      desc: "Mean, median, mode, standard deviation and covariance",
      rule: "Use ordered values for the median, frequencies for the mode and centered squared deviations for the variance.",
      formula:
        "Var(X) = E[X²] − E[X]²    ·    σ = √Var(X)    ·    σ(aX + b) = |a|σ(X)",
      rows: [
        [
          "Mean",
          "Divide the sum of observations by their count. For frequencies use Σfᵢxᵢ/Σfᵢ. Combine group means by weighting each by group size. A simple average of means assumes equal sizes.",
        ],
        [
          "Median",
          "Sort observations. Use the middle value for odd size or average the two middle values for even size. A distribution median m satisfies P(X ≤ m) ≥ 1/2 and P(X ≥ m) ≥ 1/2.",
        ],
        [
          "Mode",
          "The sample mode is a most frequent observation. Ties can give several modes. For a continuous density look for a location of maximum density, since each point has probability zero.",
        ],
        [
          "Spread",
          "For a full finite population average the squared deviations using n. The usual unbiased sample variance estimator uses n − 1 when estimating an unknown population variance. Standard deviation has the original units.",
        ],
        [
          "Transformations",
          "Adding a constant shifts the mean and median while leaving variance unchanged. Multiplication by a scales variance by a². For positive a, the ordering of observations and their frequency ranks are preserved.",
        ],
        [
          "Covariance",
          "Cov(X,Y) = E[XY] − E[X]E[Y]. The variance of X + Y is Var(X) + Var(Y) + 2Cov(X,Y). Independence implies zero covariance for finite second moments. Always |Cov(X,Y)| ≤ σₓσᵧ.",
        ],
      ],
      example:
        "The population 1, 2, 2, 7 has mean 3, median 2 and mode 2. Its variance is (4 + 1 + 1 + 16)/4 = 5. Replacing x by 3x + 4 changes the mean to 13 and the standard deviation to 3√5.",
    },
    {
      name: "Binomial & Poisson Distributions",
      desc: "Success counts, arrival rates and probability tails",
      rule: "Use binomial for a fixed number of independent trials with a common success probability. For a Poisson count match the mean to the requested interval.",
      formula: "P(B = k) = C(n,k)pᵏ(1 − p)ⁿ⁻ᵏ    ·    P(N = k) = e⁻λ λᵏ/k!",
      rows: [
        [
          "Bernoulli trial",
          "A zero-one variable with success chance p has mean p and variance p(1 − p). Its square equals itself. This is the n = 1 binomial case.",
        ],
        [
          "Binomial count",
          "The sum of n independent Bernoulli variables with the same p has mean np and variance np(1 − p). Choose the k success positions, then multiply the probabilities of all n outcomes.",
        ],
        [
          "Tails",
          "At least one success has probability 1 − (1 − p)ⁿ. Fewer than k successes includes 0 through k − 1. For a short tail start from the zero mass and add only the needed terms.",
        ],
        [
          "Poisson count",
          "For a homogeneous Poisson process of rate r over duration t, λ = rt. Both mean and variance are λ. Consequently E[N²] = λ² + λ and standard deviation is √λ.",
        ],
        [
          "Recursion",
          "Start with Poisson mass e⁻λ at zero. Multiply the mass at k by λ/(k + 1) to obtain the mass at k + 1. This avoids repeated evaluation of factorials.",
        ],
        [
          "Generating function",
          "For a nonnegative integer variable G(z) = E[z^X]. G′(1) gives its mean when finite. A binomial count has G(z) = (1 − p + pz)ⁿ. For large n and small p, Poisson with λ = np can approximate this count.",
        ],
      ],
      example:
        "A server receives Poisson arrivals at 6 per hour. In 10 minutes the mean is 1. The probability of at most one arrival is e⁻¹ + e⁻¹ = 2/e. Using λ = 6 here would describe a full hour.",
    },
    {
      name: "Continuous Variables & Uniform Distribution",
      desc: "Density, support, interval probabilities and random cuts",
      rule: "Normalize the density on its support. For a uniform draw divide favorable length by total length.",
      formula:
        "X ∼ U(a,b)    ·    E[X] = (a + b)/2    ·    Var(X) = (b − a)²/12",
      rows: [
        [
          "Density",
          "A density is nonnegative and integrates to one. Its height can exceed one. An interval probability is the area of the density over that interval intersected with the support.",
        ],
        [
          "CDF",
          "Integrate from the lower end of the support up to x. The CDF is zero below the support and one above it. For an absolutely continuous variable a single endpoint contributes zero mass.",
        ],
        [
          "Uniform model",
          "The density on (a,b) is 1/(b − a). The CDF inside is (x − a)/(b − a). The mean and median are the midpoint. Equal-length subintervals inside the support are equally probable.",
        ],
        [
          "Expected functions",
          "To find E[g(X)] integrate g(x)f(x) over the support. Split where the formula for g changes. A uniform variable on (0,1) has density one, which explains the absence of an extra factor.",
        ],
        [
          "Random cuts",
          "For cut U the two lengths are U and 1 − U. The shorter is min(U,1 − U). For the segment containing a fixed point c, use 1 − U when U < c and U when U > c.",
        ],
        [
          "Transforming events",
          "Solve inequalities in the original variable and intersect with its support. If two independent uniform draws form a point in a rectangle, a probability becomes a ratio of areas.",
        ],
      ],
      example:
        "For f(x) = cx on [0,2], normalization gives 2c = 1. Thus P(X > 1) is the integral of x/2 from 1 to 2, equal to 3/4. A length ratio would give 1/2 and would incorrectly assume a uniform density.",
    },
    {
      name: "Normal & Exponential Distributions",
      desc: "Gaussian symmetry, standardization and waiting times",
      rule: "Match the denominator in the normal exponent to 2σ². For exponential lifetimes distinguish the rate from the mean.",
      formula: "Z = (X − μ)/σ    ·    P(T > t) = e^(−λt)    ·    E[T] = 1/λ",
      rows: [
        [
          "Normal density",
          "For X ∼ N(μ,σ²), the exponent is −(x − μ)²/(2σ²) and the multiplier is 1/(σ√(2π)). The support is the whole real line. Mean, median and mode all equal μ.",
        ],
        [
          "Standardization",
          "Subtract the mean and divide by the positive standard deviation to obtain a standard normal. If Φ denotes its CDF, P(X ≤ x) = Φ((x − μ)/σ). Symmetry gives Φ(−z) = 1 − Φ(z).",
        ],
        [
          "Clipping",
          "Replacing a negative observation by zero moves all its mass to one point. For a centered normal, Y = max(X,0) has an atom of size 1/2 at zero. Y is no longer normally distributed.",
        ],
        [
          "Exponential density",
          "For rate λ > 0, f(t) = λe^(−λt) for t ≥ 0 and zero otherwise. The CDF for nonnegative t is 1 − e^(−λt). The mean and standard deviation both equal 1/λ. The median is ln(2)/λ.",
        ],
        [
          "Memorylessness",
          "For nonnegative s and t, P(T > s + t | T > s) = e^(−λt). Divide the two survival probabilities. An exponential component that has survived s has the original remaining-life distribution.",
        ],
        [
          "Counts and waits",
          "For a Poisson process of rate λ, waiting longer than t for the first arrival means observing zero arrivals by t. The Poisson zero-count probability e^(−λt) gives the exponential survival law.",
        ],
      ],
      example:
        "A normal density has exponent −(x − 4)²/50. Comparing with 2σ² gives σ = 5. Thus x = 9 is one standard deviation above the mean, and P(X > 9) = 1 − Φ(1).",
    },
  ],
};
