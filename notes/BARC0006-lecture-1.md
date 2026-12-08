---
id: BARC0006-lecture-1
course: BARC0006
week: Materials: Lecture 1
title: Mechanics of materials: loading actions, stress, strain, Hooke's law, elastic vs plastic
lecturer: Dr Elena Elettore
sources: LECTURE 1 - Mechanics of Materials.pdf
related: Tutorial 1 - Ali Roumieh.pdf; Tutorial 1- Ali Roumieh- Solution.pdf; Tutorial 3 - Elena Elettore.pdf; Tutorial 3 - Elena Elettore - Solutions.pdf
---
## Summary
- The **material** is central to structural design: it dictates performance under each kind of load, and it both dictates and is dictated by the structural system.
- **Loading actions** convert into stresses:
  - **axial**: σ = P/A (tension or compression)
  - **shear**: τ = V/A (single or double shear)
  - **bending** (N·m)
  - **torsion** (N·m)
- **Physical properties:** density ρ (kg/m³), specific weight γ (N/m³), porosity, water absorption, particle size distribution, viscosity.
- **Mechanical properties:** strength; force F = m·a (1 N = 1 kg·m/s², g = 9.81 m/s²); **stress σ = P/A** (1 Pa = 1 N/m², 1 MPa = 1 N/mm²); **strain ε = δ/L** (dimensionless).
- The **stress–strain curve** shows:
  - an elastic (linear, recoverable) region with slope **E** (Young's modulus) up to the proportional limit and yield
  - a plastic (permanent) region: yield plateau, strain hardening, ultimate tensile strength, necking, fracture
- **Ductile** materials (mild steel, aluminium) deform a lot and give warning. **Brittle** materials (concrete, glass, cast iron) fail suddenly; for them yield ≈ ultimate ≈ failure strength.
- The **0.2% offset method** gives the yield strength when there's no clear yield point.
- **Hooke's law:** σ = Eε (axial) and τ = Gγ (shear). Valid only up to the proportional limit.
- **Stiffness of a member:** k = P/δ = EA/L (N/m). It depends on the material (E) *and* the geometry (A, L).
- **Ductility measures:**
  - percent elongation = 100(L_B − L₀)/L₀
  - percent reduction in area = 100(A₀ − A_B)/A₀

## Key ideas
- In compression, ductile materials (steel) have the same E and yield strength as in tension (no necking). Brittle materials are **much stronger in compression** than in tension, because microscopic flaws open up in tension.
- The stress–strain relationship also depends on **temperature** and **loading rate**.
- Strength–density (Ashby) charts:
  - strength correlates with density
  - alloying and heat treatment change strength but hardly density
  - composites and wood achieve high strength at low weight
- Different metals can have **different strength and ductility but the same E**: same initial stiffness, different capacity.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 GCSE/A-level Physics and Maths: force, mass, F = ma, weight = mg; area of a circle πr² and of an annulus π(D² − d²)/4; gradients of straight lines; unit prefixes (k = 10³, M = 10⁶, G = 10⁹).
> - 🟢 A-level Physics (if taken): Hooke's law for springs F = kx; the Young's modulus practical.
> - 🟠 New at university: stress and strain as material-level quantities; reading the full stress–strain curve; ductile vs brittle; shear stress and shear modulus; the 0.2% offset; bearing stress; factor of safety; statically indeterminate axial problems (rod inside a tube).

### The big picture
A structure "feels" loads as forces and moments (Structures lectures). A **material** "feels" them as **stress** (force per area) and responds with **strain** (relative deformation). The stress–strain curve is the material's fingerprint. It tells you:
- how stiff the material is (E)
- when it stops springing back (yield)
- how much it can carry (ultimate strength)
- whether it warns you before breaking (ductility)

Everything in materials design follows from this.

### Practical information (from the slides)
- **Labs at Here East**, Friday 16 Oct: tests and tutorial in groups 1–6.
- **Individual lab report due 25 Nov 2026 (10% of the final mark).**
- **Safety boots required.** Goggles and gloves are provided and must be worn throughout.
- Textbooks:
  - Illston (1994) *Construction Materials*
  - Lyons (2014) *Materials for Architects and Builders*
  - Beer, Johnston, DeWolf and Mazurek (2012) *Mechanics of Materials*

### 1. Loading actions
- **What we design for:**
  - gravity (dead and live)
  - environmental actions: blast, wind and storms, pedestrian and vehicle traffic, thermal effects…
- **Why the material matters:** it's primal to structural design and making; it dictates performance under each loading condition; and it dictates, and is dictated by, the structural system. Material properties directly control how a structure responds.
- **Types of loading and how each becomes stress:**
  - **Axial (tension or compression):** **σ = P/A**. Units: N for force; Pa or MPa for stress.
  - **Shear:** **τ = V/A**, the force parallel to the area.
    - **Single shear:** one plane resists the force (A = the area of one cut).
    - **Double shear:** two planes resist it, so each carries V/2 (τ = P/(2A)).
  - **Bending:** moment in N·m or N·mm. It causes tension on one side and compression on the other (🔁 Structures Lecture 4).
  - **Torsion:** torque in N·m or N·mm (twisting).
- **Why classify the loading?** Each type has its own technique for converting the external load into stress at the material level.

### 2. Physical properties
- **Density ρ** = mass/volume (kg/m³).
- **Specific weight γ** = weight/volume (N/m³), so **γ = ρg**. For example, concrete: 2400 × 9.81 ≈ 23.5 kN/m³, and 25 kN/m³ is used for reinforced concrete (🔁 Structures Lecture 3).
- **Porosity** = volume of voids / total volume (%). Pore size distribution is measured with a mercury intrusion porosimeter plus microscopy.
- **Water absorption** = (mass of water absorbed at saturation)/(dry mass).
- **Particle size distribution (PSD):** the relative amount (by mass) of particles of each size, e.g. aggregate grading for concrete.
- **Viscosity:** a fluid's resistance to deformation at a given rate (Pa·s = N·s/m²), i.e. internal friction between layers. It depends on temperature, pressure and (for non-Newtonian fluids like fresh concrete) the rate of deformation.

### 3. Mechanical properties
- **Strength:** the load-bearing capacity.
- **Strength–density chart (Ashby, Cambridge):**
  - Materials lie roughly along a diagonal from bottom-left to top-right: denser materials tend to be stronger.
  - Use the chart to pick **high strength at low weight**.
  - It shows yield strength in tension, except for ceramics, which show compressive strength (their tensile strength is much lower).
  - The **bubbles are elongated along the strength axis**: alloying and heat treatment change strength a lot but density very little (🔁 Lecture 3, steel).
  - **Composites** reach high strength at low weight with strong fibres in light matrices.
  - **Wood** is like a polymer foam (air-filled pores, so it floats) and gets high strength at low density from its efficient cellular microstructure.
- **Force (Newton's 2nd law):** **F = m·a**.
  - **1 N = 1 kg·m/s²**; 1 kN = 10³ N; **g = 9.81 m/s²**
  - Different masses accelerate towards the Earth at the same rate but with different forces (weights).
- **Stress:** **σ = P/A**.
  - **1 Pa = 1 N/m²**
  - 1 kPa = 10³ Pa
  - **1 MPa = 10⁶ Pa = 10⁶ N/m² = 1 N/mm²**
  - 1 GPa = 10⁹ Pa

> **Unit trick:** 1 MPa = 1 N/mm² because 1 m² = 10⁶ mm². Engineers work in **N, mm and MPa**: force in N divided by area in mm² gives MPa directly, with no powers of ten.

- **Strain:** **ε = δ/L** = deformation/original length (m/m), so it's **dimensionless**. It's often written in microstrain (10⁻⁶) or %.
- **Slide exercise:** a bar of L = 60 cm with δ = 0.15 mm.
  - ε = 0.15 × 10⁻³ m / 0.600 m = **250 × 10⁻⁶** (250 με, or 0.025%)

### 4. The stress–strain relationship
**The tensile test:** stretch a specimen of cross-sectional area A and gauge length L. Plot **σ = P/A** against **ε = δ/L**. (Using stress and strain instead of force and displacement removes the specimen's size, so the curve describes the **material**.)

**Features of a ductile (mild steel) curve, in order:**
1. **Proportional limit:** the end of the straight-line part (σ ∝ ε).
2. **Elastic limit:** the largest stress with no permanent deformation.
3. **Yield point:** the material stops behaving elastically. Mild steel shows an **upper and a lower yield point**, then a plateau.
4. **Strain hardening:** stress rises again as the material deforms plastically (dislocations tangle; 🔁 Lecture 3).
5. **Ultimate tensile strength:** the maximum stress the material can bear.
6. **Necking:** the cross-section shrinks locally, so the engineering stress P/A₀ falls.
7. **Fracture (failure) point.**
- The **elastic** region gives temporary deformation (linear behaviour). The **plastic** region gives permanent deformation (non-linear behaviour).

**Definitions (from the slides):**
- **Ductility:** the ability to behave plastically before failure.
- **Yield strength:** where the material ceases to behave elastically.
- **Proportional limit:** the point up to which stress and strain are linearly proportional; often slightly before the yield point. For very brittle materials the two are too close to tell apart.
- **Ultimate strength:** the maximum stress without failing.
- **Brittle materials:** yield strength = ultimate strength = failure strength.
- **0.2% (0.002) offset method:** for brittle materials (concrete) or those without a clear yield point (aluminium alloys). Draw a line **parallel to the elastic slope**, starting at ε = 0.002; where it meets the curve is the yield strength.

**Ductile vs brittle:**
- **Ductile** (mild steel, aluminium alloy): large plastic strain, so it **gives a warning sign before failure**.
- **Brittle** (concrete, ceramics, glass, cast iron): little or no plastic deformation, so it fails suddenly.

**Measures of ductility:**
- **Percent elongation = 100 (L_B − L₀)/L₀** (L_B = the final length at rupture)
- **Percent reduction in area = 100 (A₀ − A_B)/A₀** (A_B = the minimum cross-sectional area at rupture)

**What happens in compression?**
- For **ductile** materials the initial straight-line part is the same in tension and compression. For **steel**, the yield strength is the same in both. **Necking can't occur in compression.**
- For most **brittle** materials, the **ultimate strength in compression is much larger than in tension**, because microscopic flaws (cracks and cavities) open up and weaken the material in tension. Concrete is roughly 10× stronger in compression.

### Elastic modulus: Hooke's law
- **σ = E ε**, where **E** is the modulus of elasticity (Young's modulus) = the **slope of the elastic part** = rise/run = σ_yield/ε_yield.
- **Units of E:** the same as σ (Pa, MPa, GPa), because ε is dimensionless.
- **High E → low ε** (stiff); **low E → high ε** (flexible).
- **Why it's useful:** most engineering structures are designed for **small deformations**, staying in the straight-line part of the curve.
- **Proportional limit:** the largest stress for which Hooke's law applies.
  - ⚠️ **Don't use Hooke's law even slightly above it** for brittle materials, or materials without a clear yield point. It can give large errors.
  - **Why?** For ductile materials with a clear yield point, the proportional limit coincides with yield. For brittle materials it's hard to say exactly where σ–ε stops being linear.
- The stress–strain relationship also **depends on the temperature of the specimen and the speed of testing**.

### Shear modulus: Hooke's law in shear
- **τ_xy = G γ_xy**
  - **G** is the shear modulus (modulus of rigidity, in Pa)
  - **τ** is the shear stress
  - **γ** is the **shear strain**: the change in the right angle of the element, in radians
- (🔁 Lecture 2: for isotropic materials **G = E/(2(1 + ν))**.)

### Elastic vs plastic behaviour
- If the strain disappears when the load is removed, the material behaves **elastically**.
- Taking elastic limit = proportional limit = yield point, the material is linear elastic **as long as stress < yield**.
- At **stress ≥ yield**, ε doesn't return to zero: **permanent (plastic) deformation**.
  - Unloading follows a line **parallel to the initial elastic slope** (🔁 Lecture 2, Exercise 3).
- For most materials, the plastic deformation depends on the maximum stress reached, the time before unloading and the temperature (**slip** and **creep**).

### Stiffness: the force–displacement diagram
- **Stiffness** = the ability of an object to resist deformation under a force:
  - **k = P/δ = σA/(εL) = (σ/ε)(A/L) = EA/L** (N/m)
- The **load–displacement** curve is important but **not material-specific**: the load capacity depends on the cross-section and the displacement capacity on the length. **Stress–strain is material-specific.**
- **Different metals can have different strength and ductility but the same E.** Changing the metal changes the load-bearing capacity, but not the initial resistance to deformation in the linear range.

> **Why k = EA/L matters:** it's the "spring constant" of a bar. Doubling the area doubles the stiffness; doubling the length halves it. It's exactly the A-level spring F = kx, with the material (E) and geometry (A/L) separated.

### Exercises from the lecture (official answers)
**Exercise 1: reading curves.** Four σ–ε curves:
- **Highest E:** the blue line (steepest initial slope).
- **Strain hardening:** the green line (strength increases after yield).
- **Highest strength:** the red line (highest stress).
- **Least warning before failure:** the blue and red lines (they break soon after yielding).

**Exercise 2:** can a 20 mm diameter steel rod with σ_all = 165 MPa safely carry 50 kN?
- A = π(10 × 10⁻³)² = 314 × 10⁻⁶ m²
- σ = 50 × 10³/314 × 10⁻⁶ = **159 MPa < 165 MPa ✓ Yes**

**Exercise 3:** the same rod in aluminium with σ_all = 100 MPa. What is the minimum diameter?
- A = P/σ_all = 50 × 10³/100 × 10⁶ = 500 × 10⁻⁶ m²
- r = √(A/π) = 12.62 mm, so **d = 25.2 mm**

**Exercise 4:** an 80 kg mass on a chair with four 1 m legs, each A = 10 cm², E = 10 GPa.
- Per leg: 20 kg ≈ 0.2 kN = 200 N
- σ = 200 N / (10 × 10² mm²) = **0.2 MPa** (OK)
- δ = (σ/E)L = (0.2/10 000) × 1000 mm = **0.02 mm**

### Tutorial 1 (Ali Roumieh): official solutions
**Exercise 1:**
- **Question:** a 500 mm hollow aluminium tube (outer diameter 60 mm, inner 55 mm) in compression; a strain gauge reads ε = 720 × 10⁻⁶.
- **Axial shortening:** δ = εL = 720 × 10⁻⁶ × 500 = **0.36 mm**
- **For σ = 30 MPa, the force is:**
  - A = (π/4)(60² − 55²) = **451.6 mm²**
  - P = σA = 30 × 451.6 = **13 548 N ≈ 13.55 kN**

**Exercise 2:**
- **Question:** a rod (A₁, E₁) inside a tube (A₂, E₂), same length L, both loaded through a rigid end plate by P. Find the deformation.
- **Unknowns:** the rod force P₁ and the tube force P₂, but there is only one equilibrium equation (**statically indeterminate**, 🔁 Structures Lecture 3).
  1. **Equilibrium:** P = P₁ + P₂
  2. **Compatibility (rigid plate):** δ₁ = δ₂, so P₁L/(E₁A₁) = P₂L/(E₂A₂)
  3. **Solve:** **P₁ = P·E₁A₁/(E₁A₁ + E₂A₂)** and **P₂ = P·E₂A₂/(E₁A₁ + E₂A₂)**
  4. **Deformation:** **δ = PL/(E₁A₁ + E₂A₂)**
- *Meaning:* the two parts act like **springs in parallel**, so their stiffnesses add (k = E₁A₁/L + E₂A₂/L). Each part carries load **in proportion to its axial stiffness EA**. This is exactly how steel and concrete share load in a reinforced-concrete column.

**Exercise 3:**
- **Question:** a punch with d = 20 mm makes a hole in an 8 mm plate with P = 110 kN.
- **Shear in the plate:** the area that shears is the **cylinder wall** around the punch, A = πdt = π × 20 × 8 = 502.7 mm².
  - **τ = 110 × 10³/502.7 = 218.8 MPa**
- **Compression in the punch:** σ = P/(πd²/4) = 110 × 10³/314.2 = **350 MPa**
- The solution notes the analysis is idealised: it neglects impact effects.

**Exercise 5:**
- **Question:** an aluminium rod (E = 70 GPa): AB has d = 20 mm and length 600 mm; BC has d = 15 mm and length 400 mm; load 10 kN. The σ–ε diagram has σ_Y = 40 MPa. Does it yield? What is the elongation?
- **AB:** σ = 10 000/(π·10²) = **31.83 MPa < 40**, so elastic.
  - ε = 31.83/70 000 = 4.55 × 10⁻⁴
  - δ_AB = 4.55 × 10⁻⁴ × 600 = **0.27 mm**
- **BC:** σ = 10 000/(π·7.5²) = **56.6 MPa > 40**, so **it yields**. Hooke's law no longer applies; read the strain **from the graph**: ε_BC ≈ 0.0450.
  - δ_BC = 0.045 × 400 = **18 mm**
- **Total ≈ 18.27 mm**, almost all from the yielded part.
- Exercise 4 (volume change with Poisson's ratio) is in the Lecture 2 notes.

### Tutorial 3 (Elena Elettore): official solutions
**Exercise 1 (Beer 1.20): bearing stress.**
- **Question:** a steel rod (d = 22 mm, σ = 35 MPa) bears on timber through a washer (inner diameter 25 mm), with bearing stress ≤ 5 MPa. Find the minimum outer diameter d.
  1. **Load in the rod:** A_s = (π/4)·22² = 380.13 mm², so P = σA = 35 × 380.13 = **13 304.65 N = 13.30 kN**
  2. **Minimum bearing area:** A_b,min = P/σ_b,max = 13 304.65/5 = **2660.93 mm²**
  3. **Outer diameter:** A_b = (π/4)(d² − 25²), so d² = 625 + 4 × 2660.93/π = 625 + 3388 = 4013, and **d_min = 63.35 mm**
- *Meaning:* timber is weak in bearing perpendicular to the grain, so the washer spreads the load.

**Exercise 2 (Beer 1.43): glued splice with a factor of safety.**
- **Question:** two wooden members (125 mm wide) carry 16 kN, joined by plywood splices glued on both faces. τ_u(glue) = 2.5 MPa, clearance 6 mm, F.S. = 2.75. Find the splice length L.
  1. **There are four separate glued areas**; each transmits **P = 16/2 = 8 kN**.
  2. **Ultimate load with the factor of safety:** P_u = F.S. × P = 2.75 × 8000 = **22 000 N**
  3. **Glued area needed:** τ_u = P_u/(ℓw), so **ℓ_min = 22 000/(2.5 × 125) = 70.4 mm**
  4. **Splice length:** **L_min = 2ℓ_min + c = 2 × 70.4 + 6 = 146.8 mm**
- **Factor of safety** = ultimate load / allowable (working) load. Designing at P_u means the actual 8 kN is 2.75× below failure.

### ⚠️ Common mistakes and misconceptions
- **Mixing units:** use N, mm and MPa consistently (N/mm² = MPa). Watch cm² → mm² (×100).
- **Using the wrong area for shear:** in punching it's the **perimeter × thickness**, not the punch face. In double shear, divide by 2.
- **Annulus area:** π(D² − d²)/4, not π(D − d)²/4.
- **Applying Hooke's law beyond yield** (Tutorial 1, Ex 5: BC yields, so read ε from the curve).
- **Confusing stiffness with strength:** E is about deformation; yield/ultimate stress is about capacity.
- **"Brittle = weak."** Glass and concrete are very strong in compression; brittle means *little plastic deformation*.
- **Forgetting compatibility** in indeterminate problems (rod in tube): equilibrium alone isn't enough.

### Assumptions and limitations
- **Uniform stress** across the section (σ = P/A) assumes the load acts through the centroid, away from holes and supports (Saint-Venant).
- **Average shear and bearing stresses** are idealisations; real distributions are non-uniform.
- **Linear elasticity:** small strains, below the proportional limit.
- **Engineering stress** uses the original area A₀. True stress uses the current area (it matters after necking).

### Connections
- **Structures Lectures 1–4:** reactions and internal forces N, V, M give the loads; this lecture converts them into stresses (σ = N/A). **Lecture 2** transforms them.
- **Materials Lectures 3–5:** steel's ductile curve; concrete's compressive strength and the cube/cylinder test; timber's anisotropy.
- **ENGF0003:** linear relationships, gradients and units; solving simultaneous equations (rod in tube).
- **Architecture:** member size follows directly from A = P/σ_allow. Ductility is a safety strategy: steel and timber connections are designed to fail ductilely.

### Try it in Python: the rod-in-tube problem (springs in parallel)
```python
import math
P = 100e3                     # N
L = 1000.0                    # mm
E1, A1 = 200e3, math.pi*20**2/4                # steel rod: MPa, mm^2
E2, A2 = 70e3,  math.pi*(50**2 - 40**2)/4      # aluminium tube
k1, k2 = E1*A1/L, E2*A2/L     # axial stiffnesses (N/mm)
delta = P/(k1 + k2)           # common shortening (mm)
P1, P2 = k1*delta, k2*delta   # load shared in proportion to EA
print(f"delta = {delta:.3f} mm, rod carries {P1/1e3:.1f} kN, tube {P2/1e3:.1f} kN")
```
- `k = E*A/L` is each part's spring stiffness. Parallel springs **add**, so δ = P/(k1 + k2).
- Each part's force is its own k × δ. That's equivalent to P₁ = P·E₁A₁/(E₁A₁ + E₂A₂).
- The sizes here are my illustration; change them to test your intuition.

## Flashcards
- Normal (axial) stress :: σ = P/A; Pa = N/m²; 1 MPa = 1 N/mm².
- Strain :: ε = δ/L; dimensionless (m/m), often in με or %.
- Shear stress :: τ = V/A, with force parallel to the area; double shear uses 2A.
- Hooke's law (axial) :: σ = Eε, valid up to the proportional limit.
- Hooke's law in shear :: τ = Gγ; G = shear modulus, γ = shear strain (rad).
- Young's modulus E :: The slope of the linear-elastic part of the σ–ε curve; units of stress.
- Proportional limit :: The largest stress for which σ ∝ ε (Hooke's law valid).
- Yield strength :: The stress where the material stops behaving elastically; permanent deformation begins.
- Ultimate tensile strength :: The maximum stress on the engineering σ–ε curve.
- Necking :: Local reduction of cross-section after the UTS in ductile tension; can't happen in compression.
- 0.2% offset method :: A line parallel to the elastic slope from ε = 0.002; its intersection with the curve gives the yield strength.
- Ductility measures :: % elongation = 100(L_B − L₀)/L₀; % reduction of area = 100(A₀ − A_B)/A₀.
- Ductile vs brittle :: Ductile: large plastic strain, gives warning (mild steel). Brittle: fails at low strain, yield ≈ ultimate (concrete, glass, cast iron).
- Brittle materials in compression vs tension :: Much stronger in compression; microscopic flaws open in tension.
- Specific weight :: γ = ρg (N/m³).
- Porosity :: Volume of voids / total volume (%).
- Axial stiffness of a bar :: k = P/δ = EA/L (N/m).
- Rod inside tube under P :: δ = PL/(E₁A₁ + E₂A₂); each carries load ∝ its EA.
- Punching shear area :: Perimeter × thickness = πdt.
- Bearing stress :: σ_b = P/A_contact; e.g. washer area π(d² − d_h²)/4.
- Factor of safety :: Ultimate load / allowable load (e.g. 2.75).
- 1 N :: 1 kg·m/s²; g = 9.81 m/s².
- Plastic vs elastic deformation :: Elastic is recovered on unloading; plastic (permanent) remains once stress ≥ yield.
- Lab report :: Individual, due 25 Nov 2026, 10% of the module mark.

## Questions
- A 20 mm steel rod has σ_all = 165 MPa. Can it carry 50 kN? What diameter would an aluminium rod (σ_all = 100 MPa) need? :: Steel: A = 314 mm², σ = 159 MPa < 165, so yes. Aluminium: A = 50 000/100 = 500 mm², so r = 12.62 mm and d = 25.2 mm.
- Derive the deformation of a rod (E₁A₁) inside a tube (E₂A₂) of the same length loaded by P through a rigid plate. :: Equilibrium P₁ + P₂ = P. Compatibility P₁L/E₁A₁ = P₂L/E₂A₂. So P₁ = PE₁A₁/(E₁A₁ + E₂A₂), and δ = PL/(E₁A₁ + E₂A₂): springs in parallel.
- Tutorial 1 Ex 5: an aluminium rod with 20 mm × 600 mm and 15 mm × 400 mm segments under 10 kN, σ_Y = 40 MPa. Does it yield? Find the elongation. :: AB: σ = 31.8 MPa (elastic), δ = 4.55e-4 × 600 = 0.27 mm. BC: σ = 56.6 MPa > 40, so it yields; ε from the graph is 0.045, δ = 18 mm. Total ≈ 18.27 mm.
- Tutorial 3 Ex 1: find the minimum washer diameter (rod 22 mm at 35 MPa, hole 25 mm, bearing ≤ 5 MPa). :: P = 35 × 380.13 = 13.30 kN. A_b = 13 304.65/5 = 2660.93 mm². d² = 25² + 4(2660.93)/π = 4013, so d = 63.35 mm.
- Tutorial 3 Ex 2: find the splice length for 16 kN, τ_u = 2.5 MPa, width 125 mm, F.S. 2.75, gap 6 mm. :: Each of the 4 glued areas carries 8 kN; P_u = 2.75 × 8000 = 22 000 N; ℓ = 22 000/(2.5 × 125) = 70.4 mm; L = 2(70.4) + 6 = 146.8 mm.
- Why are brittle materials stronger in compression than in tension, and why does that matter for architecture? :: Microscopic cracks and voids open and propagate under tension but close under compression. So concrete and masonry are used in compression (arches, columns, walls) and need steel where there is tension.
- What is the difference between a load–displacement curve and a stress–strain curve? :: Load–displacement depends on geometry (A, L), so it describes a member's stiffness k = EA/L. Stress–strain normalises out the geometry, so it describes the material (E, yield, UTS, ductility).

## Quiz
- What is 1 MPa equal to? | *1 N/mm² | 1 N/m² | 1 kN/m² | 1 N/cm² :: 10⁶ N/m² = 1 N/mm².
- What is the strain in a 600 mm bar that extends 0.15 mm? | *250 × 10⁻⁶ | 0.25 | 2.5 × 10⁻³ | 4000 :: 0.15/600.
- What is the yield strength of a material with no clear yield point found from? | *The 0.2% offset method | The UTS | The proportional limit only | The fracture point :: A parallel line from ε = 0.002.
- What is the axial stiffness of a bar? | *EA/L | E/L | EL/A | A/(EL) :: k = P/δ.
- What is the shear area in a punching problem (punch diameter d, plate thickness t)? | *πdt | πd²/4 | dt | 2πdt :: The cylinder wall.
- Which material gives warning before failure? | *Mild steel | Glass | Cast iron | Concrete :: Ductile behaviour.
- Necking occurs: | *In tension after the UTS | In compression | Before yield | In brittle materials :: The local area reduction.
- A rod in a tube under a rigid plate: the load shares in proportion to: | *EA | E only | A only | L :: Springs in parallel.
- Each part of the 16 kN glued splice (4 glued areas) carries: | *8 kN | 4 kN | 16 kN | 2 kN :: As in the official solution.
- What are the units of Young's modulus? | *Pa (same as stress) | Dimensionless | N | m :: Strain is dimensionless.
