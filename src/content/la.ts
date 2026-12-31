import data from "./la.json";
import type { Question } from "../model";

export const la = {
  id: "la",
  name: "LA",
  full: "Linear Algebra",
  bank: data as Question[],
  syllabus:
    "https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf",
  chapters: [
    {
      name: "Matrices & Powers",
      desc: "Products, inverses, trace and repeated multiplication",
      rule: "Write dimensions beside each factor. Look for a low power that simplifies before computing large exponents.",
      formula: "(AB)ᵀ = BᵀAᵀ    ·    (AB)⁻¹ = B⁻¹A⁻¹    ·    tr(AB) = tr(BA)",
      rows: [
        [
          "Dimensions",
          "An m × n matrix maps n coordinates to m. For an n × p right factor, the product is m × p. Entry (i,j) is row i dotted with column j.",
        ],
        [
          "Basis vectors",
          "Aeⱼ selects column j, while eᵢᵀA selects row i. Left multiplication by a permutation matrix reorders rows. Right multiplication reorders columns.",
        ],
        [
          "Order",
          "Transpose and inversion reverse the factor order. The inverse rule assumes invertible square factors. Even when AB and BA both exist, they may have different dimensions.",
        ],
        [
          "Trace",
          "Sum the diagonal. Cyclically rotating compatible factors preserves trace because the same scalar products are summed. Arbitrary reordering can change the sum.",
        ],
        [
          "Powers",
          "If A² = cI then A²ᵏ = cᵏI and A²ᵏ⁺¹ = cᵏA. If A² = A every positive power equals A. If Aʳ = I reduce the exponent modulo r.",
        ],
        [
          "Graph matrices",
          "Entry (i,j) of Aᵏ counts length-k walks. For a simple undirected graph the diagonal of A² gives degrees and tr(A³)/6 counts triangles, each with three starting points and two orientations.",
        ],
      ],
      example:
        "Take rows (2,1) and (1,−2). The off-diagonal terms of A² cancel and both diagonal entries are 5. Hence A⁷ = 125A and tr(A⁷) = 125(2 − 2) = 0.",
    },
    {
      name: "Rank & Nullity",
      desc: "Pivots, independent columns and solution spaces",
      rule: "Count pivots after elimination. Subtract that count from the number of columns to find the dimension of the kernel.",
      formula: "rank A + nullity A = n    ·    rank(AB) ≤ min(rank A, rank B)",
      rows: [
        [
          "Independent columns",
          "A set is independent when only zero coefficients give the zero vector. A nonzero solution of Ax = 0 records a dependence among the columns of A.",
        ],
        [
          "Finding rank",
          "Count nonzero rows in echelon form. For a basis of the original column space take the original columns at the pivot indices. Row operations can change the column space.",
        ],
        [
          "Minor test",
          "A nonzero k × k minor gives rank at least k. Pair it with a dependence or factorization that forces rank at most k to prove equality.",
        ],
        [
          "Bounds",
          "For an m × n matrix, rank is at most min(m,n). The image of A + B lies in the sum of their images. Consequently rank(A + B) ≤ rank A + rank B.",
        ],
        [
          "Outer products",
          "For nonzero u and v, uvᵀ maps x to u(vᵀx). Its image is the line through u. Its kernel is the hyperplane perpendicular to v, so its rank is one.",
        ],
        [
          "Subspaces",
          "dim(U + V) = dim U + dim V − dim(U ∩ V). In ambient dimension d the intersection must have dimension at least max(0, dim U + dim V − d).",
        ],
      ],
      example:
        "A 3 × 5 matrix has two independent rows and its third is their sum. There are two pivots and three free variables. The kernel has dimension 3, even though there are only three equations.",
    },
    {
      name: "Determinants",
      desc: "Row operations, singularity and structured matrices",
      rule: "Before expanding, look for dependent rows or columns, triangular form, or a single swap relating two matrices.",
      formula: "det(cA) = cⁿ det A    ·    det(AB) = det A det B",
      rows: [
        [
          "Small matrices",
          "For rows (a,b) and (c,d) compute ad − bc. In a cofactor expansion the sign at (i,j) is (−1)ⁱ⁺ʲ. Choose a row or column with many zeros.",
        ],
        [
          "Row bookkeeping",
          "A swap reverses the sign. Scaling one row scales the determinant once. Adding a multiple of another row preserves it. All three rules also hold for columns.",
        ],
        [
          "Triangular form",
          "The determinant of an upper or lower triangular matrix is the product of its diagonal. Undo any sign changes or row scaling used to reach that form.",
        ],
        [
          "Invertibility",
          "For a square matrix, a nonzero determinant, full rank, trivial kernel and existence of an inverse are equivalent. Transposition preserves the determinant and inversion takes its reciprocal.",
        ],
        [
          "Vandermonde",
          "For successive rows (1,tᵢ,…,tᵢⁿ⁻¹) multiply tⱼ − tᵢ over every pair i < j. Repeated parameters create equal rows and force zero.",
        ],
        [
          "Common traps",
          "Determinants generally do not distribute over sums. With A = B = I₃, det(A + B) = 8 while det A + det B = 2. Scaling the full matrix scales each of its three rows.",
        ],
      ],
      example:
        "For rows (0,2,1), (3,1,4), (0,0,5), swap the first two rows. The triangular result has product 3 × 2 × 5 = 30. Undoing the swap gives −30.",
    },
    {
      name: "Linear Systems",
      desc: "Consistency, solution count and parameter cases",
      rule: "Reduce the augmented matrix. Check for contradictions before counting free variables.",
      formula:
        "Ax = b is consistent ⇔ rank A = rank[A | b]    ·    x = x₀ + v, Av = 0",
      rows: [
        [
          "Consistency",
          "A solution exists exactly when b lies in the span of the columns of A. A reduced row of zeros with a nonzero right side signals inconsistency.",
        ],
        [
          "Counting solutions",
          "For a consistent real system with n unknowns and rank r, there are n − r free parameters. Full column rank gives uniqueness. Otherwise there are infinitely many solutions.",
        ],
        [
          "Homogeneous case",
          "Ax = 0 always has x = 0. A nonzero solution exists precisely when rank is smaller than the column count. A square homogeneous system has this property when det A = 0.",
        ],
        [
          "Parameter cases",
          "For a square system solve det A = 0 first. All other parameter values give uniqueness. Substitute each exceptional value into both sides to distinguish dependent equations from contradictions.",
        ],
        [
          "Shape",
          "More equations than variables can still be consistent through redundant equations. More variables than equations guarantee free variables only after consistency is established.",
        ],
        [
          "Fast witnesses",
          "If b is the sum of columns then the all-ones vector solves Ax = b. Find any nonzero kernel vector v and add tv to that solution to obtain a whole line of solutions.",
        ],
      ],
      example:
        "For x + y = 2 and 2x + ky = 4, subtract twice the first equation to obtain (k − 2)y = 0. If k ≠ 2 the unique solution is (2,0). At k = 2 any (2 − t,t) works. Changing 4 to 5 makes that exceptional case inconsistent.",
    },
    {
      name: "Eigenvalues",
      desc: "Characteristic roots, trace, determinant and powers",
      rule: "Try the diagonal, row sums, trace and determinant before expanding the characteristic polynomial.",
      formula: "det(tI − A) = 0    ·    Σλᵢ = tr A    ·    ∏λᵢ = det A",
      rows: [
        [
          "Characteristic roots",
          "Av = λv with v nonzero means A − λI is singular. Count roots with algebraic multiplicity. A degree-n polynomial has n roots over the complex numbers when repetitions are counted.",
        ],
        [
          "Two by two",
          "The characteristic polynomial is t² − tr(A)t + det(A). If one root is known subtract it from the trace to find the other, even when the known root is zero.",
        ],
        [
          "Structure",
          "Triangular matrices have their diagonal entries as eigenvalues. Constant row sum s gives eigenvalue s on the all-ones vector. Separate diagonal blocks contribute their spectra independently.",
        ],
        [
          "Powers and shifts",
          "If Av = λv then p(A)v = p(λ)v. Thus Aᵏ has eigenvalues λᵏ, A + cI shifts by c and A⁻¹ takes reciprocals when it exists.",
        ],
        [
          "Real coefficients",
          "For a real matrix a nonreal root a + bi forces the conjugate a − bi with the same multiplicity. The product of this pair is a² + b².",
        ],
        [
          "Sign tests",
          "For a real spectrum, a negative determinant implies an odd number of negative eigenvalues. A positive trace alone allows negative eigenvalues. A zero determinant guarantees a zero eigenvalue.",
        ],
      ],
      example:
        "With rows (3,2) and (1,2), trace is 5 and determinant is 4. The roots of t² − 5t + 4 are 1 and 4. The eigenvalues of A² − 2I are therefore −1 and 14.",
    },
    {
      name: "Eigenvectors",
      desc: "Eigenspaces, diagonalization and symmetric matrices",
      rule: "Test Av = λv component by component. A zero coordinate of v must remain zero in Av.",
      formula: "Eλ = ker(A − λI)    ·    A = PDP⁻¹    ·    Aᵏ = PDᵏP⁻¹",
      rows: [
        [
          "Finding directions",
          "Reduce A − λI and express the solutions using free parameters. All nonzero solutions are eigenvectors. The zero vector belongs to the eigenspace but cannot serve as an eigenvector.",
        ],
        [
          "Multiplicity",
          "The dimension of the eigenspace is the geometric multiplicity. It lies between one and the multiplicity of the characteristic root. Repeated roots may supply too few directions.",
        ],
        [
          "Diagonalization",
          "Place n independent eigenvectors in the columns of P. List their eigenvalues in matching order on the diagonal of D. Then AP = PD. Distinct eigenvalues guarantee independence.",
        ],
        [
          "Symmetric matrices",
          "Real symmetric matrices have real eigenvalues and an orthonormal eigenbasis. For distinct eigenvalues symmetry forces the dot product of the corresponding eigenvectors to vanish.",
        ],
        [
          "Squared entries",
          "The sum of squared entries of a real matrix is tr(AᵀA). For symmetric A this is tr(A²), equal to the sum of squared eigenvalues. Its rank counts nonzero eigenvalues with multiplicity.",
        ],
        [
          "Positive definiteness",
          "A real symmetric matrix is positive definite exactly when every eigenvalue is positive. Its quadratic form xᵀAx is then positive for every nonzero x.",
        ],
      ],
      example:
        "For rows (2,1) and (0,2), the only eigenvalue is 2 with multiplicity two. Subtracting 2I leaves the constraint y = 0. Only one independent direction remains, so the matrix is invertible yet cannot be diagonalized.",
    },
    {
      name: "LU Decomposition",
      desc: "Elimination multipliers, pivoting and triangular solves",
      rule: "Check which factor has a unit diagonal. Record the multipliers used to eliminate entries, including their signs.",
      formula: "A = LU    ·    Ly = b    ·    Ux = y    ·    det A = ∏lᵢᵢuᵢᵢ",
      rows: [
        [
          "Doolittle form",
          "With ones on the diagonal of L, start from A. At pivot k compute mᵢₖ = aᵢₖ/aₖₖ using the current entries. Subtract mᵢₖ times the pivot row and store mᵢₖ in L. The final upper triangle is U.",
        ],
        [
          "Crout form",
          "When U has diagonal ones, the first column of L equals the first column of A. Multiply LU entry by entry to find the remaining unknowns. Changing the normalization changes individual factor entries.",
        ],
        [
          "Substitution",
          "Solve Ly = b from the top down. Solve Ux = y from the bottom up. For another right side reuse both factors. Dense factorization costs cubic time and each pair of solves costs quadratic time.",
        ],
        [
          "Pivoting",
          "A zero pivot can occur even for an invertible matrix. With row swaps write PA = LU and solve Ly = Pb. Track the same permutations in previously stored lower multipliers.",
        ],
        [
          "Singularity",
          "For unit lower L the determinant is the product of the pivots in U when no rows are swapped. Each swap changes the sign. A zero diagonal entry in either completed triangular factor implies singularity.",
        ],
        [
          "Symmetry",
          "A symmetric matrix can have nonsymmetric triangular factors. For a real symmetric positive definite matrix, Cholesky gives A = RRᵀ with R lower triangular and positive diagonal.",
        ],
      ],
      example:
        "Let A have rows (2,1) and (6,5), with b = (5,17). The multiplier 3 gives U rows (2,1) and (0,2). With unit lower L, forward substitution gives y = (5,2). Back substitution gives x₂ = 1 and x₁ = 2. Check 6 × 2 + 5 = 17.",
    },
  ],
};
