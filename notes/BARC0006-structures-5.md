---
id: BARC0006-structures-5
course: BARC0006
week: Structural Mechanics: Lecture 5
title: More complex systems: pin-jointed trusses, method of joints, method of sections, determinacy of trusses
lecturer: Dr Fabio Freddi
sources: 05_BARC0006_Lecture_5.pdf; 05_BARC0006_Lecture_5_Example - Solution_v2 (2019-2020).pdf
related: 05_BARC0006_Worksheet_5.pdf; 04_BARC0006_Lecture_4.pdf; 03_BARC0006_Lecture_3.pdf
---
## Summary
- A **truss** (pin-jointed truss) is made of **straight members connected at their ends by pinned joints**. Members are **not continuous** through the joints.
- If loads act **only at the joints** (self-weight is also lumped at the joints), every member is a **two-force member**: it carries **only axial force**, tension or compression. There is **no shear and no bending moment** in the members.
- Real joints (bolted or welded gusset plates) are not perfect pins. Modelling them as pins is a reasonable **idealisation** if the member **axes meet at a point** and the **joint is small compared with the member length**.
- Trusses are built from **triangles**: a triangle of pinned bars can't change shape, so the whole truss acts as **one rigid body** (Warren truss on the slides).
- **Ties** carry tension only; **struts** carry compression only.
- **Physical check (slide 18):** imagine removing a member. If its two pins would move **towards each other** in the collapse, the member was in **compression**. If they would move **apart**, it was in **tension**.
- **Step 0, always:** treat the truss as a rigid body and find the **reactions** with ΣFx = 0, ΣFy = 0, ΣM = 0, exactly as for beams (🔁 Lecture 3).
- **Method of joints:** draw a free body diagram of **each joint**. Each gives **two** equations (ΣFx = 0, ΣFy = 0). The moment equation is useless because all forces at a joint are **concurrent**. Start at a joint with **at most two unknown members** and move joint to joint. Best for finding **all** member forces.
- **Method of sections:** **cut** the truss through **at most three** members whose forces are unknown, keep one side, and use **three** equations (ΣFx, ΣFy, ΣM). Best for a **few selected** members. Take moments about the point where two of the unknown forces meet, so one equation gives one unknown.
- **Sign convention used in this note:** member forces are **positive in tension** (arrows pulling **away** from the joint). A negative answer means compression. The lecture's Example 2 uses this convention (F_AB = −24/√3 kN, "Compression"). The Example 3 slides and the supplement draw assumed directions and report **magnitudes**.
- **Determinacy of trusses:** with b members, r reaction components and j joints there are **b + r unknowns** and **2j equations**. b + r = 2j: statically determinate. b + r > 2j: statically indeterminate (degree b + r − 2j). b + r < 2j: unstable.
- A truss can also be **unstable** if its reactions are **parallel or concurrent**, or if its members are arranged unstably, even when the count looks fine.
- For general 2D structures (🔁 Lecture 3): **r = 3n** determinate, **r > 3n** indeterminate, where n is the number of parts.
- **Key results:** Example 2: F_AB = −24/√3 kN (C), F_AE = 12/√3 kN (T), F_BE = F_BC = −8/√3 kN (C). Example 3 (L = 5 m, P = 10 kN): y_A = y_D = 10 kN; AF and DE 14.14 kN (C); F_BE = 0; every other member 10 kN.
- Textbook: Hibbeler, *Statics and Mechanics of Materials*, 4th ed., **Chapter 5**.

## Key ideas
- A truss turns **bending of the whole structure into axial forces in its members**. In a simply supported truss the **top chord is in compression** and the **bottom chord in tension**, like the top and bottom fibres of a sagging beam (🔁 Lecture 4).
- Axial force is the most efficient way to carry load: the whole cross-section works at the same stress (σ = N/A, 🔁 Lecture 2). That's why trusses span far with little material, from the Forth Bridge to airport roofs.
- **Choose the method by the question:** all forces → joints; one or two members in the middle → sections; checking → use both (the lecture's verification table).
- **Zero-force members** (Hibbeler Ch. 5, not on the slides) save a lot of work: spot them before you start.
- Tension members can be slender (rods, cables); compression members must be stocky because they can **buckle**. Truss form tells an architect where thin ties and where fat struts go (Pompidou Centre, King's Cross).

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths: resolving forces into components; equilibrium of a particle (ΣF = 0) and of a rigid body (ΣF = 0 and ΣM = 0); moments; trigonometry of 30°, 45°, 60° and the 3-4-5 triangle; solving simultaneous linear equations.
> - 🔵 Further Maths: matrices. A truss is a linear system **A f = b**; it has one solution when A is square and invertible (the "determinate" case). Rank tells you about mechanisms.
> - 🔁 Lecture 3: supports and reaction components (pin: 2, roller: 1); finding reactions; determinacy r = 3n.
> - 🔁 Lecture 4: internal forces N, V, M; the sign convention "N positive in tension"; sagging beams have compression on top and tension at the bottom.
> - 🟠 New at university: pin-jointed trusses; two-force members; method of joints; method of sections; truss determinacy b + r = 2j; zero-force members.

### Recap from Lecture 4 (slide 2)
- Internal pins transfer **shear and axial forces but no moments** (M = 0 at the pin).
- The recap slide shows **Example #12**: a beam fixed at A, an internal pin at B, a roller at C, with a 10 kN load inclined on a 3-4-5 slope and a 4 kN/m UDL, 2 m spans. It's worked in full in the Lecture 4 note (🔁 BARC0006-structures-4).

### What is a truss? (slides 3–4)
- Straight members, connected at their **ends** by **pinned joints**. Members are not continuous through the joints.
- **Why "axial only"?** 🟠 Take any member on its own. It's pinned at both ends (no moments there) and has no load along its length. So only two forces act on it, one at each pin. For a body with **two forces** to be in equilibrium:
  - ΣF = 0 means the two forces are **equal and opposite**;
  - ΣM = 0 means they are **collinear** (otherwise they form a couple).
  - So both forces act **along the line joining the pins**, i.e. along the member: pure **tension** or **compression**. This is a **two-force member**.
- **WHY the loads must be at the joints:** a load half-way along a member would bend it (it becomes a little beam, 🔁 Lecture 4). Self-weight is therefore split and **lumped at the joints**.
- **Idealisation:** real joints are bolted or welded, so they carry some moment. The pin model is reasonable if the **member axes meet at a point** and the **joint is small** compared with the member length. Any small bending that remains is a "secondary" effect.

### Real trusses (slides 5–16)
The slides show: the **Forth Bridge**, Edinburgh (J. Fowler & B. Baker, 1890); **Guggenheim Museum, Bilbao** (Frank O. Gehry, 1997), whose curved titanium skin hangs on a steel frame; **Statue of Liberty**, New York (Gustave Eiffel, 1886), whose copper skin is held by an internal iron framework; **Eiffel Tower**, Paris (1889); **Pompidou Centre**, Paris (R. Rogers & R. Piano, 1977), with its structure on the outside; **Bangkok-Suvarnabhumi Airport** (Helmut Jahn, 2006); **cable-stayed structures** (Millau Bridge, France; Alamillo Bridge, Seville; Adige Bridge, Italy), where the cables are pure ties; **London Aquatics Centre** (Zaha Hadid, 2011); and London examples: **King's Cross Station**, **London Bridge Station**, the **Golden Jubilee Footbridges** and **Heathrow Terminal 5**.
- 💡 **Architecture link:** you can usually *read* tension and compression from member sizes. Cables and thin rods are ties; tubes and chunky sections are struts. In the Forth Bridge, the large tubes are struts in compression and the lattice girders are ties in tension.

### Loads in trusses and their implications (slide 17)
- All loads, including the members' own weights, are applied **at the joints**; all members are **pinned** together; members carry **axial tension and compression only**.
- **Implications:**
  - Frames are made from **simple triangles** in order to be stable.
  - The whole truss acts as a **single rigid body**.
  - **No moments and shear forces** in the members.
- **WHY triangles?** 🟢 Three side lengths fix a triangle (SSS congruence), so a triangle of pinned bars can't change shape. A square of pinned bars can **rack** into a rhombus (a mechanism) unless you add a diagonal, which turns it into two triangles.
- **Ties and struts:** members that carry **tension only** are **ties**; members that carry **compression only** are **struts**.

### Physical behaviour of a truss (slide 18)
The slide uses the Warren truss of Example 1 (top B, C, D; bottom A, G, F, E) with a load F at C.
- **Remove element 1** (top chord BC): the truss would sag and pins **B and C would move towards each other**, so element 1 was holding them apart: **compression**.
- **Remove element 2** (bottom chord GF): pins **G and F would move apart**, so element 2 was holding them together: **tension**.
- This is the same as a sagging beam: compression on top, tension at the bottom (🔁 Lecture 4). Use this as a **sense check** on every answer.

### Example #1: the Warren truss (slides 19–27)
**Geometry:** every member has length **L**. Bottom chord A–G–F–E (span **3L**), top chord B–C–D at height L cos α. Load **F** at the top joint **C** (midspan). Pin at A, roller at E. All triangles are equilateral, so the slide's angle **α (measured from the vertical) = 30°**, and the height is L cos 30° = (√3/2)L.

**Step 0: reactions** (slide 19). Treat the truss as one rigid body:
- ΣFx = 0: **x_A = 0**
- ΣMA = 0: y_E·3L − F·(3L/2) = 0, so **y_E = F/2**
- ΣFy = 0: **y_A = F/2**
- (Symmetry gives the same answer.)

**Method of joints** (slides 21–24):
- **STEP 1:** find a joint with **only two members** (joint A). Treat it as a free body and solve ΣFx = 0, ΣFy = 0 for F_AB and F_AG.
- **STEP 2:** go to an adjacent joint with **only two unknown** member forces (joint B) and solve for F_BC and F_BG.
- **Keep going** joint by joint. It's always possible to solve for all members, and it's sometimes quicker to work from **both supports**.
- **WHY no moment equation at a joint?** All forces at a joint pass through the pin (they are **concurrent**), so ΣM about the pin is 0 = 0 automatically: it gives no information. You get **2 equations per joint**.

**Worked out in full (my working, tension positive):**
- **Joint A:** members AB (up and right at 60° to the horizontal) and AG (horizontal).
  - ↑: F/2 + F_AB sin 60° = 0, so **F_AB = −F/√3** (compression).
  - →: F_AG + F_AB cos 60° = 0, so F_AG = F/(2√3) (tension).
- **Joint B:** members AB, BG (down and right at 60°), BC (horizontal).
  - ↑: −F_AB sin 60° − F_BG sin 60° = 0, so **F_BG = −F_AB = +F/√3** (tension).
  - →: F_BC + F_BG cos 60° − F_AB cos 60° = 0, so **F_BC = −F/√3** (compression). ✔ matches the "remove element 1" argument.
- Continue (or use symmetry about C). The full set:

| Member | Force (tension +) | Type |
|---|---|---|
| AB, DE | −F/√3 = −0.577F | strut (C) |
| AG, FE | +F/(2√3) = +0.289F | tie (T) |
| BG, FD | +F/√3 = +0.577F | tie (T) |
| BC, CD | −F/√3 = −0.577F | strut (C) |
| GC, CF | −F/√3 = −0.577F | strut (C) |
| GF | +(√3/2)F = +0.866F | tie (T) |

**Method of sections** (slides 25–27):
- **STEP 1:** make a **cut** through the relevant members (**max three**); keep the free body to the **left** (or right); the force directions are defined by the cut members; the **three magnitudes** come from the three equilibrium equations.
- **STEP 2:** cut through CD, CF and GF and keep the left part (A, B, C, G, with the load F at C). With the slide's α from the vertical:
  - →+ ΣFx = 0: **F_CD + F_CF sin α + F_GF = 0**
  - ↑+ ΣFy = 0: **F/2 − F − F_CF cos α = 0**
  - +A ΣMA = 0: **−F(3L/2) − F_CD(L cos α) − F_CF cos α(3L/2) − F_CF sin α(L cos α) = 0**
  - "Three unknown values & three equations!"
- **Solving (my working, checked numerically):**
  - From ΣFy: F_CF = −(F/2)/cos 30° = **−F/√3** (compression).
  - In ΣMA the F_CF terms add up to −F_CF(3L/2 · √3/2 + L/2 · √3/2) = −F_CF·√3L = +FL. So −3FL/2 − F_CD(√3/2)L + FL = 0, giving **F_CD = −F/√3** (compression).
  - From ΣFx: F_GF = −F_CD − F_CF sin 30° = F/√3 + F/(2√3) = **(√3/2)F** (tension).
- **Faster:** take moments about **C**, where F_CD and F_CF meet. Only y_A = F/2 (lever arm 3L/2) and F_GF (lever arm = height (√3/2)L) remain: F_GF·(√3/2)L = (F/2)(3L/2), so F_GF = (√3/2)F in one line. **Always look for the point where two unknowns cross.**
- ✔ Same answers as the method of joints. The bottom chord at midspan (0.866F) carries the largest force, as the beam analogy predicts (max moment FL·3/4 ÷ lever arm).

### Example #2 (slides 28–29)
**Geometry (from the slides' trig factors):** members 2 m long; equilateral triangles of height √3 m. A (0, 0) and D (4, 0) are supports; E (2, 0) on the bottom; B (1, √3) and C (3, √3) on top. Load **16 kN at B**. Reactions **y_A = 12 kN** and **y_D = 4 kN** (ΣMA: y_D·4 = 16·1).

**Method of joints (slide 28):**
- **Joint A:** →+ ΣFx = 0: F_AB × 1/2 + F_AE = 0; ↑+ ΣFy = 0: 12 + F_AB × √3/2 = 0.
  - **F_AB = −24/√3 kN = −13.86 kN (Compression)**
  - **F_AE = 12/√3 kN = 6.93 kN (Tension)**
- **Joint B:** →+ ΣFx = 0: −F_AB × 1/2 + F_BE × 1/2 + F_BC = 0; ↑+ ΣFy = 0: −F_AB × √3/2 − 16 − F_BE × √3/2 = 0.
  - **F_BE = −8/√3 kN = −4.62 kN (Compression)**
  - **F_BC = −8/√3 kN = −4.62 kN (Compression)**
- (The extracted slide text shows "−24/3" etc.; the rendered slide has −24/√3.)
- The rest (my working, checked numerically): F_CE = +8/√3 = 4.62 kN (T), F_CD = −8/√3 = −4.62 kN (C), F_ED = +4/√3 = 2.31 kN (T).

**Method of sections (slide 29):** cut through BC, BE and AE.
- Resolve horizontally, ΣFx = 0: F_AE + F_BC + F_BE × 1/2 = 0 (1)
- Resolve vertically, ΣFy = 0: F_BE × √3/2 + 4 = 0, so **F_BE = −8/√3 kN (Comp.)** (2)
- Moments at E, ΣME = 0: F_BC × √3 + (4)·2 = 0, so **F_BC = −8/√3 kN (Comp.)** (3)
- From (1): **F_AE = 12/√3 kN (Tens.)**
- ⚠️ **Slide note:** the figure shades the **left** part, but equations (2) and (3) are written for the **right** part (C, D, E with y_D = 4 kN). The left part gives the same answers: ΣFy: 12 − 16 − F_BE·√3/2 = 0 → F_BE = −8/√3 ✔. Just be consistent: pick one side and use only the forces on that side.
- 💡 **Why moments about E?** F_AE and F_BE both pass through E, so the moment equation contains only F_BC.

### Determinacy (slides 30–32)
- 🔁 **General 2D structures:** at most 3 equilibrium equations per part. For n parts and r reaction components (forces and moments): **r = 3n → statically determinate**; **r > 3n → statically indeterminate**, with degree r − 3n.
- **Trusses:** count **b** (members), **r** (external reactions) and **j** (joints).
  - Unknowns: **b + r** (one axial force per member plus the reactions).
  - Equations: **2j** (ΣFx and ΣFy at every joint).
  - **b + r = 2j → statically determinate**
  - **b + r > 2j → statically indeterminate** (degree b + r − 2j)
  - **b + r < 2j → unstable** (a mechanism)
- A truss is **also unstable** if its **support reactions are parallel or concurrent** (they can't resist every load, 🔁 Lecture 3), or if there's an **unstable arrangement of members** (for example a square panel with no diagonal), **even if the count is right**. The count is necessary, not sufficient.
- **Check the examples:** Ex 1: b = 11, r = 3, j = 7 → 14 = 14 ✔. Ex 2: 7 + 3 = 10 = 2·5 ✔. Ex 3: 9 + 3 = 12 = 2·6 ✔. All determinate.
- 🔵 **Linear-algebra view:** the 2j joint equations form **A f = b**, with f the b + r unknowns. Determinate means A is square (b + r = 2j) **and** invertible. If the count is right but det A = 0, the arrangement is unstable. This is exactly what the Python code below checks with the **rank**.

### Example #3: worked twice, by joints and by sections (slides 33–42 and the posted supplement)
**Problem:** "Solve the reactions and member forces for the statically determinate truss shown below by the Method of Joint and by the Method of Sections." **L = 5 m; P = 10 kN.**
- **Geometry:** bottom chord A–B–C–D at 0, L, 2L, 3L. Top chord F–E at height L above B and C. Members AF, AB, BF, FE, BE, BC, CE, CD, DE. Pin at A, roller at D. **Loads P at B and at C.** The end diagonals are at **α = 45°** (rise L over run L).
- **Count:** b = 9, r = 3, j = 6 → 12 = 12, determinate ✔.

**Step 1: reactions (slide 35):**
- →+ x_A = 0
- ↑+ y_A + y_D − 2P = 0
- ↺+A: P·L + P·2L − y_D·3L = 0, so y_D = 3PL/3L = **P**
- y_A = 2P − P = **P**, so **y_A = y_D = P = 10 kN**
- ⚠️ **Slide 35 typos:** the ΣFy line reads "Y_a + Y_B − 2P = 0" (should be y_A + **y_D**; B is a joint, not a support), and the moment line reads "PL + P·2 − y_D·3L" (the second term is **P·2L**). The supplement's table also labels the second reaction "Y_B". None of these change the answer.

**Step 2: method of joints (slides 36–39).** The slides and supplement draw each member force with an **assumed direction** on the joint's free body diagram; a positive answer means "as drawn". Here I redo it **tension-positive** so the signs tell you T or C directly.
- **Joint A:** members AF (45° up-right) and AB (horizontal).
  - ↑: y_A + F_AF sin 45° = 0 → F_AF = −P/sin 45° = −P√2 = **−14.14 kN (C)**
  - →: F_AB + F_AF cos 45° = 0 → **F_AB = +P = +10 kN (T)**
  - (Supplement: F_AF = y_A/sin α = P/sin α and F_AB = F_AF cos α = P cos α/sin α, magnitudes with AF drawn as compression.)
- **Joint F:** members AF, BF (vertical) and FE (horizontal). No load.
  - ↑: −F_AF sin 45° − F_BF = 0 → F_BF = P = **+10 kN (T)**
  - →: −F_AF cos 45° + F_FE = 0 → F_FE = F_AF cos 45° = **−10 kN (C)**
- **Joint B:** members AB, BF, BC and BE (45° up-right to E). Load P down.
  - ↑: F_BF + F_BE sin 45° − P = 0 → F_BE = (P − P)/sin 45° = **0**
  - →: −F_AB + F_BC + F_BE cos 45° = 0 → **F_BC = F_AB = +10 kN (T)**
  - (Supplement: F_BE = (1/sin α)(P − P cos α/sin α) and F_BC = P cos²α/sin²α. With α = 45° these are 0 and P.)
- **Joint C:** members BC, CE (vertical) and CD. Load P down.
  - ↑: F_CE − P = 0 → **F_CE = +10 kN (T)**
  - →: F_CD − F_BC = 0 → **F_CD = +10 kN (T)**
- **Joint E** (check): ↑: −F_CE − F_DE sin 45° − F_BE sin 45° = 0 → F_DE = −P√2 = **−14.14 kN (C)**. →: −F_FE + F_DE cos 45° − F_BE cos 45° = 0 → 10 − 10 − 0 = 0 ✔.
- **Joint D** (check, slide 39): ↑ y_D − F_DE·sin α = 0 and → F_DE cos α − F_CD = 0 (magnitudes). "Note that we have already calculated these members forces, but we can use this to double check results."
- ⚠️ **Slide 37 notation:** joint F's first equation, "F_AF·cos α − F_BF = 0", is labelled **→+** but it is the **vertical** (↑) equation. Joint F's drawing measures α from the **vertical**, while joints A and D measure α from the **horizontal**, so sin and cos swap between joints. With α = 45° (sin = cos) the numbers still come out right, but the general-α formulas on slides 37–38 are **not valid for other angles**. Write the angle you mean on every free body diagram. (The "l/sin α" on the slides is "1/sin α".)

**Step 3: method of sections (slides 40–41).** Cut through the middle bay: members **EF**, **BE** and **BC**.
- Left part (A, B, F), as on slide 41: ↑+ y_A − P + F_BE sin α = 0 → **F_BE = 0**. Moments about A: P·L − F_BE sin α·L − F_EF·L = 0 → **F_EF = P = 10 kN** (compression, as drawn). →+: F_BC − F_EF + F_BE cos α = 0 → **F_BC = 10 kN**.
- ⚠️ **Slide 41 errors:** the left-side ΣFx omits the **F_BE cos α** term, and the right-side equations have sign and trig slips (the right-hand ΣFx should have **+F_EF**, since on the right part F_EF points the other way, and the F_BE terms need the opposite sign). Because **F_BE = 0** and **α = 45°**, none of this changes the results, but don't copy those equations for another truss.
- **Supplement note (worth remembering):** a section through the **first** or **third** bay just repeats the joint equations at A or D. A cut must pass through **no more than 3 members with unknown forces**. To get F_BF and F_CE by sections you'd need extra cuts, but once the others are known it's easier to use equilibrium at the joints.

**Verification of results (slide 42 / supplement Table 1), magnitudes:**

| Quantity | Joints | Sections | T or C (my check) |
|---|---|---|---|
| y_A | 10.0 kN | 10.0 kN | reaction |
| y_D (table: "y_B") | 10.0 kN | 10.0 kN | reaction |
| F_AF | 14.14 kN | 14.14 kN | C |
| F_AB | 10.0 kN | 10.0 kN | T |
| F_BF | 10.0 kN | 10.0 kN | T |
| F_EF | 10.0 kN | 10.0 kN | C |
| F_BE | 0.0 kN | 0.0 kN | zero |
| F_BC | 10.0 kN | 10.0 kN | T |
| F_CE | 10.0 kN | 10.0 kN | T |
| F_CD | 10.0 kN | 10.0 kN | T |
| F_DE | 14.14 kN | 14.14 kN | C |

- 💡 **Physical sense:** top chord EF and the inclined end posts AF, DE are **struts**; the bottom chord and the verticals are **ties**. The verticals BF and CE **hang** the loads from the top chord. BE carries nothing because the middle bay has **no shear** (the loads are symmetric: shear between B and C is y_A − P = 0, 🔁 Lecture 4).

### Zero-force members (Hibbeler Ch. 5; not on the slides)
- **Rule 1:** if only **two non-collinear** members meet at a joint with **no load and no support**, **both** are zero-force members.
- **Rule 2:** if **three** members meet at an unloaded joint and **two are collinear**, the **third** is a zero-force member.
- **WHY:** resolve perpendicular to the collinear pair (Rule 2) or perpendicular to one member (Rule 1): only one force has a component in that direction, so it must be zero.
- **They are still needed:** a zero-force member can carry load under a different load case and stops long struts from **buckling** (it braces them). Don't delete it.
- Worksheet 5 has several: Problem 1 (BF) and Problem 3 (CG, BH, BJ).

### Worksheet 5: practice problems (my solutions)
⚠️ **No official Worksheet 5 solutions are on Moodle yet.** The answers below are my own: worked by hand and checked with the Python solver below (residuals below 10⁻¹²). Tension positive. **Try each one first.**

**Problem 1** (pin A, roller D, 90 kN at E; bays 4 m; height 3 m; A–F–E–D bottom, B–C top above F and E).
- Count: b = 9, r = 3, j = 6 → 12 = 12 ✔. The end diagonals are 3-4-5: sin α = 3/5, cos α = 4/5.
- **Reactions:** ΣMA: y_D·12 = 90·8 → **y_D = 60 kN**; **y_A = 30 kN**; x_A = 0.
- **Joint A:** ↑ 30 + F_AB·3/5 = 0 → **F_AB = −50 kN (C)**; → F_AF + F_AB·4/5 = 0 → **F_AF = +40 kN (T)**.
- **Joint F:** BF is the only vertical member and F is unloaded → **F_BF = 0** (Rule 2); **F_FE = +40 kN (T)**.
- **Joint D:** ↑ 60 + F_CD·3/5 = 0 → **F_CD = −100 kN (C)**; **F_ED = +80 kN (T)**.
- **Joint C:** **F_CE = +60 kN (T)** (vertical balance with CD), **F_BC = −80 kN (C)**.
- **Joint B:** **F_BE = +50 kN (T)**.
- **Check at E:** F_CE + F_BE·3/5 = 60 + 30 = 90 kN = the load ✔.

**Problem 2** (pin A, roller E; 150 kN at C and at D; all members 5 m, so 60° triangles of height 5·sin 60° = 4.33 m; top A–B–C–D–E, bottom J–H–G–F).
- Count: b = 15, r = 3, j = 9 → 18 = 18 ✔.
- **Reactions:** ΣMA: y_E·20 = 150·10 + 150·15 → **y_E = 187.5 kN**; **y_A = 112.5 kN**.
- **Joint A:** ↑ 112.5 − F_AJ sin 60° = 0 → **F_AJ = +129.9 kN (T)**; → F_AB + F_AJ cos 60° = 0 → **F_AB = −64.95 kN (C)**.
- All members:

| Member | Force (kN) | Member | Force (kN) |
|---|---|---|---|
| AB | −64.95 (C) | AJ | +129.90 (T) |
| BC | −194.86 (C) | JB | −129.90 (C) |
| CD | −238.16 (C) | BH | +129.90 (T) |
| DE | −108.25 (C) | HC | −129.90 (C) |
| JH | +129.90 (T) | CG | −43.30 (C) |
| HG | +259.81 (T) | GD | +43.30 (T) |
| GF | +216.51 (T) | DF | −216.51 (C) |
| | | FE | +216.51 (T) |

- **Section check for HG:** cut through CD, CG, HG; left part; moments about **C** (where CD and CG meet): F_HG·4.33 = 112.5·10 → **F_HG = 259.8 kN** ✔.
- 💡 Unlike Example 3, the end diagonals AJ and FE here slope **down** from the supports, so they are **ties**, and the top chord is in compression all the way. The diagonals' force is constant in each bay where the shear is constant (±129.9 where V = 112.5 kN; ±43.3 where V = 37.5 kN; ±216.5 where V = −187.5 kN): **diagonal force = V / sin 60°**.

**Problem 3** (tower truss on a 3 m grid; 100 kN down at E).
- Joint coordinates (m): A (0, 0), B (0, 3), C (0, 6), D (3, 9), G (3, 6), H (3, 3), J (3, 0), F (6, 6), E (9, 6). Members: AB, BC, CD, CG, DG, GH, HJ, CH, BH, BJ, DF, HF, FE, DE (DE at 26.56° = tan⁻¹(3/6)).
- ⚠️ **Worksheet inconsistency:** the text says "**roller at A** and **pin at J**", but the drawing shows a pin symbol at A and a roller at J. **Follow the text.** With a pin at A and a roller at J, the whole upper truss could slide sideways while column AB rotates about A (my rank check finds this sway mechanism), so it couldn't resist any horizontal load.
- **Count:** b = 14, r = 3, j = 9 → 17 < 18, so the rule says **unstable**. The reason: joint A has only one member (AB, vertical) and a roller, so A can move sideways as AB rotates about B. Under **vertical** loads the horizontal equation at A is just 0 = 0, so the remaining 17 equations still give a unique answer. In practice, AB plus its roller behaves as a vertical support at B. Good example of "count the equations, then think".
- **Reactions:** ΣMJ: −y_A·3 − 100·6 = 0 → **y_A = −200 kN** (A must **hold the truss down**: 200 kN downward); **y_J = 300 kN** up; **x_J = 0**.
- **Joint E:** ↑ F_DE·(3/√45) − 100 = 0 → **F_DE = +223.6 kN (T)**; → −F_FE − F_DE·(6/√45) = 0 → **F_FE = −200 kN (C)**.
- **Joint J:** BJ is the only member with a horizontal component and x_J = 0 → **F_BJ = 0**, so **F_HJ = −300 kN (C)**.
- **Joint B:** now BH is the only horizontal member → **F_BH = 0**; **F_AB = F_BC = +200 kN (T)**.
- **Joint G:** DG and GH are collinear, G unloaded → **F_CG = 0** (Rule 2), **F_DG = F_GH**.
- All members:

| Member | Force (kN) | Member | Force (kN) |
|---|---|---|---|
| AB | +200 (T) | BH | 0 |
| BC | +200 (T) | BJ | 0 |
| CD | +141.4 (T) | DF | −141.4 (C) |
| CG | 0 | DE | +223.6 (T) |
| DG | −100 (C) | FE | −200 (C) |
| GH | −100 (C) | HF | −141.4 (C) |
| HJ | −300 (C) | CH | −141.4 (C) |

- 💡 **Physical sense:** the cantilever arm F–E tips the tower over to the right. The left column (A–B–C) is pulled up (**tension**, held down at A); the right column (D–G–H–J) is pushed down (**compression**, 300 kN into J). Same as a cantilever beam: tension on top/back, compression at the bottom/front.

**Problem 4** (seven 3 m bays, all members 3 m, so equilateral triangles of depth 3·sin 60° = 2.598 m; six 20 kN loads on the top chord; pin A, roller B).
- ⚠️ **The posted figure does not label members P, Q and R.** Below is the method and the force in **every** member, so you can read off whichever members are meant (ask in the workshop which ones).
- Count: b = 27, r = 3, j = 15 → 30 = 30 ✔. **Reactions:** symmetric, **y_A = y_B = 60 kN**.
- **Method of sections, worked for the second bay** (cut through top chord 3–6 m, diagonal from the top joint at 3 m to the bottom joint at 4.5 m, and bottom chord 1.5–4.5 m; keep the left part):
  - **Top chord:** moments about the bottom joint at 4.5 m (where the other two cut members meet): −60·4.5 + 20·1.5 − F_top·2.598 = 0 → **F_top = −92.38 kN (C)**.
  - **Bottom chord:** moments about the top joint at 3 m: F_bot·2.598 = 60·3 → **F_bot = +69.28 kN (T)**.
  - **Diagonal:** ↑ 60 − 20 − F_diag sin 60° = 0 → **F_diag = +46.19 kN (T)**.
- **Every member** (left half; the right half mirrors it, with the diagonals' signs swapped):

| Bay (from A) | Top chord | Bottom chord (under it) | Down-diagonal | Up-diagonal |
|---|---|---|---|---|
| 1 (0–3 m) | −34.64 (C) | +69.28 (T), 1.5–4.5 m | +69.28 (T) | −69.28 (C) |
| 2 (3–6 m) | −92.38 (C) | +115.47 (T), 4.5–7.5 m | +46.19 (T) | −46.19 (C) |
| 3 (6–9 m) | −127.02 (C) | +138.56 (T), 7.5–10.5 m | +23.09 (T) | −23.09 (C) |
| 4 (9–12 m, middle) | −138.56 (C) | +138.56 (T), 10.5–13.5 m | 0 | 0 |

- "Down-diagonal" runs from the top joint at the start of the bay down to the bottom joint; "up-diagonal" runs from that bottom joint up to the next top joint.
- 💡 **Pattern:** chord forces grow towards midspan (like M in a beam: F_chord = M / depth); diagonal forces shrink towards midspan (like V: F_diag = V / sin 60°). Mid-span chords: **138.56 kN = M_mid/depth = 360/2.598**, where M_mid = 60·10.5 − 20·(7.5 + 4.5 + 1.5) = 360 kNm.

### ⚠️ Common mistakes and misconceptions
- **Using ΣM at a joint.** At a joint, all forces are concurrent, so the moment equation is always 0 = 0. You only have **two** equations per joint.
- **Starting at a joint with three unknowns.** Start where at most two member forces are unknown (usually at a support), after finding the reactions.
- **Cutting through four unknown members** with a section. Three equations can only find three unknowns.
- **Mixing sign conventions.** Pick one: either tension-positive (arrows pointing away from every joint), or assumed directions with magnitudes. The Example 3 slides use assumed directions; Example 2 uses tension-positive. A negative answer just means the opposite direction.
- **Mixing angle definitions** (from vertical vs from horizontal). Slides 37–38 do this; it's harmless at 45° but wrong in general.
- **Forgetting the reactions on a section's free body**, or including forces from the other side.
- **Trusting b + r = 2j blindly.** It is necessary but not sufficient (parallel or concurrent reactions, unbraced panels), and degenerate joints can mislead it (Worksheet 5, Problem 3).
- **Thinking zero-force members are useless.** They brace other members against buckling and carry load under other load cases.
- **Putting loads between joints.** Then the member bends, and the truss theory no longer applies to it.

### Assumptions and limitations
- Joints are frictionless pins; members are straight and weightless (or with weight lumped at the joints); loads at joints only.
- Small displacements: equilibrium is written on the **undeformed** geometry.
- Members are assumed not to **buckle**. Compression members need a separate buckling check (later in the course: slender struts fail at loads far below the material's strength).
- Real joints transmit some moment, giving secondary bending stresses; the pin model ignores them.
- Only statically **determinate** trusses can be solved this way. Indeterminate trusses also need deformations (compatibility), which come later.

### Connections
- 🔁 **Lecture 3:** reactions and determinacy; Step 0 is exactly Lecture 3.
- 🔁 **Lecture 4:** a truss is a "beam made of triangles": chord force ≈ M/depth and diagonal force ≈ V/sin θ. Compare Problem 4's chord forces with the beam's moment diagram.
- 🔁 **Lecture 2:** once you know the axial force N, the member stress is σ = N/A, and the elongation is δ = NL/(EA).
- 🏛️ **Architecture:** the Pompidou Centre and Lloyd's building put their trusses and ties on show; King's Cross's western concourse and the Aquatics Centre roof span huge distances with steel lattices. Thin members read as ties, chunky ones as struts.
- 💻 **Computation:** the method of joints is a linear system, so a computer solves any truss with one matrix solve. This is the root of the **finite element method** and of Grasshopper plug-ins like Karamba3D.

### Try it in Python: a truss solver in 20 lines (checks every answer above)
```python
import numpy as np

def solve_truss(nodes, members, supports, loads):
    idx = {n: i for i, n in enumerate(nodes)}             # joint name -> row block
    unknowns = list(members) + [(n, d) for n, ds in supports.items() for d in ds]
    A = np.zeros((2 * len(nodes), len(unknowns)))           # 2 equations per joint
    b = np.zeros(2 * len(nodes))
    for k, u in enumerate(unknowns):
        if u in members:                                    # a member force (tension +)
            p, q = u
            e = np.subtract(nodes[q], nodes[p])
            e = e / np.linalg.norm(e)                       # unit vector p -> q
            A[2*idx[p]:2*idx[p]+2, k] += e                  # tension pulls p towards q
            A[2*idx[q]:2*idx[q]+2, k] -= e                  # and q towards p
        else:                                               # a reaction component
            n, d = u
            A[2*idx[n] + (0 if d == 'x' else 1), k] = 1
    for n, (fx, fy) in loads.items():                       # move loads to the right side
        b[2*idx[n]] -= fx
        b[2*idx[n] + 1] -= fy
    print("b + r =", len(unknowns), " 2j =", 2 * len(nodes), " rank =", np.linalg.matrix_rank(A))
    f = np.linalg.lstsq(A, b, rcond=None)[0]
    return dict(zip(unknowns, f.round(2)))

# Example 3: L = 5 m, P = 10 kN
nodes = {'A': (0, 0), 'B': (5, 0), 'C': (10, 0), 'D': (15, 0), 'F': (5, 5), 'E': (10, 5)}
members = [('A','F'), ('A','B'), ('B','F'), ('F','E'), ('B','E'),
           ('B','C'), ('C','E'), ('C','D'), ('D','E')]
print(solve_truss(nodes, members, {'A': 'xy', 'D': 'y'}, {'B': (0, -10), 'C': (0, -10)}))
```
- `nodes` stores each joint's (x, y); `idx` gives each joint two rows in the matrix, one for ΣFx and one for ΣFy.
- `unknowns` lists every member force, then every reaction component (`'xy'` for a pin, `'y'` for a roller): that's the **b + r** unknowns.
- `e` is the **unit vector** along a member. A tension T pulls joint p towards q (+T·e on p) and q towards p (−T·e on q). This one line *is* the method of joints, done for every joint at once.
- A reaction just adds 1 to its joint's x or y equation.
- The loads go to the right-hand side with a minus sign, so each row reads "sum of forces = 0".
- `matrix_rank` is the determinacy check: rank = number of unknowns = number of equations means **determinate and stable**.
- `lstsq` solves A f = b (it also copes with Worksheet 5 Problem 3, where there are 18 equations but only 17 unknowns).
- Output: AF −14.14, AB 10, BF 10, FE −10, BE 0, BC 10, CE 10, CD 10, DE −14.14, y_A = y_D = 10 ✔ the verification table.

## Flashcards
- What is a truss? :: Straight members connected at their ends by pinned joints, loaded only at the joints; members are not continuous through the joints.
- Why do truss members carry only axial force? :: Each is a two-force member (pinned at both ends, no load along it). Equilibrium makes the two end forces equal, opposite and collinear, i.e. along the member.
- When is the pin-joint idealisation reasonable? :: When the member axes meet at a point and the joint is small compared with the member length.
- Why are trusses made of triangles? :: A triangle of pinned bars can't change shape (three sides fix it), so the truss is stable and acts as one rigid body.
- Tie vs strut :: Tie: carries tension only. Strut: carries compression only.
- Physical check for T or C :: Imagine removing the member: if its pins would move together it was in compression; if apart, tension.
- Step 0 for any truss :: Find the reactions by treating the whole truss as a rigid body (ΣFx, ΣFy, ΣM = 0).
- Method of joints :: FBD of each joint; 2 equations (ΣFx, ΣFy) per joint; start at a joint with at most two unknowns. Best for all member forces.
- Why no moment equation at a joint? :: All forces at a joint are concurrent (pass through the pin), so ΣM = 0 is automatically satisfied.
- Method of sections :: Cut through at most 3 members with unknown forces; use ΣFx, ΣFy and ΣM on one side. Best for a few selected members.
- Best point for moments in a section :: Where two of the three unknown member forces intersect, so the equation has one unknown.
- Truss determinacy :: b + r = 2j determinate; b + r > 2j indeterminate; b + r < 2j unstable.
- When is a truss unstable even if b + r = 2j? :: If its reactions are parallel or concurrent, or its members are arranged unstably (e.g. an unbraced square panel).
- General 2D determinacy :: r = 3n determinate; r > 3n indeterminate (degree r − 3n), with n parts.
- Example 1: forces in BC and GF :: BC = −F/√3 (compression), GF = +(√3/2)F (tension).
- Example 2: F_AB and F_AE :: F_AB = −24/√3 kN (compression); F_AE = 12/√3 kN (tension).
- Example 3: reactions and F_BE :: y_A = y_D = P = 10 kN; F_BE = 0 (no shear in the middle bay).
- Example 3: forces in AF and DE :: 14.14 kN compression (P√2).
- Zero-force rule 1 :: Two non-collinear members at an unloaded, unsupported joint: both are zero.
- Zero-force rule 2 :: Three members at an unloaded joint, two collinear: the third is zero.
- Why keep zero-force members? :: They brace compression members against buckling and carry load in other load cases.
- Chord forces in a simply supported truss :: Top chord compression, bottom chord tension; chord force ≈ M/depth.
- Diagonal force in a parallel-chord truss :: ≈ V / sin θ, where θ is the diagonal's angle to the horizontal.
- Textbook chapter for trusses :: Hibbeler, Statics and Mechanics of Materials, 4th ed., Chapter 5.

## Questions
- Prove that a member pinned at both ends and loaded only at the pins carries only axial force. :: Only two forces act (one per pin). ΣF = 0 makes them equal and opposite; ΣM = 0 about one pin makes the other force pass through that pin, so both act along the line joining the pins: pure tension or compression.
- Example 1 (Warren truss, members L, load F at C): find F_GF in one equation. :: Cut through CD, CF, GF; keep the left part; take moments about C (where CD and CF meet). F_GF·(√3/2)L = (F/2)(3L/2), so F_GF = (√3/2)F ≈ 0.866F (tension).
- Example 2: solve joint A. :: ↑: 12 + F_AB·√3/2 = 0 → F_AB = −24/√3 = −13.86 kN (C). →: F_AE + F_AB/2 = 0 → F_AE = 12/√3 = 6.93 kN (T).
- Example 3: why is F_BE zero? :: Joint B: ↑ F_BF + F_BE sin α − P = 0 with F_BF = P, so F_BE = 0. Equivalently, the shear in the middle bay is y_A − P = 0, and the diagonal carries the shear.
- Worksheet 5, Problem 1: find the reactions and F_AB, F_AF. :: y_D = 90·8/12 = 60 kN, y_A = 30 kN. Joint A: 30 + F_AB·3/5 = 0 → F_AB = −50 kN (C); F_AF = −F_AB·4/5 = 40 kN (T).
- Worksheet 5, Problem 2: find the bottom chord force HG by sections. :: Reactions y_A = 112.5, y_E = 187.5 kN. Cut CD, CG, HG; moments about C on the left part: F_HG·(5 sin 60°) = 112.5·10 → F_HG = 1125/4.33 = 259.8 kN (T).
- Worksheet 5, Problem 3: which members carry no force, and why? :: BJ (x_J = 0 and BJ is the only member at J with a horizontal component), then BH (only horizontal member left at B), and CG (G is unloaded with DG and GH collinear).
- Worksheet 5, Problem 3: does b + r = 2j hold? What does that tell you? :: b = 14, r = 3, j = 9: 17 < 18, so the count says unstable. Joint A (one vertical member on a roller) can slide sideways, but no horizontal load acts there, so the equations are consistent and give unique forces. With the supports as drawn (pin A, roller J) it would be a real sway mechanism.
- Worksheet 5, Problem 4: find the top chord force in the second bay by sections. :: Cut the second bay; moments about the bottom joint at 4.5 m on the left part: −60·4.5 + 20·1.5 − F·2.598 = 0 → F = −92.4 kN (C).
- Count b, r, j for Example 1 and classify. :: b = 11, r = 3 (pin + roller), j = 7: b + r = 14 = 2j, statically determinate.

## Quiz
- How many independent equilibrium equations does one joint of a 2D truss give? | *2 | 3 | 1 | 6 :: ΣFx and ΣFy; the moment equation is trivial at a joint.
- The maximum number of unknown member forces a single section can solve is: | *3 | 2 | 4 | Unlimited :: There are three equilibrium equations for a free body in 2D.
- A truss has b = 13, r = 3 and j = 8. It is: | *Statically determinate | Statically indeterminate | Unstable | Impossible to tell :: 13 + 3 = 16 = 2·8 (if the arrangement is stable).
- A truss has b = 10, r = 3 and j = 7. It is: | *Unstable | Determinate | Indeterminate to degree 1 | Indeterminate to degree 3 :: 13 < 14, so b + r < 2j.
- Removing a member would make its two pins move apart. The member was in: | *Tension | Compression | Shear | Bending :: It was holding them together.
- In a simply supported truss under gravity loads, the top chord is usually in: | *Compression | Tension | Zero force | Bending :: Like the top fibres of a sagging beam.
- Three members meet at an unloaded joint; two are collinear. The third carries: | *Zero force | Half the load | The same force | Twice the force :: Resolve perpendicular to the collinear pair.
- In Example 3 (L = 5 m, P = 10 kN), the force in AF is: | *14.14 kN compression | 10 kN tension | 14.14 kN tension | 0 :: F_AF = P/sin 45° = P√2, compression.
- The method of sections is best when you need: | *A few specific member forces | Every member force | The reactions only | Deflections :: It avoids solving the whole truss.
- Truss members are two-force members because: | *They are pinned at both ends and loaded only at the joints | They are made of steel | They are short | The joints are welded :: Two forces in equilibrium must be equal, opposite and collinear.
