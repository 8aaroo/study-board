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
- Engineering problems become linear systems Ax = b: steady temperatures on a grid, fitting an equation of motion, spring networks (stiffness matrices).
- The rotation matrix R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]] rotates vectors. det R = 1, and R⁻¹ = R(−θ) = Rᵀ. Composing rotations proves the compound-angle formulas.
- 3×3 systems: check det A ≠ 0, find A⁻¹ = adj(A)/det(A) (minors → cofactors → transpose), then x = A⁻¹b.
- New: eigenvalues and eigenvectors, Av = λv. Free vibration of a two-mass system gives M⁻¹Kx = ω²x: the eigenvalues are squared natural frequencies, and the eigenvectors are mode shapes.

## Key ideas
- Each interior node in steady heat flow is the average of its neighbours, which gives a linear system.
- det A = 0 means singular: no inverse, so no unique solution.
- Cofactor signs: (−1)^(i+j), the checkerboard + − + / − + − / + − +.
- An inverse matrix undoes its transformation; for a rotation, the inverse rotates back.
- Eigenvectors are directions a matrix only stretches, never turns. Find λ from det(A − λI) = 0.
- Stiffness matrix K: Kx = F is the matrix form of Hooke's law for a whole structure.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths: simultaneous equations; trig identities; vectors.
> - 🔵 A-level Further Maths (Core Pure): matrix multiplication; 2×2 and 3×3 determinants; inverses (including 3×3 by cofactors); matrices as linear transformations (rotations, reflections, enlargements); det as an area or volume scale factor; solving 3×3 systems and their geometric meaning (planes).
> - 🟢 A-level Mechanics: Hooke's law, Newton's second law.
> - 🔁 Week 2: equilibrium equations became 2×2 systems.
> - 🟠 New at university: **eigenvalues and eigenvectors**; **stiffness matrices**; the discrete heat (Laplace) equation; vibration modes; solving systems in MATLAB.

### The big picture
Most structures and buildings are analysed as **huge linear systems**. A finite-element model of a building can have millions of equations. Each node's equilibrium (forces) or energy balance (heat) gives one row of Ax = b. Matrices let you write them compactly, decide whether a solution exists (det ≠ 0) and solve them on a computer. Eigenvalues tell you a structure's natural frequencies, which you must keep away from footfall, wind or earthquake frequencies.

### 1. Equilibrium temperature on a plate: building a linear system
- **Setup:** the cross-section of a metal beam, divided into a grid. The border nodes have fixed temperatures:
  - 10 and 20 next to T₁
  - 20 and 40 next to T₂
  - 40 and 30 next to T₃
  - 30 and 10 next to T₄
  - Heat flow perpendicular to the screen is negligible.
- **Physical rule:** in steady state (equilibrium), each interior node's temperature is the **average of its four nearest neighbours**:
  - T₁ = (10 + 20 + T₂ + T₄)/4
  - T₂ = (20 + 40 + T₃ + T₁)/4
  - T₃ = (40 + 30 + T₄ + T₂)/4
  - T₄ = (30 + 10 + T₁ + T₃)/4

> **Why the average?** Heat flows from hot to cold at a rate proportional to the temperature difference. In steady state, a node gains as much heat as it loses: Σ(T_neighbour − T_node) = 0. That rearranges to T_node = average of its neighbours. It is the discrete version of Laplace's equation ∂²T/∂x² + ∂²T/∂y² = 0, which you'll meet in MMA2.

- **Rearrange:** multiply each equation by 4 and move the unknowns to the left:
  - 4T₁ − T₂ − T₄ = 30
  - −T₁ + 4T₂ − T₃ = 60
  - −T₂ + 4T₃ − T₄ = 70
  - −T₁ − T₃ + 4T₄ = 40
- **Matrix form, AT = b:**

| | T₁ | T₂ | T₃ | T₄ | b |
|---|---|---|---|---|---|
| eq. 1 | 4 | −1 | 0 | −1 | 30 |
| eq. 2 | −1 | 4 | −1 | 0 | 60 |
| eq. 3 | 0 | −1 | 4 | −1 | 70 |
| eq. 4 | −1 | 0 | −1 | 4 | 40 |

- **Solution:** **T = (20, 27.5, 30, 22.5)**. The slides stop at the matrix form; I solved it, and you can check it in MATLAB with `A\b`.
  - Check T₁: (10 + 20 + 27.5 + 22.5)/4 = 80/4 = 20 ✓
- **Notice the structure:** 4 on the diagonal, −1 for neighbours, 0 otherwise. The matrix is **symmetric** and **sparse** (mostly zeros), as real engineering matrices are.

### 2. Rotation matrices (robot arm in a cookie factory)
- 🔵 **Recall:** a matrix maps vectors to vectors. The columns of the matrix are the images of i and j. R(θ) sends i = (1, 0) to (cos θ, sin θ) and j = (0, 1) to (−sin θ, cos θ), so:
  - **R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]**, an anticlockwise rotation by θ about the origin.
- **(a)** A cookie at p₁ = (5, 0) rotated by 30°:
  - p = R(30°)p₁ = [[√3/2, −½], [½, √3/2]](5, 0)ᵀ = (5√3/2, 5/2) ≈ **(4.33, 2.50)**
  - Check: its distance from the origin is still 5. Rotations preserve length.
- **(b) Inverse.** For [[a, b], [c, d]], the inverse is (1/(ad − bc))[[d, −b], [−c, a]].
  - det R = cos²θ − (−sin θ)(sin θ) = cos²θ + sin²θ = **1**.
  - So R⁻¹ = [[cos θ, sin θ], [−sin θ, cos θ]].
  - **Compare with R(−θ):** cos is even (cos(−θ) = cos θ) and sin is odd (sin(−θ) = −sin θ). So R(−θ) = [[cos θ, sin θ], [−sin θ, cos θ]], **the same**.
  - **Conclusion:** the inverse of a rotation by θ is a rotation by −θ. An inverse matrix **undoes** the transformation.
  - Also R⁻¹ = Rᵀ: matrices with this property are called **orthogonal**.
- **det = 1:** det is the area scale factor (🔵), and a rotation doesn't change areas.

### 3. Composing rotations: proving the compound-angle formulas
- The motor first rotates by a large angle α, then corrects by a small angle β. Doing α *then* β is the matrix product **R(β)R(α)**. The first transformation sits on the right, next to the vector.
- **Multiply:**
  - R(β)R(α) = [[cos β cos α − sin β sin α, −cos β sin α − sin β cos α], [sin β cos α + cos β sin α, −sin β sin α + cos β cos α]]
- Geometrically, the two rotations together are a single rotation by α + β: R(β)R(α) = R(α + β) = [[cos(α+β), −sin(α+β)], [sin(α+β), cos(α+β)]].
- **Two matrices are equal only if every entry is equal.** The first column gives:
  - **cos(α + β) = cos α cos β − sin α sin β**
  - **sin(α + β) = sin α cos β + cos α sin β**
- These are the A-level identities, now *derived* from geometry rather than memorised. Rotations in 2D commute (the order doesn't matter); in 3D they generally don't.

### 4. Finding equation parameters: a 3×3 system by cofactors
- **Problem:** s(t) = s₀ + v₀t + ½at² passes through s(1) = 3.15, s(2) = 5.6 and s(3) = 8.35. Find s₀, v₀ and a.
- **(a) One equation per data point.** The unknowns are s₀, v₀ and a; t is just a known number.
  - t = 1: s₀ + v₀ + 0.5a = 3.15
  - t = 2: s₀ + 2v₀ + 2a = 5.6
  - t = 3: s₀ + 3v₀ + 4.5a = 8.35
  - So A = [[1, 1, 0.5], [1, 2, 2], [1, 3, 4.5]], x = (s₀, v₀, a)ᵀ and b = (3.15, 5.6, 8.35)ᵀ.
- **Determinant** (expand along row 1):
  - det A = 1·|2 2; 3 4.5| − 1·|1 2; 1 4.5| + 0.5·|1 2; 1 3|
  - = 1(9 − 6) − 1(4.5 − 2) + 0.5(3 − 2) = 3 − 2.5 + 0.5 = **1**
  - det ≠ 0, so the system is **non-singular** with a unique solution.
- **(b) Matrix of minors.** Each entry Mᵢⱼ is the 2×2 determinant left after deleting row i and column j:
  - M = [[3, 2.5, 1], [3, 4, 2], [1, 1.5, 1]]
  - For example, M₂₁ = |1 0.5; 3 4.5| = 4.5 − 1.5 = 3.
- **Cofactors:** apply the sign pattern + − + / − + − / + − +:
  - C = [[3, −2.5, 1], [−3, 4, −2], [1, −1.5, 1]]
- **Adjugate and inverse:** adj A = Cᵀ, so A⁻¹ = (1/1)Cᵀ = **[[3, −3, 1], [−2.5, 4, −1.5], [1, −2, 1]]**.
  - Check: row 1 of A × column 1 of A⁻¹ = 1·3 + 1·(−2.5) + 0.5·1 = 1 ✓
- **(c) Solve, x = A⁻¹b:**
  - s₀ = 3(3.15) − 3(5.6) + 1(8.35) = 9.45 − 16.8 + 8.35 = **1.0**
  - v₀ = −2.5(3.15) + 4(5.6) − 1.5(8.35) = −7.875 + 22.4 − 12.525 = **2.0**
  - a = 3.15 − 2(5.6) + 8.35 = **0.3**
- **Meaning:** the object started 1 m from the origin with velocity 2 m/s and accelerates at 0.3 m/s². With more data points than unknowns you'd use **least squares** (Week 3) instead.

> **Why A⁻¹ = adj(A)/det(A):** multiply a row of A by the cofactors of the *same* row and you get det A (that's the cofactor expansion). Multiply it by the cofactors of a *different* row and you get the determinant of a matrix with two equal rows, which is 0. So A·adj(A) = det(A)·I. Dividing by det A gives the inverse, which is why det A must be non-zero.

### Q&A: determinants, minors and cofactors (summary)
- **Sizes:**
  - 1×1: det[a] = a
  - 2×2: **ad − bc**
  - 3×3: a(ei − fh) − b(di − fg) + c(dh − eg)
- **Minor** Mᵢⱼ: delete row i and column j and take the determinant. **Cofactor**: Cᵢⱼ = (−1)^(i+j)Mᵢⱼ.
- det A = Σⱼ aᵢⱼCᵢⱼ along **any** row or column. Choose the one with the most zeros.
- **Inverse:**
  - det A = 0: **singular**, with no inverse. Geometrically the transformation squashes space flat, so it can't be undone. The equations are either inconsistent or have infinitely many solutions.
  - det A ≠ 0: cofactors → transpose (adjugate) → divide by det. Check AA⁻¹ = I.
- **Exercise:** B = [[5, 2, 4], [3, −1, 2], [1, 4, −3]].
  - det B = 5((−1)(−3) − 2·4) − 2(3(−3) − 2·1) + 4(3·4 − (−1)·1) = 5(−5) − 2(−11) + 4(13) = **49**
  - adj B = [[−5, 22, 8], [11, −19, 2], [13, −18, −11]], so B⁻¹ = adj B/49

### Q&A: stiffness matrix (two springs in series) 🟠
- **Setup:** wall — spring k₁ — node 1 — spring k₂ — node 2. A force F = 100 N pulls node 2; there's no external force on node 1. The displacements are x₁ and x₂.
- 🟢 **Hooke's law:** spring force = k × extension. Spring 1 stretches by x₁; spring 2 stretches by **x₂ − x₁** (the difference between its ends).
- **Equilibrium of node 1:** spring 1 pulls it back with k₁x₁, and spring 2 pulls it forward with k₂(x₂ − x₁):
  - k₂(x₂ − x₁) − k₁x₁ = 0, i.e. (k₁ + k₂)x₁ − k₂x₂ = 0
- **Equilibrium of node 2:** k₂(x₂ − x₁) = F, i.e. −k₂x₁ + k₂x₂ = F.
- **Matrix form Kx = F:** [[k₁ + k₂, −k₂], [−k₂, k₂]](x₁, x₂)ᵀ = (0, F)ᵀ.
  - K is the **stiffness matrix**: symmetric, with positive diagonal entries.
  - This is exactly how structural-analysis software assembles a structure from its members.
- **Solve:** adding the two equations gives k₁x₁ = F, so **x₁ = F/k₁** and **x₂ = x₁ + F/k₂ = F(1/k₁ + 1/k₂)**.
  - Springs in series add their *flexibilities* (1/k).

### Q&A: eigenvalues and eigenvectors, from first principles 🟠
- **The question:** most vectors change *direction* when you multiply them by a matrix A. Are there special directions that A only **stretches** (or shrinks or flips)?
- Such a vector v ≠ 0 is an **eigenvector**, and the stretch factor λ is its **eigenvalue**: **Av = λv**.
  - Example: a matrix that stretches everything horizontally by 3 has eigenvector i with λ = 3.
- **How to find them, step by step:**
  1. Av = λv, so Av − λv = 0, so (A − λI)v = 0. You need the identity I to subtract a number from a matrix.
  2. We want v ≠ 0. If (A − λI) had an inverse, the only solution would be v = (A − λI)⁻¹0 = 0. So (A − λI) must be **singular**.
  3. Therefore **det(A − λI) = 0**, the **characteristic equation**: a polynomial in λ (a quadratic for 2×2). Solve it for the eigenvalues.
  4. For each λ, solve (A − λI)v = 0 for v. The equations are dependent, so you get a *direction*. Any multiple of v is also an eigenvector.
- **Why engineers care:** for a vibrating structure, the eigenvectors are the **mode shapes** (the patterns it naturally vibrates in) and the eigenvalues give the **natural frequencies**.

### Q&A: free vibration of the two-mass system
- **Newton's second law for each mass** (accelerations ẍ):
  - m₁ẍ₁ = −k₁x₁ + k₂(x₂ − x₁)
  - m₂ẍ₂ = −k₂(x₂ − x₁)
  - In matrix form: **Mẍ + Kx = 0**, with M = diag(m₁, m₂) and the same K as above.
- **Assume harmonic motion:** every mass oscillates at the same frequency, x = v cos(ωt), so ẍ = −ω²x.
  - Then −ω²Mx + Kx = 0, so Kx = ω²Mx and **M⁻¹Kx = λx** with **λ = ω²**. That's an eigenvalue problem.
- **Numbers:** m₁ = 2 kg, m₂ = 1 kg, k₁ = 4 N/m, k₂ = 2 N/m.
  - K = [[6, −2], [−2, 2]] and M⁻¹ = diag(½, 1), so **M⁻¹K = [[3, −1], [−2, 2]]**.
  - det([[3 − λ, −1], [−2, 2 − λ]]) = (3 − λ)(2 − λ) − 2 = λ² − 5λ + 4 = (λ − 1)(λ − 4) = 0, so **λ = 1 and 4**.
  - Natural frequencies: **ω₁ = 1 rad/s and ω₂ = 2 rad/s**.
- **Eigenvectors (mode shapes):**
  - λ = 1: (3 − 1)v₁ − v₂ = 0, so v₂ = 2v₁ and **v = (1, 2)**. Both masses move the same way, mass 2 twice as far: the slow, **in-phase** mode.
  - λ = 4: (3 − 4)v₁ − v₂ = 0, so v₂ = −v₁ and **v = (1, −1)**. The masses move in opposite directions: the fast, **out-of-phase** mode.
- (The slide leaves this as an exercise; the working above is mine. Check it with MATLAB `eig`.)
- **Check:** the sum of the eigenvalues = trace = 3 + 2 = 5 ✓, and their product = det = 6 − 2 = 4 ✓.

### ⚠️ Common mistakes and misconceptions
- **Forgetting the cofactor signs**, or forgetting to **transpose** the cofactor matrix.
- **Order of multiplication:** "α then β" is R(β)R(α). Matrix multiplication isn't commutative in general.
- **Writing det(A − λ)** instead of det(A − λI).
- **Thinking the eigenvector (0, 0) counts.** Eigenvectors must be non-zero.
- **Expecting a unique eigenvector.** Any scalar multiple works; it's the *direction* that matters.
- **det = 0 doesn't always mean "no solutions"**: it means no *unique* solution (none, or infinitely many).
- **Using `inv(A)*b` in MATLAB** instead of `A\b`, which is slower and less accurate.

### Assumptions and limitations
- Heat grid: steady state, 2D, uniform material, and a coarse grid. Finer grids are more accurate but need bigger matrices.
- Springs: linear (Hooke's law) and massless; motion only along one line.
- Vibration: no damping. Real structures lose energy, which Week 8 adds.
- Hand cofactor inversion is fine for 3×3, but impractical beyond about 4×4. Computers use elimination (LU decomposition).

### Connections
- **BARC0006 Structures:** stiffness matrices and the matrix method behind every structural-analysis program; Mohr's circle (Lecture 2) is an eigenvalue problem in disguise, because principal stresses are the eigenvalues of the stress matrix.
- **BARC0001 Building Physics:** node-based heat-balance models of rooms and walls are linear systems like the plate problem.
- **Rhino/Grasshopper:** every *Rotate*, *Scale* or *Orient* is a matrix (Rhino uses 4×4 "transform" matrices that include translation). Composing transforms = multiplying matrices.
- **Week 7:** a complex number of modulus 1 behaves exactly like a rotation matrix.
- **Week 8:** each vibration mode satisfies a second-order ODE.

### Try it in MATLAB
```matlab
A = [4 -1 0 -1; -1 4 -1 0; 0 -1 4 -1; -1 0 -1 4];
b = [30; 60; 70; 40];
T = A \ b                      % [20; 27.5; 30; 22.5]
R = @(th) [cosd(th) -sind(th); sind(th) cosd(th)];
p = R(30) * [5; 0]             % [4.33; 2.50]
K = [6 -2; -2 2]; M = diag([2 1]);
[V, L] = eig(M \ K)            % columns of V = mode shapes, diag(L) = [1; 4]
omega = sqrt(diag(L))          % natural frequencies [1; 2] rad/s
```
- Semicolons **inside** brackets start a new row; a semicolon at the **end of a line** suppresses the printout.
- `A \ b` solves AT = b by elimination.
- `R = @(th) ...` makes a function that returns the rotation matrix for any angle in degrees.
- `eig(X)` returns the eigenvectors (columns of V, scaled to length 1) and the eigenvalues (diagonal of L).
- `M \ K` computes M⁻¹K without forming the inverse explicitly.
- Python: `numpy.linalg.solve(A, b)` and `numpy.linalg.eig(np.linalg.solve(M, K))`.

## Flashcards
- Rotation matrix R(θ) :: [[cos θ, −sin θ], [sin θ, cos θ]]; its columns are the images of i and j.
- Inverse of R(θ) :: R(−θ) = R(θ)ᵀ; det R = 1, so areas are preserved.
- Rotation composition :: Rotating by α then β is R(β)R(α) = R(α+β); comparing entries gives cos(α+β) and sin(α+β).
- 2×2 determinant and inverse :: det = ad − bc; inverse = (1/det)[[d, −b], [−c, a]].
- det as a scale factor :: |det A| is the area (2D) or volume (3D) scale factor of the transformation.
- Minor Mᵢⱼ :: The determinant after deleting row i and column j.
- Cofactor :: Cᵢⱼ = (−1)^(i+j)Mᵢⱼ, with signs + − + / − + − / + − +.
- Adjugate :: The transpose of the cofactor matrix.
- Inverse by cofactors :: A⁻¹ = adj(A)/det(A).
- Why adj(A)/det(A) works :: A·adj(A) = det(A)·I, because a row times another row's cofactors is 0.
- Singular matrix :: det = 0: no inverse, and no unique solution (none or infinitely many).
- Steady-state temperature node :: Equals the average of its four neighbours (discrete Laplace equation).
- Stiffness matrix (two springs in series) :: [[k₁+k₂, −k₂], [−k₂, k₂]]; Kx = F.
- Springs in series :: Flexibilities add: x = F(1/k₁ + 1/k₂).
- Eigenvector :: A non-zero v with Av = λv; a direction the matrix only stretches.
- Characteristic equation :: det(A − λI) = 0, because (A − λI)v = 0 must have a non-zero solution.
- Eigenvalue checks :: Sum of eigenvalues = trace; product = determinant.
- Free vibration eigenproblem :: Mẍ + Kx = 0 with ẍ = −ω²x gives M⁻¹Kx = ω²x.
- Mode shape :: The eigenvector: the pattern in which a structure naturally vibrates at one natural frequency.
- Two-mass example (m = 2, 1; k = 4, 2) :: λ = 1, 4; ω = 1, 2 rad/s; modes (1, 2) in phase and (1, −1) out of phase.
- MATLAB linear solve and eigen :: x = A\b; [V, L] = eig(A).

## Questions
- Rotate the point (5, 0) by 30° and show that R(θ)⁻¹ = R(−θ). :: R(30°)(5,0) = (5cos30°, 5sin30°) = (4.33, 2.5). det R = cos² + sin² = 1, so R⁻¹ = [[cos, sin], [−sin, cos]]. That equals R(−θ), since cos is even and sin is odd.
- Derive cos(α+β) and sin(α+β) using rotation matrices. :: R(β)R(α) has first column (cos β cos α − sin β sin α, sin β cos α + cos β sin α). A rotation by α then β is a rotation by α+β, whose first column is (cos(α+β), sin(α+β)). Equate entries.
- Solve for s₀, v₀ and a given s(1) = 3.15, s(2) = 5.6 and s(3) = 8.35. :: A = [[1,1,0.5],[1,2,2],[1,3,4.5]], det = 1. Cofactors [[3,−2.5,1],[−3,4,−2],[1,−1.5,1]]; transposed, A⁻¹ = [[3,−3,1],[−2.5,4,−1.5],[1,−2,1]]. So x = A⁻¹b = (1, 2, 0.3).
- Explain why eigenvalues satisfy det(A − λI) = 0. :: Av = λv rearranges to (A − λI)v = 0. If A − λI were invertible, v = 0 would be the only solution, but eigenvectors must be non-zero. So A − λI must be singular: det(A − λI) = 0.
- Find the natural frequencies and mode shapes of the two-mass system with m₁ = 2, m₂ = 1, k₁ = 4, k₂ = 2. :: M⁻¹K = [[3,−1],[−2,2]]; λ² − 5λ + 4 = 0 gives λ = 1, 4, so ω = 1 and 2 rad/s. λ = 1 gives v = (1,2), in phase; λ = 4 gives v = (1,−1), out of phase.
- Set up the four-node temperature system, explain the averaging rule, and solve it. :: In steady state each node's net heat flow is zero, so Σ(neighbour − node) = 0 and the node is the average of its neighbours. That gives 4T₁ − T₂ − T₄ = 30, −T₁ + 4T₂ − T₃ = 60, −T₂ + 4T₃ − T₄ = 70, −T₁ − T₃ + 4T₄ = 40, with solution (20, 27.5, 30, 22.5).
- Derive the stiffness matrix for two springs in series and find the displacements under a force F at the free end. :: Node 1: (k₁+k₂)x₁ − k₂x₂ = 0. Node 2: −k₂x₁ + k₂x₂ = F. So K = [[k₁+k₂, −k₂], [−k₂, k₂]]. Adding gives x₁ = F/k₁, and x₂ = F/k₁ + F/k₂.

## Quiz
- What is det R(θ) for a rotation matrix? | *1 | 0 | cos 2θ | −1 :: cos²θ + sin²θ = 1.
- What is the inverse of a rotation by θ? | *A rotation by −θ | A rotation by 2θ | The identity | It does not exist :: R⁻¹ = R(−θ).
- A matrix is singular when: | *Its determinant is zero | It is symmetric | It is diagonal | Its trace is zero :: There is no inverse.
- What is the sign of cofactor C₂₃? | *Negative | Positive | Zero | It depends :: (−1)^(2+3) = −1.
- What is A⁻¹ equal to? | *adj(A)/det(A) | det(A)·adj(A) | Aᵀ | The cofactor matrix :: The adjugate is the transposed cofactor matrix.
- An eigenvector of A is a non-zero vector that A: | *Only stretches or flips, without turning | Rotates by 90° | Sends to zero | Leaves unchanged in length :: Av = λv.
- Eigenvalues are found from: | *det(A − λI) = 0 | det(A) = λ | A − λ = 0 | Av = 0 :: (A − λI) must be singular.
- For M⁻¹K = [[3,−1],[−2,2]], the eigenvalues are: | *1 and 4 | 2 and 3 | 5 and 4 | −1 and 4 :: λ² − 5λ + 4 = 0.
- In vibration analysis, what does the eigenvalue λ equal? | *ω², the squared natural frequency | The mass | The damping | The displacement :: Harmonic motion gives ẍ = −ω²x.
- Rotating by α and then by β corresponds to: | *R(β)R(α) | R(α)R(β) only | R(α) + R(β) | R(αβ) :: The first transformation acts first, so it sits next to the vector.
