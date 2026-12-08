---
id: BARC0006-structures-1
course: BARC0006
week: Structural Mechanics: Lecture 1
title: Introduction to structural design: forces, moments, equilibrium, elasticity
lecturer: Dr Fabio Freddi
sources: 01_BARC0006_Structure_Lecture_1.pdf
related: 01_BARC0006_Structure_Worksheet_1.pdf; 01_BARC0006_Structure_Worksheet_1 - Solutions.pdf
---
## Summary
- A structure is an assembly of members that carries loads safely to a means of support (normally the ground) along a **load path**. Design = organise the system, dimension the elements, define the details, balancing safety, serviceability, aesthetics, economy and sustainability.
- Fundamentals: SI units always; scalars vs vectors; particles vs rigid bodies; Newton's three laws.
- Forces resolve into components (Px = P cos θ, Py = P sin θ) and add component by component. A moment is M = F·d (force × perpendicular lever arm), in N·m. In the lecture, counter-clockwise moments are taken as positive.
- Equilibrium in 2D: ΣFx = 0, ΣFy = 0, ΣM_O = 0 (three equations). In 3D: six equations.
- Preview of elasticity: σ = F/A, ε = ΔL/L₀, σ = Eε (Hooke's law), the generalised 3D Hooke's law, and the principle of superposition for linear-elastic behaviour.

## Key ideas
- Every load must have a load path down to the supports. Reactions keep the structure from sliding or overturning.
- A particle is in equilibrium if ΣF = 0. A rigid body also needs ΣM = 0.
- Coplanar concurrent forces (all through one point) can't cause rotation, so only ΣFx and ΣFy apply. Non-concurrent forces also need ΣM.
- A couple (two equal, opposite, parallel forces a distance d apart) has a resultant moment F·d but zero resultant force.
- Internal forces appear when you "cut" a member. They are the resultant of the stresses on the cut.
- Superposition: for linear-elastic structures, the effect of several loads is the sum of their separate effects.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths (Mechanics): Newton's three laws; weight W = mg; resolving forces; resultant forces; moments (force × perpendicular distance); equilibrium of particles and of rigid bodies (beams on supports); friction.
> - 🟢 A-level Physics (if taken): Hooke's law, stress, strain, Young's modulus.
> - 🔁 ENGF0003 Week 2: vectors, components, moments as r × F.
> - 🟠 New at university: the **load path** and structural design process; **3D equilibrium** (six equations); **internal forces** found by cutting a member; the **generalised Hooke's law** in 3D with Poisson's ratio ν and shear modulus G; the **principle of superposition**.

### Part 1: The module and structural design
**People**
- Module leader and Structural Mechanics lecturer: **Dr Fabio Freddi**, Associate Professor in Structural Engineering, CEGE. Office GM15, Chadwick Building; f.freddi@ucl.ac.uk.
- BARC0006 *Materials, Mechanics and Making* (MMM) is a **30-credit** module in three strands:
  - **Materials**: Elena Elettore
  - **Structural Mechanics**: Fabio Freddi
  - **Geotechnics**: Matthew Coop

**What is a structure?**
- *A system or assembly of members designed to transmit the loads safely to a means of support (normally the ground).*
- Engineers must account for **safety, aesthetics and serviceability**, within **economic and environmental constraints** (optimisation, sustainability).
- **Loads:** gravity loads, horizontal loads (e.g. wind) and loads from extreme events (earthquakes, impact, explosions).
- **Load path:** *how are the loads transferred among the structural elements, and from the elements to the soil?* For example: slab → beams → columns → foundations → ground. Different loads can have different paths.

**Structural design** has three tasks:
1. **Organisation of the structural system**: what kind of structure, where the members go.
2. **Dimensioning of the structural elements**: sizing.
3. **Definition of the structural details**: connections, joints.

The structure must also meet the building's other requirements: functionality and organisation of spaces, energy efficiency and comfort.

**Example: the Gherkin (30 St Mary Axe)** by Foster & Partners (2001–2004, £138 million, 41 storeys, 180 m). Norman Foster was inspired by aircraft and the way streamlined bodies interact with wind. The aerodynamic form reduces wind loads and swirling at street level, and the **diagrid** structure follows the form: architecture and structure designed together.

**What is mechanics?** *The area of science concerned with the behaviour of physical bodies when subjected to forces or displacements.* It goes back to Aristotle (384–322 BC) and Archimedes (287–212 BC). This is **classical** mechanics: bodies at rest or moving much slower than light.

**Learning outcomes for Structural Mechanics:**
- Newton's laws, equilibrium and reactions
- Stress and strain, Mohr's circle, stress transformation and principal stresses
- Statically determinate beams and frames
- Statically determinate pin-jointed trusses
- Axial force, shear force and bending moment diagrams
- Stresses in beams due to axial force, shear force and bending moment
- Beam deformations; elastic instability (buckling)
- Failure criteria and design of structural components

**Module overview:**
- *Statics* (equilibrium, internal forces) and *Elasticity* (stresses and strains).
- **Lectures:** introduction → ways to represent stress → beams → more complex systems → internal forces → deflection and instability → failure and design.
- **Labs and home experiments:** pin-jointed frame, bending stress in a beam, buckling, deflection.
- Over Terms 1–2 the strands alternate (Geotechnics, Structures, Materials), with materials tests, geotechnics tests, structures tests and a field trip.

**The Scenario (Making Week):** design a **living bridge** where the cancelled **Garden Bridge** (cancelled summer 2017) would have crossed the Thames.
- Day 1: conceptual design and material considerations
- Day 2: structural design and material considerations
- Day 3: foundation settlement evaluation and making
- Day 4: making, presentations and reporting
- Day 5: presentations, assessment and testing

Aims: develop structural, material and foundation solutions; work in a team; select and justify envelope materials; build structural members; test the system's performance.

**Failures to learn from:**
- **Carola Bridge**, Dresden (2024): partial collapse of a prestressed concrete bridge.
- **Morandi Bridge**, Genoa (2018): collapse of a cable-stayed concrete bridge.
- **Nanfangao Bridge**, Taiwan (2019): collapse of a steel arch bridge.
- **Tacoma Narrows**, USA (1940): wind-induced oscillation (aeroelastic flutter) destroyed it.
- **"Pay attention to the details!"** The **Millennium Bridge** (the "wibbly wobbly" bridge) swayed sideways on opening because pedestrians fell into step with its lateral motion. It didn't collapse; it was a **serviceability** failure, fixed by adding dampers. Also mentioned: the Golden Jubilee Bridges and Westminster tube station.

**Resources:**
- **Hibbeler, *Statics and Mechanics of Materials*** (4th ed., 2014): the main text.
- Millais, *Building Structures*.
- J.E. Gordon, *Structures, or Why Things Don't Fall Down* (1978): a very readable introduction.
- Websites: ICE (Learning Hub), IStructE (learning resources), structurae.net.

### Part 2: Fundamental concepts
**Basic quantities:**
- **Length** locates a point in space.
- **Mass** measures a quantity of matter, used to compare the action of one body with another.
- **Force** is a "push" or "pull" action between two bodies.
- **Scalar**: fully specified by magnitude, positive or negative (length, mass, time).
- **Vector**: needs a magnitude **and** a direction (force, position, moment). It is drawn as an arrow.

**Idealisations** (models, like those in ENGF0003):
- **Particle**: has mass but negligible size, so all forces act at one point.
- **Rigid body**: a large number of particles that all **stay a fixed distance apart** after a load is applied. It doesn't deform. Statics uses this; elasticity later relaxes it.

**SI units, always:**

| Quantity | Unit | Symbol |
|---|---|---|
| Length | metre | m |
| Time | second | s |
| Mass | kilogram | kg |
| Force | newton | N = kg·m/s² |

Prefixes: G = 10⁹, M = 10⁶, k = 10³, m = 10⁻³, μ = 10⁻⁶, n = 10⁻⁹. Useful in structures: **1 MPa = 1 N/mm²** and 1 kN·m = 10⁶ N·mm.

### Principles of statics
- **Statics** is the study of bodies **at rest**. A "body" can be a building, a bridge or a component (beam, wall, foundation).
- All bodies carry forces, at least their own **self-weight** (vertical, downward). Other forces, such as wind on a building, may be horizontal.
- **Example: an object on a desk.** The object (mass m) has weight **W = mg**. The desk "feels" W, and by Newton's 3rd law it provides a **reaction R = W** on the body.

**Newton's laws** (Principia, 1687 — ⚠️ the slide says 1697; the Principia was published in 1687):
1. **1st law:** an object at rest stays at rest, and an object in motion keeps a constant velocity, unless acted on by an unbalanced force.
   - If the resultant force on a particle is **zero**, it stays at rest or moves at constant speed in a straight line.
   - **Inertia** is the tendency to resist changes in velocity.
   - Everyday objects slow down because of **friction**, a force we often can't see. A book slid across a table stops because of friction.
   - Four types: **sliding** (ice skating), **rolling** (bowling), **fluid** (air or water resistance) and **static** (the initial friction when you start moving an object).
2. **2nd law:** **F = ma**. A non-zero resultant force gives an acceleration proportional to it.
   - All masses fall with the same acceleration, but with **different forces**: 10 kg × 9.8 m/s² = 98 N, while 1 kg × 9.8 m/s² = 9.8 N.
3. **3rd law:** for every action there is an equal and opposite reaction. They have the **same magnitude and line of action, and opposite sense**. Example: a column pushing down on its support and the support's reaction pushing up.

### Statics of structures
- Structures always need **support**, normally from the ground, which exerts **reactions** on the structure.
- The reactions can be calculated from the **overall equilibrium** of the structure.
- Reactions must be **sufficient for overall stability**: no overturning, no sliding.
- There must be a **load path** from every applied load down to the supports (R_A and R_B on a simple beam). There may be several load paths for different loads.

### Forces and their components
- A force is *any mechanical disturbance that causes an object to change its shape or motion*. It is a vector defined by its **magnitude** (in N), its **line of action** and its **sense** (which way along that line). The arrow's tail and head show the sense.
- **Trigonometry refresher** (right triangle with hypotenuse H, opposite side a and adjacent side b):
  - sin α = a/H, cos α = b/H, tan α = a/b
  - H = √(a² + b²)
- **Components** (θ measured from the x-axis): **Px = P cos θ** and **Py = P sin θ**.
- **Combining forces:** resolve every force into x and y components, add them **algebraically** (with signs), then recombine:
  - Rx = ΣFx and Ry = ΣFy
  - **R = √(Rx² + Ry²)**, at angle **α = arctan(Ry/Rx)**. Draw a sketch to get the right quadrant.
- **Lecture example:** 10 N at 30° above +x, plus 25 N at 65° above −x (pointing up-left).
  - 10 N: Fx = 10 cos 30° = 8.66 N; Fy = 10 sin 30° = 5 N.
  - 25 N: Fx = −25 sin 65° = −22.66 N; Fy = 25 cos 65° = 10.56 N. The 65° is measured from the vertical, so sin and cos swap.
  - Rx = 8.66 − 22.66 = **−14 N**; Ry = 5 + 10.56 = **15.56 N**.
  - ⚠️ The slide prints Ry = 5 N + 10 N = 15 N, using 10 instead of 10.56. With the exact value, **R = √(14² + 15.56²) ≈ 20.93 N**, which matches the slide's R, at α = arctan(15.56/14) ≈ 48° above the −x axis. The slide's "41.98°" is arctan(14/15.56), i.e. the angle measured from the **vertical**. Always say which axis your angle is measured from.

> **Why components work:** forces are vectors, and vectors add tip to tail. Adding the x-parts and y-parts separately is the same as tip-to-tail addition, but uses arithmetic instead of drawing.

### Moments
- The **moment of a force F about a point O** is the force times the **perpendicular** distance from the line of action to O: **M = F·d**, in **N·m**. d is the **lever arm**.
- A moment is a **vector**. It measures the tendency to rotate about a point or axis, and acts about an axis **perpendicular** to the plane of F and d (right-hand rule, ENGF0003 Week 2).
- **The direction of the force sets the sense of rotation.**
- **Several moments about O** add algebraically: (M_R)_O = ΣFd.
- **Sign convention:** in the lecture, Dr Freddi takes **counter-clockwise rotation as positive** ("my assumption"), so for example (M_R)_O = F₁d₁ − F₂d₂ + F₃d₃.
  - Any convention works if you state it and use it consistently. In the worksheet solutions he marks his chosen positive sense with a curved "+" arrow at the point (clockwise in Problems 3.5 and 3.6). **Always draw your + arrow.**
- **Moment of a couple:** two forces of equal magnitude, opposite direction, a perpendicular distance d apart. **Resultant force = 0**, resultant moment **M = F × d**. The moment of a couple is the **same about every point**. Example: turning a steering wheel with both hands.

> **Why only the perpendicular distance counts:** slide a force along its line of action and its turning effect doesn't change. Only the closest distance from the pivot to the line matters (this is |r × F| = |r||F| sin θ = F·d).

### Equilibrium
- **Particle:** in equilibrium **if and only if the resultant force is zero**.
- **Rigid body:** in equilibrium **if and only if the resultant force AND the resultant moment are both zero**.
- **2D:** a body can move in three ways: x displacement, y displacement and rotation about z. Each must be prevented, so:
  - **ΣFx = 0, ΣFy = 0, ΣM_O = 0**: three equations, so up to **three unknowns** can be found.
- **Coplanar and concurrent** forces (all through one point) can't cause rotation, so only ΣFx = ΣFy = 0 apply (two equations).
- **Coplanar but non-concurrent** forces can cause rotation, so the moment equation is needed too.
- **3D:** six types of motion, three translations and three rotations, so six equations: **ΣFx = ΣFy = ΣFz = 0** and **ΣMx = ΣMy = ΣMz = 0**.

**Lecture example (concurrent forces):** F₁ = 80 kN at 30° from the vertical (up-left), F₂ = 80 kN at 75° above +x, F₃ unknown at 45° above +x, and F₄ unknown, acting vertically downward.
- ΣFx (+ →): −F₁ sin 30° + F₂ cos 75° + F₃ cos 45° = 0, so −40 + 20.71 + 0.7071F₃ = 0 and **F₃ = 27.29 kN**.
- ΣFy (+ ↑): F₁ cos 30° + F₂ sin 75° + F₃ sin 45° − F₄ = 0, so **F₄** = 69.28 + 77.27 + 19.30 = **165.85 kN**.
- Two unknowns and two equations, so the problem is solvable.

### Internal forces and stresses (introduction)
- **Axially loaded bar:** pull a bar with force F at each end. **Cut** it anywhere (make a "section"). Each piece must still be in equilibrium, so an **internal force F** must act on the cut face.
- That internal force is the **sum (resultant) of the stresses** spread over the cross-section.
- **Chain of ideas for the module:** external forces → equilibrium of a rigid body → internal forces → stresses.

### Elasticity (preview)
- To calculate **strains, deformations or deflections**, you need to know how the **material** behaves.
- This module considers only **linear elastic** behaviour: **Hooke's law** applies and stress is proportional to strain.
- **Formulas:**
  - **σ = F/A**: normal stress, in Pa or N/mm²
  - **ε = ΔL/L₀**: normal strain, dimensionless
  - **σ = Eε**: E is Young's modulus
- 🟠 **Generalised Hooke's law** (3D, isotropic material):
  - εx = (1/E)[σx − ν(σy + σz)]
  - εy = (1/E)[σy − ν(σx + σz)]
  - εz = (1/E)[σz − ν(σx + σy)]
  - γxy = τxy/G, γxz = τxz/G, γyz = τyz/G
  - **ν (Poisson's ratio):** stretch a bar in x and it gets thinner in y and z. ν is the ratio of the lateral contraction to the axial extension (about 0.3 for steel, 0.2 for concrete). That's why a stress σy reduces the strain εx.
  - **G (shear modulus):** links shear stress τ to shear strain γ, the change in a right angle (in radians).

### Principle of superposition
- For **linear-elastic** behaviour, *the effect of several loads acting together is the sum of the effects of each load acting individually*.
- Example: a bar extends by ΔL₁ under F₁ and by ΔL₂ under F₂. Under F₃ = F₁ + F₂ it extends by **ΔL₃ = ΔL₁ + ΔL₂**.
- The same applies to displacements and internal forces at any point.
- 🟠 **Why it holds:** linear equations. If response = k × load, then k(F₁ + F₂) = kF₁ + kF₂. It **fails** for non-linear behaviour: yielding, cracking, large deflections or buckling.

### Textbook reading (Hibbeler, 4th ed.)
- Ch. 1: General principles
- Ch. 2.1–2.4: scalars and vectors, vector operations, vector addition of forces, coplanar force systems
- Ch. 3.1, 3.6, 3.7: moment of a force, moment of a couple, simplifying force and couple systems (scalar formulation)
- Ch. 4: equilibrium of a rigid body

### Worksheet 1: practice problems (try each before reading the solution)
**Problem 1.** Find the x and y components of:
- (a) 10 N at 30° above +x
- (b) 25 N at 65° from the +y axis, pointing up-left
- (c) 3 N at 60° below +x
- (d) 45 at 50° from the −y axis, pointing down-left

*Solution* (official):

| | Fx | Fy |
|---|---|---|
| (a) | 8.66 N | 5 N |
| (b) | −22.65 N | 10.56 N |
| (c) | 1.50 N | −2.60 N |
| (d) | −34.47 | −28.92 |

- (b): Fx = −25 sin 65° and Fy = 25 cos 65°, because the angle is measured from the y-axis.
- (d): Fx = −45 sin 50° and Fy = −45 cos 50°.
- ⚠️ The figure labels force (d) as **45 kN**, but the official solution writes the answer in **N**. Keep whatever unit the question gives; the numbers are the same.

**Problem 2.** Resultants of pairs (Rx = ΣFx, Ry = ΣFy, R = √(Rx² + Ry²), angle a = arctan(|Ry|/|Rx|) measured from the x-axis):
- **1a + 1c:** Rx = 8.66 + 1.50 = 10.16 N; Ry = 5 − 2.60 = 2.40 N; **R = 10.44 N**, a = 13.29°.
- **1a + 1d:** Rx = 8.66 − 34.47 = −25.81; Ry = 5 − 28.92 = −23.92; **R = 35.18**, a = 42.82° (third quadrant: down-left).
- **1b + 1c:** Rx = −22.65 + 1.50 = −21.15 N; Ry = 10.56 − 2.60 = 7.96 N; **R = 22.60 N**, a = 20.62° (up-left).
- **1b + 1d:** Rx = −22.65 − 34.47 = −57.12; Ry = 10.56 − 28.92 = −18.36; **R = 60.00**, a = 17.81° (down-left).

**Problem 3: find the unknowns for equilibrium** (official solutions use + → for ΣFx and + ↑ for ΣFy).
- **3.1** Concurrent forces: 70 N at 20° above +x; 50 N at 15° above −x; P at 45° below −x; Q at 30° below +x.
  - ΣFx: 70 cos 20° − 50 cos 15° + Q cos 30° − P cos 45° = 0, i.e. 65.78 − 48.30 + 0.866Q − 0.707P = 0
  - ΣFy: 70 sin 20° + 50 sin 15° − Q sin 30° − P sin 45° = 0, i.e. 23.94 + 12.94 − 0.5Q − 0.707P = 0
  - Solve by substitution: **P ≈ 42.15 N, Q ≈ 14.15 N** (official, hand-rounded; exact working gives P = 42.12 N, Q = 14.20 N).
- **3.2** 40 kN at 30° above −x; P at 45° above +x; 50 kN at 20° below +x; Q at 10° from the −y axis (down, slightly right).
  - ΣFx: −40 cos 30° + P cos 45° + 50 cos 20° + Q sin 10° = 0
  - ΣFy: 40 sin 30° + P sin 45° − 50 sin 20° − Q cos 10° = 0
  - Numerically: −34.64 + 0.707P + 46.98 + 0.174Q = 0 and 20 + 0.707P − 17.10 − 0.985Q = 0.
  - Solution: **P ≈ −15.45 kN, Q ≈ −8.15 kN** (the handwritten solution reads about −15.1 and −8.16 kN).
  - **A negative answer means the force acts opposite to the direction you assumed.** That's fine: keep the sign and state the true direction.
- **3.3** 100 N at 45° above −x; 50 N at an unknown angle α above +x; P at 60° below +x. Unknowns: α and P.
  - ΣFx: −100 cos 45° + 50 cos α + P cos 60° = 0, so P = 141.42 − 100 cos α.
  - ΣFy: 100 sin 45° + 50 sin α − P sin 60° = 0, so P = 81.65 + 57.74 sin α.
  - Set the two expressions for P equal: 59.77 − 100 cos α − 57.74 sin α = 0. Combine with sin²α + cos²α = 1 to get a quadratic in cos α: 3.99cos²α − 3.58 cos α + 0.07 = 0, so cos α = 0.877 or 0.02.
  - **Check both roots** in the original equations: α = 28.72° fails ΣFy (it was introduced by squaring). The answer is **α = 88.85°, P = 139.41 N**.
  - Lesson: **squaring creates false roots; always substitute back.**
- **3.4** 50 kN at 75° above −x; 30 kN at 30° above +x; 40 kN at α below −x; 50 kN at β below +x. Unknowns: α and β.
  - ΣFx: −50 cos 75° + 30 cos 30° − 40 cos α + 50 cos β = 0
  - ΣFy: 50 sin 75° + 30 sin 30° − 40 sin α − 50 sin β = 0
  - Eliminate α using sin²α + cos²α = 1. That gives a quadratic in sin β with roots 0.893 and 0.644. Check both.
  - Official answer: **β = 63.25°, α ≈ 27.4°**. Both equilibrium equations check out ✓.
- **3.5** A beam of 4 × 2 m = 8 m. A is the left end: pin with horizontal reaction R and vertical reaction P. Roller at the right end (Q, vertical). Loads: 50 kN down at 2 m, 100 kN down at 4 m, and 60 kN at 45° (pushing down and to the left) applied at **6 m**.
  - ΣFx (+ →): R − 60 cos 45° = 0, so **R = 42.43 kN**.
  - ΣFy (+ ↑): P − 50 − 100 − 60 sin 45° + Q = 0.
  - ΣM_A (clockwise +, as drawn in the solution): 50·2 + 100·4 + 60 sin 45°·6 − Q·8 = 0, so **Q** = (100 + 400 + 254.56)/8 = **94.32 kN**.
  - Then **P** = 50 + 100 + 42.43 − 94.32 = **98.11 kN**.
  - Tip: take moments about the point where the most unknowns act (A carries R and P), so they drop out.
- **3.6** A square frame, 4 m × 4 m, with A at the bottom-left corner. Loads: 60 kN horizontal (→) at the top-left corner; 40 kN down at the middle of the top (2 m from A horizontally); 50 kN horizontal (←) on the right side, 2 m up. Supports: P horizontal at A; Q vertical at A; R vertical at the bottom-right corner.
  - ΣFx (+ →): 60 + P − 50 = 0, so **P = −10 kN** (it acts to the left).
  - ΣM_A (clockwise +): 60·4 + 40·2 − 50·2 − R·4 = 0, so **R** = (240 + 80 − 100)/4 = **55 kN**.
  - ΣFy (+ ↑): Q − 40 + R = 0, so **Q = −15 kN** (it acts downward: the support must hold the frame down to stop it overturning).

### ⚠️ Common mistakes and misconceptions
- **Using sin where you need cos:** always check whether the angle is measured from the x-axis or the y-axis (problems 1b and 1d).
- **Forgetting signs** when adding components. A force pointing left has a negative Fx.
- **Using the slanted distance** instead of the **perpendicular** lever arm in M = F·d.
- **Not stating the moment sign convention.** Draw the curved + arrow.
- **Thinking a negative reaction is an error.** It just means the real force is opposite to your guess.
- **Not checking roots** after squaring trigonometric equations (problem 3.3).
- **Confusing mass (kg) with force (N):** 10 kg weighs 98 N.
- **"Equilibrium means no forces act."** It means they **balance**, in both force and moment.

### Assumptions and limitations
- Rigid bodies: deformations are ignored when computing reactions (fine for small deflections).
- Forces are idealised as acting at points. Real loads are spread over areas.
- Linear elasticity and superposition hold only below the yield stress and for small deformations.
- 2D analysis assumes all forces lie in one plane. Real buildings need 3D checks (wind from any direction, torsion).

### Connections
- **ENGF0003 Week 2:** moments as r × F, equilibrium as vector equations, solving 2×2 systems.
- **ENGF0003 Week 6:** larger equilibrium systems become matrices; stiffness matrices.
- **Materials lectures (BARC0006):** E, ν and G for steel, concrete and timber; linear-elastic limits.
- **Architecture:** the load path is a design driver. Columns that don't line up between floors need transfer structures. The Gherkin shows form, wind and structure designed together.
- **Grasshopper:** the Karamba3D plug-in assembles exactly these equilibrium equations to analyse parametric structures.

### Try it in MATLAB: Worksheet problem 3.5
```matlab
% Unknowns x = [R; P; Q] (kN). Each row is one equilibrium equation.
A = [1 0 0;          % sum Fx:  R = 60cos45
     0 1 1;          % sum Fy:  P + Q = 50 + 100 + 60sin45
     0 0 -8];        % sum M_A (clockwise +): -8Q = -(50*2 + 100*4 + 60sin45*6)
b = [60*cosd(45); 150 + 60*sind(45); -(100 + 400 + 60*sind(45)*6)];
x = A \ b            % R = 42.43, P = 98.11, Q = 94.32
```
- Each row of `A` holds the coefficients of R, P and Q in one equilibrium equation; `b` holds the known terms moved to the right-hand side.
- `A \ b` solves all three at once, the same method structural software uses for thousands of equations.

## Flashcards
- Structure :: A system of members designed to transmit loads safely to a means of support, normally the ground.
- Load path :: The route loads take through the structural elements down to the supports and the soil.
- Three tasks of structural design :: Organise the structural system; dimension the elements; define the details.
- Design requirements :: Safety, serviceability and aesthetics, within economic and environmental constraints.
- Millennium Bridge lesson :: Synchronised footfall caused lateral sway: a serviceability (dynamic) problem, fixed with dampers.
- Particle vs rigid body :: Particle: mass with negligible size. Rigid body: particles that stay a fixed distance apart under load.
- Newton (N) :: 1 N = 1 kg·m/s²; 1 kg weighs 9.8 N.
- 1 MPa :: 10⁶ N/m² = 1 N/mm².
- Newton's 3rd law in structures :: A support pushes back on the structure with a reaction equal and opposite to the load it carries.
- Force components :: Px = P cos θ and Py = P sin θ, with θ measured from the x-axis.
- Resultant of forces :: R = √(ΣFx² + ΣFy²), at angle arctan(Ry/Rx); check the quadrant with a sketch.
- Moment of a force :: M = F·d, force × perpendicular lever arm, in N·m.
- Lecture sign convention for moments :: Counter-clockwise positive (Freddi's stated assumption); any convention works if stated with a + arrow.
- Couple :: Two equal, opposite, parallel forces d apart: zero resultant force, moment F·d about any point.
- Equilibrium of a rigid body (2D) :: ΣFx = 0, ΣFy = 0, ΣM_O = 0, so up to three unknowns.
- Equilibrium in 3D :: ΣFx = ΣFy = ΣFz = 0 and ΣMx = ΣMy = ΣMz = 0 (six equations).
- Concurrent forces :: Act through one point, so they can't rotate the body; only the two force equations apply.
- Negative answer for a reaction :: The force acts opposite to the direction assumed.
- Internal force :: The force on a cut section that keeps each part in equilibrium; the resultant of the stresses there.
- Stress, strain, Hooke :: σ = F/A, ε = ΔL/L₀, σ = Eε.
- Poisson's ratio ν :: Lateral contraction ÷ axial extension; about 0.3 for steel.
- Generalised Hooke (x) :: εx = [σx − ν(σy + σz)]/E.
- Shear modulus G :: γ = τ/G, linking shear stress to shear strain.
- Principle of superposition :: For linear-elastic structures, the response to combined loads is the sum of the responses to each load alone.
- Moment trick :: Take moments about the point where the most unknown forces act, so they drop out.

## Questions
- Explain the load path in a typical multi-storey building and why it matters for the architecture. :: Floor loads go slab → beams → columns (or walls) → foundations → soil. Every load needs a continuous route; if columns don't align between floors, the load must be transferred sideways by deep transfer beams, which costs height, money and carbon. Planning column grids with the structure in mind keeps the load path direct.
- State the conditions for equilibrium of a particle and of a rigid body in 2D, and say why the rigid body needs one more. :: Particle: ΣFx = 0 and ΣFy = 0. Rigid body: also ΣM = 0 about any point. A rigid body has size, so forces that don't pass through one point can make it rotate even when they balance in x and y (e.g. a couple).
- A simply supported 8 m beam (pin at A, roller at the right end) carries 50 kN at 2 m, 100 kN at 4 m, and 60 kN at 45° at 6 m. Find the reactions. :: ΣFx: R = 60cos45° = 42.43 kN. ΣM_A (clockwise +): 50·2 + 100·4 + 60sin45°·6 − 8Q = 0, so Q = 94.32 kN. ΣFy: P = 50 + 100 + 42.43 − 94.32 = 98.11 kN.
- Find the resultant of 10 N at 30° above +x and 25 N at 65° from the +y axis (up-left). :: Rx = 8.66 − 22.66 = −14.0 N and Ry = 5 + 10.56 = 15.56 N, so R = √(14² + 15.56²) ≈ 20.9 N. It points up and to the left, about 48° above the −x axis (42° from the vertical).
- Explain why solving equilibrium equations with sin²α + cos²α = 1 can give a false answer, and how to detect it. :: Squaring both sides loses sign information, so the quadratic has roots that satisfy the squared equation but not the original. Substitute each root back into both original equilibrium equations; keep only the one that satisfies both (problem 3.3: α = 88.85°, not 28.72°).
- What is the principle of superposition, and when does it fail? :: For linear-elastic behaviour, the response (displacement, internal force) to several loads is the sum of the responses to each alone, because response is proportional to load. It fails when behaviour is non-linear: yielding or cracking, large deflections, or buckling.
- Using the generalised Hooke's law, explain why a steel bar stretched in x gets thinner in y. :: εy = [σy − ν(σx + σz)]/E. With only σx applied, εy = −νσx/E, which is negative: a contraction. Poisson's ratio (about 0.3 for steel) sets how much.

## Quiz
- Which is a vector quantity? | *Moment | Mass | Time | Length :: A moment has a magnitude and a sense of rotation about an axis.
- 1 MPa equals: | *1 N/mm² | 1 N/m² | 1 kN/m² | 1 kN/mm² :: 10⁶ N/m² = 1 N/mm².
- In 2D, how many independent equilibrium equations does a rigid body have? | *3 | 2 | 6 | 1 :: ΣFx, ΣFy and ΣM.
- A 25 N force points up-left at 65° from the +y axis. What is Fx? | *−25 sin 65° = −22.66 N | 25 cos 65° = 10.56 N | −25 cos 65° | 25 sin 65° :: The angle is from the vertical, so the horizontal part uses sin.
- A couple has: | *Zero resultant force and moment F·d | Zero moment | A resultant force of 2F | A moment depending on the reference point :: The forces cancel; the moment is the same about every point.
- A reaction comes out as −10 kN. This means: | *It acts opposite to the assumed direction | You made an error | The structure collapses | It is zero :: A negative sign reverses the assumed sense.
- In problem 3.6, why is Q negative (downward)? | *The horizontal loads tend to tip the frame, so the support must hold it down | Gravity acts upward | The 40 kN load is upward | Rounding error :: The overturning moment needs a downward reaction at A.
- Superposition is valid when: | *Behaviour is linear elastic | The structure is in 3D | Loads are dynamic | The material has yielded :: Response is proportional to load.
- What does Poisson's ratio describe? | *Lateral contraction relative to axial extension | Stiffness in shear | Strength | Density :: ν = −ε_lateral/ε_axial.
- When taking moments to find reactions, choose a point: | *Where the most unknown forces act | At the largest load | At the centre always | Far from the structure :: Unknowns through that point have zero moment arm.
