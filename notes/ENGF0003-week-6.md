---
id: ENGF0003-week-6
course: ENGF0003
week: Week 6
title: Matrices: linear systems, rotation matrices, determinants, inverses and eigenvalues
lecturer: Dr Mat de Andrade
sources: Week 6 - Matrices.pptx
related: S_ENGF0003_QA_Week6.pptx; Formula_Sheet_2526.pdf
---
## Summary
- Engineering problems such as steady-state temperatures on a grid, fitting an equation of motion and spring systems become linear systems, Ax = b.
- The rotation matrix R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]] rotates vectors. det R = 1, and R⁻¹ = R(−θ) = Rᵀ.
- Composing rotations, R(β)R(α) = R(α+β), proves the compound-angle formulas.
- 3×3 systems: check det A ≠ 0, then A⁻¹ = (1/det A)·adj A (minors → cofactors → transpose), and x = A⁻¹b.
- The Q&A covers stiffness matrices (Kx = F) and free vibration as an eigenvalue problem, M⁻¹Kx = ω²x.

## Key ideas
- In the steady state, each interior node's temperature is the average of its four neighbours.
- A singular matrix has det = 0: there's no inverse and no unique solution.
- Cofactor signs follow the checkerboard (−1)^(i+j): + − + / − + − / + − +.
- A⁻¹ = adj(A)/det(A), where adj(A) is the transpose of the cofactor matrix.
- An inverse matrix undoes its transformation.
- Eigenvalues λ = ω² of M⁻¹K give the natural frequencies; the eigenvectors are the mode shapes.

## Notes
### Overview (all assessed)
The lecture covers:
- matrices in engineering
- assembling linear systems
- rotation matrices
- solving 3×3 systems

### 1. Equilibrium temperature on a plate
- A metal beam's cross-section has a grid of nodes, with negligible heat flow out of the plane. The border nodes have fixed temperatures:
  - 10 and 20 next to T₁
  - 20 and 40 next to T₂
  - 40 and 30 next to T₃
  - 30 and 10 next to T₄
- In equilibrium, each interior node is the **average of its four nearest neighbours**:
  - T₁ = (10 + 20 + T₂ + T₄)/4
  - T₂ = (20 + 40 + T₃ + T₁)/4
  - T₃ = (40 + 30 + T₄ + T₂)/4
  - T₄ = (30 + 10 + T₁ + T₃)/4
- **Multiply by 4 and rearrange:**
  - 4T₁ − T₂ − T₄ = 30
  - −T₁ + 4T₂ − T₃ = 60
  - −T₂ + 4T₃ − T₄ = 70
  - −T₁ − T₃ + 4T₄ = 40
- **Matrix form:**

| | T₁ | T₂ | T₃ | T₄ | = b |
|---|---|---|---|---|---|
| row 1 | 4 | −1 | 0 | −1 | 30 |
| row 2 | −1 | 4 | −1 | 0 | 60 |
| row 3 | 0 | −1 | 4 | −1 | 70 |
| row 4 | −1 | 0 | −1 | 4 | 40 |

- **Solution** (my calculation, not on the slides): **T₁ = 20, T₂ = 27.5, T₃ = 30, T₄ = 22.5**. Check: T₁ = (10 + 20 + 27.5 + 22.5)/4 = 20 ✓.
- This is the discrete version of Laplace's equation, which comes back in MMA2.

### 2. Rotation matrices (robot arm in a cookie factory)
- A motor at the origin rotates the arm and anything it holds by **R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]**. Positive θ is anticlockwise.
- **(a)** A cookie at p₁ = 5i = (5, 0) rotated by 30°:
  - p = R(30°)p₁ = [[√3/2, −½], [½, √3/2]](5, 0)
  - = **(5√3/2, 5/2) ≈ (4.33, 2.5)**
- **(b) Inverse:**
  - For 2×2, A⁻¹ = (1/det A)[[d, −b], [−c, a]].
  - det R = cos²θ − (−sin²θ) = **1**, so R⁻¹ = [[cos θ, sin θ], [−sin θ, cos θ]].
  - R(−θ) = [[cos(−θ), −sin(−θ)], [sin(−θ), cos(−θ)]] = [[cos θ, sin θ], [−sin θ, cos θ]], **the same**.
  - So **the inverse of a rotation by θ is a rotation by −θ**: the inverse matrix undoes the transformation. It also equals Rᵀ (R is orthogonal).

### 3. Composing rotations: deriving the compound-angle formulas
- The motor first moves quickly through a large angle α, then corrects by a small angle β = θ − α.
- **Overall matrix:** R(β)R(α) = [[cos β cos α − sin β sin α, −cos β sin α − sin β cos α], [sin β cos α + cos β sin α, −sin β sin α + cos β cos α]].
- A rotation by α followed by β is a rotation by α + β, so R(β)R(α) = R(α + β).
- Equating the entries gives:
  - **cos(α + β) = cos α cos β − sin α sin β**
  - **sin(α + β) = sin α cos β + cos α sin β**

### 4. Finding equation parameters (3×3 system by cofactors)
- **Model:** s(t) = s₀ + v₀t + ½at², with s(1) = 3.15, s(2) = 5.6 and s(3) = 8.35.
- **(a) The system:**
  - s₀ + v₀ + 0.5a = 3.15
  - s₀ + 2v₀ + 2a = 5.6
  - s₀ + 3v₀ + 4.5a = 8.35
  - So A = [[1, 1, 0.5], [1, 2, 2], [1, 3, 4.5]], x = (s₀, v₀, a) and b = (3.15, 5.6, 8.35).
- **Determinant**, by expanding along row 1:
  - 1(2·4.5 − 2·3) − 1(1·4.5 − 2·1) + 0.5(1·3 − 2·1)
  - = 3 − 2.5 + 0.5 = **1**
  - det ≠ 0, so the system is **non-singular** and has a unique solution.
- **(b) Matrix of minors:** [[3, 2.5, 1], [3, 4, 2], [1, 1.5, 1]].
- **Cofactors** (apply + − + / − + − / + − +): C = [[3, −2.5, 1], [−3, 4, −2], [1, −1.5, 1]].
- **Inverse:** A⁻¹ = (1/det A)Cᵀ = [[3, −3, 1], [−2.5, 4, −1.5], [1, −2, 1]].
- **(c) Solve:** x = A⁻¹b:
  - s₀ = 3(3.15) − 3(5.6) + 8.35 = **1**
  - v₀ = −2.5(3.15) + 4(5.6) − 1.5(8.35) = **2**
  - a = 3.15 − 2(5.6) + 8.35 = **0.3**

### Q&A: determinants, minors and cofactors
- **Sizes:**
  - 1×1: det[a] = a
  - 2×2: |a b; c d| = **ad − bc**
  - 3×3: |a b c; d e f; g h i| = a(ei − fh) − b(di − fg) + c(dh − eg)
- **Minor** Mᵢⱼ: the determinant left after deleting row i and column j. **Cofactor**: Cᵢⱼ = (−1)^(i+j)Mᵢⱼ.
- det A = Σⱼ aᵢⱼCᵢⱼ along **any** row (or column). The result is the same whichever you pick, so expand along the row with the most zeros.
- **Inverse:**
  - If |A| = 0, A is **singular** and has no inverse.
  - Otherwise replace each entry by its cofactor, transpose to get adj A, and A⁻¹ = adj A/|A|.
  - Check: AA⁻¹ = A⁻¹A = I.
- **Exercise:** B = [[5, 2, 4], [3, −1, 2], [1, 4, −3]].
  - det B = 5(3 − 8) − 2(−9 − 2) + 4(12 + 1) = −25 + 22 + 52 = **49**
  - adj B = [[−5, 22, 8], [11, −19, 2], [13, −18, −11]]
  - B⁻¹ = adj B/49
- **Linear transformations:** a matrix maps vectors to vectors. det R(θ) = 1, so a rotation preserves area.

### Q&A: stiffness matrix (two springs in series)
- Wall – spring k₁ – node 1 – spring k₂ – node 2, with a force F = 100 N on node 2 and no external force on node 1. Hooke's law: F = −kx.
- **Node 1:** (k₁ + k₂)x₁ − k₂x₂ = 0. **Node 2:** −k₂x₁ + k₂x₂ = F.
- **Kx = F:** [[k₁ + k₂, −k₂], [−k₂, k₂]](x₁, x₂) = (0, F). K is the **stiffness matrix**.
- **Solution:** adding the equations gives k₁x₁ = F, so **x₁ = F/k₁** and **x₂ = F/k₁ + F/k₂**: springs in series add their flexibilities.

### Q&A: free vibration as an eigenvalue problem
- **Newton's second law:** Mẍ + Kx = 0, with M = diag(m₁, m₂).
- Assume harmonic motion, ẍ = −ω²x. Then Kx = ω²Mx, i.e. **M⁻¹Kx = λx** with λ = ω².
- **Example:** m₁ = 2 kg, m₂ = 1 kg, k₁ = 4 N/m, k₂ = 2 N/m.
  - K = [[6, −2], [−2, 2]], so M⁻¹K = [[3, −1], [−2, 2]].
  - Characteristic equation: λ² − 5λ + 4 = 0, so **λ = 1, 4** and **ω = 1 and 2 rad/s**.
  - λ = 1: eigenvector (1, 2), both masses moving **in phase**.
  - λ = 4: eigenvector (1, −1), the masses moving **in opposite directions**.
  - (Worked by me from the slide's data; the slide leaves it as an exercise.)

## Flashcards
- Rotation matrix R(θ) :: [[cos θ, −sin θ], [sin θ, cos θ]], an anticlockwise rotation by θ.
- Inverse of R(θ) :: R(−θ) = R(θ)ᵀ; det R = 1.
- Rotation composition :: R(β)R(α) = R(α+β), which gives the cos(α+β) and sin(α+β) formulas.
- 2×2 determinant :: ad − bc.
- 2×2 inverse :: (1/(ad−bc))[[d, −b], [−c, a]].
- Minor Mᵢⱼ :: The determinant after deleting row i and column j.
- Cofactor :: Cᵢⱼ = (−1)^(i+j)Mᵢⱼ; signs + − + / − + − / + − +.
- Adjugate (adjoint) :: The transpose of the cofactor matrix.
- Inverse by cofactors :: A⁻¹ = adj(A)/det(A).
- Singular matrix :: det = 0, so it has no inverse and the system has no unique solution.
- Steady-state temperature node :: Equals the average of its four neighbours.
- Stiffness matrix for two springs in series :: [[k₁+k₂, −k₂], [−k₂, k₂]].
- Free vibration eigenproblem :: M⁻¹Kx = ω²x; eigenvalues give ω², eigenvectors give the mode shapes.
- Parameters of s = s₀ + v₀t + ½at² from s(1), s(2), s(3) :: s₀ = 1, v₀ = 2, a = 0.3 (det A = 1).

## Questions
- Rotate the point (5, 0) by 30° and show that R(θ)⁻¹ = R(−θ). :: R(30°)(5,0) = (5cos30°, 5sin30°) = (4.33, 2.5). det R = cos² + sin² = 1, so R⁻¹ = [[cos, sin], [−sin, cos]]. That equals R(−θ), because cos is even and sin is odd.
- Derive cos(α+β) and sin(α+β) using rotation matrices. :: Multiplying R(β)R(α) gives entries cos β cos α − sin β sin α and sin β cos α + cos β sin α. Since R(β)R(α) = R(α+β), equate them with cos(α+β) and sin(α+β).
- Solve for s₀, v₀ and a given s(1) = 3.15, s(2) = 5.6, s(3) = 8.35. :: A = [[1,1,0.5],[1,2,2],[1,3,4.5]], det = 1. A⁻¹ = [[3,−3,1],[−2.5,4,−1.5],[1,−2,1]], so x = A⁻¹b = (1, 2, 0.3).
- Find the natural frequencies of the two-mass system with m₁ = 2, m₂ = 1, k₁ = 4, k₂ = 2. :: M⁻¹K = [[3,−1],[−2,2]]; det(M⁻¹K − λI) = λ² − 5λ + 4 = 0 gives λ = 1, 4. So ω = 1 and 2 rad/s, with modes (1,2) in phase and (1,−1) out of phase.
- Set up the four-node temperature system and solve it. :: 4T₁ − T₂ − T₄ = 30, −T₁ + 4T₂ − T₃ = 60, −T₂ + 4T₃ − T₄ = 70, −T₁ − T₃ + 4T₄ = 40. The solution is T = (20, 27.5, 30, 22.5).

## Quiz
- What is det R(θ) for a rotation matrix? | *1 | 0 | cos 2θ | −1 :: cos²θ + sin²θ = 1.
- What is the inverse of a rotation by θ? | *A rotation by −θ | A rotation by 2θ | The identity | It does not exist :: R⁻¹ = R(−θ) = Rᵀ.
- A matrix is singular when: | *Its determinant is zero | It is symmetric | It is diagonal | Its trace is zero :: There is no inverse when det = 0.
- What is the sign of cofactor C₁₂? | *Negative (−M₁₂) | Positive | Zero | It depends on the matrix :: (−1)^(1+2) = −1.
- What is A⁻¹ equal to? | *adj(A)/det(A) | det(A)·adj(A) | Aᵀ | The cofactor matrix :: The adjugate is the transposed cofactor matrix.
- For the motion-fitting problem, what is the acceleration a? | *0.3 | 2 | 1 | 3.15 :: From x = A⁻¹b = (1, 2, 0.3).
- In M⁻¹Kx = λx for free vibration, what is λ? | *ω², the square of a natural frequency | The mass | The damping | The displacement :: Harmonic motion gives ẍ = −ω²x.
- What is det of [[5,2,4],[3,−1,2],[1,4,−3]]? | *49 | −49 | 25 | 0 :: −25 + 22 + 52.
