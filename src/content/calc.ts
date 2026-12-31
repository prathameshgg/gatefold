import data from "./calc.json";
import type { Question } from "../model";

export const calc = {
  id: "calc",
  name: "CALC",
  full: "Calculus",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Limits",
      desc: "One-sided limits, standard forms and growth rates",
      rule: "Check the domain and substitute first. If the result is indeterminate, transform the expression before evaluating it.",
      formula:
        "sin h / h → 1    ·    (eʰ − 1)/h → 1    ·    ln(1 + h)/h → 1    as h → 0",
      rows: [
        [
          "Direction",
          "A two-sided limit at an interior point requires matching left and right limits. For |x|/x they are −1 and 1. A square root may restrict the approach to one side.",
        ],
        [
          "Common zeros",
          "For 0/0, look for a shared factor. Cancelling is valid near the point even when the original expression is undefined there. With a difference of radicals, multiply by the conjugate.",
        ],
        [
          "Small angles",
          "Use radians. Near zero, sin h and tan h behave like h. The identity 1 − cos h = 2 sin²(h/2) gives (1 − cos h)/h² → 1/2. Retain higher terms if leading terms cancel.",
        ],
        [
          "L’Hôpital’s rule",
          "For a quotient of type 0/0 or ∞/∞, check differentiability nearby and a nonzero denominator derivative. If the ratio of derivatives has a limit, use it. Recheck the form before applying the rule again.",
        ],
        [
          "Variable powers",
          "For a positive base, write y = uᵛ and analyze ln y = v ln u. This handles 1^∞, 0⁰ and ∞⁰. Exponentiate the resulting limit. In particular (1 + a/n)ⁿ → eᵃ.",
        ],
        [
          "Large arguments",
          "For positive p and b > 1, ln x grows more slowly than xᵖ, which grows more slowly than bˣ. For a rational function divide both parts by the highest denominator power and track the leading coefficients.",
        ],
      ],
      example:
        "Evaluate (√(1 + 3h) − 1)/h as h → 0. Multiplying by the conjugate makes the numerator 3h. Cancel h and take the limit of 3/(√(1 + 3h) + 1) to get 3/2.",
    },
    {
      name: "Continuity",
      desc: "Piecewise functions, jumps and intermediate values",
      rule: "At a join, compare the two one-sided limits and the assigned value. Check endpoints using only points in the domain.",
      formula: "limₓ→ₐ⁻ f(x) = f(a) = limₓ→ₐ⁺ f(x)",
      rows: [
        [
          "Three checks",
          "The function must be defined at the point, the finite limit must exist and its value must equal the function value. A finite limit by itself leaves open a removable discontinuity.",
        ],
        [
          "Types of failure",
          "A hole can be repaired by changing one value. A jump has different finite one-sided limits. An infinite or oscillatory failure cannot be repaired by assigning a value at the join.",
        ],
        [
          "Piecewise parameters",
          "First remove terms with divergent limits when the other terms remain bounded. Then match the remaining finite values. For a step function count only boundaries where the output changes.",
        ],
        [
          "Intermediate value theorem",
          "A continuous function on [a,b] takes every value between its endpoint values. Opposite endpoint signs force a zero inside. Uniqueness needs additional information such as strict monotonicity.",
        ],
        [
          "Simple roots",
          "A polynomial keeps its sign between successive real roots. Crossing a root of odd multiplicity reverses the sign. Even multiplicity preserves it. A sign change alone does not count all roots.",
        ],
        [
          "2014 CS-1 Q47",
          "For continuous f with f(0) = f(2) = −1 and f(1) = 1, both f(y) − f(y + 1) and f(y) + f(2 − y) go from −2 to 2 as y runs from 0 to 1. Each has an interior zero. This proves both A and D in the archived single-choice question, so it is excluded from scoring.",
        ],
      ],
      example:
        "Let f(x) = (x² − 4)/(x − 2) away from 2 and f(2) = k. On both sides f(x) = x + 2. The common limit is 4, so exactly k = 4 makes f continuous.",
    },
    {
      name: "Differentiability",
      desc: "One-sided slopes, chain rule and higher derivatives",
      rule: "Differentiability implies continuity. At a piecewise join match values before comparing slopes.",
      formula: "f′(a) = limₕ→₀ [f(a + h) − f(a)]/h",
      rows: [
        [
          "First principles",
          "Compute the left and right difference quotients using the actual f(a). A finite common limit gives the derivative. The graph of |x| is continuous at zero but its slopes −1 and 1 differ.",
        ],
        [
          "Core derivatives",
          "Differentiate xⁿ to nxⁿ⁻¹, eˣ to eˣ, ln x to 1/x for x > 0, sin x to cos x and cos x to −sin x. Trigonometric formulas assume radians.",
        ],
        [
          "Products and quotients",
          "For uv use u′v + uv′. For u/v use (u′v − uv′)/v² where v ≠ 0. A second derivative of a product includes both cross terms, giving u″v + 2u′v′ + uv″.",
        ],
        [
          "Chain rule",
          "The derivative of f(g(x)) is f′(g(x))g′(x). In particular differentiating f(−x) gives −f′(−x). For a positive variable base and exponent, take logarithms before differentiating.",
        ],
        [
          "Branches",
          "For max(g,h), solve g = h and test which branch wins on each side. At a switch compare the two slopes. A tie with equal slopes need not form a corner.",
        ],
        [
          "Higher derivatives",
          "Continuity of f′ does not guarantee existence of f″. If the first derivative is piecewise linear, its branches can meet at a point but have different slopes there.",
        ],
      ],
      example:
        "Join ax + b for x < 2 to x² for x ≥ 2. Continuity requires 2a + b = 4. The right slope is 4, so a = 4 and b = −4. The second derivative changes from 0 to 2 at the join.",
    },
    {
      name: "Maxima & Minima",
      desc: "Monotonicity, turning points and endpoint tests",
      rule: "List stationary points, corners and included endpoints. Use derivative signs for local behavior and compare values for global extrema.",
      formula:
        "f′ changes + to − ⇒ local maximum    ·    − to + ⇒ local minimum",
      rows: [
        [
          "Monotonicity",
          "A positive derivative throughout an interval gives strict increase. An isolated zero derivative can occur in an increasing function, as for x³. A negative derivative on any open subinterval disproves increase everywhere.",
        ],
        [
          "Necessary condition",
          "At an interior local extremum where the derivative exists, it must vanish. Also check places where the derivative fails to exist. The minimum of |x| at zero illustrates why.",
        ],
        [
          "Sign chart",
          "Mark the zeros and undefined points of f′ and test each interval. A stationary point with the same derivative sign on both sides need not be an extremum.",
        ],
        [
          "Second derivative",
          "At a stationary point, positive f″ gives a local minimum and negative f″ gives a local maximum. If f″ = 0 the test is inconclusive. Compare x⁴ and x³ at zero.",
        ],
        [
          "Closed intervals",
          "A continuous function on a closed bounded interval attains a maximum and a minimum. Endpoints can be local extrema relative to the domain. Compare only nearby values that belong to the interval.",
        ],
        [
          "Optimization",
          "Use constraints to express the objective in one variable and write its feasible domain. If a boundary is excluded, check the limiting value separately. A supremum need not be attained.",
        ],
      ],
      example:
        "For f(x) = x³ − 3x on [−2,3], f′ = 3(x − 1)(x + 1). The interior maximum is at −1 and the interior minimum at 1. Values at −2, −1, 1 and 3 are −2, 2, −2 and 18. The global minimum occurs twice and the global maximum occurs at 3.",
    },
    {
      name: "Mean Value Theorem",
      desc: "Rolle’s theorem, secant slopes and derivative bounds",
      rule: "Check continuity on the closed interval and differentiability throughout its interior before using either theorem.",
      formula: "f(b) − f(a) = (b − a)f′(c)    for some a < c < b",
      rows: [
        [
          "Geometric meaning",
          "At some interior point the tangent has the same slope as the line through the two endpoints. The theorem guarantees existence and allows multiple such points.",
        ],
        [
          "Rolle’s theorem",
          "Equal endpoint values make the secant horizontal. Under the same smoothness assumptions there is a point with derivative zero. For a determinant, look for repeated rows at each endpoint.",
        ],
        [
          "Bounding change",
          "If m ≤ f′ ≤ M and a < b, multiply the bounds by b − a and add f(a) to bound f(b). For |f′| ≤ K, the absolute change is at most K times the interval length.",
        ],
        [
          "Nonzero slopes",
          "Two unequal function values produce a nonzero secant slope. Apply the theorem to that smaller interval to show that the derivative is nonzero somewhere, even when the original endpoints agree.",
        ],
        [
          "Counting roots",
          "Between consecutive distinct zeros of a differentiable function lies a zero of its derivative. If f′ never vanishes on an interval, f can have at most one zero there.",
        ],
        [
          "Failed hypothesis",
          "On [−1,1] the function |x| has equal endpoint values and is continuous. It has a corner at zero. Its existing slopes are ±1, so Rolle’s conclusion fails.",
        ],
      ],
      example:
        "For f(x) = x² on [1,5] the secant slope is (25 − 1)/4 = 6. Solve 2c = 6 to get c = 3. The point lies strictly between the endpoints, as required.",
    },
    {
      name: "Integration",
      desc: "Substitution, parts, symmetry and improper area",
      rule: "Inspect symmetry and bounds first. After substitution, change both limits or return to the original variable before evaluating.",
      formula: "∫ₐᵇ f(x) dx = F(b) − F(a)    ·    ∫u dv = uv − ∫v du",
      rows: [
        [
          "Fundamental theorem",
          "For continuous f and F′ = f, evaluate a definite integral by subtracting endpoint values of F. Differentiating an integral from a fixed point to g(x) gives f(g(x))g′(x).",
        ],
        [
          "Primitives",
          "Integrate xᵖ as xᵖ⁺¹/(p + 1) for p ≠ −1, and 1/x as ln|x| away from zero. The primitives of eˣ, sin x and cos x are eˣ, −cos x and sin x. Add a constant for indefinite integrals.",
        ],
        [
          "Substitution",
          "Look for a composite function multiplied by its inner derivative. With u = 1/x, du = −dx/x². Reversing the new limits cancels one minus sign. Keep a single integration variable throughout.",
        ],
        [
          "Integration by parts",
          "Choose u so differentiating simplifies it and dv so it integrates easily. For a polynomial times sine or cosine repeat until the polynomial disappears. Evaluate each boundary term.",
        ],
        [
          "Symmetry",
          "Over [−a,a] an integrable odd function gives zero and an even function gives twice the integral from 0 to a. On [a,b], substituting a + b − x preserves the integral. In repeated integrals hold the other variables fixed.",
        ],
        [
          "Improper integrals",
          "Split at every interior singularity and take independent one-sided limits. Near zero, x⁻ᵖ is integrable for p < 1. On [1,∞) it is integrable for p > 1. For geometric area integrate |f|, splitting at sign changes.",
        ],
      ],
      example:
        "For I = ∫₀¹ x/(1 + x²) dx set u = 1 + x². The bounds become 1 and 2 and x dx = du/2. Thus I = (ln 2 − ln 1)/2 = (ln 2)/2.",
    },
  ],
};
