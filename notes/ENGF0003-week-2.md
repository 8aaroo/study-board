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
- Vectors have magnitude and direction. In 2D and 3D they are written as components along unit vectors i, j and k.
- The dot product a·b = |a||b|cos θ is a scalar. It measures how much one vector points along another. Engineering use: work done, W = F·d.
- The cross product a×b = |a||b|sin θ n̂ is a vector perpendicular to both. Its length is the parallelogram area. Engineering use: torque (moment) τ = r×F.
- Equilibrium ΣF = 0 is one vector equation, which splits into one scalar equation per component. Solve them simultaneously.
- In 3D, a cable force is magnitude × unit vector along the cable. The unit vector is the position vector divided by its length.

## Key ideas
- Resolving a force: Fx = F cos θ and Fy = F sin θ, which is the same as Fx = F·i and Fy = F·j.
- a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b|cos θ; zero when the vectors are perpendicular.
- a×b is found from a 3×3 determinant, with a minus sign on the j term. a×b = −b×a.
- Unit vector â = a/|a|. Projection of b onto a: (a·b)/|a|.
- Torque τ = r×F is the 3D version of the A-level "moment = force × perpendicular distance". Its direction is the axis of rotation.
- Vector triple product: a×(b×c) = (a·c)b − (a·b)c.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths: 2D/3D vectors in i, j, k notation; magnitude |a|; position vectors; vector from A to B = **b** − **a**; resolving forces; equilibrium; moments (= F × perpendicular distance); trig and the cosine rule.
> - 🔵 A-level Further Maths (Core Pure): the scalar (dot) product and angles between vectors; 3×3 determinants.
> - 🔵/🟠 The vector (cross) product is in some Further Maths options only. It is taught from scratch below.
> - 🟠 New at university: torque as a vector; 3D cable statics; vector identities; projections used as a general tool.

### The big picture
Forces, velocities, wind loads, sunlight and surface normals all have a direction as well as a size. Vectors let you:
- add them (resultant forces)
- find what part of one acts along another (the dot product: work, solar gain on a façade)
- find turning effects and perpendicular directions (the cross product: moments, normals to surfaces in Rhino)

Structural analysis in BARC0006 is mostly "ΣF = 0, ΣM = 0" written with vectors.

### 1. Vector basics (from the Q&A review, Stewart *Calculus* Ch. 12)
- A **point** is a location P = (x, y, z). A **vector** is a displacement, a = ⟨a₁, a₂, a₃⟩ = a₁i + a₂j + a₃k.
- The vector **from A to B** is AB = B − A (end minus start).
- **Addition and scalar multiplication** work component by component. The usual algebra rules hold:
  - a + b = b + a
  - (a + b) + c = a + (b + c)
  - c(a + b) = ca + cb
- **Magnitude:** |a| = √(a₁² + a₂² + a₃²). This is Pythagoras applied twice.
- **Unit vector:** â = a/|a| has length 1. Any force can be written as **(size) × (unit direction)**, F = |F|·F̂. Every 3D statics problem uses this.

### 2. The dot (scalar) product
**Definition (components):** a·b = a₁b₁ + a₂b₂ + a₃b₃. The result is a **number**, not a vector.

**Geometric form: a·b = |a||b| cos θ.** Here is why the two definitions agree, step by step:
1. Draw a, b and c = a − b as a triangle.
2. The cosine rule: |a − b|² = |a|² + |b|² − 2|a||b|cos θ.
3. Expand the left side with components: |a − b|² = Σ(aᵢ − bᵢ)² = Σaᵢ² + Σbᵢ² − 2Σaᵢbᵢ = |a|² + |b|² − 2(a·b).
4. Compare the two expressions: a·b = |a||b| cos θ. ∎

> **Why it works:** |b|cos θ is the length of b's "shadow" on a. So a·b = |a| × (how much of b points along a). It is largest when the vectors are parallel, zero when perpendicular, and negative when they point "against" each other (θ > 90°).

- **Properties:**
  - a·a = |a|²
  - a·b = b·a
  - a·(b + c) = a·b + a·c
  - (ka)·b = k(a·b)
- **Perpendicular test:** for non-zero vectors, a·b = 0 if and only if a ⊥ b.
- **Angle between vectors:** cos θ = (a·b)/(|a||b|).
- **Projections:**
  - Scalar projection of b onto a: comp_a b = (a·b)/|a|, the signed length of the shadow.
  - Vector projection: proj_a b = [(a·b)/|a|²] a, the shadow as a vector.
  - Q&A example: b = ⟨1,1,2⟩ onto a = ⟨−2,3,1⟩. a·b = −2 + 3 + 2 = 3 and |a| = √(4+9+1) = √14, so comp_a b = 3/√14 ≈ **0.80**.

### Problem 1: work done pulling a wagon
A wagon is pulled 100 m horizontally by a constant 70 N force. The handle is at θ above the horizontal.
- 🟢 **A-level link:** work = force × distance moved *in the direction of the force*. The dot product does the "in the direction of" part automatically.
- **(a) Resolve:** Fx = 70 cos θ and Fy = 70 sin θ. With i = (1, 0) and j = (0, 1), Fx = F·i and Fy = F·j. A dot product with a unit vector picks out a component.
- **(b) Displacement:** from O = (0, 0) to D = (100, 0), so d = D − O = (100, 0). The wagon stays on the ground.
- **(c) Work:** W = F·d = Fx·100 + Fy·0 = 100 Fx, in N·m = **J**.
- **(d) Check:** W = |F||d|cos θ = 70 × 100 × cos θ. Same answer.
- ⚠️ **Slide check:** the question states **32°**, but the worked numbers F = (57.34, 40.15) and W ≈ 5734 J come from **35°** (70 cos 35° = 57.34, 70 sin 35° = 40.15).
  - With 32°: F = (59.36, 37.09) and **W ≈ 5936 J**.
  - The method is identical. Use whatever angle the question gives.
- **Physical meaning:** the vertical part of the pull lifts the handle but moves nothing along d, so it does no work.

### 3. The cross (vector) product, from first principles
**Definition:** a×b = (a₂b₃ − a₃b₂) i − (a₁b₃ − a₃b₁) j + (a₁b₂ − a₂b₁) k.

**Computing it with a determinant** (a memory aid):

  a×b = | i  j  k |
        | a₁ a₂ a₃ |
        | b₁ b₂ b₃ |

Expand along the top row:
- i × (cover row 1 and column 1, then cross-multiply the 2×2 that's left)
- **minus** j × (cover column 2)
- **plus** k × (cover column 3)

The **− sign on j** comes from the cofactor sign pattern + − + (Week 6).

**Geometric meaning:**
- **Direction:** perpendicular to both a and b, given by the **right-hand rule**. Curl your fingers from a towards b; your thumb points along a×b.
- **Size:** |a×b| = |a||b| sin θ = the **area of the parallelogram** with sides a and b.

> **Why it is perpendicular:** check a·(a×b) = a₁(a₂b₃ − a₃b₂) − a₂(a₁b₃ − a₃b₁) + a₃(a₁b₂ − a₂b₁). Every term cancels with another, so the result is 0. The same works for b. That shows a×b ⊥ a and a×b ⊥ b.
> **Why its size is |a||b|sin θ:** with a little algebra (Lagrange's identity), |a×b|² = |a|²|b|² − (a·b)² = |a|²|b|²(1 − cos²θ) = |a|²|b|²sin²θ.

- **Properties:**
  - **anticommutative:** a×b = −b×a, so order matters
  - a×a = 0; parallel vectors give 0
  - k(a×b) = (ka)×b
  - a×(b + c) = a×b + a×c
  - i×j = k, j×k = i, k×i = j (cyclic), but j×i = −k
- **Not associative:** a×(b×c) ≠ (a×b)×c in general.

### Problem 2: torque as a cross product
- 🟢 **A-level link:** moment = F × perpendicular distance, with a "clockwise or anticlockwise" sense. In 3D you need the **axis** the force turns about, and the cross product gives it: **τ = r × F**, where r runs from the pivot to where the force acts.
- **Axes:** i horizontal, j vertical, k out of the screen. r = (1, 0, 0) m and F = (0, 50, 0) N.
- **Determinant:**
  - τ = i(0·0 − 0·50) − j(1·0 − 0·0) + k(1·50 − 0·0)
  - = **50k N·m**
- **Meaning:** a 50 N·m torque about the k-axis. The positive sign means **anticlockwise** seen from the front (thumb towards you).
- **Check the angle:** |r×F| = |r||F|sin θ, so sin θ = 50/(1 × 50) = 1 and θ = **90°**. The force is perpendicular to the arm, which gives the maximum turning effect.
- **Bolt example (Q&A, Stewart):** a 40 N force on a 0.25 m wrench at 75° to the wrench gives |τ| = 0.25 × 40 × sin 75° ≈ **9.66 N·m**. Only the force component perpendicular to the wrench (F sin θ) turns the bolt, which is exactly the A-level "perpendicular distance" idea.

### Problem 3: 2D equilibrium (a weight hanging from two wires)
A weight W = −100j N hangs at rest from wire 1 (50° above the horizontal, to the left) and wire 2 (32°, to the right).
- 🟢 **A-level link:** "resolve horizontally and vertically". Here it is done systematically with vectors.
- **(a) Unit directions** (size 1, pointing *away from the knot along each wire*):
  - t̂₁ = (−cos 50°, sin 50°), negative x because it points left
  - t̂₂ = (cos 32°, sin 32°)
  - So T₁ = T₁t̂₁ and T₂ = T₂t̂₂, where T₁ and T₂ are the unknown magnitudes.
- **(b) Equilibrium:** a body at rest has zero resultant force: **W + T₁ + T₂ = 0**, so T₁ + T₂ = 100j.
- **(c) Compare components** (two vectors are equal only if every component is):
  - i: −T₁cos 50° + T₂cos 32° = 0 … (1)
  - j: T₁sin 50° + T₂sin 32° = 100 … (2)
- **Solve by substitution:**
  - From (1): T₂ = T₁cos 50°/cos 32°.
  - Into (2): T₁sin 50° + T₁(cos 50°/cos 32°)sin 32° = 100, i.e. T₁(sin 50° + cos 50° tan 32°) = 100.
  - sin 50° = 0.7660 and cos 50° tan 32° = 0.6428 × 0.6249 = 0.4017, so **T₁ = 100/1.1677 = 85.64 N**.
  - **T₂** = 85.64 × 0.6428/0.8480 = **64.91 N**.
- **Vectors:** T₁ ≈ (−55.05, 65.60) N and T₂ ≈ (55.05, 34.40) N. Check: the x-parts cancel and the y-parts add to 100 ✓.
- **Meaning:** the **steeper wire carries more load**. As both wires approach horizontal, the tensions grow without limit: a nearly flat cable needs huge tension. That's why suspension bridges and tensile roofs need sag.
- 🟠 **Matrix view (Week 6):** the system is [[−cos 50°, cos 32°], [sin 50°, sin 32°]](T₁, T₂)ᵀ = (0, 100)ᵀ. In MATLAB: `T = A\b`.

### Problem 4: 3D cables (a tethered hot-air balloon)
A balloon at D = (0, 30, 0) m (y vertical) is held by cables to A = (−20, 0, 0), B = (30, 0, 20) and C = (0, 0, −20). Each grid square is 10 m.
- **(a) Cable vectors and lengths:** vector = end − start, length = magnitude.
  - DA = (−20, −30, 0), so L_A = √(400 + 900 + 0) = √1300 = 10√13 ≈ **36.06 m**
  - DB = (30, −30, 20), so L_B = √(900 + 900 + 400) = √2200 = 10√22 ≈ **46.90 m**
  - DC = (0, −30, −20), so L_C = √1300 = 10√13 ≈ **36.06 m**
- **(b) Unit directions:** a cable can only *pull* along itself, so each tension is parallel to its cable:
  - â = DA/L_A = (−20, −30, 0)/(10√13)
  - b̂ = (30, −30, 20)/(10√22)
  - ĉ = (0, −30, −20)/(10√13)
- **Tensions:** A = |A|â, B = |B|b̂, C = |C|ĉ.
  - For example, A = |A|(−0.555, −0.832, 0): about 83% of cable A's tension pulls the balloon down.
- **Next step** (not on the slide): add the net lift L j and set ΣF = 0. That gives three scalar equations (x, y, z) in three unknowns |A|, |B|, |C|: a 3×3 linear system, solved in Week 6.

### Problem 5: exam-style question (vector triple product)
a = (3, −2, 1), b = (−1, 3, 4), c = (2, 1, −3).
- **(a) Work out the inner bracket first.**
  - b×c = i(3·(−3) − 4·1) − j((−1)(−3) − 4·2) + k((−1)·1 − 3·2)
  - = i(−9 − 4) − j(3 − 8) + k(−1 − 6) = **(−13, 5, −7)**
- Then a×(b×c) = i((−2)(−7) − 1·5) − j(3·(−7) − 1·(−13)) + k(3·5 − (−2)(−13)):
  - i: 14 − 5 = 9
  - j: −(−21 + 13) = 8
  - k: 15 − 26 = −11
  - Result: **(9, 8, −11)**
- **(b)**
  - a·c = 6 − 2 − 3 = 1 and a·b = −3 − 6 + 4 = −5
  - (a·c)b − (a·b)c = 1·b + 5c = (−1, 3, 4) + (10, 5, −15) = **(9, 8, −11)**
- The answers agree. This illustrates the identity **a×(b×c) = (a·c)b − (a·b)c**, the "BAC − CAB" rule: a×(b×c) lies in the plane of b and c.

### Q&A exercise: block on a ramp
A block of weight W = −mg j sits on a ramp inclined at α.
- **Direction along the ramp** (up the slope): f̂ = (cos α, sin α).
- **Component of weight along the ramp:** W·f̂ = −mg sin α (negative: it points down the slope).
- **Perpendicular part:** W − (W·f̂)f̂, with magnitude **mg cos α**, pressing into the ramp.
- 🟢 This reproduces the A-level results mg sin α and mg cos α, without needing to "see" the angle in a diagram. Friction must supply mg sin α; the normal reaction is mg cos α.

### ⚠️ Common mistakes and misconceptions
- **Forgetting the minus on the j term** of the cross product.
- **Order in cross products:** r×F, not F×r. Swapping them flips the sign and reverses the direction of rotation.
- **"The dot product gives a vector."** It gives a scalar. The cross product gives a vector.
- **Using the wrong angle:** θ is the angle *between the vectors* placed tail to tail, not an angle to some axis.
- **Unit-vector direction for tensions:** a tension pulls the body *towards* the anchor, so use D→anchor (anchor − D), not anchor→D.
- **Degrees vs radians** on your calculator.
- **"Equilibrium means no forces."** It means the forces *sum* to zero (and, for rigid bodies, so do the moments).

### Assumptions and limitations
- Wires and cables are **weightless** and **inextensible**, and can only pull.
- Forces act at single points (the knot, the balloon), a **particle model**.
- The torque problem ignores the bolt's friction and thread geometry.
- The balloon problem ignores wind; a horizontal wind load would be one more vector in ΣF = 0.

### Connections
- **BARC0006 Structures:** equilibrium ΣF = 0 and ΣM = 0 in vector form; truss members are 3D vectors; moments = r×F.
- **BARC0001 Building Physics, solar radiation:** the energy hitting a façade depends on cos θ between the sun's direction and the surface **normal**, which is a dot product of unit vectors.
- **Rhino/Grasshopper:**
  - The *Vector Cross Product* component gives surface normals; the *Dot Product* component gives angles (for example, orienting panels to the sun).
  - The *Unit Vector* component normalises a vector.
- **Architecture:** cable-net and tensile structures (e.g. the Munich Olympic roof) are designed by resolving cable tensions exactly like Problems 3 and 4.

### Try it in MATLAB and Python
```matlab
a = [3 -2 1]; b = [-1 3 4]; c = [2 1 -3];   % row vectors
dot(a, c)                % 1  (dot product)
cross(b, c)              % [-13 5 -7]
cross(a, cross(b, c))    % [9 8 -11]
norm([-20 -30 0])        % 36.06  (length of cable A)
A = [-cosd(50) cosd(32); sind(50) sind(32)];  % cosd/sind take degrees
T = A \ [0; 100]         % solves A*T = b  ->  [85.64; 64.91]
```
- `[3 -2 1]` makes a row vector. Spaces or commas separate entries, and semicolons start a new row.
- `cosd` and `sind` work in **degrees**; `cos` and `sin` use radians.
- `A \ b` ("backslash") solves the linear system A·T = b. It is more accurate than `inv(A)*b`.
- Python equivalent: `import numpy as np`, then `np.dot`, `np.cross`, `np.linalg.norm` and `np.linalg.solve(A, b)`.

## Flashcards
- Dot product (components) :: a·b = a₁b₁ + a₂b₂ + a₃b₃, a scalar.
- Dot product (geometric) :: a·b = |a||b|cos θ, where θ is the angle between the vectors tail to tail.
- Why a·b = |a||b|cos θ :: Expand |a−b|² with components and compare it with the cosine rule.
- Meaning of a·b :: |a| × (the length of b's shadow on a); zero if perpendicular, negative if θ > 90°.
- Work done :: W = F·d; only the force component along the displacement does work.
- Cross product determinant :: |i j k; a₁ a₂ a₃; b₁ b₂ b₃|, with a minus sign on the j term.
- |a×b| :: |a||b| sin θ, the area of the parallelogram on a and b.
- Direction of a×b :: Perpendicular to both, by the right-hand rule (fingers a → b, thumb = a×b).
- a×b vs b×a :: a×b = −(b×a); order matters.
- Torque :: τ = r×F, with r from the pivot to the point of application; |τ| = |r||F|sin θ, the 3D form of moment = F × perpendicular distance.
- i×j, j×k, k×i :: k, i, j (cyclic); reversing the order gives the negative.
- Unit vector :: â = a/|a|.
- Force along a cable :: T = |T| × (anchor − attachment point)/length.
- Scalar projection of b on a :: (a·b)/|a|.
- Vector projection of b on a :: ((a·b)/|a|²) a.
- Vector triple product :: a×(b×c) = (a·c)b − (a·b)c (BAC − CAB).
- Equilibrium of a particle :: ΣF = 0, i.e. ΣFx = ΣFy = ΣFz = 0.
- Why the steeper wire carries more load :: It is closer to vertical, so it supplies more of the upward force; flatter cables need much higher tension.
- Mistake: r×F vs F×r :: Swapping the order reverses the sign (and the sense of rotation).
- MATLAB solve A·x = b :: x = A\b; use cosd/sind for degrees.

## Questions
- Prove that a·b = |a||b|cos θ. :: Draw the triangle with sides a, b and a−b. The cosine rule gives |a−b|² = |a|² + |b|² − 2|a||b|cos θ. Expanding with components gives |a−b|² = |a|² + |b|² − 2(a₁b₁ + a₂b₂ + a₃b₃). Comparing: a·b = |a||b|cos θ.
- A 100 N weight hangs from two wires at 50° and 32° to the horizontal. Find the tensions. :: Equilibrium T₁ + T₂ + W = 0. In i: T₂cos32° = T₁cos50°. In j: T₁sin50° + T₂sin32° = 100. Substituting: T₁ = 100/(sin50° + cos50°tan32°) = 85.64 N and T₂ = 85.64cos50°/cos32° = 64.91 N.
- Show that a×b is perpendicular to a. :: a·(a×b) = a₁(a₂b₃ − a₃b₂) − a₂(a₁b₃ − a₃b₁) + a₃(a₁b₂ − a₂b₁). The terms cancel in pairs, giving 0, so a ⊥ a×b.
- Find the torque of F = (0, 50, 0) N acting at r = (1, 0, 0) m and interpret it. :: τ = r×F = 50k N·m: a turning effect about the k-axis, anticlockwise when viewed from +k. |τ| = |r||F|sin θ gives θ = 90°, the maximum possible torque for those magnitudes.
- Find the lengths and unit vectors of cables from a balloon at (0,30,0) to (−20,0,0), (30,0,20) and (0,0,−20), and explain how you would find the tensions. :: DA = (−20,−30,0), L = √1300 ≈ 36.06 m. DB = (30,−30,20), L = √2200 ≈ 46.90 m. DC = (0,−30,−20), L ≈ 36.06 m. Each unit vector = vector/length. Write each tension as magnitude × unit vector, add the lift force, and set the x, y, z sums to zero: three equations for the three magnitudes.
- Verify a×(b×c) = (a·c)b − (a·b)c for a = (3,−2,1), b = (−1,3,4), c = (2,1,−3). :: b×c = (−13, 5, −7), so a×(b×c) = (9, 8, −11). a·c = 1 and a·b = −5, so b + 5c = (9, 8, −11). ✓
- Use vectors to find the components of the weight of a block on a ramp at angle α. :: f̂ = (cos α, sin α) up the ramp. W·f̂ = (0,−mg)·(cos α, sin α) = −mg sin α along the ramp (down the slope). The perpendicular part has magnitude √(m²g² − m²g²sin²α) = mg cos α.

## Quiz
- What is the work done by F = (57.34, 40.15) N over d = (100, 0) m? | *5734 J | 9749 J | 4015 J | 0 J :: W = 57.34×100 + 40.15×0.
- r = (1,0,0) m and F = (0,50,0) N. What is τ = r×F? | *50k N·m | −50k N·m | 50i N·m | 50j N·m :: The k component is 1·50 − 0·0.
- If a·b < 0, the angle between a and b is: | *Greater than 90° | Exactly 90° | Less than 90° | 0° :: cos θ < 0.
- Which statement about the cross product is true? | *a×b = −(b×a) | a×b = b×a | a×a = |a|² | a×b is a scalar :: It is anticommutative and vector-valued.
- What is |a×b| geometrically? | *The area of the parallelogram on a and b | The length of a's projection on b | The volume of a cube | The angle between them :: |a||b|sin θ = base × height.
- What is the length of the cable from (0,30,0) to (−20,0,0)? | *√1300 ≈ 36.1 m | 50 m | √500 ≈ 22.4 m | 30 m :: |(−20,−30,0)| = √(400+900).
- For the two-wire problem, which wire carries more tension? | *The steeper one, at 50° | The shallower one, at 32° | They are equal | Neither; tension is zero :: The steeper wire supplies more of the upward force.
- What is a×(b×c) equal to? | *(a·c)b − (a·b)c | (a·b)c − (a·c)b | (a×b)×c | 0 :: The BAC − CAB identity.
- In MATLAB, which command solves A·x = b? | *x = A\b | x = b/A | x = A*b | x = dot(A,b) :: Backslash solves linear systems.
- Swapping r×F to F×r: | *Reverses the direction of the torque | Leaves it unchanged | Doubles it | Makes it zero :: The cross product is anticommutative.
