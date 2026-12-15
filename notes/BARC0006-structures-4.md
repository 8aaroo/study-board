---
id: BARC0006-structures-4
course: BARC0006
week: Structural Mechanics: Lecture 4
title: Beams Part B: internal forces N, V, M, shear force and bending moment diagrams
lecturer: Dr Fabio Freddi
sources: 04_BARC0006_Lecture_4.pdf
related: 04_BARC0006_Worksheet_4.pdf; 04_BARC0006_Worksheet_4 - Solutions.pdf; 03_BARC0006_Lecture_3.pdf; 03_BARC0006_Worksheet_3 - Solutions.pdf
---
## Summary
- **Internal forces** hold a body together under load. Cut a beam anywhere and each side must be in equilibrium. The cut exposes three internal forces:
  - **N**: normal/axial force, along the axis
  - **V**: shear force, across the axis
  - **M**: bending moment
  - Each is equal and opposite on the two faces of the cut.
- **Course sign convention:**
  - **N** positive in **tension**.
  - **V** positive when it acts **downward on the right-hand face of the left segment** (upward on the left face of the right segment).
  - **M** positive when **sagging** (tension at the bottom).
  - **Bending moment diagrams are drawn on the side in tension.**
- **Method:** find the reactions → cut at the points of interest (between every change of load) → apply ΣFx = 0, ΣFy = 0, ΣM_cut = 0 to one side → write N(x), V(x), M(x) → plot.
- **Key relationships:** **dV/dx = w(x)** and **dM/dx = V(x)**.
  - The moment is maximum or minimum where **V = 0**.
  - ΔV = area under the load diagram; ΔM = area under the shear diagram.
  - The order rises by one each step: w = 0 → V constant → M linear; w constant → V linear → M parabolic; w linear → V parabolic → M cubic.
- **Point force:** a jump in V (and a kink in M). **Point moment:** a jump in M (no change in V).
- **Supports:** at a pin or roller, M = 0; at a free end, V = M = 0; at a fixed support, V and M equal the reactions.
- **Superposition** (for linear elastic behaviour): diagrams for combined loads = the sum of the diagrams for each load.
- **Internal pins** transmit N and V but **no moment**. Each pin adds one equation (M = 0), so solve the **global** and **local** (per-element) equilibrium.
- **Standard results:**
  - simply supported beam, UDL: **M_max = wL²/8** at midspan, V = ±wL/2
  - point load F at a: M_max = F·a(L − a)/L under the load
  - cantilever, tip load F: M = F·L at the fixed end

## Key ideas
- Load path: **external load → reactions → internal forces → stresses** (σ = N/A for axial; bending stresses in Lecture 6).
- **Hogging** (tension at the top) vs **sagging** (tension at the bottom). A **point of contraflexure** is where M changes sign.
- Drawing M on the tension side tells a reinforced-concrete designer where to put the **steel bars** (bottom at midspan, top over supports).
- The shear and bending moment diagrams are *the* calculation skill of this module. Practise until you can sketch them from the load diagram alone.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths: moments; equilibrium of a rigid body; differentiation and integration of polynomials; stationary points (dM/dx = 0 gives the maximum); sketching linear, quadratic and cubic graphs.
> - 🔁 Lecture 3: reactions at supports; replacing distributed loads with resultants (wL at L/2; wL/2 at L/3); determinacy counting.
> - 🔁 Lecture 2: stress = internal force per unit area. Internal forces are the **integrals of stresses** over a cross-section.
> - 🔁 Lecture 1: superposition for linear elastic behaviour.
> - 🟠 New at university: internal forces N, V and M in a beam; sign conventions for them; shear force and bending moment **diagrams**; the differential relationships dV/dx = w and dM/dx = V; internal hinges.

### The big picture
- Reactions (Lecture 3) tell you how the ground holds the beam up. To design the beam itself you need to know **what each cross-section has to carry**.
- Imagine sawing the beam at x. Each half would fall unless the material at the cut provided:
  - a force along the axis (**N**)
  - a force across it (**V**)
  - a twisting couple in the plane (**M**)
- **These are the internal forces.** Plotting them along the beam gives the **N, V and M diagrams**, which tell you:
  - where the beam is most stressed
  - where it needs reinforcement
  - where it might fail

### Internal equilibrium and free body diagrams
- A body is in equilibrium when ΣFx = 0, ΣFy = 0 and ΣM_O = 0 ("statics as usual").
- **If a body in equilibrium is split into parts, each part must be in equilibrium.**
- **The forces on one side of the cut are equal in magnitude and opposite in direction to those on the other side** (Newton's third law).
- **Free body diagram (FBD):** a sketch of the beam (or part of it) isolated from its surroundings, showing **all** forces and moments acting on it: loads, reactions and the internal forces at any cuts.
- The slides cut out an infinitesimal piece at each support to show that the reaction is what the beam "feels" there.

### The three (four) internal forces 🟠
- **Axial (normal) force N:** acts **parallel to the centre axis**. Tension pulls (+); compression pushes (−). σ = N/A.
- **Bending moment M:** the **combination of tension and compression** across a section; one side is stretched and the other squashed.
  - **Sagging** (smiling ∪ shape): **compression on top, tension at the bottom**.
  - **Hogging** (frowning ∩ shape): **tension on top, compression at the bottom**.
  - **Point of contraflexure:** a point where the bending changes from sagging to hogging (M = 0 and changing sign).
- **Shear force V:** acts **tangentially** to the section, perpendicular to the axis. It tries to slide one side of the cut past the other.
- **Torsion T:** twists the member about its axis. It's not used in these 2D beam problems.
- **Link to stresses:** the internal force is the **integral of the stresses** over the section (e.g. N = ∫σ dA). A larger internal force means a larger stress. When the stress exceeds a limit (e.g. yielding), the element fails. Lecture 6 links V and M to stresses.

### Sign convention for internal forces (copy exactly)
The slides show a small element marked "+" with the positive directions. In words:
- **N: tension is positive** (arrows pointing *away* from the cut face). Compression is negative.
- **V: positive** when it acts **downward on the right-hand face of the left segment** and **upward on the left-hand face of the right segment**. That's a clockwise-rotating pair on the element.
- **M: positive** when **sagging**: anticlockwise on the right-hand face of the left segment, clockwise on the left-hand face of the right segment, giving tension at the bottom.
- **Plotting:**
  - ⊕ V is drawn above the axis and ⊖ below.
  - **Bending moments are always drawn on the side of the beam in tension.** Sagging moments are drawn *below* the axis, hogging moments *above*. "In some books this is different!"
- **At supports (from the slides):** upward reaction forces correspond to **positive shear at the left support** and **negative shear at the right support**. Clockwise reaction moments correspond to positive moment at the left support and negative moment at the right support.

> **Why draw M on the tension side?** A reinforced-concrete beam needs steel wherever there is tension, because concrete cracks in tension. If the moment diagram is drawn on the tension side, **the diagram literally shows you where to put the bars**: along the bottom at midspan (sagging) and along the top over supports and cantilevers (hogging). The slide's sketch of a continuous beam's moment diagram shows "positive bending (tension) at bottom", with the longitudinal tension steel and shear stirrups in the reinforcement cage.

### The method for N, V, M diagrams (step by step)
1. **Reactions first** (Lecture 3 method).
2. **Choose cuts:** one cut in each region between changes of loading (at point loads, point moments, supports, and the start or end of distributed loads). **Concentrated forces create discontinuities, so different equilibrium equations are needed on each side.**
3. At each cut, draw the FBD of **one side** (whichever is simpler), with **N, V and M drawn in their positive directions** at the cut.
4. Apply →+ ΣFx = 0, ↑+ ΣFy = 0 and ↺+ ΣM_cut = 0 (take moments **about the cut** so N and V drop out).
5. Solve for N(x), V(x) and M(x). A negative answer means the force acts opposite to the positive convention.
6. **Plot** them under the beam, aligned with it, and label the key values (at supports, under loads, maxima, contraflexure).

**Useful shortcut definitions (from the slides):**
- The **axial force** at a point = the algebraic sum of the axial forces of all forces to the right (or to the left) of that point.
- The **shear force** at a point = the algebraic sum of all the transverse forces acting to the right (or to the left) of that point.
- The **bending moment** at a point = the algebraic sum of the moments **about that point** of all the forces to the right (or to the left) of that point.

### Example #1: axial force diagram
- A bar loaded by F at A (pointing right, into the bar) and F at B (pointing left, into the bar). Both forces **push**, so the N diagram is **⊖ constant −F**: compression throughout.
- **Variation of axial force:** 2F pushes at A (rightward), F acts leftward at an intermediate point, and F pushes at B (leftward).
  - **Cut 1** (left of the intermediate load): the left part gives N = −2F.
  - **Cut 2** (right of it): N = −F.
  - The **N diagram steps** from −2F to −F at the intermediate load. A concentrated axial force produces a jump in N.

### Example #2: simply supported beam with a point load F at a
- Reactions (Lecture 3): **yA = F(L − a)/L**, **yB = Fa/L**, xA = 0.
- **Cut 1** (0 < x < a), left segment:
  - →+ ΣFx = 0: N = 0
  - ↑+ ΣFy = 0: −V + yA = 0, so **V = yA** (constant)
  - ↺+ ΣM_cut = 0: M − yA·x = 0, so **M(x) = yA·x** (linear)
- **Cut 2** (a < x < L), left segment including F:
  - ΣFy: −V − F + yA = 0, so **V = yA − F** (constant)
  - ΣM_cut: M + F(x − a) − yA·x = 0, so **M(x) = yA·x − F(x − a)** (linear)
- **With a = L/3:** yA = 2F/3 and yB = F/3.
  - **N = 0** everywhere.
  - **V = 2F/3** (⊕) from A to the load, then **V = −F/3** (⊖) to B. **The jump is F**, equal to the point load.
  - **M(x) = (2F/3)x** on the left and **M(x) = (F/3)(L − x)** on the right (measured from B).
  - **M_max = 2FL/9** under the load (sagging, drawn **below**, on the tension side).
- **General result:** M_max = F·a(L − a)/L under the load. For a = L/2, **M_max = FL/4**.

### Example #3: two equal point loads F at L/3 and 2L/3
- Reactions: F at each support.
- **V:** +F from A to L/3; **0** in the middle third; −F from 2L/3 to B.
- **M:** rises linearly to **FL/3** at L/3, is **constant FL/3** in the middle third, then falls linearly to 0.
- *Meaning:* the middle third is in **pure bending** (M constant, V = 0). It's the classic "four-point bending" test used to test materials, including in your Materials lab.

### Example #5: a point moment M̄ at midspan
- Reactions **M̄/L** (equal and opposite, forming a couple).
- **V = M̄/L** constant along the whole beam (a point moment doesn't change V).
- **M** rises linearly from 0 at A to **M̄/2** just left of midspan, **jumps by M̄** at the applied moment, to M̄/2 of the opposite sign, then returns linearly to 0 at B.
- **Rule:** a concentrated moment causes a sudden jump in the bending moment diagram equal to the applied moment.

### Example #6: uniformly distributed load w over L
- Reactions: **wL/2** at each end.
- **Cut at x** (left segment; the load on it is wx, acting at x/2):
  - ΣFy: −V + wL/2 − wx = 0, so **V = w(L/2 − x)** (linear)
  - ΣM_cut: M − (wL/2)x + wx(x/2) = 0, so **M = (w/2)(Lx − x²)** (parabolic)
- **Maximum moment** where V = 0, i.e. x = L/2:
  - **M_max = (w/2)(L²/2 − L²/4) = wL²/8**
- V goes from +wL/2 to −wL/2 (a total change of wL, the total load). M is a parabola, sagging, drawn below.
- 🟢 **Check with calculus:** dM/dx = (w/2)(L − 2x) = w(L/2 − x) = V ✓

> **wL²/8 is the most-used formula in structural engineering.** A 6 m floor beam carrying 10 kN/m has M_max = 10 × 36/8 = 45 kNm at midspan.

### Example #7: triangular load q(x) = w(1 − x/L), largest at A
- Reactions: **yA = wL/3** and **yB = wL/6** (Lecture 3).
- **Cut 1**, using the **right segment**, with **x measured from B** towards the left:
  - The load on that segment is a triangle of height q = w·x/L at the cut. Its resultant is (w·x/L)(x/2), acting x/3 from the cut.
  - ↑+ ΣFy: V + wL/6 − w(x/L)(x/2) = 0, so **V = wx²/(2L) − wL/6** (parabolic)
  - ↺+ ΣM_C: M − (wL/6)x + w(x/L)(x/2)(x/3) = 0, so **M = −wx³/(6L) + wLx/6** (cubic)
- **"Find the value and position of M_max"** (the slide's exercise; my working):
  - dM/dx = 0: wL/6 − wx²/(2L) = 0, so x² = L²/3 and **x = L/√3 ≈ 0.577L from B** (≈ 0.423L from A).
  - That's exactly where V = 0 ✓
  - **M_max = (wL/6)(L/√3) − w(L/√3)³/(6L) = wL²/(6√3) − wL²/(18√3) = wL²/(9√3) ≈ 0.0642 wL²**
- The maximum sits **closer to the heavier end** (A), but not as close as you might expect.

### Example #9: cantilever, fixed at A, point load F at distance a
- Reactions: yA = F and mA = F·a.
- **V = F** from A to the load, **0** beyond it.
- **M = −F·a at A** (**hogging**, drawn **on top**, the tension side), decreasing linearly to **0** at the load. **M = 0 and V = 0** from the load to the free end B.
- *Meaning:* a cantilever's steel goes on **top**, and the critical section is at the support.

### Example #10/#14 style: cantilevers and frames
**Example #14:** an L-shaped frame. A column AC of height L, fixed at A, joined by a **rigid connection** at C to a beam CB of length 2L carrying UDL w.
- **Reactions:**
  - **xA = 0**
  - ↑: yA − w(2L) = 0, so **yA = 2wL**
  - ↺+A: MA − w(2L)L = 0, so **MA = 2wL²**
- **Internal forces** (my working, consistent with the slide's reactions):
  - The beam CB is a cantilever from C: V(s) = ws and M(s) = −ws²/2 (hogging), with s measured from the tip B. At C: V = 2wL and M = −2wL².
  - The rigid joint carries M round the corner, so the column has **constant M = 2wL²** with tension on the **outer** face (the outside of the corner).
  - Column: **N = −2wL** (compression) and V = 0.
- A rigid joint transmits moment. A pin wouldn't (and this frame would then collapse).

### Part 2: the relationships among V, M and the load w 🟢→🟠
**Derivation** (FBD of a small segment Δx with distributed load w(x), taken **positive upward** as on the slides):
1. **ΣFy = 0:** V + w(x)Δx − (V + ΔV) = 0, so **ΔV = w(x)Δx**. Divide by Δx and let Δx → 0:
   - **dV(x)/dx = w(x)**: *"the distributed load is the derivative of the shear."*
2. **ΣM_O = 0** (about the right end of the segment): −VΔx − M − w(x)Δx·(Δx/2) + (M + ΔM) = 0, so ΔM = VΔx + ½w(x)(Δx)². Divide by Δx and let Δx → 0 (the ½wΔx term vanishes):
   - **dM(x)/dx = V(x)**: *"the shear is the derivative of the bending moment."*

> **Why this is so powerful:** it's the same calculus as displacement → velocity → acceleration. Load, shear and moment are linked by integration. You can sketch the diagrams' **shapes** without writing any equations, then use areas to get the values.

**Consequences (memorise these):**
- dM/dx = V:
  - M parabolic → V linear
  - M linear → V constant
  - M constant → V = 0
  - **M_max or M_min → V(x) = 0**
- dV/dx = w:
  - V parabolic → w linear (triangular load)
  - V linear → w constant (distributed load)
  - V constant → w = 0 (only concentrated loads)
- **Each diagram is one order higher than the one before:**
  - w(x) = 0 → V constant → M linear
  - w(x) = constant → V linear → M parabolic
  - w(x) = linear → V parabolic → M cubic

### Tips for drawing the diagrams (from the slides)
**Shear force diagrams:**
- The **slope of the V diagram = the intensity of the distributed load** at that point (w positive upwards).
- The **change in shear between C and D = the area under the load diagram** (plus any concentrated forces) between them: ΔV = V_D − V_C = ∫ w(x) dx.
- With no load, V is a horizontal line.

**Bending moment diagrams:**
- The **slope of the M diagram = the shear V** at that point. **Where V = 0, M is a maximum or minimum.**
- The **change in moment between C and D = the area under the shear diagram**: ΔM = M_D − M_C = ∫ V(x) dx.
  - Example: under a UDL, the area of the V triangle from 0 to L/2 is ½ · (wL/2) · (L/2) = wL²/8 = M_max ✓
- Where V = 0 over a stretch, M is a horizontal line.

**Concentrated forces and moments:**
- A **concentrated force** creates a **sudden jump in the shear diagram**: an upward force shifts it up and a downward force shifts it down. The moment diagram has **no jump**, only a **change of slope (kink)**.
- A **concentrated moment** creates a **sudden jump in the bending moment diagram**. The shear diagram doesn't change there.

**Shear forces and moments at supports:**
- **Fixed support:** |V| = the reaction force and |M| = the reaction moment.
- **Simple support (pin or roller):** |V| = the reaction force and **M = 0**.
- **Free end:** **V = 0 and M = 0**.

**Others:**
- Point loads give **straight-line M diagrams** that change direction under the loads. UDLs give **parabolic** M diagrams.
- Point loads on horizontal beams give **horizontal V lines with vertical jumps**. UDLs give **sloping straight V lines**.
- **The maximum bending moment occurs where the shear force is zero** (or changes sign at a point load).

### Principle of superposition (🔁 Lecture 1)
- Where behaviour is **linear elastic**, the effect of several loads acting together = **the sum of the effects of each load acting alone**. This applies to displacements and to **all internal forces** (N, V, M).
- **Slide example:** two point loads F at the thirds (M = FL/3 flat middle) + a UDL w (M = wL²/8 parabola) = reactions **wL/2 + F** and an M diagram that is the **sum** of the two shapes.
- *Use:* break complicated loading into standard cases you already know.

### Intermediate supports: internal pins (hinges)
- Complex structures are made of elements joined by **internal supports**.
- **An internal pin transfers shear and axial force but no moment (M = 0 at the pin).**
- Solve **globally** (the whole structure) **and locally** (each element isolated, with the interaction forces at the pin, equal and opposite on the two sides). Draw the N, V and M diagrams element by element.

### Example #12: beam with an internal pin (fully worked, slide values)
**Setup:**
- **Fixed at A** (xA, yA, MA); internal pin at B (4 m from A); roller at C (2 m beyond B).
- A **10 kN inclined load** at 2 m from A, with slope **3-4-5**: vertical component 10 × 4/5 = 8 kN, horizontal component 10 × 3/5 = 6 kN.
- A **4 kN/m UDL** on BC.

**Step 1, global:**
- →+: xA − 10 × (3/5) = 0
- ↑+: yA + yC − 10 × (4/5) − 4 × 2 = 0
- ↺+A: −MA − 10 × (4/5) × 2 − 4 × 2 × 5 + yC·6 = 0
- **Four unknowns (xA, yA, MA, yC) and three equations.** Is it indeterminate? No: **"What additional information do we have?"** The pin at B gives **M_B = 0**, one more equation. With n = 2 parts and r = 4 + 2 pin forces = 6 = 3n, it is **determinate**.

**Step 2, separate the elements:**
- **Segment BC:**
  - →+: xB = 0
  - ↑+: yB − 4 × 2 + yC = 0
  - ↺+B: −4 × 2 × 1 + yC·2 = 0, so **yC = 4 kN** and **yB = 4 kN**
- **Segment AB:**
  - →+: xA − 10(3/5) − xB = 0, so **xA = 6 kN**
  - ↑+: yA − 10(4/5) − yB = 0, so **yA = 12 kN**
  - ↺+A: −MA − 10(4/5)·2 − yB·4 = 0, so **MA = −32 kNm** (acts opposite to the assumed direction)
- **Global check:** yA + yC = 16 = 8 + 8 ✓

**Diagrams:**
- **N:** **−6 kN** (compression, ⊖) from A to the load, then **0**.
- **V:** **+12 kN** from A to the load; **+4 kN** from the load to B; on BC, **linear from +4 kN at B to −4 kN at C**.
- **M (with x measured from B towards A):**
  - **M(x) = 4x** for 0 ≤ x ≤ 2, so **8 kNm** at the load
  - **M(x) = 4x + 8(x − 2) = 12x − 16** for 2 ≤ x ≤ 4, so **32 kNm** at A
  - Both are **hogging** (drawn on top), as the slide shows.
  - **M = 0 at B** (pin).
  - On BC, a sagging parabola with **M_max = 4 × 2²/8 = 2 kNm** at its midspan.

### Worksheet 4: practice problems
✅ **Checked against the official Worksheet 4 solutions** (04_BARC0006_Worksheet_4 - Solutions.pdf on Moodle). Every reaction, shear value and peak moment below agrees with them. Where the official sheet only draws a diagram, the numbers in between (for example the contraflexure points) are my own and were checked numerically. **Try each problem before reading the answer.**

**How the official solutions write M(x):** they cut the beam and take moments about the cut for each segment, adding one term per load passed. For 2.1: M = 25x (0–2 m); 25x − 10(x − 2) = 15x + 20 (2–4 m); 15x + 20 − 20(x − 4) = −5x + 100 (4–6 m); −5x + 100 − 30(x − 6) = −35x + 280 (6–8 m). Check: M(8) = −280 + 280 = 0 ✔.

**Small issues in the official sheet (flagged so they don't confuse you):**
- **Problem 1:** the M_max line reads "(w/2)(L·L/2 − (L/2)²) = 0". The "= 0" is a typo carried over from the V = 0 line. The next line gives the correct value, **wL²/8**.
- **Problem 2.4 (beam):** the sheet prints **45.72 kNm** at 2 m. Exactly, 22.857 × 2 = **45.71 kNm**; the difference is rounding only. It also prints the peak as 54.3 kNm (= 54.29).
- **The portal frame** (Problem 3 here, as on the worksheet) is also headed "Problem 2.4" in the solutions, so there are two "2.4"s. It gives the horizontal reactions as **6.66 kN**; 20/3 = **6.67 kN** (truncated, not rounded).

**Problem 1:** simply supported beam with UDL w over L.
- Reactions wL/2 each.
- **V = w(L/2 − x)**: from +wL/2 to −wL/2, zero at midspan.
- **M = (w/2)(Lx − x²)**: parabola, **M_max = wL²/8** at L/2, sagging.

**Problem 2.1:** 8 m span; 10, 20 and 30 kN at 2, 4 and 6 m. Reactions **yA = 25 kN** and **yB = 35 kN**.
- **V:** +25 (0–2 m), +15 (2–4), −5 (4–6), −35 (6–8). The jumps equal the loads.
- **M:** 0, **50** (2 m), **80** (4 m), **70** (6 m), 0 kNm.
- **M_max = 80 kNm at 4 m**, where V changes sign. All sagging.

**Problem 2.2:** B at 6 m; 100 kN at 3 m; 20 kN at the 8 m tip. Reactions **yA = 43.33 kN** and **yB = 76.67 kN**.
- **V:** +43.33 (0–3), −56.67 (3–6), +20 (6–8).
- **M:**
  - **+130 kNm at 3 m** (sagging)
  - **−40 kNm at B** (hogging: 20 × 2)
  - 0 at the tip
- **Contraflexure at x ≈ 5.29 m**: 130 − 56.67(x − 3) = 0.

**Problem 2.3:** UDL 2 kN/m over 6 m; B at 4 m. Reactions **yA = 3 kN** and **yB = 9 kN**.
- **V:** 3 − 2x, so zero at **x = 1.5 m**, −5 just left of B, **+4** just right of B, then down to 0 at the tip.
- **M:**
  - M = 3x − x², so **M_max = 2.25 kNm at 1.5 m** (sagging)
  - **−4 kNm at B** (hogging: 2 × 2 × 1)
  - **Contraflexure at x = 3 m**

**Problem 2.4:** B at 7 m; 20 kN at 2 m; 30 kN at 5 m; 5 kN/m from 5 to 9 m. Reactions **yA = 22.86 kN** and **yB = 47.14 kN** (official: ΣM_A: 20·2 + 30·5 + 5·4·7 − yB·7 = 0).
- **V:**
  - +22.86 (0–2)
  - +2.86 (2–5)
  - −27.14 at 5⁺, sloping (−5 kN/m) to **−37.14 just left of B**
  - **+10.0** just right of B, sloping to 0 at 9 m
- **M:**
  - **45.71 kNm** (2 m)
  - **M_max = 54.29 kNm at 5 m** (V changes sign)
  - **−10.0 kNm at B** (hogging: 5 × 2 × 1)
  - **Contraflexure at x ≈ 6.73 m**

**Problem 3:** three-pinned portal frame.
- Pins at the bases **A** and **E**; an **internal pin at C** (midspan of the 8 m beam BD); 10 kN at C. Both columns are 3 m (only DE's height is labelled; the official solution confirms 3 m for both).
- **Determinacy:** 4 reactions (xA, yA, xE, yE) and 3 global equations + 1 from M_C = 0, so **determinate**.
- **Reactions:**
  - By symmetry, **yA = yE = 5 kN**.
  - Left part ABC, moments about C: yA·4 − xA·3 = 0, so **xA = 6.67 kN** (inward).
  - Likewise **xE = 6.67 kN** (inward). The official sheet takes moments about C from the right: −yE·4 − xE·3 = 0, so xE = −6.66 kN with its assumed direction (outward), meaning 6.67 kN inward.
  - Like an arch, the frame pushes **outward** on its supports, so the supports push **inward**.
- **Internal forces:**
  - **Columns:** N = −5 kN (compression); |V| = 6.67 kN; M linear from 0 at the base to **20 kNm** at B and D (6.67 × 3), tension on the **outer** face.
  - **Beam:** N = −6.67 kN (compression); V = +5 kN on BC and −5 kN on CD; M = 20 − 5s (s from B), so **20 kNm hogging** at B and D, falling linearly to **0 at C** (the pin).

### ⚠️ Common mistakes and misconceptions
- **Taking moments about a support instead of about the cut** when finding M(x). Take moments **about the cut** so N and V vanish.
- **Forgetting the jump** in V at a point load or support reaction (or adding a jump in M at a point *force*: there's only a kink).
- **Using the wrong resultant for the partial load** on a cut segment: on a cut of length x under a UDL the load is **wx at x/2**, not wL.
- **Looking for M_max at midspan** for unsymmetrical loading. It's where **V = 0** (Example 7: 0.423L from A; Problem 2.3: 1.5 m).
- **Drawing M on the compression side.** This course draws M on the **tension side** (hogging above, sagging below).
- **Ignoring hogging moments** over supports of overhanging beams. These are often the governing design moments (Problem 2.2: −40 kNm).
- **Giving an internal pin a moment.** M = 0 at a hinge.

### Assumptions and limitations
- **Linear elastic, small deflections:** needed for superposition and for writing equilibrium on the undeformed shape.
- **Statically determinate structures only.** Indeterminate beams (fixed–fixed, continuous) need compatibility equations (later modules).
- **Slender beams:** the 1D line model (N, V, M) ignores local stress concentrations at supports and loads.

### Connections
- **Lecture 2:** N, V and M produce the stresses whose principal values decide cracking and yielding. Bending gives σ = My/I (Lecture 6).
- **Lecture 3:** the reactions are always step 1.
- **ENGF0003:** dM/dx = V and dV/dx = w are differential equations. Integrating twice more gives the deflection (EI y″ = M), an ODE you'll meet in Mechanics.
- **Materials:** concrete cracks in tension, so the steel follows the tension side of the M diagram; steel I-sections put material far from the neutral axis where bending stress is largest.
- **Architecture:** structural depth follows the moment diagram. Fish-belly and tapered beams, deep sections over supports, and bridge girders deeper at the piers are all M diagrams made visible. The three-pinned frame (Problem 3) behaves like an **arch**, pushing outwards on its feet.
- **Computation:** Grasshopper/Karamba3D or any FEM program draws these diagrams. Your hand diagram is the check that the model is right.

### Try it in MATLAB: plot V and M for Worksheet 4, Problem 2.4
```matlab
L = 9; B = 7;                          % pin at x=0, roller at x=7 m
x  = linspace(0, L, 2001);
yA = 22.857; yB = 47.143;              % reactions (kN) from Worksheet 3
H  = @(z) double(z > 0);               % step function: 1 to the right of a point
l  = min(max(x - 5, 0), 4);            % loaded length of the 5 kN/m UDL left of x
V  = yA + yB*H(x-B) - 20*H(x-2) - 30*H(x-5) - 5*l;
M  = yA*x + yB*(x-B).*H(x-B) - 20*(x-2).*H(x-2) - 30*(x-5).*H(x-5) - 5*l.*(x-5-l/2);
subplot(2,1,1), plot(x, V), grid on, ylabel('V (kN)')
subplot(2,1,2), plot(x, -M), grid on, ylabel('M (kNm), tension side down')
[Mmax, i] = max(M)                     % 54.29 kNm at x(i) = 5 m
```
- `H(z)` is a **Heaviside (step) function**: each load only "switches on" to the right of where it acts. That's the "sum of forces to the left of the cut" rule written as code.
- `l` is how much of the UDL lies left of x (clipped between 0 and 4 m). Its resultant is 5·l, acting at the middle of that loaded length.
- Plotting **−M** puts sagging moments below the axis, matching the course's tension-side convention.

## Flashcards
- Three internal forces in a 2D beam :: N (axial/normal), V (shear) and M (bending moment); also torsion T in 3D.
- Sign convention for N :: Tension positive, compression negative.
- Sign convention for V :: Positive when downward on the right-hand face of the left segment (upward on the left face of the right segment).
- Sign convention for M :: Positive = sagging (tension at the bottom).
- Which side are moment diagrams drawn on? :: The tension side: sagging below the axis, hogging above.
- Sagging vs hogging :: Sagging: tension at the bottom, compression on top (∪). Hogging: tension on top (∩).
- Point of contraflexure :: Where the bending moment changes sign (sagging ↔ hogging); M = 0.
- dV/dx :: = w(x), the distributed load (positive upward).
- dM/dx :: = V(x), the shear force.
- Where is M maximum? :: Where V = 0 (or changes sign at a point load).
- ΔV between two points :: = the area under the load diagram (plus concentrated forces).
- ΔM between two points :: = the area under the shear diagram.
- Order of the diagrams :: w = 0 → V constant → M linear; w constant → V linear → M parabolic; w linear → V parabolic → M cubic.
- Effect of a point force :: A jump in V; a kink (change of slope) in M, but no jump.
- Effect of a point moment :: A jump in M; no change in V.
- M at a pin or roller support :: Zero (M = 0); V equals the reaction.
- Free end :: V = 0 and M = 0.
- UDL on a simply supported beam :: V = w(L/2 − x); M = (w/2)(Lx − x²); M_max = wL²/8 at midspan.
- Point load F at a on span L :: M_max = Fa(L − a)/L under the load; FL/4 at midspan; 2FL/9 at a = L/3.
- Cantilever, tip load F at distance a :: V = F; M = −Fa at the fixed end (hogging).
- Triangular load w(1 − x/L): M_max :: wL²/(9√3) ≈ 0.064wL², at L/√3 from the zero end (0.423L from the heavy end).
- Internal pin :: Transfers N and V but no moment; gives an extra equation M = 0.
- Principle of superposition :: For linear elastic behaviour, effects of loads add: diagrams for combined loads = the sum of the individual diagrams.
- Why draw M on the tension side? :: It shows where reinforced-concrete beams need tension steel (bottom at midspan, top over supports).

## Questions
- Derive V(x) and M(x) for a simply supported beam with a UDL w and find M_max. :: Reactions wL/2. Cut at x (left segment): −V + wL/2 − wx = 0 gives V = w(L/2 − x). M − (wL/2)x + wx·x/2 = 0 gives M = (w/2)(Lx − x²). V = 0 at x = L/2, so M_max = wL²/8.
- Derive dV/dx = w and dM/dx = V from a small beam element. :: ΣFy on Δx: V + wΔx − (V + ΔV) = 0, so ΔV/Δx = w → dV/dx = w. Moments: −VΔx − M − wΔx·Δx/2 + M + ΔM = 0, so ΔM/Δx = V + ½wΔx → dM/dx = V as Δx → 0.
- A simply supported beam (L) has F at a = L/3. Give the V and M diagrams. :: yA = 2F/3 and yB = F/3. V = +2F/3 for x < L/3 and −F/3 after (a jump of F). M = (2F/3)x rising to 2FL/9 under the load, then (F/3)(L − x) back to 0. Sagging, drawn below.
- Worksheet 4, 2.2: B at 6 m, 100 kN at 3 m, 20 kN at 8 m. Find the key moments and the contraflexure point. :: yA = 43.33 and yB = 76.67 kN. M(3) = 130 kNm sagging; M(B) = −40 kNm hogging (20 × 2). Between 3 and 6 m, M = 130 − 56.67(x − 3) = 0 at x ≈ 5.29 m.
- For the triangular load w(1 − x/L) on a simply supported beam, find M_max. :: With x from B: M = wLx/6 − wx³/(6L). dM/dx = 0 gives x = L/√3 (0.577L from B, 0.423L from A). M_max = wL²/(9√3) ≈ 0.0642wL².
- Example 12: why is the beam with a fixed end, an internal pin and a roller determinate even though it has 4 reactions? :: The internal pin adds the condition M_B = 0. Splitting at B gives 2 parts × 3 equations = 6 equations, for 4 reactions + 2 pin forces (xB, yB) = 6 unknowns.
- Why does a concentrated moment cause a jump in M but not in V? :: Equilibrium of a tiny element around the point: ΣFy has no contribution from a couple, so V is continuous. ΣM includes the applied moment, so M jumps by that amount.
- Worksheet 4, Problem 3: find the reactions for the three-pinned portal (8 m span, 3 m columns, 10 kN at the crown pin). :: Symmetry gives yA = yE = 5 kN. Moments about C for the left half: 5·4 − xA·3 = 0, so xA = 6.67 kN inward; same at E. Columns: M up to 20 kNm at the knees, which decreases to 0 at C.

## Quiz
- What is the maximum bending moment in a simply supported beam with UDL w over span L? | *wL²/8 | wL²/2 | wL/4 | wL²/4 :: At midspan, where V = 0.
- dM/dx equals: | *V(x) | w(x) | N(x) | 0 :: The shear is the derivative of the moment.
- A concentrated downward force on a beam causes: | *A downward jump in V and a kink in M | A jump in M | No change in V | A jump in N :: The jump in V equals the force.
- A concentrated (point) moment causes: | *A jump in M, no change in V | A jump in V | A kink in V | Nothing :: Couples don't affect the force balance.
- In this course, bending moment diagrams are drawn: | *On the tension side | On the compression side | Always above the axis | Always below the axis :: Sagging below, hogging above.
- What is M at a pin or roller end support? | *0 | The reaction | Maximum | wL²/8 :: Simple supports carry no moment.
- What shape is the M diagram under a uniformly distributed load? | *Parabolic | Linear | Constant | Cubic :: One order higher than V (linear).
- An internal pin transmits: | *N and V, no M | N, V and M | Only M | Nothing :: M = 0 at a hinge.
- Cantilever with tip load F at distance a: the moment at the fixed end is: | *Fa, hogging | Fa, sagging | 0 | F/a :: Tension on top.
- Under a triangular load, V is ___ and M is ___: | *Parabolic, cubic | Linear, parabolic | Constant, linear | Cubic, quartic :: Each integration raises the order by 1.
