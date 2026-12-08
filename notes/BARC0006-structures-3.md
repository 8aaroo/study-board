---
id: BARC0006-structures-3
course: BARC0006
week: Structural Mechanics: Lecture 3
title: Beams Part A: loads, supports, reactions, determinacy and stability
lecturer: Dr Fabio Freddi
sources: 03_BARC0006_Lecture_3.pdf; 03_BARC0006_Notes - Integration of distributed loads.pdf
related: 03_BARC0006_Worksheet_3.pdf; 03_BARC0006_Worksheet_3 - Solutions.pdf
---
## Summary
- **Loads** come in three categories: **dead** (permanent self-weight), **live** (people and furniture; values from design codes) and **environmental** (wind, snow, temperature, earthquake, floods).
- Loads can be **point loads** (N, kN), **line loads** (N/mm, kN/m) or **area loads** (N/mm², kN/m²).
- Any **distributed load** q(x) can be replaced by a single **resultant**:
  - magnitude R = ∫ q(x) dx (the area under the load diagram)
  - position x̄ = ∫ x q(x) dx / ∫ q(x) dx (the centroid of that area)
  - Uniform: wL at L/2. Triangular: wL/2 at 2L/3 from the zero end, i.e. L/3 from the large end.
- **Limit states:** the **ULS** (collapse or instability) and the **SLS** (deflection or vibration: unusable but not dangerous).
- **Supports:**
  - roller: 1 reaction (R_y)
  - pin: 2 (R_x, R_y)
  - fixed: 3 (R_x, R_y, M)
  - fixed with free translation: 2 (R_y, M)
- **Method for reactions:** identify the supports → name the unknowns → resolve forces → apply ΣFx = 0, ΣFy = 0, ΣM_A = 0.
- **Determinacy:** r = 3n means determinate; r > 3n means indeterminate (degree r − 3n).
- **Stability:** r < 3n means unstable. Even with r ≥ 3n, a structure is unstable if the reactions are all **parallel** or **concurrent**.

## Key ideas
- Structural analysis chain: **external load → reactions at supports → internal forces**.
- Self-weight per metre = cross-sectional area × unit weight (reinforced concrete 25 kN/m³).
- Imposed (live) loads come from design standards, e.g. office 2.5 kN/m² and dance floor 5 kN/m².
- Structural forms: trusses, cable-stayed, beams, frames, suspension, arches, 3D structures/shells, and combinations.
- Members: **bars** (axial force only), split into **ties** (tension) and **struts** (compression); **beams** (mainly vertical loads, bending); **columns** (mainly axial compression, often with bending too).
- Lecture sign convention: **→+, ↑+, and ↺+ (anticlockwise positive) for ΣM_A**. The worksheet solutions use a stated **clockwise-positive** moment about A. Either is fine if you state it and stick to it.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths (Mechanics): moments = force × perpendicular distance; equilibrium of a rigid body; resolving forces; centre of mass of a uniform rod or triangle.
> - 🟢 A-level Maths (Pure): integration of polynomials; area under a curve.
> - 🔵 Further Maths (Mechanics, if covered): centre of mass by integration, x̄ = ∫x dm / ∫dm. That's exactly the resultant-position formula here.
> - 🔁 Lecture 1: forces as vectors; resultants; moments; equilibrium ΣF = 0, ΣM = 0.
> - 🟠 New at university: load categories and design codes; limit states; idealised supports and their reactions; free body diagrams of beams; static determinacy and stability counting.

### The big picture
Every structure has one job: carry **external loads** safely to the ground. Analysis follows a chain:
1. **Loads**: what acts on the structure.
2. **Reactions**: how the supports push back.
3. **Internal forces** (Lecture 4): how the load travels through each member.
4. **Stresses** (Lecture 2): whether the material can take it.

This lecture covers steps 1–2. Example: the Forth Bridge (cantilever truss): its loads go through its members to its piers.

### Part 1: Loads
#### Dead loads (self-weight, permanent partitions, finishes)
- **Permanent** loads that act on the structure for its entire life span.
- **Self-weight of a member = volume × unit weight.**
- **Worked example (from the slide):** a 5 m reinforced-concrete beam with cross-section 0.25 m × 0.50 m and unit weight 25 kN/m³.
  - Self-weight per metre = 0.25 × 0.50 × 25 = **3.125 kN/m**
  - Units check: m × m × kN/m³ = kN/m ✓
  - The whole beam weighs 3.125 × 5 = 15.6 kN.
  - Note the answer is **per metre**: a dead load on a beam is a **line load** (kN/m).

#### Live (imposed) loads (people, cars, movable partitions and furniture)
- **Temporary and changeable** in magnitude and position.
- **Assumed by the designer**, using minimum values from **design standards** (Eurocode 1 in the UK), depending on use:
  - office: 2.5 kN/m²
  - dance floor: 5 kN/m² (people jumping and crowding)
- Why designers must think about the **worst arrangement**: live loads can be anywhere, so you check different patterns.

#### Environmental loads
- From weather, topography and other natural phenomena:
  - wind
  - snow
  - temperature changes (thermal expansion and contraction push on the supports)
  - earthquakes
  - floods and hydrostatic pressure

#### Load types by geometry
- **Concentrated (point) load:** N or kN, acting at a point (an idealisation: a column landing on a beam).
- **Distributed load across a length:** N/mm or kN/m (a floor strip carried by a beam).
- **Distributed load over an area:** N/mm² or kN/m² (a floor slab).

> **Area load → line load:** a beam carrying a strip of floor of width b ("tributary width") gets w = (area load) × b. An office floor at 2.5 kN/m² over a 3 m strip gives 7.5 kN/m on the beam.

### Resultant of a distributed load 🟢🔵
**Any distributed load has a resultant with a magnitude and a position.** For a load intensity q(x) (or p(x)):
- **Magnitude:** **R = ∫₀ᴸ q(x) dx** (the area under the load diagram)
- **Position:** **x̄ = ∫₀ᴸ x q(x) dx / ∫₀ᴸ q(x) dx** (the centroid of the load diagram)

> **Why the position formula works:** the resultant must produce the *same moment* about the origin as the real load. Each slice q(x)dx at distance x gives a moment x·q(x)dx, so the total is ∫x q(x)dx. Setting R·x̄ equal to that moment gives x̄ = ∫x q dx / R. It's the same as finding a centre of mass, with q playing the role of mass per length.

**Derivations** (from Dr Freddi's handwritten notes, *Integration of distributed loads*):

**1) Uniform load, q(x) = w (constant):**
- R = ∫₀ᴸ w dx = w[x]₀ᴸ = **wL**
- x̄ = ∫₀ᴸ wx dx / ∫₀ᴸ w dx = w(L²/2)/(wL) = **L/2**

**2) Linear load increasing from 0 at x = 0 to w at x = L, q(x) = w x/L:**
- R = ∫₀ᴸ w(x/L) dx = (w/L)[x²/2]₀ᴸ = wL²/(2L) = **wL/2**
- x̄ = ∫₀ᴸ (w/L)x² dx / ∫₀ᴸ (w/L)x dx = (L³/3)/(L²/2) = **2L/3**: the resultant sits two-thirds of the way towards the large end.

**3) Linear load decreasing from w at x = 0 to 0 at x = L, q(x) = w(1 − x/L):**
- Check the ends: x = 0 gives q = w; x = L gives q = 0 ✓
- R = w[∫₀ᴸ dx − ∫₀ᴸ (x/L) dx] = w[L − L²/(2L)] = **wL/2**
- x̄ = [∫₀ᴸ x dx − ∫₀ᴸ (x²/L) dx] / [∫₀ᴸ dx − ∫₀ᴸ (x/L) dx] = (L²/2 − L²/3)/(L − L/2) = (L²/6)/(L/2) = **L/3**
- **Rule:** a triangular load's resultant is **½ × base × height**, acting **⅓ of the length from the tall end**.

**4) Combined (uniform w₁ plus triangular w₂ decreasing from A):** treat each part separately (superposition):
- w₁L at L/2
- w₂L/2 at L/3 from A

**Worksheet 3, Problem 3** (official answer: **6.480 kN, 6 m**):
- **Question:** p(x) = 160x N/m on a 9 m beam (from 0 at x = 0 to 1440 N/m at x = 9 m).
- F_R = area of the triangle = ½ × 9 m × 1440 N/m = **6480 N = 6.480 kN**
- x̄ = ∫₀⁹ x(160x) dx / ∫₀⁹ 160x dx = 2L/3 = **6 m**
- Check by integration: ∫₀⁹ 160x² dx = 160 × 243 = 38 880 N·m, and 38 880/6480 = 6 m ✓

### What do we design for? Limit states 🟠
- **Failure** is defined through **limit states**: conditions we don't want the structure to reach or exceed.
- **Ultimate Limit State (ULS) = collapse or instability:**
  - **Collapse** comes from material failure (excessive stress, see Lecture 2).
  - **Instability** is failure to maintain equilibrium, or the structure becoming a **mechanism**.
- **Serviceability Limit State (SLS):** the structure is unusable but not dangerous, e.g. **excessive deflection** or **vibration** (the lecture shows a stadium vibrating under crowds).
- 🔁 Materials lectures: ULS uses strength (f_y, f_ck); SLS uses stiffness (E).

### Structural forms and members
- **Forms:**
  - **Trusses** (e.g. Warren truss): triangulated bars carrying axial forces.
  - **Cable-stayed** (Millau Viaduct; Renault Centre, Swindon).
  - **Beams:** bending about the **neutral axis**, with compression on one side and tension on the other.
  - **Frames:** beams and columns rigidly joined.
  - **Suspension structures** (cables in tension with horizontal pull H; Tacoma Narrows Bridge collapse = dynamic instability).
  - **Arches** (compression, with horizontal thrust H at the supports).
  - **3D structures/shells**.
- **Combinations:** many structures mix forms ("arch or truss?", "beam or frame?", "shell or truss?"), taking advantage of each.
- **Members:**
  - **Bars:** axial force only. **Ties** are in tension; **struts** are in compression.
  - **Beams:** usually straight horizontal members carrying mainly vertical loads, classified by how they are supported.
  - **Columns:** vertical, mainly axial compression, often with bending moments as well.

### Idealised structures and supports 🟠
- Exact analysis is impossible (uncertain loads, strengths and connection behaviour), so we **idealise**:
  - members become **lines** (their centroidal axes)
  - connections become standard **support symbols**
- **Supports** (with y up, x along the beam, z the rotation axis out of the page):

| Joint | Constrains | Leaves free | Imposes (reactions) |
|---|---|---|---|
| Roller | y | x, z | R_y (1 unknown) |
| Pin (hinge) | x, y | z | R_x, R_y (2 unknowns) |
| Fixed | x, y, z | n/a | R_x, R_y, M (3 unknowns) |
| Fixed with free translation | y, z | x | R_y, M (2 unknowns) |

- **The logic:** *every movement a support prevents produces a reaction*:
  - preventing a translation produces a force
  - preventing a rotation produces a moment
  - wherever motion is allowed, the reaction in that direction is zero
- Roller reaction: **perpendicular to the supporting surface** (into or away from it).
- Real connections are in between these ideals. Choosing the model takes engineering judgement and experience (the lecture shows real bearings and bolted connections).

### Part 2: Types of beams
- **Simply supported beam:** pin at A plus roller at B.
- **Cantilevered beam:** fixed at A and free at B.
- **Overhanging beam:** pin and roller, with part of the beam extending beyond a support.

### Method: finding reactions (the 4 steps from the slides)
1. **Identify the types of supports.**
2. **Define the unknown reaction forces** (e.g. pin at A → xA, yA; roller at B → yB).
3. **Resolve forces** into components along perpendicular axes (replace distributed loads by their resultants).
4. **Apply equilibrium** in the resolved directions:
   - →+ ΣFx = 0
   - ↑+ ΣFy = 0
   - ↺+A ΣM_A = 0

> **Why take moments about A?** A is a support, so xA and yA pass through it and drop out of the moment equation. That leaves a single unknown. **Pick the moment point to eliminate as many unknowns as possible.**

### Worked examples from the lecture (notation as on the slides)
**Example #1:** simply supported beam (pin A, roller B, span L) with a horizontal force F at B.
- ΣFx = 0: xA − F = 0, so **xA = F**
- ΣFy = 0: yA + yB = 0
- ΣM_A = 0: yB·L = 0, so **yB = 0** and **yA = 0**
- *Meaning:* a horizontal load is taken entirely by the pin; the roller can't resist horizontal force.

**Example #2:** point load F at distance a from A.
- ΣFx: **xA = 0**
- ΣM_A: yB·L − F·a = 0, so **yB = Fa/L**
- ΣFy: yA + yB − F = 0, so **yA = F(L − a)/L**
- *Physical meaning (from the slide):* "if the guy walks toward the weight scale, the weight measured increases". As a increases, yB grows and yA shrinks. The reactions share the load in **inverse proportion to distance**.
- **Check:** a = L/2 gives yA = yB = F/2 ✓

**Example #3:** two point loads, F₁ at a and F₂ at b.
- yB·L − F₁a − F₂b = 0, so **yB = (F₁a + F₂b)/L**
- **yA = F₁ + F₂ − yB**

**Example #4:** inclined force F at L/2, at angle α to the beam.
- Resolve it into F cos α (horizontal) and F sin α (vertical).
- xA − F cos α = 0, so **xA = F cos α**
- yB·L − (F sin α)(L/2) = 0, so **yB = F sin α/2**
- **yA = F sin α/2**

**Example #5:** concentrated moment (couple) M at L/2.
- **xA = 0**
- ΣFy: yA + yB = 0
- ΣM_A: M + yB·L = 0
- So **yB = −M/L** and **yA = M/L**
- ⚠️ A pure couple needs **equal and opposite** reactions forming another couple (M/L × L = M). The minus sign means yB acts downward. **The position of M doesn't matter** (a couple has the same moment about every point).

**Example #6:** uniform load w over L, with resultant wL at L/2.
- yB·L − (wL)(L/2) = 0, so **yB = wL/2** and **yA = wL/2**

**Example #7:** triangular load w(1 − x/L), largest at A, with resultant wL/2 at L/3.
- yB·L − (wL/2)(L/3) = 0, so **yB = wL/6**
- **yA = wL/2 − wL/6 = wL/3**
- The support nearer the heavy end takes more.

**Example #8:** uniform w₁ plus triangular w₂ (largest at A).
- yA + yB − w₁L − w₂(L/2) = 0
- yB·L − (w₁L)(L/2) − (w₂L/2)(L/3) = 0
- So **yB = w₁L/2 + w₂L/6** and **yA = w₁L/2 + w₂L/3**

**Example #9:** cantilever fixed at A (xA, yA, mA), with point load F at distance a.
- ΣFy: yA − F = 0, so **yA = F**
- ΣM_A: mA − F·a = 0, so **mA = F·a**
- The fixed end must provide a **moment** to stop the rotation.

**Example #10:** cantilever with uniform load w over L.
- **xA = 0**
- **yA = wL**
- mA − (wL)(L/2) = 0, so **mA = wL²/2**

**Example #11 ("try to solve this"):** **fixed at A *and* roller at B**, a "propped cantilever", with F at a.
- Unknowns: xA, yA, mA and yB, so **4 unknowns but only 3 equations**. It **can't be solved by statics alone**: it's **statically indeterminate** (r = 4 > 3n = 3).
- That's the point of the exercise. It leads into the next section.

**Example #12 ("try to solve this"):** **pin at A only**, B free, with F at a.
- Unknowns: xA and yA, so **2 unknowns for 3 equations**.
- ΣM_A = −F·a ≠ 0 can't be satisfied: the beam **rotates about A**.
- It's **unstable** (partial constraint, r = 2 < 3n = 3).

### Determinate vs indeterminate structures 🟠
- **Statically determinate:** all forces can be found from the equilibrium equations alone.
- **Statically indeterminate:** more unknown forces than equilibrium equations.
- **Counting:** draw free body diagrams of all parts. In 2D each part gives **at most 3 equations**. With **n parts** and **r reaction components** (forces and moments, including the forces transmitted at internal hinges):
  - **r = 3n → statically determinate**
  - **r > 3n → statically indeterminate**, with **degree r − 3n**
- **Examples from the slide:**
  - cantilever: r = 3 = 3n ✓ determinate
  - simply supported: r = 3 ✓ determinate
  - fixed plus roller: r = 4 > 3 (degree 1)
  - fixed plus pin: r = 5 > 3
  - fixed–fixed: r = 6 > 3
  - pin plus two rollers: r = 4 > 3
  - pin–pin: r = 4 > 3
  - a fixed–fixed beam with two internal hinges B and C (n = 3 parts): r = 10 > 3n = 9 (degree 1)
- Indeterminate structures need **compatibility equations** (relating loads and reactions to displacements and slopes). You won't study them in this module; they come later in the course.
- **Why engineers often *like* indeterminate structures:** redundancy. If one support or member fails, the load can find another path.

### Stable vs unstable structures
- Satisfying equilibrium isn't enough: the members must be **properly constrained by their supports, however the structure is loaded**.
- **Partial constraints:** fewer reactions than equilibrium equations (**r < 3n → unstable**).
- **Improper constraints:** enough reactions (r ≥ 3n), but still unstable if the reactions' lines of action are:
  - **all parallel** (e.g. three rollers on a beam: nothing resists a horizontal force), or
  - **all concurrent** (they meet at one point, so nothing resists a moment about that point; the slide's L-shaped frame rotates about where they meet).
- **Rules:**
  - **r < 3n → unstable**
  - **r ≥ 3n → stable unless the reactions are concurrent or parallel**
- **Slide examples:**
  - A beam on rollers at A, C and B: r = 3 = 3n but **unstable** (all parallel).
  - Rollers at A and C plus a horizontal roller at B: r = 3, **stable**.
  - An L-frame with pin A and an inclined roller at B whose reaction passes through A: **unstable** (concurrent).
  - The same frame with B's reaction horizontal: **stable**.
- **An unstable structure must not be used in practice**, so whether it is determinate doesn't matter.

### Worksheet 3: practice problems with the official solutions
⚠️ The worksheet solutions take **moments clockwise-positive** about the stated point (shown by a "+" arrow). The answers don't depend on the convention.

**Problem 1: find the unknowns**
- **1.1:** simply supported, 5 m span, 20 kN at 2 m from A.
  - ↑: VA − 20 + VB = 0
  - ↻+A: 20·2 − VB·5 = 0
  - So **VB = 8 kN** and **VA = 12 kN**
- **1.2:** 3 kN/m over 6 m; supports at A and at 4 m (B), with a 2 m overhang.
  - VA + VB − 3·6 = 0
  - 3·6·3 − VB·4 = 0
  - So **VB = 13.5 kN** and **VA = 4.5 kN**
- **1.3:** supports at A and at 5 m (B); 20 kN at the tip of a 3 m overhang.
  - −VB·5 + 20·8 = 0, so **VB = 32 kN**
  - **VA = −12 kN**: the minus sign means the *opposite direction*, i.e. **A is pulled down** (it must be held down)
- **1.4:** a cut cantilever segment: 10 kN up at A, 4 kN/m over 4 m, with unknown V and M at B.
  - 10 − 4·4 + V = 0, so **V = 6 kN**
  - About B: −M − 4·4·2 + 10·4 = 0, so **M = 8 kNm**
- **1.5:** fixed at A (V, M), 20 kN at 3 m.
  - **V = 20 kN**
  - −M + 20·3 = 0, so **M = 60 kNm**
- **1.6:** 30 kNm couple and 10 kN up at A; 25 kN at 1 m; unknown V and M at 2 m.
  - 10 − 25 + V = 0, so **V = 15 kN**
  - 30 + 25·1 − V·2 − M = 0, so **M = 25 kNm**
- **1.7:** 30 kN up at A; 20 kN at 2 m and at 4 m; unknown V and M at 6 m.
  - 30 − 20 − 20 + V = 0, so **V = 10 kN**
  - 20·2 + 20·4 − V·6 − M = 0, so **M = 60 kNm**
- **1.8:** L-frame fixed at A: a 4 m column, a 2 m arm, 10 kN horizontal at the top.
  - XA + 10 = 0, so **XA = −10 kN**
  - **YA = 0**
  - −MA + 10·4 = 0, so **MA = 40 kNm**
- **1.9:** the same frame with 20 kN down at the arm tip (2 m) and 5 kN horizontal (leftward).
  - XA − 5 = 0, so **XA = 5 kN**
  - **YA = 20 kN**
  - −MA − 5·4 + 20·2 = 0, so **MA = 20 kNm**
- **1.10:** 3 kN/m horizontally along the 4 m column; 2 kN/m on the 1.5 m arm.
  - XA + 3·4 = 0, so **XA = −12 kN**
  - YA − 2·1.5 = 0, so **YA = 3 kN**
  - −MA + 3·4·2 + 2·1.5·(1.5/2) = 0, so **MA = 26.25 kNm**

**Problem 2: reactions** (pin A, roller B)
- **2.1:** 8 m span; 10, 20 and 30 kN at 2, 4 and 6 m.
  - 10·2 + 20·4 + 30·6 − yB·8 = 0, so **yB = 35 kN**
  - **yA = 25 kN**
  - **xA = 0**
- **2.2:** B at 6 m; 100 kN at 3 m; 20 kN at the overhang tip (8 m).
  - 100·3 − yB·6 + 20·8 = 0, so **yB = 76.67 kN**
  - **yA = 43.33 kN**
- **2.3:** 2 kN/m over 6 m; B at 4 m.
  - 2·6·3 − yB·4 = 0, so **yB = 9 kN**
  - **yA = 3 kN**
- **2.4:** spans 2 + 3 + 2 m to B, plus a 2 m overhang; 20 kN at 2 m; 30 kN at 5 m; 5 kN/m from 5 m to 9 m (resultant 20 kN at 7 m).
  - 20·2 + 30·5 + 5·4·7 − yB·7 = 0, so **yB = 47.14 kN**
  - **yA = 22.86 kN**

**Problem 3:** see the resultant section above (**6.480 kN at 6 m**).

### ⚠️ Common mistakes and misconceptions
- **Forgetting to replace a distributed load by its resultant**, or putting a triangle's resultant at the middle instead of ⅓ from the tall end.
- **Using the load intensity (kN/m) as if it were a force (kN):** multiply by length first.
- **Giving a roller a horizontal reaction**, or forgetting the **moment** at a fixed support.
- **Mixing moment sign conventions mid-problem.** State your "+" arrow first (the lecture uses ↺+, the worksheet solutions ↻+).
- **"A negative reaction means I made a mistake."** No: it means the reaction acts **opposite to the direction you assumed** (Worksheet 1.3: VA = −12 kN, held down).
- **Thinking a couple's position matters for reactions.** It doesn't: a couple's moment is the same about every point.
- **"r = 3n so it's fine."** Check for **parallel or concurrent reactions** too.

### Assumptions and limitations
- **Rigid bodies:** we ignore deformation when writing the equilibrium equations (small displacements).
- **Idealised supports:** real bearings are partly fixed. The model choice affects the results.
- **Static loads:** dynamic effects (vibration, the Tacoma Narrows wind, crowds) need dynamic analysis.
- **2D (coplanar) analysis**, which has 3 equations per part. In 3D there are 6.

### Connections
- **Lecture 4 (Beams Part B):** once the reactions are known, cut the beam to find the internal **N, V and M** (shear force and bending moment diagrams). That's where the moment calculations carry the most marks.
- **ENGF0003:** the resultant and centroid are **integrals** (Week 4). Solving several equilibrium equations is a **linear system** A x = b (Week 6).
- **Materials:** self-weight comes from density; limit states link to strength (ULS) and stiffness (SLS).
- **Architecture:** structural form follows load path. Arches and cables carry load by axial force (efficient), beams by bending (less efficient), which is why long spans use trusses, arches or cables. Support choice also shapes details: expansion joints use rollers to allow thermal movement.

### Try it in MATLAB/Python: reactions and resultants
```matlab
% Worksheet 3, Problem 2.4: pin A at x=0, roller B at x=7 m
P  = [20 30];  xP = [2 5];        % point loads (kN) and positions (m)
w  = 5; x1 = 5; x2 = 9;           % 5 kN/m from 5 m to 9 m
Rw = w*(x2 - x1);  xw = (x1 + x2)/2;   % resultant 20 kN at 7 m
yB = (sum(P.*xP) + Rw*xw)/7       % moments about A -> 47.14 kN
yA = sum(P) + Rw - yB             % vertical equilibrium -> 22.86 kN
% Resultant of p(x) = 160x on 0..9 m by integration
p  = @(x) 160*x;
FR = integral(p, 0, 9)                        % 6480 N
xb = integral(@(x) x.*p(x), 0, 9)/FR          % 6 m
```
- `P.*xP` multiplies element by element (the moment of each load); `sum` adds them up.
- `@(x) 160*x` is an **anonymous function**; `integral(f, a, b)` integrates it numerically.
- `x.*p(x)` uses `.*` so it works on vectors of x values, which `integral` needs.

## Flashcards
- Three categories of load :: Dead (permanent self-weight), live/imposed (people, furniture; from design codes) and environmental (wind, snow, temperature, earthquake, flood).
- Self-weight per metre of a 0.25 × 0.5 m RC beam :: 0.25 × 0.5 × 25 kN/m³ = 3.125 kN/m.
- Office and dance-floor imposed loads :: 2.5 kN/m² and 5 kN/m².
- Units of point, line and area loads :: kN; kN/m (N/mm); kN/m² (N/mm²).
- Magnitude of the resultant of q(x) :: R = ∫₀ᴸ q(x) dx, the area under the load diagram.
- Position of the resultant :: x̄ = ∫ x q(x) dx / ∫ q(x) dx, the centroid of the load diagram.
- Uniform load resultant :: wL at L/2.
- Triangular load resultant :: wL/2, at L/3 from the tall end (2L/3 from the zero end).
- ULS :: Ultimate Limit State: collapse (material failure from excessive stress) or instability (loss of equilibrium, mechanism).
- SLS :: Serviceability Limit State: unusable but not dangerous, e.g. excessive deflection or vibration.
- Tie vs strut :: Bars in axial tension only vs axial compression only.
- Roller reactions :: 1 (R_y, perpendicular to the surface); free in x and rotation.
- Pin reactions :: 2 (R_x, R_y); free to rotate.
- Fixed support reactions :: 3 (R_x, R_y, M).
- Fixed with free translation reactions :: 2 (R_y, M); free in x.
- Four steps for reactions :: Identify supports; define unknowns; resolve forces; apply ΣFx = 0, ΣFy = 0, ΣM_A = 0.
- Point load F at a on span L: reactions :: yA = F(L − a)/L and yB = Fa/L.
- Couple M on a simply supported beam :: yA = M/L and yB = −M/L (equal and opposite), independent of where M acts.
- Cantilever with UDL w over L :: yA = wL and mA = wL²/2.
- Statically determinate condition :: r = 3n (n parts, r reaction components, 2D).
- Statically indeterminate :: r > 3n; degree = r − 3n; needs compatibility equations.
- Stability rule :: r < 3n is unstable; r ≥ 3n is stable unless the reactions are all parallel or concurrent.
- Propped cantilever (fixed A plus roller B) :: r = 4 > 3, statically indeterminate (degree 1).
- Negative reaction answer :: The reaction acts opposite to the assumed direction; not an error.

## Questions
- Derive the magnitude and position of the resultant of q(x) = w(1 − x/L) on 0 ≤ x ≤ L. :: R = w∫(1 − x/L)dx = w(L − L/2) = wL/2. x̄ = ∫x(1 − x/L)dx / ∫(1 − x/L)dx = (L²/2 − L²/3)/(L/2) = (L²/6)/(L/2) = L/3 from the tall end.
- A simply supported beam of span L carries a point load F at distance a from A. Find the reactions and explain what happens as a increases. :: ΣM_A: yB·L − Fa = 0, so yB = Fa/L; yA = F(L − a)/L; xA = 0. As a increases, more of the load goes to B (the "person walking towards the scale").
- Worksheet 3, 2.2: pin A, roller B at 6 m, 100 kN at 3 m and 20 kN at 8 m. Find the reactions. :: Clockwise + about A: 100·3 − yB·6 + 20·8 = 0, so yB = 460/6 = 76.67 kN. ↑: yA = 120 − 76.67 = 43.33 kN. xA = 0.
- Worksheet 3, 1.10: an L-frame fixed at A with 3 kN/m horizontally on the 4 m column and 2 kN/m on the 1.5 m arm. Find XA, YA and MA. :: The column load resultant is 12 kN at 2 m height; the arm load resultant is 3 kN at 0.75 m. XA = −12 kN; YA = 3 kN; MA = 12·2 + 3·0.75 = 26.25 kNm.
- Classify: a beam fixed at A with a roller at B. Can it be solved by statics alone? :: r = 4 (xA, yA, mA, yB) and n = 1, so 3n = 3. r > 3n, so it is statically indeterminate (degree 1) and needs compatibility (deflection) equations.
- Why is a beam on three rollers unstable, even though r = 3n? :: All three reactions are vertical (parallel), so none can resist a horizontal force: improper constraint. The beam would slide.
- Convert an office floor load to a beam line load if the beam supports a 3 m wide strip, and add the self-weight of a 0.25 × 0.5 m RC beam. :: 2.5 kN/m² × 3 m = 7.5 kN/m imposed; self-weight 3.125 kN/m. Total (unfactored) 10.625 kN/m.

## Quiz
- How many reaction components does a pin support provide? | *2 | 1 | 3 | 0 :: R_x and R_y; free to rotate.
- Where does the resultant of a triangular load act? | *At L/3 from the tall end | At L/2 | At L/3 from the zero end | At the tall end :: The centroid of a triangle.
- What is the resultant of p(x) = 160x N/m over 9 m? | *6.48 kN at 6 m | 12.96 kN at 4.5 m | 6.48 kN at 3 m | 1.44 kN at 9 m :: ½ × 9 × 1440 = 6480 N, at 2L/3 = 6 m.
- Which limit state covers excessive deflection? | *SLS | ULS | Both | Neither :: Serviceability.
- A beam fixed at both ends (2D) is: | *Indeterminate, degree 3 | Determinate | Unstable | Indeterminate, degree 1 :: r = 6, 3n = 3.
- A pure couple M on a simply supported beam of span L gives reactions: | *M/L up and M/L down | M/2 each, up | 0 | M each :: The reactions form an equal and opposite couple.
- A computed reaction comes out as −12 kN. This means: | *It acts opposite to the assumed direction | There's an error | The support has failed | It's a moment :: Just a direction.
- Cantilever with UDL w over length L: the fixed-end moment is: | *wL²/2 | wL | wL²/8 | wL/2 :: wL × L/2.
- A beam with r = 3 reactions that all pass through one point is: | *Unstable | Stable | Indeterminate | Determinate and stable :: Concurrent reactions: improper constraint.
- What is the self-weight of a 0.25 m × 0.50 m RC beam (25 kN/m³)? | *3.125 kN/m | 12.5 kN/m | 15.6 kN/m | 31.25 kN/m :: Area × unit weight.
