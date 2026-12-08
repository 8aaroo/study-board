---
id: BARC0006-structures-2
course: BARC0006
week: Structural Mechanics: Lecture 2
title: Ways to represent stress: stress transformation, principal stresses and Mohr's circle
lecturer: Dr Fabio Freddi
sources: 02_BARC0006_Lecture_2.pdf; 02_BARC0006_Notes - Derivation Eq Plane-Stress Transf - 2.pdf
related: 02A_BARC0006_Worksheet_2A.pdf; 02A_BARC0006_Worksheet_2A - Solutions.pdf; 02A_BARC0006_Worksheet_2A - Solution Problem 1 - Mohrs Circle.pdf
---
## Summary
- **Stress** is the intensity of internal force per unit area at a point: σ = lim ΔF/ΔA, in Pa (N/m²) or MPa (N/mm²). The **normal** stress σ acts perpendicular to the area (tension pulls, compression pushes). The **shear** stress τ acts along it.
- In 3D there are 9 stress components. Moment equilibrium of a tiny cube gives τxy = τyx, τxz = τzx and τyz = τzy, leaving 6 independent ones. **Plane stress** keeps just σx, σy and τxy.
- On a plane rotated by θ (anticlockwise positive), equilibrium of a wedge gives the **transformation equations**:
  - σx′ = (σx+σy)/2 + (σx−σy)/2·cos 2θ + τxy sin 2θ
  - τx′y′ = −(σx−σy)/2·sin 2θ + τxy cos 2θ
- **Principal stresses** (maximum and minimum normal stress, with zero shear) are σ₁,₂ = (σx+σy)/2 ± √[((σx−σy)/2)² + τxy²], on planes tan 2θp = τxy/((σx−σy)/2).
- **Mohr's circle** draws all of this: centre (σavg, 0), radius R = √[((σx−σy)/2)² + τxy²]. Rotating the element by θ moves you 2θ around the circle in the same direction.

## Key ideas
- Why stresses matter: materials fail when a combination of σ and τ gets too large, possibly on an *inclined* plane. Finite-element (FEM) software outputs stresses, and you need to understand them to judge its results.
- A plane through a body that's in equilibrium cuts it into parts that are each in equilibrium. That's how internal stresses are found.
- An axially loaded bar has only σ on a normal cut, but both σ and τ on an inclined cut.
- Sign conventions (Freddi/Hibbeler): θ positive anticlockwise; σ positive in tension; τxy positive when it acts in +y on the +x face.
- σx′ + σy′ = σx + σy: the sum of normal stresses doesn't depend on the orientation.
- On Mohr's circle the τ axis points **downward**, and the reference point A = (σx, τxy) represents the x face (θ = 0°).

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths: resolving forces; equilibrium; trig identities: sin 2θ = 2 sin θ cos θ, cos²θ = (1 + cos 2θ)/2, sin²θ = (1 − cos 2θ)/2; differentiating to find maxima and minima; the circle equation (x − a)² + (y − b)² = r².
> - 🟢 A-level Physics (if taken): stress = force/area, tensile vs compressive.
> - 🔁 Lecture 1: equilibrium; internal forces from cutting a body; σ = F/A, σ = Eε.
> - 🔁 ENGF0003 Week 6: rotations of axes; eigenvalues. Principal stresses are the eigenvalues of the stress matrix [[σx, τxy], [τxy, σy]].
> - 🟠 New at university: **stress as a quantity at a point** with several components; the **stress tensor**; **stress transformation**; **principal stresses**; **Mohr's circle**. All taught from first principles below.

### The big picture
A beam, a column or a concrete wall carries load through **internal forces**. At any point inside, the material is being pulled, pushed and sheared, and how much depends on the **direction** you look in. Cracks in concrete beams near the supports run at about 45° because the largest tension there acts on a *diagonal* plane. Mohr's circle tells you which plane, and how big. FEM software produces colour plots of **maximum and minimum principal stress** (shown in the lecture for a beam). This lecture is what lets you read them.

### Part 1: Materials and stresses
- **Material behaviour** is described by its **stress–strain diagram** (see the Materials lectures) and where the current state sits on it.
- **Simple case, an axially loaded prismatic element:** σ = F/A and ε = σ/E.
- **Complex geometries and loads** (FEM software): understanding the meaning and behaviour of stresses is *indispensable* for understanding the software's results.

**Internal equilibrium:**
- A body in equilibrium has zero resultant force and moment (ΣFx = 0, ΣFy = 0, ΣM_O = 0).
- To see what's happening *inside*, analyse **portions** of the body. **If a body in equilibrium is split into parts, each part must be in equilibrium.** The internal forces on the cut keep each part balanced, and the stresses are how those internal forces are distributed over the cut.

### Definition of stress 🟠
- Take a small area ΔA through a point, carrying force ΔF. **Stress = lim(ΔA→0) ΔF/ΔA**: the *intensity* of force at that point.
- Units: **N/m² = Pa**, and **N/mm² = MPa**. Structural engineers mostly use MPa.
- **Normal stress σ:** the intensity of force acting **normal** (perpendicular) to ΔA: σz = lim ΔFz/ΔA.
  - If σ **pulls** on ΔA it is **tensile** (positive).
  - If it **pushes**, it is **compressive** (negative).
- **Shear stress τ:** the intensity of force acting **tangent** to ΔA:
  - τzx = lim ΔFx/ΔA and τzy = lim ΔFy/ΔA
  - **First subscript** = the orientation of ΔA (the direction of its normal, here z). **Second subscript** = the axis along which the shear acts.

> **Why the limit?** Stress usually varies from point to point (e.g. bending: tension at the bottom of a beam, compression at the top). Shrinking ΔA to zero gives the value *at a point*, just as dy/dx gives the slope at a point.

### General state of stress: 9 components, only 6 independent
- A small cube with faces normal to x, y and z has, on each face, one normal and two shear stresses:
  - σx, σy, σz
  - τxy, τxz, τyx, τyz, τzx, τzy
  - That's **9 components of stress**.
- **Moment equilibrium of the cube** (rotation about the x-axis):
  - Shear τzy acts on the top face (area dx·dy), with lever arm dz.
  - Shear τyz acts on the side face (area dx·dz), with lever arm dy.
  - ΣM = 0: −τzy(dy dx)dz + τyz(dx dz)dy = 0.
  - So τzy dx dy dz = τyz dx dy dz, giving **τzy = τyz**.
- Likewise **τxy = τyx** and **τzx = τxz**. Shear stresses on perpendicular faces are equal ("complementary shear"), so only **6 components are independent**.
- 🟠 **The stress tensor:** these can be arranged in a symmetric 3×3 matrix:

  [σx τxy τxz; τxy σy τyz; τxz τyz σz]

### Plane stress
- Many structural elements can be analysed **in a single plane** (thin plates, walls, the web of a beam), where the stresses perpendicular to the plane are zero: σz = τxz = τyz = 0.
- The state of **plane stress** is then **two normal components and one shear component: σx, σy and τxy = τyx**.

### Normal and shear stresses on inclined sections
- A bar of cross-section A is pulled by a force P. Cut it at a point B:
  - **Normal section:** only normal stress, **σ = P/A**.
  - **Inclined section** at angle θ: its area is larger, **A/cos θ**. P resolves into a component normal to the cut, **N = P cos θ**, and one along it, **V = P sin θ**.
  - So σ = N/(A/cos θ) = **(P/A)cos²θ** and τ = V/(A/cos θ) = **(P/A)sin θ cos θ = (P/2A)sin 2θ**.
- **Insight:** even a simple pull produces **shear** on inclined planes, at most **P/(2A) at θ = 45°**. That's why ductile metals in a tensile test yield along ~45° slip planes: they fail in shear. (The formulas above are my working; the slide shows the resolution into N and V.)

### Part 2: the plane-stress transformation equations
**Why we need them:** the stresses are known in the x, y axes, but we may need them in rotated axes x′, y′. A material may yield or fail under combinations of σ and τ that occur on an **inclined** section.

**Sign conventions** (learn these exactly):
- The angle **θ is positive anticlockwise**, from x to x′.
- **Normal stresses** σx and σx′ are positive if they act in the +x (+x′) direction on the positive face, i.e. **tension positive**.
- **Shear stresses** τxy and τx′y′ are positive if they act in the +y (+y′) direction on the positive x (x′) face.
- For plane stress, σz = 0.

**Derivation, step by step** (from Dr Freddi's handwritten notes):
1. Cut the element with a plane whose outward normal is x′, at angle θ to x. This gives a triangular **wedge**.
   - The inclined face has area ΔA.
   - The vertical face (normal x) has area **ΔA cos θ**.
   - The horizontal face (normal y) has area **ΔA sin θ**.
2. The forces on each face are stress × area:
   - Inclined face: σx′ΔA (along x′) and τx′y′ΔA (along y′).
   - Vertical face: σx ΔA cos θ and τxy ΔA cos θ.
   - Horizontal face: σy ΔA sin θ and τxy ΔA sin θ.
3. **ΣFx′ = 0:** resolve every force along x′. A force along x has component cos θ along x′; a force along y has component sin θ.
   - σx′ΔA − (τxy ΔA sin θ)cos θ − (σy ΔA sin θ)sin θ − (τxy ΔA cos θ)sin θ − (σx ΔA cos θ)cos θ = 0
4. Cancel ΔA and collect terms:
   - **σx′ = σx cos²θ + σy sin²θ + τxy(2 sin θ cos θ)**
5. Use the double-angle identities cos²θ = (1 + cos 2θ)/2, sin²θ = (1 − cos 2θ)/2 and 2 sin θ cos θ = sin 2θ:
   - σx′ = σx(1 + cos 2θ)/2 + σy(1 − cos 2θ)/2 + τxy sin 2θ
   - **σx′ = (σx + σy)/2 + (σx − σy)/2 · cos 2θ + τxy sin 2θ**
6. **ΣFy′ = 0:** resolve along y′ (a force along x has component −sin θ; one along y has cos θ).
   - τx′y′ΔA + (τxy ΔA sin θ)sin θ − (σy ΔA sin θ)cos θ − (τxy ΔA cos θ)cos θ + (σx ΔA cos θ)sin θ = 0
7. This gives τx′y′ = (σy − σx)sin θ cos θ + τxy(cos²θ − sin²θ). With sin θ cos θ = (sin 2θ)/2 and cos²θ − sin²θ = cos 2θ:
   - **τx′y′ = −(σx − σy)/2 · sin 2θ + τxy cos 2θ**
8. **σy′:** the y′ axis is 90° from x′, so replace θ by θ + 90°. Then cos 2(θ + 90°) = −cos 2θ and sin 2(θ + 90°) = −sin 2θ (shifting 2θ by 180° flips the sign):
   - **σy′ = (σx + σy)/2 − (σx − σy)/2 · cos 2θ − τxy sin 2θ**

> **Why everything depends on 2θ:** a plane and the plane 180° away are the *same* plane (just the other face), so the stress must repeat every 180° of θ, i.e. every 360° of 2θ. Note σx′ + σy′ = σx + σy for every θ: this **invariant** is a quick check on your arithmetic.

### Example 1 (Worksheet 2A, Problem 1): stresses on a rotated element
**Given:** σx = −80 MPa (compression), σy = 40 MPa (tension), τxy = −30 MPa. Find the stresses on an element rotated **30° clockwise**, so **θ = −30°**.
- (σx + σy)/2 = −20 and (σx − σy)/2 = −60. For θ = −30°: cos(−60°) = 0.5 and sin(−60°) = −0.866.
- **Plane CD (x′ face):**
  - σx′ = −20 + (−60)(0.5) + (−30)(−0.866) = −20 − 30 + 25.98 = **−24.02 MPa**
  - τx′y′ = −(−60)(−0.866) + (−30)(0.5) = −51.96 − 15 = **−66.96 MPa**
- **Plane BC (y′ face):** use the σy′ formula with θ = −30°, or the σx′ formula with θ = +60°:
  - σy′ = −20 − (−60)(0.5) − (−30)(−0.866) = −20 + 30 − 25.98 = **−15.98 MPa**
- **Check:** σx′ + σy′ = −40 = σx + σy ✓
- **Meaning of the signs:** negative σx′ acts in the −x′ direction (compression); negative τx′y′ acts in the −y′ direction on the x′ face.
- ⚠️ The lecture's final sketch labels one value "24.2 MPa"; the calculated value is 24.02 MPa.

### Principal stresses: the maximum and minimum normal stress
- **Engineering question:** at what orientation is the normal stress largest or smallest? That's where materials weak in tension (like concrete) crack.
- 🟢 **Use calculus:** differentiate σx′ with respect to θ and set the result to zero:
  - dσx′/dθ = (σx − σy)/2·(−2 sin 2θ) + τxy(2 cos 2θ) = 0
  - So **tan 2θp = τxy / ((σx − σy)/2)**
- tan repeats every 180°, so 2θp has two solutions 180° apart. **θp₁ and θp₂ are 90° apart**: the two principal planes are perpendicular.
- **Substituting back** (form a right triangle with sides (σx − σy)/2 and τxy, hypotenuse R):
  - **σ₁,₂ = (σx + σy)/2 ± √[((σx − σy)/2)² + τxy²]**, with σ₁ > σ₂
- **On the principal planes, τx′y′ = 0.** Compare the condition dσx′/dθ = 0 with the τx′y′ formula: dσx′/dθ = 2τx′y′, so the maximum normal stress occurs exactly where the shear vanishes.
- 🔁 **Link to ENGF0003 Week 6:** σ₁ and σ₂ are the **eigenvalues** of [[σx, τxy], [τxy, σy]], and the principal directions are its eigenvectors.

### Example 2 (Worksheet 2A, Problem 2): principal stresses and their planes
**Given:** σx = −20 MPa, σy = 90 MPa, τxy = 60 MPa.
- **Principal stresses:**
  - (σx + σy)/2 = 35 and (σx − σy)/2 = −55
  - σ₁,₂ = 35 ± √(55² + 60²) = 35 ± √6625 = 35 ± 81.4
  - **σ₁ = 116 MPa, σ₂ = −46.4 MPa**
- **Orientation:** tan 2θp = 60/(−55), so 2θp = −47.49° and θp = **−23.7°**.
- **Which principal stress is on that plane?** Substitute θ = −23.7° into σx′: 35 + (−55)cos(−47.49°) + 60 sin(−47.49°) = 35 − 37.16 − 44.23 = **−46.4 MPa = σ₂**. So **θp₂ = −23.7°**.
- **The other plane:** θp₁ = θp₂ + 90° = **66.3°**, where σ₁ = 116 MPa acts. No shear stress acts on this element.

### Part 3: Mohr's circle, a graphical solution
**Derivation:**
1. Rearrange the σx′ equation to put the average on the left:
   - σx′ − (σx + σy)/2 = (σx − σy)/2 · cos 2θ + τxy sin 2θ … (1)
   - τx′y′ = −(σx − σy)/2 · sin 2θ + τxy cos 2θ … (2)
2. Square both and add.
   - **Left side:** (σx′ − (σx + σy)/2)² + τx′y′² … (3)
   - **Right side:** the cross terms ±2·((σx − σy)/2)τxy sin 2θ cos 2θ cancel, leaving ((σx − σy)/2)²(cos²2θ + sin²2θ) + τxy²(sin²2θ + cos²2θ) = **((σx − σy)/2)² + τxy²** … (4). **θ has disappeared.**
3. So **(σx′ − σavg)² + (τx′y′ − 0)² = R²**, with:
   - **σavg = (σx + σy)/2**
   - **R = √[((σx − σy)/2)² + τxy²]**
4. 🟢 This is the circle equation (x − a)² + (y − b)² = r², with **centre (σavg, 0)** and **radius R**: **Mohr's circle**, after the German engineer **Otto Mohr (1835–1918)**.

**Reading it:**
- **Each point on the circle is a pair (σx′, τx′y′)**: the stresses on one plane through the point, at one specific θ.
- **A rotation θ of the element is a rotation 2θ on the circle, in the same direction.**
- **Axes (as on the slides, following Hibbeler):** σ horizontal, positive to the right; **τ positive downward**.
  - Point **A = (σx, τxy)** is the x face (θ = 0°). Point **G = (σy, −τxy)** is the y face (θ = 90°), diametrically opposite (2θ = 180°).

**Construction, step by step** (as in the lecture):
1. Plot the **centre C(σavg, 0)**.
2. Plot the **reference point A(σx, τxy)**, for θ = 0°.
3. Calculate the **radius R** (it equals the distance CA).
4. **Principal stresses:** the circle crosses the σ axis at **B(σ₁, 0)** and **D(σ₂, 0)**, so σ₁ = σavg + R and σ₂ = σavg − R. The angle from CA to CB is 2θp₁, and from CA to CD is 2θp₂.
5. **Stress on an arbitrary plane θ:** rotate 2θ from CA in the same sense to point **P**. Its coordinates are (σx′, τx′y′).
- Bonus (not on these slides): the top and bottom points of the circle give the **maximum in-plane shear stress τmax = R**, on planes 45° from the principal planes.

### Example 3 (Worksheet 2A, Problem 3): principal stresses by Mohr's circle
**Given:** a point on a solid shaft with σx = −12 MPa, σy = 0 and τxy = −6 MPa.
1. **Centre:** σavg = (−12 + 0)/2 = **−6 MPa**, so C(−6, 0).
2. **Reference point:** A(−12, −6). With τ positive downward, A is plotted *above* the σ axis.
3. **Radius:** R = √((−12 − 0)/2)² + (−6)²) = √(36 + 36) = **8.49 MPa**.
4. **Principal stresses:**
   - **σ₁ = −6 + 8.49 = 2.49 MPa** (point B)
   - **σ₂ = −6 − 8.49 = −14.49 MPa** (point D)
5. **Orientation:** the angle from CA to CD (anticlockwise) is 2θp₂ = tan⁻¹(6/(12 − 6)) = 45°, so **θp₂ = 22.5°**. The x′ axis, carrying σ₂, is 22.5° anticlockwise from x.

### Example 4 (Worksheet 2A, Problem 4): stresses on a rotated element by Mohr's circle
**Given:** σx = −8 MPa, σy = 12 MPa, τxy = −6 MPa. Rotate the element **30° anticlockwise**.
1. **Centre:** σavg = (−8 + 12)/2 = 2, so C(2, 0).
2. **Reference point:** A(−8, −6).
3. **Radius:** R = √(10² + 6²) = **11.66 MPa**.
4. **Point P (the x′ face):** rotate **2 × 30° = 60° anticlockwise** from CA.
   - The angle of CA below the horizontal (on the left side) is φ = tan⁻¹(6/(8 + 2)) = 30.96°.
   - The angle of CP from the horizontal is then ψ = 60° − 30.96° = 29.04°.
   - **σx′ = −(11.66 cos 29.04° − 2) = −8.20 MPa** (the worksheet gives −8.19)
   - **τx′y′ = 11.66 sin 29.04° = 5.66 MPa**
5. **Point Q (the adjacent face, 90° further, i.e. 180° round the circle):**
   - **σy′ = 2 + 11.66 cos 29.04° = 12.20 MPa** (12.19)
   - τ = **−5.66 MPa**
6. **Check with the equations:** σx′ = 2 + (−10)(0.5) + (−6)(0.866) = −8.20 ✓ and τx′y′ = 10(0.866) − 6(0.5) = 5.66 ✓.

### Stresses in a beam (FEM) and how it all fits together
- The lecture shows FEM contour plots of **maximum** and **minimum principal stresses** in a beam.
  - Tension trajectories curve from the bottom at midspan up towards the supports.
  - That's why reinforcement and cracks in concrete beams follow those curves.
- **Chain of ideas:** external forces → equilibrium of a rigid body → **internal resultant loadings** (internal forces) → their decomposition (N, V, M; Lectures 3–4) → **stresses** → transformation and principal stresses → failure checks.

### Textbook (Hibbeler, 4th ed.)
- Ch. 7.1–7.3: general definition of stress.
- Ch. 14.1–14.4: plane-stress transformation, general equations, principal stresses, Mohr's circle (plane stress).

### ⚠️ Common mistakes and misconceptions
- **Wrong sign for θ:** clockwise rotation is **negative** (Example 1 uses θ = −30°).
- **Wrong sign for τxy:** check the shear arrow on the **right-hand (+x) face**. Pointing up (+y) means positive; pointing down means negative.
- **Using θ instead of 2θ on Mohr's circle**, or rotating the wrong way.
- **Plotting A with the τ axis upward.** The course draws τ positive **downward**. If you use upward, rotations on the circle reverse.
- **Assuming the first root of tan 2θp gives σ₁.** Substitute back to see which principal stress it gives (Example 2: θp = −23.7° gives σ₂).
- **Forgetting that the principal planes carry zero shear**, and are 90° apart on the element but 180° apart on the circle.
- **"Pure tension has no shear."** It has none on the normal section, but on 45° planes τ = P/(2A).

### Assumptions and limitations
- **Plane stress:** σz = τxz = τyz = 0. Valid for thin plates and walls, not for thick solids.
- **Stress at a point** assumes a continuous material. At very small scales (grains, aggregate in concrete) this breaks down.
- The transformation equations come from **equilibrium only**, so they hold for *any* material, elastic or not. Only *failure criteria* depend on the material.

### Connections
- **ENGF0003 Week 6:** principal stresses = eigenvalues; principal directions = eigenvectors; rotation of axes.
- **Lectures 3–4:** shear force V and bending moment M produce σ and τ in beams; principal stresses show where cracks form.
- **Materials (concrete, steel):** concrete is weak in tension, so it cracks perpendicular to σ₁. Steel yields in shear (≈45° slip). Failure criteria use σ₁, σ₂ or τmax.
- **Architecture:** shell and form-finding design (e.g. Nervi's floor ribs following principal stress lines; isostatic rib patterns) literally draws Mohr's principal directions into the architecture. In Grasshopper/Karamba3D you can plot principal stress lines to generate rib layouts.

### Try it in MATLAB: transformation and principal stresses
```matlab
sx = -20; sy = 90; txy = 60;            % MPa (Example 2)
avg = (sx + sy)/2;  R = sqrt(((sx - sy)/2)^2 + txy^2);
s1 = avg + R, s2 = avg - R              % 116.4 and -46.4
thp = 0.5*atand(txy/((sx - sy)/2))      % -23.7 degrees
S = [sx txy; txy sy];
eig(S)                                  % same principal stresses (eigenvalues)
th = -30;                               % rotate 30 deg clockwise (Example 1 data)
sx = -80; sy = 40; txy = -30;
sxp = (sx+sy)/2 + (sx-sy)/2*cosd(2*th) + txy*sind(2*th)     % -24.02
txyp = -(sx-sy)/2*sind(2*th) + txy*cosd(2*th)               % -66.96
```
- `atand` returns degrees; `cosd` and `sind` take degrees.
- Writing `s1 = ..., s2 = ...` on one line, separated by a comma, prints both.
- `eig(S)` confirms the principal stresses are the eigenvalues of the stress matrix.

## Flashcards
- Stress :: The intensity of internal force at a point: lim(ΔA→0) ΔF/ΔA; units Pa = N/m², MPa = N/mm².
- Normal vs shear stress :: Normal σ acts perpendicular to the area; shear τ acts tangent to it.
- Tensile vs compressive :: σ pulling on the area = tension (+); pushing = compression (−).
- Shear subscripts τzx :: The first subscript is the normal of the face (z); the second is the direction of the shear (x).
- Why only 6 independent stress components :: Moment equilibrium of a small cube gives τxy = τyx, τyz = τzy and τzx = τxz.
- Plane stress :: Only σx, σy and τxy are non-zero (σz = τxz = τyz = 0).
- Stresses on an inclined section of a bar :: σ = (P/A)cos²θ and τ = (P/2A)sin 2θ; maximum shear P/2A at 45°.
- Sign convention for θ :: Positive anticlockwise from x to x′.
- Sign convention for τxy :: Positive when it acts in +y on the +x face.
- σx′ transformation :: (σx+σy)/2 + (σx−σy)/2·cos2θ + τxy sin2θ.
- τx′y′ transformation :: −(σx−σy)/2·sin2θ + τxy cos2θ.
- σy′ transformation :: (σx+σy)/2 − (σx−σy)/2·cos2θ − τxy sin2θ (θ → θ+90°).
- Stress invariant :: σx′ + σy′ = σx + σy for every θ.
- Principal plane angle :: tan2θp = τxy/((σx−σy)/2); the two planes are 90° apart.
- Principal stresses :: σ₁,₂ = (σx+σy)/2 ± √[((σx−σy)/2)² + τxy²].
- Shear on principal planes :: Zero; dσx′/dθ = 2τx′y′.
- Mohr's circle centre and radius :: Centre (σavg, 0) with σavg = (σx+σy)/2; R = √[((σx−σy)/2)² + τxy²].
- Mohr's circle rotation rule :: Rotating the element by θ moves 2θ around the circle, in the same direction.
- Reference point A :: (σx, τxy), the x face at θ = 0°; the y face is G(σy, −τxy), diametrically opposite.
- τ axis on Mohr's circle (this course) :: Positive downward (Hibbeler convention).
- Maximum in-plane shear :: τmax = R, on planes 45° from the principal planes.
- Principal stresses and eigenvalues :: σ₁ and σ₂ are the eigenvalues of [[σx, τxy], [τxy, σy]].
- Otto Mohr :: German engineer (1835–1918) who devised the graphical circle.
- Why everything depends on 2θ :: A plane and the plane 180° away are the same plane, so stresses repeat every 180° of θ.

## Questions
- Derive σx′ = (σx+σy)/2 + (σx−σy)/2·cos 2θ + τxy sin 2θ from equilibrium of a wedge. :: The inclined face has area ΔA, the vertical face ΔA cos θ and the horizontal face ΔA sin θ. Resolving along x′: σx′ΔA = σxΔA cos²θ + σyΔA sin²θ + 2τxyΔA sin θ cos θ. Cancel ΔA and use cos²θ = (1+cos2θ)/2, sin²θ = (1−cos2θ)/2 and 2 sinθ cosθ = sin2θ.
- σx = −80, σy = 40, τxy = −30 MPa. Find the stresses on an element rotated 30° clockwise. :: θ = −30°. σx′ = −20 − 60cos(−60°) − 30sin(−60°) = −24.02 MPa. τx′y′ = 60sin(−60°) − 30cos(−60°) = −66.96 MPa. σy′ = −20 + 60cos(−60°) + 30sin(−60°) = −15.98 MPa. Check: the sum is −40 ✓.
- Find the principal stresses and planes for σx = −20, σy = 90, τxy = 60 MPa. :: σ₁,₂ = 35 ± √(55² + 60²) = 35 ± 81.4, so 116.4 and −46.4 MPa. tan2θp = 60/(−55) gives θp = −23.7°. Substituting shows σx′ = −46.4, so θp₂ = −23.7° and θp₁ = 66.3°.
- Show that the transformation equations describe a circle. :: Write σx′ − σavg = a cos2θ + τxy sin2θ and τx′y′ = −a sin2θ + τxy cos2θ, with a = (σx−σy)/2. Squaring and adding cancels the cross terms, leaving (σx′ − σavg)² + τx′y′² = a² + τxy² = R², a circle with centre (σavg, 0) and radius R.
- Use Mohr's circle to find the principal stresses for σx = −12, σy = 0, τxy = −6 MPa. :: C = (−6, 0), A = (−12, −6), R = √(36+36) = 8.49. σ₁ = 2.49 MPa and σ₂ = −14.49 MPa. 2θp₂ = tan⁻¹(6/6) = 45°, so θp₂ = 22.5° anticlockwise.
- Explain why a bar in pure tension can fail in shear. :: On a plane inclined at θ, τ = (P/2A)sin2θ, which is P/2A at 45°. Ductile metals are weaker in shear than this suggests in tension, so they yield along 45° slip planes even though the load is purely axial.
- Why is understanding stress transformation essential when using FEM software? :: FEM gives stress components or principal stresses at points; judging failure needs the right combination and orientation (e.g. maximum tension σ₁ for concrete cracking). Without understanding transformation you can't interpret the contour plots or check whether the results make sense.

## Quiz
- A shear arrow on the right (+x) face points downward. τxy is: | *Negative | Positive | Zero | Undefined :: Positive τxy acts in +y on the +x face.
- An element rotated 30° clockwise has θ = : | *−30° | +30° | +60° | −60° :: Anticlockwise is positive.
- Which quantity is unchanged by rotating the axes? | *σx′ + σy′ | σx′ | τx′y′ | σx′ − σy′ :: It always equals σx + σy.
- On the principal planes, the shear stress is: | *Zero | Maximum | Equal to σavg | Equal to R :: Principal planes carry no shear.
- What is the radius of Mohr's circle for σx = −12, σy = 0, τxy = −6 MPa? | *8.49 MPa | 6 MPa | 12 MPa | 2.49 MPa :: √(6² + 6²).
- Rotating the element by 30° corresponds on Mohr's circle to: | *60° in the same direction | 30° the same way | 60° the opposite way | 15° :: 2θ, same sense.
- What are the principal stresses for σx = −20, σy = 90, τxy = 60 MPa? | *116.4 and −46.4 MPa | 90 and −20 MPa | 35 and 81.4 MPa | 60 and −60 MPa :: 35 ± 81.4.
- The two principal planes on the element are separated by: | *90° | 180° | 45° | 30° :: They are 180° apart on the circle.
- Under pure axial tension P, the maximum shear stress on an inclined plane is: | *P/(2A) at 45° | P/A at 0° | 0 | P/A at 45° :: τ = (P/2A)sin2θ.
- How many independent stress components are there in 3D? | *6 | 9 | 3 | 4 :: Complementary shears are equal.
