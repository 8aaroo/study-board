---
id: ENGF0003-week-2
course: ENGF0003
week: Week 2
title: Vectors in engineering: dot product, cross product and force decomposition
lecturer: Dr Mat de Andrade
sources: Week 2 - Vectors.pptx
related: S_ENGF0003_QA_Week2.pptx; Formula_Sheet_2526.pdf
---
## Summary
- Vectors have magnitude and direction. In 2D and 3D they are written as components along unit vectors i, j, k.
- The dot product a·b = |a||b|cos θ is a scalar. In engineering it gives the work done by a force, W = F·d.
- The cross product a×b = |a||b|sin θ n̂ is a vector perpendicular to both. It gives torque, τ = r×F.
- Equilibrium of forces is a vector equation, ΣF = 0, which splits into one scalar equation per component and can be solved as a linear system.
- In 3D, a cable tension = magnitude × unit vector along the cable, where the unit vector is the position vector ÷ its length.

## Key ideas
- Resolve a force: Fx = F cos θ, Fy = F sin θ (θ from the horizontal); Fx = F·i, Fy = F·j.
- Dot product in components: a·b = a₁b₁ + a₂b₂ + a₃b₃. It is zero for perpendicular vectors.
- Cross product as a 3×3 determinant with i, j, k in the top row. It is anticommutative: a×b = −b×a.
- Unit vector â = a/|a|, and |a| = √(a₁² + a₂² + a₃²).
- Scalar projection of b onto a is (a·b)/|a|; vector projection is ((a·b)/|a|²) a.
- Vector triple product: a×(b×c) = (a·c)b − (a·b)c.

## Notes
### Overview (all assessed)
The lecture covers vectors in engineering:
- work done by a force as the dot product
- torque as the cross product
- 2D force decomposition
- 3D force decomposition and equilibrium

Textbook: Stewart, *Calculus*, Chapter 12.

### Vector basics (from the Q&A review)
- A **point** is an ordered triple P = (x, y, z). A **vector** is a directed quantity, a = ⟨a₁, a₂, a₃⟩ = a₁i + a₂j + a₃k.
- The vector from point A to point B is AB = B − A, subtracting coordinate by coordinate.
- **Addition and scaling** work component by component. Properties:
  - a + b = b + a
  - a + (b + c) = (a + b) + c
  - c(a + b) = ca + cb
  - and so on.
- **Magnitude (length, modulus):** |a| = √(a₁² + a₂² + a₃²).
- **Unit vector:** â = a/|a|, which has length 1 and the same direction as a.
- Any force can be written as **magnitude × unit direction**.

### The dot product
- **Definition:** a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ. The result is a **scalar**.
- **Properties:**
  - a·a = |a|²
  - a·b = b·a
  - a·(b + c) = a·b + a·c
  - (ca)·b = c(a·b)
  - 0·a = 0
- a·b = 0 exactly when a and b are **perpendicular**.
- **Angle between vectors:** cos θ = (a·b)/(|a||b|).
- **Projections:**
  - Scalar projection of b onto a: comp_a b = (a·b)/|a|.
  - Vector projection: proj_a b = ((a·b)/|a|²) a.
  - Example: b = ⟨1,1,2⟩ onto a = ⟨−2,3,1⟩ gives a·b = −2 + 3 + 2 = 3 and |a| = √14, so comp_a b = 3/√14 ≈ 0.80.

### Problem 1: work done pulling a wagon (dot product)
A wagon is pulled 100 m horizontally by a constant 70 N force, with the handle at an angle to the horizontal.
- **(a) Resolve the force:** Fx = 70 cos θ, Fy = 70 sin θ. With unit vectors i = (1,0) and j = (0,1), Fx = F·i and Fy = F·j.
- **(b) Displacement:** from O = (0,0) to D = (100,0), so d = OD = (100 − 0, 0 − 0) = (100, 0). The wagon stays on the ground, so there is no vertical displacement.
- **(c) Work:** W = F·d = Fx×100 + Fy×0 = 100 Fx, in N·m, which is joules.
- **(d) Check** with W = |F||d| cos θ.
- ⚠️ **Check against the slides:** the question says **32°**, but the worked numbers F = (57.34, 40.15) and W ≈ 5734 J use **35°** (70 cos 35° = 57.34, 70 sin 35° = 40.15).
  - With 32°: F = (59.36, 37.09) and **W ≈ 5936 J**.
  - The method is identical either way. Use whichever angle the exam question gives.
- Only the component of force **along** the displacement does work; the vertical component does none.

### Problem 2: torque (cross product)
- Torque measures how much a force makes an object rotate: **τ = r × F**.
- Take i horizontal, j vertical and k out of the screen. With r = (1, 0, 0) m and F = (0, 50, 0) N:
  - r×F = |i j k; 1 0 0; 0 50 0|
  - = (0·0 − 0·50)i − (1·0 − 0·0)j + (1·50 − 0·0)k
  - = **50k N·m**
- The torque points along k, out of the screen, perpendicular to both r and F (right-hand rule).
- **Verify the angle:** |r×F| = |r||F| sin θ, so θ = sin⁻¹(50/(1×50)) = **90°**.

### The cross product (theory)
- **Definition:** a×b = (a₂b₃ − a₃b₂)i − (a₁b₃ − a₃b₁)j + (a₁b₂ − a₂b₁)k. Compute it as the determinant with rows (i, j, k), (a₁, a₂, a₃), (b₁, b₂, b₃). Remember the **minus sign on the j term**.
- **Size and direction:** |a×b| = |a||b| sin θ, which is the area of the parallelogram spanned by a and b. The direction is perpendicular to both a and b, by the right-hand rule.
- **Properties:**
  - a×b = −(b×a)
  - a×a = 0; parallel vectors give zero
  - (ca)×b = c(a×b)
  - a×(b+c) = a×b + a×c
  - i×j = k, j×k = i, k×i = j
- **Bolt example (Q&A):** a 40 N force on a 0.25 m wrench gives |τ| = |r||F| sin θ. At 75° to the wrench (the figure in Stewart): |τ| = 0.25 × 40 × sin 75° ≈ **9.66 N·m**.

### Problem 3: 2D force decomposition (weight on two wires)
A weight W = −100 j N hangs in equilibrium from two wires: T₁ at 50° on the left and T₂ at 32° on the right.
- **(a) Components:**
  - T₁ = −|T₁|cos 50° i + |T₁|sin 50° j
  - T₂ = |T₂|cos 32° i + |T₂|sin 32° j
- **Unit vectors:**
  - t̂₁ = −cos 50° i + sin 50° j
  - t̂₂ = cos 32° i + sin 32° j
- **(b) Equilibrium:** W + T₁ + T₂ = 0, so T₁ + T₂ = −W = 0i + 100j. Vector equilibrium equations are sums that equal zero.
- **(c) Compare components:**
  - i: |T₂|cos 32° − |T₁|cos 50° = 0
  - j: |T₁|sin 50° + |T₂|sin 32° = 100
- **Solve by substitution:**
  - From the i equation, |T₂| = |T₁|cos 50°/cos 32°.
  - Then |T₁|(sin 50° + cos 50° tan 32°) = 100, so **|T₁| = 85.64 N**.
  - |T₂| = 85.64 cos 50°/cos 32° = **64.91 N**.
- **Vectors:**
  - T₁ = −(85.64 cos 50°)i + (85.64 sin 50°)j ≈ (−55.0, 65.6) N
  - T₂ = (64.91 cos 32°)i + (64.91 sin 32°)j ≈ (55.0, 34.4) N
  - Check: the i parts cancel and the j parts sum to 100. ✓
- The steeper wire (50°) carries more tension.

### Problem 4: 3D forces (tethered hot-air balloon)
A balloon at D = (0, 30, 0) m (y is vertical) is held by three cables anchored at A = (−20, 0, 0), B = (30, 0, 20) and C = (0, 0, −20). Each grid square is 10 × 10 m.
- **(a) Position vectors and lengths:**
  - DA = A − D = (−20, −30, 0), so L_A = √1300 = 10√13 ≈ 36.06 m
  - DB = (30, −30, 20), so L_B = √2200 = 10√22 ≈ 46.90 m
  - DC = (0, −30, −20), so L_C = √1300 = 10√13 ≈ 36.06 m
- **(b) Unit directions:** each tension points along its cable:
  - â = (−20, −30, 0)/(10√13)
  - b̂ = (30, −30, 20)/(10√22)
  - ĉ = (0, −30, −20)/(10√13)
- **Tensions:** A = |A|â, B = |B|b̂, C = |C|ĉ.
- To find the magnitudes, add the balloon's net upward force L and apply ΣF = 0 in x, y and z. That gives three equations for three unknowns, a linear system (Week 6: matrices).

### Problem 5: exam-style question
a = (3, −2, 1), b = (−1, 3, 4), c = (2, 1, −3)
- **(a)** First find b×c:
  - i(3·(−3) − 4·1) − j((−1)(−3) − 4·2) + k((−1)·1 − 3·2)
  - = **(−13, 5, −7)**
- Then a×(b×c):
  - i((−2)(−7) − 1·5) − j(3·(−7) − 1·(−13)) + k(3·5 − (−2)(−13))
  - = **(9, 8, −11)**
- **(b)** a·c = 6 − 2 − 3 = 1 and a·b = −3 − 6 + 4 = −5, so:
  - (a·c)b − (a·b)c = b + 5c = (−1,3,4) + (10,5,−15) = **(9, 8, −11)**
  - This is the same as (a). It is the identity **a×(b×c) = (a·c)b − (a·b)c**, the "BAC − CAB" rule.

### Q&A exercise: block on a ramp
A block of weight W = −mg j rests on an inclined plane.
- **Friction direction:** f̂ is the unit vector along the ramp, (cos α, sin α) for a ramp at angle α, pointing up the slope.
- **Projection along the ramp:** the scalar projection of W onto f̂ is W·f̂ = −mg sin α. The vector projection is (W·f̂)f̂.
- **Perpendicular part:** W − (W·f̂)f̂, which has magnitude mg cos α (into the ramp).
- So friction must balance mg sin α, and the normal reaction balances mg cos α.

## Flashcards
- Dot product (components) :: a·b = a₁b₁ + a₂b₂ + a₃b₃, a scalar.
- Dot product (geometric) :: a·b = |a||b| cos θ.
- Perpendicular test :: a·b = 0 if and only if a ⊥ b (for non-zero vectors).
- Work done by a force :: W = F·d = |F||d| cos θ, in joules (N·m).
- Torque :: τ = r × F; |τ| = |r||F| sin θ, perpendicular to r and F.
- Cross product determinant :: a×b = |i j k; a₁ a₂ a₃; b₁ b₂ b₃|, with a minus sign on the j term.
- |a×b| :: |a||b| sin θ, the area of the parallelogram spanned by a and b.
- a×b vs b×a :: Anticommutative: a×b = −(b×a).
- Unit vector :: â = a/|a|.
- Scalar projection of b onto a :: comp_a b = (a·b)/|a|.
- Vector projection of b onto a :: proj_a b = ((a·b)/|a|²) a.
- Vector triple product :: a×(b×c) = (a·c)b − (a·b)c.
- Vector from A to B :: AB = B − A.
- Cable tension in 3D :: T = |T| × (position vector along cable ÷ cable length).
- Force equilibrium :: ΣF = 0, so ΣFx = 0, ΣFy = 0, ΣFz = 0.

## Questions
- A 100 N weight hangs from two wires at 50° and 32° to the horizontal. Find the tensions. :: Equilibrium T₁ + T₂ + W = 0. In i: T₂cos32° = T₁cos50°. In j: T₁sin50° + T₂sin32° = 100. Substituting gives T₁ = 100/(sin50° + cos50°tan32°) = 85.64 N and T₂ = 64.91 N.
- Explain why only the horizontal component of the pulling force does work on the wagon. :: W = F·d and d = (100, 0). The vertical component multiplies the zero vertical displacement, so W = Fx × 100. Geometrically, W = |F||d|cos θ picks out the part of F along d.
- Find the lengths and unit vectors of cables from a balloon at (0,30,0) to A(−20,0,0), B(30,0,20) and C(0,0,−20). :: DA = (−20,−30,0), length √1300 ≈ 36.06 m. DB = (30,−30,20), length √2200 ≈ 46.90 m. DC = (0,−30,−20), length √1300 ≈ 36.06 m. Each unit vector is the position vector divided by its length.
- Verify a×(b×c) = (a·c)b − (a·b)c for a = (3,−2,1), b = (−1,3,4), c = (2,1,−3). :: b×c = (−13,5,−7) and a×(b×c) = (9,8,−11). a·c = 1 and a·b = −5, so b + 5c = (9,8,−11). ✓
- Find the scalar projection of b = ⟨1,1,2⟩ onto a = ⟨−2,3,1⟩. :: a·b = 3 and |a| = √14, so comp_a b = 3/√14 ≈ 0.80.

## Quiz
- What is the work done by F = (57.34, 40.15) N over d = (100, 0) m? | *5734 J | 9749 J | 4015 J | 0 J :: W = 57.34×100 + 40.15×0.
- r = (1,0,0) m and F = (0,50,0) N. What is τ = r×F? | *50k N·m | −50k N·m | 50i N·m | 50j N·m :: The k component is 1·50 − 0·0 = 50.
- If a·b = 0 for non-zero vectors, they are: | *Perpendicular | Parallel | Equal | Opposite :: cos θ = 0, so θ = 90°.
- Which property is true for the cross product? | *a×b = −(b×a) | a×b = b×a | a×a = |a|² | a×b is a scalar :: The cross product is anticommutative and vector-valued.
- What is the length of the cable from (0,30,0) to (−20,0,0)? | *√1300 ≈ 36.1 m | 50 m | √500 ≈ 22.4 m | 30 m :: |(−20,−30,0)| = √(400+900).
- For the two-wire problem, what is |T₁|? | *85.64 N | 64.91 N | 100 N | 50 N :: T₁ = 100/(sin50° + cos50° tan32°).
- What is a×(b×c) equal to? | *(a·c)b − (a·b)c | (a·b)c − (a·c)b | (a×b)×c | 0 :: The BAC − CAB identity.
- What is the scalar projection of b onto a? | *(a·b)/|a| | (a·b)/|b| | (a·b)a | |a||b| :: comp_a b = (a·b)/|a|.
