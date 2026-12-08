---
id: BARC0006-lecture-2
course: BARC0006
week: Materials: Lecture 2
title: Material properties: ductility, toughness, Poisson's ratio, fatigue, thermal properties, generalised Hooke's law, testing
lecturer: Dr Elena Elettore
sources: LECTURE 2 - Materials Properties.pdf
related: Tutorial 2 - Ali Roumieh.pdf; Tutorial 2 - Ali Roumieh - Solutions.pdf; Tutorial 2 - Side notes.pdf; Tutorial 1 - Ali Roumieh.pdf; Tutorial 1- Ali Roumieh- Solution.pdf; LAB-HANDOUT_2026-27.pdf
---
## Summary
- **Ductility:** the ability to deform plastically before fracture. **Toughness:** the energy absorbed up to fracture, i.e. the **area under the σ–ε curve**.
- **Poisson's ratio:** **ν = −(lateral strain)/(axial strain)**.
  - Engineering materials have 0 ≤ ν ≤ 0.5.
  - Values: steel 0.27–0.30, concrete 0.1–0.2, rubber ≈ 0.5, cork ≈ 0.
- **Fatigue:** weakening under repeated loads. Failure happens at stresses far below the static strength and is **brittle in nature even for ductile materials**. Below the **fatigue limit**, cycles don't shorten the life (S–N/Wöhler curve).
- **Thermal properties:**
  - expansion: **δ_T = αΔT·L**; if restrained, **σ = −EαΔT**
  - heat capacity C (J/K)
  - specific heat capacity c (J/kg·K)
  - conductivity λ (W/m·K)
  - thermal inertia/mass (ρc, ρλc)
- **Isotropic** (same properties in every direction: metals, glass) vs **anisotropic** (direction-dependent: timber, fibre composites).
- **Generalised Hooke's law** (homogeneous, isotropic, elastic):
  - εx = σx/E − ν(σy + σz)/E, and similarly for y and z
  - γ = τ/G, with **G = E/(2(1 + ν))**
- **Tests:**
  - **compression** (concrete cube/cylinder, BS EN 12390-3; σ_cyl ≈ 0.8σ_cube; timber BS EN 1193)
  - **tension** (steel, EN ISO 6892-1)
  - **toughness** (Charpy impact)
  - **fatigue** (cyclic loading)
- **Unloading beyond yield** follows a line parallel to the elastic slope, leaving a **permanent set**.

## Key ideas
- "No material can have a Poisson's ratio larger than 0.5" (ν = 0.5 means incompressible: the volume is constant). Negative ν (auxetics) is possible but not used in engineering.
- The minus sign in ν is a convention: stretching gives +axial and −lateral strain, so ν comes out positive.
- Thermal mass: **concrete has an excellent balance** of heat capacity and conductivity for passive storage. Steel stores heat but conducts it too fast. Insulation stores almost nothing.
- Welding creates **residual stresses** through uneven thermal expansion, controlled by welding sequence, heat management and post-weld heat treatment. **Expansion joints** stop bridges and tiles cracking.

## Notes
> **Before you start: what this lecture builds on**
> - 🔁 Materials Lecture 1: σ = P/A, ε = δ/L, σ = Eε, τ = Gγ, the stress–strain curve, ductile vs brittle, the 0.2% offset.
> - 🟢 A-level Maths: area under a curve = integral (for toughness); solving simultaneous equations; matrices (multiplying a 3×3 matrix by a vector).
> - 🟢 GCSE/A-level Physics: specific heat capacity Q = mcΔT; thermal conduction; expansion of solids.
> - 🔵 Further Maths: matrix inverses (inverting the compliance matrix to get stress from strain).
> - 🔁 Structures Lecture 2: stresses on inclined planes, σ = (P/A₀)cos²θ.
> - 🟠 New at university: Poisson's ratio and 3D strain; fatigue; thermal stress in restrained members; thermal inertia; anisotropy; the generalised Hooke's law and its matrix form; standard material tests.

### The big picture
- Lecture 1 described a material through one stress–strain curve in one direction. Real structures are loaded in **several directions at once**, **repeatedly**, and **heated and cooled**.
- This lecture adds the properties that describe that:
  - **sideways strain** (Poisson)
  - **3D elasticity** (generalised Hooke's law)
  - **repeated loading** (fatigue)
  - **energy absorption** (toughness)
  - **temperature** (expansion, heat storage, conduction)
  - **direction** (anisotropy)
  - and **how all these are measured** in the lab

### 1. Mechanical properties
**Ductility:** the ability to deform plastically before fracture.
- **Ductile** materials undergo large plastic deformation before breaking (e.g. mild steel).
- **Brittle** materials fracture at low strain with little or no plastic deformation (glass, ceramics).

**Toughness:** the ability to absorb energy up to fracture, equal to the **area under the stress–strain curve**.
- **Toughness = ∫₀^ε_f σ dε** (units: J/m³ = Pa, energy per unit volume).
- *Why the area?* Work = force × distance. Per unit volume that's ∫σ dε, because force/area × extension/length = energy/volume.
- **Strength vs toughness:** a high-carbon steel can be **stronger** but **less tough** than mild steel, because the mild steel's long plastic tail adds a lot of area.

**Poisson's ratio ν:**
- Stretching a bar makes it thinner; compressing it makes it fatter.
- **ν = −(lateral strain)/(axial or longitudinal strain)**
- **Why the minus sign?** It's purely a convention. Stretching gives positive axial strain and negative lateral strain, so ν = −(−)/(+) = **+**. The minus sign makes ν positive for ordinary materials that get thinner when stretched.
- **"No material can have a Poisson's ratio larger than 0.5!"** Engineering materials lie between 0 and 0.5. Values from −1.0 to 0 are theoretically possible (auxetic materials) but rare and not used in engineering.

> **Why 0.5 is the limit (my derivation):** for a small cube under uniaxial stress, the volume change is ΔV/V = εx + εy + εz = ε(1 − 2ν). If ν > 0.5, pulling the cube would *shrink* its volume, which would need negative stiffness to compression and is physically impossible for a stable material. At ν = 0.5 the volume stays constant (rubber, 0.4999: incompressible).

| Material | ν |
|---|---|
| Rubber | 0.4999 |
| Saturated clay | 0.40–0.49 |
| Titanium | 0.265–0.34 |
| Copper | 0.33 |
| Aluminium alloy | 0.32 |
| Clay | 0.30–0.45 |
| Stainless steel | 0.30–0.31 |
| Steel | 0.27–0.30 |
| Cast iron | 0.21–0.26 |
| Sand | 0.20–0.455 |
| Concrete | 0.1–0.2 |
| Glass | 0.18–0.3 |
| Foam | 0.10–0.50 |
| Cork | 0 |

- **"Does cork's ν = 0 make it easier or harder to push into a bottle?"** **Easier**: when you squash the cork lengthwise it doesn't bulge sideways, so it slides in. A rubber stopper (ν ≈ 0.5) would expand and jam.

**Fatigue strength:** the highest stress a material can withstand for a given number of cycles without breaking. **Fatigue** = weakening under repeated loads.
- Cyclic loading (loading and unloading) has a different effect from static load. **Thousands or millions of cycles lead to rupture at a stress much lower than the static breaking strength.**
- **A fatigue failure is brittle in nature, even if the material is ductile.** Microscopic cracks start at **stress concentrators** (surface scratches, holes, weld toes) and grow a little with every cycle.
- **Critical cases:**
  - crane-supporting beams
  - car crankshafts
  - turbine blades
  - **bridges under traffic**
  - railway axles
  - bicycle cranks
  - The slides also show a turbine disc failure, an aeroplane that landed as a "cabriolet", a single fatigue crack in a wheel, and a ship's hull split in two.
- **Below the fatigue limit** (endurance limit), small stresses don't shorten the life. Steel has one; aluminium effectively doesn't.

### 2. Thermal properties
**Coefficient of thermal expansion α:**
- **δ_T = α ΔT L**
- **ε_T = α ΔT** (the thermal strain)
- Units: 1/°C (m/m/°C)
- **σ_T = EαΔT** (the stress if fully restrained)

| Metal | α (10⁻⁶ /°C) |
|---|---|
| Aluminium alloys | 20–25 |
| Stainless steel | 10–15 |
| Silver | 19.7 |
| Gold | 14.2 |
| Copper | 16.5 |

**Derivation: the stress in a member restrained between rigid walls when heated by ΔT** (from the slide):
1. Remove one wall. The bar would expand freely by **δ_T = αΔT L**.
2. The wall pushes back with force P, causing **δ_P = PL/(AE)** (with P as a tensile force).
3. **Compatibility:** the walls don't move, so **δ = δ_T + δ_P = αΔT L + PL/(AE) = 0**.
4. So P = −AEαΔT and **σ = P/A = −EαΔT**: compression when heated, tension when cooled.
- **Note:** L cancels. **The thermal stress doesn't depend on the length**, only on E, α and ΔT.

**Applications and implications:**
- **Welding:** uneven heating and cooling causes **residual stresses** and distortion. Solutions:
  - proper welding sequence and technique
  - optimised heat distribution
  - cooling devices or intermittent welding
  - **post-weld heat treatment**
- **Buckled railway tracks** ("drunk builder? creative designer? amusement park?"): the answer is **D, thermal expansion**.
- **Expansion joints:** bridges, tiled floors.
- **"Stubborn bolt" trick:** heat the nut so it expands more than the bolt.

**Heat capacity C:** the heat Q (J) needed to raise an object's temperature by 1 K.
- **Q = C(T_f − T_i)**
- Units: **J/K**

**Specific heat capacity c:** the heat needed to raise **1 kg** of a substance by 1 K.
- **Q = mc ΔT**
- Units: **J/(kg·K)**

| Material | c (J/kg·K) |
|---|---|
| Water (~20 °C) | ~4186 |
| Cast concrete (dense) | ~840 |
| Concrete block (heavy, 140 mm) | ~1000 |
| Steel | ~450 |
| Brick | ~840 |
| Timber (dry) | ~1200–1700 |
| Ceramic tiles | ~800 |
| Wet plaster | ~1000 |
| Plasterboard | ~840 |

**Thermal conductivity λ:** the heat (J) conducted per second through **1 m thickness** of material across **1 m²** for a **1 K** temperature difference.
- Units: **W/(m·K)**
- **Low λ = a thermal insulator.**
- 🔁 BARC0001: heat flow q = λΔT/d, and the U-value.

**Thermal inertia:** the ability of a material or structure to **resist temperature changes** when exposed to external thermal variations, by **conducting and storing** heat.
- The slide defines **I = ρ × λ × c**. (Strictly, "thermal effusivity" is √(ρλc), with the same three ingredients.)
- Related: **thermal mass** = **volumetric heat capacity ρc** (kJ/m³·K).

| Material | ρ (kg/m³) | c (J/kg·K) | ρc (kJ/m³·K) | λ (W/m·K) | Notes |
|---|---|---|---|---|---|
| Steel | 7800 | 500 | 3900 | 50 | High ρc but conducts too quickly: not ideal for storage |
| Water | 1000 | 4180 | 4180 | 0.6 | Excellent; used in radiant heating and cooling |
| Natural stone | 2200–2600 | 800–900 | 1800–2200 | 2.0–3.0 | High mass, conducts relatively fast |
| **Concrete** | 2300–2500 | 840–900 | 1900–2200 | 1.4–1.7 | **Excellent balance: ideal for passive storage** |
| Brick/clay masonry | 1700–1900 | 840 | 1400–1600 | 0.6–0.8 | Good mass, moderate conductivity |
| Gypsum/plaster | 800–900 | 1090 | 850–1000 | 0.35–0.4 | Moderate |
| Wood | 500–700 | 1500–2300 | 750–1200 | 0.12–0.2 | Low mass but good insulation |
| Insulation (mineral wool, cork) | 20–200 | 800–2000 | 20–300 | 0.03–0.05 | Blocks heat flow, doesn't store it |

- **"Is high thermal inertia good?"** It depends on climate and use:
  - **Summer:** exposed thermal mass absorbs daytime heat and releases it at night (ideally flushed by night ventilation), keeping peak temperatures down.
  - **Winter:** it stores solar gains by day and releases them in the evening.
  - The **mass must be on the inside of the insulation**:
    - a solid wall with external insulation is correct
    - a cavity wall works
    - insulation on the *inside* of the mass is the "incorrect setup", because it disconnects the mass from the room
  - For rooms used briefly (a weekend house), low mass heats up faster.

### 3. Isotropic and anisotropic materials
- **Isotropic:** mechanical and thermal properties (including E) are **independent of the loading direction**, e.g. **glass and metals**.
- **Anisotropic:** properties **depend on direction**, e.g. **fibre-reinforced composites and wood**.
  - The slide's analogy: a scarf isn't a material, but imagine similar behaviour in an anisotropic microstructure.
- **Timber is the typical example:**
  - **parallel to the grain:** strong and stiff in tension and compression
  - **perpendicular (orthogonal) to the grain:** much weaker and softer
  - In tension it is brittle; in compression parallel to the grain it is fairly ductile (fibres buckle).
- **Orthotropic** materials (Tutorial 2 side notes) have three perpendicular axes of symmetry, so they need:
  - **Ex, Ey, Ez**
  - **Gxy, Gxz, Gyz**
  - **νxy, νxz, νyz, νyx, νzx, νzy**
  - Here **νij = −εj/εi** (strain in j caused by a stress in i), with the **symmetry rule νij/Ei = νji/Ej**.

### 4. Generalised Hooke's law
**Assumption:** the material is **homogeneous, isotropic and elastic**.

**Building it up by superposition** (🔁 Lecture 1):
1. A stress σx alone gives εx = σx/E along x and, by Poisson's effect, **εy = εz = −νσx/E**.
2. Adding σy and σz (linear elastic, so the effects add):
   - **εx = σx/E − νσy/E − νσz/E**
   - **εy = −νσx/E + σy/E − νσz/E**
   - **εz = −νσx/E − νσy/E + σz/E**
3. Shear stresses only cause **angular distortion**: **γxy = τxy/G**, γyz = τyz/G and γzx = τzx/G.
4. The three constants are linked: **G = E/(2(1 + ν))**. For steel, G = 200/(2 × 1.3) ≈ **77 GPa**.

**Matrix form (plane stress)**, from the slide (with "εxy = γxy"):
- {εx; εy; γxy} = (1/E) [1 −ν 0; −ν 1 0; 0 0 2(1+ν)] {σx; σy; τxy}
- **Inverted**, to get stress from strain (solve the first two equations simultaneously):
  - **σx = E/(1−ν²) (εx + νεy)**
  - **σy = E/(1−ν²) (εy + νεx)**
  - **τxy = E/(2(1+ν)) γxy**
- 🔵 This is a 2×2 matrix inverse: [1 −ν; −ν 1]⁻¹ = 1/(1−ν²) [1 ν; ν 1].

**Including thermal loading (3D, from the slide):**
- σx = E/((1+ν)(1−2ν)) [(1−ν)εx + ν(εy + εz)] − E/(1−2ν) αΔT, and similarly for y and z
- τ = Gγ (unaffected by temperature)

### Lecture exercises on Hooke's law (official answers)
**Exercise 1:** a rod with d = 16 mm and L = 500 mm under 12 kN extends 300 μm, and its diameter decreases by 2.4 μm. Find E and ν.
- A = π(8 × 10⁻³)² = 2.01 × 10⁻⁴ m²
- σx = 12 × 10³/2.01 × 10⁻⁴ ≈ **59.7 MPa**
- εx = 0.300/500 = **6 × 10⁻⁴**
- εy = −0.0024/16 = **−1.5 × 10⁻⁴**
- **E = σx/εx = 59.7/6 × 10⁻⁴ = 99 500 MPa = 99.5 GPa**
- **ν = −εy/εx = 0.25**

**Exercise 2:** a steel block (40 × 20 × 30 mm) under uniform pressure P on all faces; edge AB (40 mm) changes by −12 × 10⁻³ mm; E = 200 GPa, ν = 0.29.
- With σx = σy = σz = −P: **εx = εy = εz = −(P/E)(1 − 2ν)**
- εx = −12 × 10⁻³/40 = **−3 × 10⁻⁴** (equal in every direction)
- (a) δ_BC = −3 × 10⁻⁴ × 20 = **−6 × 10⁻³ mm**; δ_BD = −3 × 10⁻⁴ × 30 = **−9 × 10⁻³ mm**
- (b) **P = −Eεx/(1 − 2ν) = −200 × (−3 × 10⁻⁴)/(1 − 0.58) = 0.1429 GPa = 142.9 MPa**

**Exercise 3:** an inflated-structure fabric with σx = 120 MPa and σz = 160 MPa (σy = 0); E = 87 GPa, ν = 0.34; AB = 100 mm along x and BC = 75 mm along z.
- εx = (1/E)(σx − νσy − νσz) = (120 − 0.34 × 160)/87 000 = **754.02 × 10⁻⁶**
- εz = (1/E)(−νσx − νσy + σz) = (160 − 0.34 × 120)/87 000 = **1.3701 × 10⁻³**
- (a) **δ_AB = 100 × 754.02 × 10⁻⁶ = 0.0754 mm**
- (b) **δ_BC = 75 × 1.3701 × 10⁻³ = 0.1028 mm**
- (c) The diagonal AC (125 mm) isn't shown on the slide; my working: AC′ = √(100.0754² + 75.1028²) gives **δ_AC ≈ 0.1220 mm**

### Tutorial 1, Exercise 4 (official solution): volume change with Poisson's ratio
**Question:** a steel bar 2400 mm long with an 80 × 80 mm section, F = 1250 kN tension, E = 210 GPa, ν = 0.3. Find the increase in volume.
- A = 6400 mm², so σ = 1 250 000/6400 = **195.3 MPa**
- ε_long = 195.3/210 000 = **9.30 × 10⁻⁴**, so ΔL = 9.30 × 10⁻⁴ × 2400 = **2.23 mm**
- ε_lat = −νε_long = **−2.79 × 10⁻⁴**, so each side changes by −2.79 × 10⁻⁴ × 80 = **−0.0223 mm**
- V_new = 2402.23 × 79.978² and V_old = 2400 × 80² = 15 360 000 mm³
- **ΔV ≈ 5.7 × 10³ mm³** (my exact calculation: 5708 mm³ = **0.037%**). The handwritten solution reaches ≈ 5.8 × 10³ mm³ (≈ 0.038%) through rounding in its intermediate values.
- **Shortcut:** ΔV/V = ε(1 − 2ν) = 9.30 × 10⁻⁴ × 0.4 = 3.72 × 10⁻⁴, so **ΔV = 5714 mm³** ✓

### Tutorial 2 (Ali Roumieh): official solutions
**Exercise 1: a restrained stepped bar cooled from +50 °C to −50 °C.**
- **Data:** a steel bar of two sections, AC (A = 400 mm², 300 mm) and CB (A = 800 mm², 300 mm), fitting exactly between supports at +50 °C. E = 200 GPa, α = 11.7 × 10⁻⁶/°C.
1. **Free thermal contraction** (if B weren't there):
   - δ_T = αΔT L_total = 11.7 × 10⁻⁶ × (−100) × 600 = **−0.702 mm**
2. **The supports stop this**, pulling with a force R, which stretches the bar by:
   - δ_R = R·L_AC/(A_AC E) + R·L_CB/(A_CB E)
3. **Compatibility:** δ_T + δ_R = 0, so R(300/(400 × 200 000) + 300/(800 × 200 000)) = 0.702
4. **Solve:** **R = 124 800 N = 124.8 kN** (tension)
5. **Stresses:**
   - **σ_AC = 124 800/400 = 312 MPa**
   - **σ_CB = 124 800/800 = 156 MPa** (both tensile)
- *Meaning:* the same force acts in both parts (equilibrium), so the **thinner part has double the stress**. 312 MPa exceeds the yield strength of S275 steel, so a 100 °C temperature drop in a restrained bar is serious.

**Exercise 2: an orthotropic graphite–epoxy cube** (60 mm, fibres along x) under 140 kN compression in x.
- **Properties:** Ex = 155 GPa, Ey = Ez = 12.1 GPa, νxy = νxz = 0.248, νyz = 0.458.
- σx = −140 × 10³/(60 × 60) = **−38.89 MPa**

**(a) Free to expand in y and z:**
- εx = σx/Ex = −38.89/155 000 = **−2.51 × 10⁻⁴**
- εy = εz = −νxy σx/Ex = −0.248 × (−38.89)/155 000 = **+6.22 × 10⁻⁵**
- **ΔLx = −0.0151 mm**
- **ΔLy = ΔLz = +0.00373 mm** (it contracts lengthwise and expands laterally)

**(b) Restrained in y by frictionless plates (εy = 0), free in z:**
- A small stress σy develops. εy = σy/Ey − νxy σx/Ex = 0, so σy = νxy (Ey/Ex) σx = 0.248 × (12.1/155) × (−38.89) = **−0.753 MPa**
- εx = σx/Ex − νxy σy/Ex = (−38.89 − 0.248 × (−0.753))/155 000 = **−2.50 × 10⁻⁴**, so **ΔLx = −0.0150 mm**
- εz = −νxz σx/Ex − νyz σy/Ey = 6.23 × 10⁻⁵ + 2.85 × 10⁻⁵ = **9.08 × 10⁻⁵**, so **ΔLz = +0.00545 mm**
- *Meaning:* blocking y pushes more of the lateral expansion into z.

### Part 2: tests for material properties
**Compression test, concrete:**
- **BS EN 12390-3** (compressive strength of test specimens): **cubes**, or **cylinders with height/diameter = 2** (normally 300 mm high × 150 mm diameter). ASTM uses cylinders.
- σ_cyl = F/(πd²/4) and σ_cub = F/a².
- **σ_cyl ≈ 0.8 σ_cub.** **Why?** The **platen friction** at the loading plates restrains the specimen's lateral expansion (Poisson), creating confinement. A cube is short, so the confined zones (cones) overlap through the whole specimen and it appears stronger. A tall cylinder has an unconfined middle, closer to the true uniaxial strength.
- **Size effect:** larger specimens are statistically more likely to contain a critical flaw, so they're weaker.
- **E of concrete (ACI):** E_c = 0.043 w_c^1.5 √f′_c (MPa), valid for w_c from 1440 to 2560 kg/m³. For normal-weight concrete, **E_c = 4700 √f′_c** (MPa), where f′_c is the 28-day cylinder strength. (The standard ACI 318 formulas; the slide shows them as an image.)
  - For f′_c = 30 MPa: E_c ≈ 25.7 GPa, about **⅛ of steel's**.

**Compression test, timber:** BS EN 1193:1998 (shear strength and properties perpendicular to the grain); ASTM D143 (perpendicular and parallel).

**Tensile test, steel:**
- **EN ISO 6892-1** (metallic materials, room temperature) and ASTM E8 specify **machined test pieces** with rectangular or round cross-sections.
- **Characteristic values:**
  - upper and lower yield points
  - **0.2% offset yield** (replacement yield point)
  - yield point extension (needs an extensometer)
  - **tensile strength**
  - **strain at break** (the gauge length is normatively important)
- 🔁 Lecture 3: the curves for steel with 0.18% C (ductile) and 0.5% C (less ductile, 0.2% offset).

**Toughness test, Charpy impact:**
- A pendulum strikes a **notched** specimen. The energy absorbed = the loss of pendulum height (mgΔh).
- **Little energy → brittle fracture.** **Large energy → tough, ductile fracture**, with visible distortion and a **dull, fibrous fracture surface**. A brittle fracture surface is shiny and granular.
- **Charpy energy vs temperature** for three 0.40% C steels shows a **ductile-to-brittle transition**: steels become brittle in the cold. Brittle failures of welded ships and bridges in winter are examples.

**Fatigue test:**
- Apply cyclic stress; record the **number of cycles to failure N**.
- Plot the **S–N (Wöhler) curve**: stress amplitude vs log N.
- It flattens at the **fatigue limit** for steels.

### Part 3: lab sessions (Here East)
- **Tensile tests on mild steel and cast iron:** different load capacities and damage mechanisms; **brittle vs ductile**; elastic vs plastic.
  - Expect cast iron to break suddenly with a flat fracture at low strain.
  - Expect mild steel to show yield, hardening, **necking** and a cup-and-cone fracture.
- **Compression tests:**
  - concrete **cube vs cylinder** (size and shape effect)
  - timber **parallel vs perpendicular to the grain** (anisotropy)
- **Report (one per student):**
  - completed Tables 1–4
  - fully labelled stress–strain graphs for every material
  - **sketches (not photos)** of the failure modes, with labels
  - explain mild steel vs cast iron
  - explain cylinder vs cube, and **calculate the cylinder/cube strength ratio, comparing it with the expected value (~0.8)**
  - explain timber parallel vs perpendicular to the grain
  - cite a bibliography; typed, not handwritten

### End-of-lecture exercises (official answers)
**Exercise 1: bone at C.**
- **Question:** σ = 3.80 MPa under 1200 N; annular section with d_o = 25 mm. Find d_i.
- A = P/σ = 1200/3.80 = **315.8 mm²**
- From A = π(d_o² − d_i²)/4, the slide gives **d_i = 16.2 mm**.
- ⚠️ **Slide inconsistency:** the slide substitutes **25.8 mm** for d_o in that line (giving 16.2 mm). With d_o = 25 mm as stated, d_i = √(625 − 4 × 315.8/π) = **14.9 mm**. Check which d_o your exam question uses.

**Exercise 2: glued scarf splice.**
- **Question:** P = 6.2 kN; section 76 × 127 mm (A₀ = 9652 mm²); the splice plane is at 60°, so θ = 90° − 60° = 30°.
- **Stresses on an oblique plane** (🔁 Structures Lecture 2):
  - Normal force F = P cos θ; shear V = P sin θ; plane area A_θ = A₀/cos θ
  - So **σ = (P/A₀)cos²θ** and **τ = (P/A₀) sinθ cosθ**
- **σ = (6200/9652)(cos 30°)² = 482 kPa** (slide: **480 kPa**)
- **τ = (6200/9652)(sin 30° cos 30°) = 278 kPa** (slide: **270 kPa**; the exact value is 278 kPa)

**Exercise 3: permanent set.**
- **Question:** a 2.0 m structural steel bar (σ_y = 250 MPa, E = 200 GPa) is loaded until it elongates 6.5 mm, then unloaded. What is the final length?
1. ε = 6.5 × 10⁻³/2.0 = **0.00325**, beyond the yield strain (250/200 000 = 0.00125), so it is on the plateau.
2. **Unloading follows a line parallel to the initial elastic slope.** It recovers the elastic strain σ_y/E = 0.00125, leaving a residual strain ≈ 0.00325 − 0.00125 = **0.002**.
3. δ_permanent = 0.002 × 2.0 m = **4 mm**
4. **L_f = 2.004 m**
- **Theory (from the slide):**
  - Loading only to point A (below the elastic limit E), then unloading, retraces the curve back to O: no permanent deformation.
  - Loading beyond E to point B, then unloading, follows **BC parallel to the initial tangent**. At C the load is zero but a **residual (permanent) strain or set** remains.

### ⚠️ Common mistakes and misconceptions
- **Forgetting the minus sign in ν**, or using diameter change over length (ε_lat = Δd/d, ε_axial = ΔL/L).
- **Using ν > 0.5.** That's impossible for engineering materials.
- **Thinking thermal stress depends on length.** σ = EαΔT; only the free *movement* depends on L.
- **Ignoring the lateral stresses** in a restrained direction (Tutorial 2b: εy = 0 doesn't mean σy = 0).
- **Toughness ≠ strength:** toughness is the area under the curve, strength is its height.
- **"Thermal mass is always good."** It must be exposed to the room, on the warm side of the insulation, and suited to the occupancy pattern.
- **Treating timber as isotropic:** its E and strength differ hugely parallel and perpendicular to the grain.

### Assumptions and limitations
- The generalised Hooke's law assumes **small strains, linear elasticity, homogeneity and isotropy**. Orthotropic materials need direction-dependent constants.
- Fatigue data are statistical; real life depends on stress concentrations, the environment (corrosion fatigue) and mean stress.
- Test results depend on specimen size, shape, loading rate and temperature, hence the standardised tests.

### Connections
- **Structures Lecture 2:** stress transformation (the scarf splice uses σ = (P/A₀)cos²θ); principal stresses feed failure criteria.
- **Materials Lectures 3–5:** steel's ductility and fatigue; concrete's compressive testing and low tensile strength; timber's anisotropy.
- **BARC0001 (building physics):** conductivity λ, U-values, thermal mass and overheating.
- **ENGF0003 Week 6:** the compliance matrix and its inverse; eigenvalues of the stress tensor.
- **Architecture:** expansion joints in long façades; exposed concrete soffits for passive cooling; Corten and copper weathering; timber grain orientation in CLT panels.

### Try it in Python: generalised Hooke's law as a matrix
```python
import numpy as np
E, nu = 87e3, 0.34                     # MPa (fabric, Exercise 3)
C = (1/E)*np.array([[1, -nu, -nu],
                    [-nu, 1, -nu],
                    [-nu, -nu, 1]])    # compliance matrix (normal terms)
sigma = np.array([120, 0, 160])        # sx, sy, sz in MPa
eps = C @ sigma                         # strains
print(eps)                              # [7.54e-4, -1.01e-3, 1.37e-3]
print(eps[0]*100, eps[2]*75)            # dAB = 0.0754 mm, dBC = 0.1028 mm
print(np.linalg.solve(C, eps))          # inverse problem: back to stresses
```
- `C @ sigma` is matrix multiplication. Each row is one of εx, εy, εz = (1/E)(σ − ν × the other two).
- `np.linalg.solve(C, eps)` inverts the relation (strain → stress), like the slide's inverted matrix.
- Note εy = −1.01 × 10⁻³: the fabric gets **thinner**, even though σy = 0 (the Poisson effect).

## Flashcards
- Ductility :: The ability to deform plastically before fracture (large strain at break).
- Toughness :: Energy absorbed up to fracture = the area under the σ–ε curve (J/m³).
- Poisson's ratio :: ν = −lateral strain / axial strain.
- Why the minus sign in ν :: Lateral strain is negative when axial strain is positive, so ν comes out positive.
- Limit of ν :: 0 ≤ ν ≤ 0.5 for engineering materials; 0.5 = incompressible (rubber ≈ 0.4999).
- ν for steel, concrete, cork :: 0.27–0.30; 0.1–0.2; 0.
- Volume change under uniaxial stress :: ΔV/V = ε(1 − 2ν).
- Fatigue :: Weakening under repeated loads; failure below the static strength; brittle in nature even for ductile materials.
- Fatigue limit :: The stress amplitude below which cycles don't shorten life (S–N/Wöhler curve).
- Thermal expansion :: δ_T = αΔT L; ε_T = αΔT.
- Thermal stress in a fully restrained bar :: σ = −EαΔT (independent of length).
- α for aluminium and stainless steel :: 20–25 and 10–15 × 10⁻⁶ /°C.
- Heat capacity vs specific heat capacity :: C in J/K for an object; c in J/(kg·K) per kg; Q = mcΔT.
- Thermal conductivity :: λ in W/(m·K): heat per second through 1 m thickness per m² per K.
- Thermal inertia (slide) :: I = ρλc: the ability to resist temperature change by storing and conducting heat.
- Volumetric heat capacity :: ρc (kJ/m³·K), the "thermal mass".
- Best passive thermal mass :: Concrete: high ρc (~2000 kJ/m³K) and moderate λ (1.4–1.7).
- Isotropic vs anisotropic :: Properties independent of direction (metals, glass) vs dependent (timber, composites).
- Generalised Hooke's law εx :: εx = [σx − ν(σy + σz)]/E.
- G, E and ν :: G = E/(2(1 + ν)).
- Plane-stress inverse :: σx = E/(1 − ν²)(εx + νεy); τxy = Gγxy.
- Orthotropic symmetry :: νij/Ei = νji/Ej.
- Concrete cylinder vs cube strength :: σ_cyl ≈ 0.8σ_cube (the cube is confined by platen friction).
- Concrete test standard :: BS EN 12390-3: cubes or cylinders with h/d = 2 (300 × 150 mm).
- Steel tensile test standard :: EN ISO 6892-1 (ASTM E8).
- Charpy test :: A pendulum impact on a notched specimen measures toughness; shows the ductile-to-brittle transition with temperature.
- Permanent set :: Unloading after yield follows a line parallel to the elastic slope; residual strain = ε_max − σ/E.

## Questions
- Derive the stress in a bar fixed between rigid walls when heated by ΔT. :: Free expansion δ_T = αΔT L; the wall force gives δ_P = PL/(AE); compatibility δ_T + δ_P = 0, so P = −AEαΔT and σ = −EαΔT (compressive), independent of L.
- Tutorial 2, Ex 1: a stepped steel bar (400 mm² and 800 mm², each 300 mm) fits at +50 °C and is cooled to −50 °C. Find the stresses. :: δ_T = 11.7e-6 × (−100) × 600 = −0.702 mm. R(300/(400·200 000) + 300/(800·200 000)) = 0.702, so R = 124.8 kN. σ_AC = 312 MPa and σ_CB = 156 MPa (tension).
- A rod (d = 16 mm, L = 500 mm) under 12 kN extends 0.300 mm and its diameter shrinks by 0.0024 mm. Find E and ν. :: σ = 59.7 MPa, εx = 6e-4, εy = −1.5e-4. E = 99.5 GPa and ν = 0.25.
- Find the volume change of a 2400 mm bar (80 × 80 mm) under 1250 kN (E = 210 GPa, ν = 0.3). :: σ = 195.3 MPa, ε = 9.30e-4. ΔV/V = ε(1 − 2ν) = 3.72e-4, so ΔV ≈ 5.7 × 10³ mm³ (≈ 0.037%).
- Tutorial 2, Ex 2b: explain why restraining the y direction changes Δz in the composite cube. :: εy = 0 needs σy = νxy(Ey/Ex)σx = −0.753 MPa. That compressive σy causes extra Poisson expansion in z (νyz = 0.458), so εz rises from 6.22e-5 to 9.08e-5 and ΔLz from 0.00373 to 0.00545 mm.
- A 2.0 m steel bar (σ_y = 250 MPa, E = 200 GPa) is stretched by 6.5 mm and unloaded. Find the final length. :: ε = 0.00325 > 0.00125 (yield). Unloading recovers 0.00125 elastically, leaving 0.002 permanent, i.e. 4 mm. L_f = 2.004 m.
- Why is a concrete cube stronger than a cylinder of the same concrete? :: Friction at the platens restrains lateral (Poisson) expansion, confining the specimen. The cube's confined zones overlap through its whole height, while the h/d = 2 cylinder has an unconfined middle. So σ_cyl ≈ 0.8σ_cube.
- Which material gives the best passive thermal mass and why? :: Concrete: high volumetric heat capacity (~1900–2200 kJ/m³K) with moderate conductivity (1.4–1.7 W/mK), so heat enters and leaves over hours. Steel conducts too fast; insulation stores nothing.

## Quiz
- What is the maximum Poisson's ratio for engineering materials? | *0.5 | 1.0 | 0.3 | No limit :: 0.5 means incompressible.
- What is the thermal stress in a fully restrained bar? | *EαΔT, independent of length | αΔT L | EαΔT L | Zero :: L cancels.
- Toughness is: | *The area under the σ–ε curve | The maximum stress | The slope of the curve | The strain at yield :: Energy per volume.
- Fatigue failure of a ductile metal is typically: | *Brittle in nature | Ductile with necking | Impossible | Caused by a single overload :: Cracks grow from stress concentrations.
- For an isotropic material, G = : | *E/(2(1+ν)) | E(1+ν) | E/(1−2ν) | 2E(1+ν) :: Shear modulus.
- Approximately what is the cylinder/cube compressive strength ratio for concrete? | *0.8 | 1.25 | 0.5 | 1.0 :: The cube is confined by platen friction.
- What is cork's Poisson's ratio? | *About 0 | 0.5 | 0.3 | −1 :: That's why it slides into a bottle.
- What are the units of thermal conductivity? | *W/(m·K) | J/(kg·K) | J/K | 1/K :: λ.
- Unloading after yielding follows: | *A line parallel to the initial elastic slope | The loading curve | A horizontal line | A vertical line :: Leaves a permanent set.
- Which of these is anisotropic? | *Timber | Glass | Steel | Aluminium :: Grain direction.
