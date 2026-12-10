---
id: BARC0001-week-12
course: BARC0001
week: Week 12
title: Heat transfer: radiation (blackbodies, Planck, Wien, Stefan–Boltzmann, emissivity, Kirchhoff, radiative heat transfer coefficient)
lecturer: Dr Sung-Min Hong
sources: BARC0001_radiation fundamentals 2026 v2.pdf
related: BARC0001_Buildings and occupants 2026.pdf; BARC0001_Buildings and Solar Radiation 2026.pdf
---
## Summary
- Radiation is the third heat-transfer path, after conduction (Week 8) and convection (Week 9). All matter above 0 K emits electromagnetic radiation. It needs no medium, so it works in a vacuum, and in solids and liquids it can be treated as a surface phenomenon.
- The blackbody is an ideal perfect emitter and absorber. Three laws describe it: Planck's law gives the spectrum E_b(λ, T); Wien's law gives the peak wavelength, λ_max = b/T with b = 2.897×10⁻³ m·K. For the Sun (5772 K) this is 0.502 μm, which is visible light; Stefan–Boltzmann gives the total, E_b = σT⁴ with σ = 5.67×10⁻⁸ W/m²K⁴.
- Hot sources (the Sun, about 5800 K) emit **shortwave** radiation. Bodies at ambient temperature (radiators, skin, the Earth, 250–350 K) emit **longwave** infrared, peaking near 10 μm.
- Real surfaces: E = εσT⁴ with 0 ≤ ε ≤ 1. Incident radiation G splits into absorbed (α), reflected (ρ) and transmitted (τ) parts, with α + ρ + τ = 1 (α + ρ = 1 if opaque). Kirchhoff: ε_λ = α_λ. Only for grey surfaces is ε = α in total, and that is "often dangerous". White paint absorbs little sunlight (α ≈ 0.1–0.2) but emits like black (ε ≈ 0.9).
- A small surface enclosed by large surroundings exchanges Q_net = εσA(T_s⁴ − T_surr⁴). Writing it as q̇ = h_r(T_s − T_surr) defines the radiative heat transfer coefficient. The worked exercise gives h_r,e = 4.58 and h_r,i = 5.22 W/m²K.
- Design uses: passive solar design, insulation and heat management, advanced glazing (low-e), radiant heating and cooling.

## Key ideas
- Radiation needs no medium and works in a vacuum. Conduction needs matter, and convection needs a moving fluid.
- λ = c/ν: wavelength and frequency are linked by the speed of light.
- Thermal radiation lies roughly between 0.1 and 100 μm (UV, visible and IR). It is "both caused by and affects the thermal state or temperature of matter".
- A blackbody emits the most radiation possible at each temperature and wavelength, absorbs everything (reflects nothing) and emits diffusely.
- Peak wavelength ∝ 1/T, and total emission ∝ T⁴. Hotter means bluer and much brighter.
- Emissivity is a property of the surface and its temperature. Absorptivity also depends on the **source** of the radiation, because it is spectral.
- The colour you see (in visible light) says nothing reliable about infrared behaviour. Snow is white in the visible but almost black in the IR.
- For small temperature differences, radiation behaves linearly: h_r ≈ 4εσT_m³, which is about 5 W/m²K at room temperature.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Physics / GCSE: the electromagnetic spectrum; wave speed c = fλ (the slides write λ = c/ν); temperature in kelvin (T[K] = θ[°C] + 273.15); power and intensity (W/m²).
> - 🟢 A-level Maths: differentiation to find a maximum (Wien comes from dE_b/dλ = 0); integration as area under a curve (Stefan–Boltzmann is the area under Planck's curve); exponentials and powers.
> - 🔁 Week 7 (energy balance): Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS. Radiation feeds Q_sol and the surface terms.
> - 🔁 Week 8 (conduction): U-values and surface resistances R_si and R_se. Those surface resistances combine a convective and a radiative coefficient, which you derive here.
> - 🔁 Week 9 (convection): h_c, the convective heat transfer coefficient.
> - 🟠 New at university: Planck's law and its constants, Wien and Stefan–Boltzmann applied to buildings, spectral vs total properties, grey bodies, Kirchhoff's law and when it fails, selective surfaces, and the linearised radiative coefficient h_r.

> **Notation and units used in the lecture (copy them)**
> - T is absolute temperature in **kelvin**; always add 273.15.
> - λ is wavelength (m or μm) and ν is frequency (Hz).
> - E_b is blackbody total emissive power (W/m²). E_b(λ, T) is spectral emissive power (W/m² per μm on the plots).
> - G is incident radiation (irradiation flux). E is emitted radiation.
> - ε emissivity, α absorptivity, ρ reflectivity, τ transmissivity, all dimensionless, from 0 to 1.
> - σ = 5.67×10⁻⁸ W/(m²K⁴).
> - q̇_rad is radiative heat flux (W/m²), h_r the radiative heat transfer coefficient (W/m²K), T_s the surface temperature and T_surr the temperature of the surroundings.

### The big picture
Stand next to a cold window in winter and you feel cold even if the air is 21 °C: your body radiates to the cold glass. Sit in sunshine behind glass and you overheat even with the heating off. Radiation decides:
- **thermal comfort**: occupants exchange radiation with every surface in the room
- **solar gains** through windows and onto roofs (Week 13)
- **heat loss** from the envelope, through the surface coefficients in every U-value.
Architects control it with material and colour choices (white roofs, low-e glazing, polished foils in cavities), orientation and shading.

**Lecture timetable:** the lecture shows the term's plan. Radiation runs over two lectures, "Fundamentals of radiation" (this one) and "Solar radiation" (Week 13). Buildings and occupants and internal heat gains follow in the same afternoon.

---

### 1. How energy flows in and out of a building (recap)
- **Conduction:** heat through solid structures, called **transmission** in building physics (Week 8).
- **Convection:** the collective movement of groups of molecules in a fluid such as air (Week 9).
- **Radiation:** heat carried by electromagnetic waves. **Short-wave solar radiation**, particularly through windows, is a key heat transfer path in buildings.

Building physics and energy studies the flows of energy, natural and artificial, within and through buildings: air movement, thermal performance, ambient energy, biology and more.

### 2. What radiation is
- **Every** body above absolute zero (T = 0 K) emits its internal energy as radiation.
- There are two descriptions:
  - **James Clerk Maxwell (1831–1879):** radiation as electromagnetic **waves**.
  - **Max Planck (1858–1947):** radiation as particles, **photons** (quanta).
- In the wave picture, a body at T emits at **all wavelengths from 0 to ∞** (but not equally). Wavelength and frequency are related by **λ = c/ν**, where c is the speed of light in the medium.
- **Spectrum (slide 10):** γ-rays and x-rays (high-energy physicists), UV, visible (400–700 nm), infrared, then microwaves and radio (electrical engineers). The **thermal radiation** band, roughly 0.1–100 μm, covers UV, visible and IR.

**Fundamental thought experiment (slides 11–12).** A hot solid (T_s > T_sur) sits in a vacuum inside cooler surroundings. What happens?
- With no air there is no conduction or convection, but it **still cools**, by emitting thermal radiation.
- It also **absorbs** radiation from the surroundings. Because T_s > T_sur, the **net** flow q_rad,net is outward.
- It keeps cooling until **thermal equilibrium**, T_s = T_sur, when emission equals absorption.

**Volume vs surface phenomenon (slide 13).**
- Strictly, radiation is **volumetric**: all solids, liquids and gases emit, absorb or transmit to varying degrees. Example: greenhouse gases absorb and re-emit the Earth's longwave radiation, which is the greenhouse effect.
- In most **solids and liquids**, radiation from interior molecules never reaches the surface because neighbouring molecules absorb it. So we treat radiation as a **surface phenomenon**. For buildings, what matters is the **surface properties** of materials.

**Radiation in the built environment (slide 15)**
- **Emitted radiation:** between internal surfaces and occupants, and between internal surfaces and each other.
- **Incident radiation:** from the Sun and the external environment, arriving on the envelope.
- Both affect **energy efficiency and thermal comfort**.

---

### 3. The blackbody: the reference surface (slides 16–17)
Different bodies at the same temperature emit different amounts of radiation, depending on the material and the surface finish. To compare real surfaces we need an ideal reference: the **blackbody**.
- A **perfect emitter and absorber**.
- At a given T and λ, it emits **more** than any real body.
- It **absorbs all incident radiation** at every wavelength and direction (it reflects nothing, hence "black").
- It is a **diffuse emitter**: it emits uniformly in all directions.
(The slide photo shows a "blackbody" calibration source for thermal cameras.)

### 4. Planck's law: the spectrum (slide 21)
E_b(λ, T) = C₁ / (λ⁵[e^{C₂/(λT)} − 1])   [W/m² per unit wavelength]
- First radiation constant: C₁ = 2πhc₀² = **3.742×10⁻¹⁶ W·m²**
- Second radiation constant: C₂ = hc₀/k = **0.014388 m·K**
- Planck constant: h = 6.6256×10⁻³⁴ J·s
- Boltzmann constant: k = 1.3805×10⁻²³ J/K
- Speed of light in vacuum: c₀ = 2.998×10⁸ m/s
(Check: 2πhc₀² = 3.742×10⁻¹⁶ and hc₀/k = 0.014389 with these constants ✓.)

> **How to read it:** at short λ the exponential in the denominator is huge, so E_b → 0. At long λ the λ⁵ factor grows and E_b → 0 again. So each temperature gives a **hump** with a peak. A higher T raises the whole curve and moves the peak to shorter λ (slides 22–24: curves from 50 K up to 5800 K, on log axes).

### 5. Wien's displacement law: where the peak is (slides 22–24)
Setting dE_b(λ, T)/dλ = 0 (the maximum, 🟢 A-level calculus) leads to
  **λ_max T = b**, so **λ_max = b/T**, with Wien's constant **b ≈ 2.897×10⁻³ m·K**.
- λ_max is the wavelength of maximum emission (m) and T the absolute temperature (K).
- **Worked example (slide 24): the Sun.** Surface temperature about 5772 K, so λ_max = 2.897×10⁻³ ÷ 5772 = 5.02×10⁻⁷ m = **0.502 μm**, in the middle of the visible band (green-blue). Our eyes evolved to see where the Sun is brightest.
- *More examples (mine, same formula):* a room surface at 300 K peaks at 9.66 μm, a radiator at 340 K at 8.52 μm, and the Earth at 288 K at 10.1 μm. All are infrared.

> **Why "displacement"?** As T rises, the peak is displaced to shorter wavelengths. Heated steel glows dull red, then orange, then yellow-white.

### 6. Stefan–Boltzmann law: the total (slide 25)
Total (hemispherical) emissive power is the area under the Planck curve:
  E_b = ∫₀^∞ E_b(λ, T) dλ = ∫₀^∞ C₁/(λ⁵[e^{C₂/(λT)} − 1]) dλ, which gives **E_b = σT⁴**.
- E_b is the total energy radiated per unit area (W/m²).
- σ = **5.67×10⁻⁸ W/(m²K⁴)**.
- T is the absolute temperature (K).
- *Check (mine):* integrating Planck numerically at 300 K gives 459.3 W/m², and σ·300⁴ = 459.3 W/m² ✓.
- *Feel for the numbers:* a blackbody at 300 K emits about 459 W/m², at 340 K about 758 W/m², and at the Sun's 5772 K about 6.3×10⁷ W/m².

> ⚠️ **Common mistake: using °C in T⁴.** 20⁴ = 160,000, but 293.15⁴ ≈ 7.4×10⁹. Using Celsius gives nonsense. Convert to kelvin **before** raising to the fourth power. (A temperature **difference** is the same in °C and K, which is why h_r(T_s − T_surr) can use either.)

### 7. Shortwave vs longwave (slides 26–28)
Classify each source: shortwave, longwave or both.
| Source | Temperature | Peak λ (Wien) | Type |
|---|---|---|---|
| Sun | about 5800 K | about 0.5 μm (visible) | **Shortwave** |
| Radiator at 65 °C | about 340 K | about 8.5 μm | **Longwave** |
| Our skin at 31 °C | about 300 K | about 9.7 μm | **Longwave** |
| Earth at 15 °C | about 288 K | about 10 μm | **Longwave** |
The slides circle the peaks: shortwave about 0.5 μm on a log scale, longwave about 10 μm on a linear scale. The two families barely overlap, which is why **glass** can let sunlight in and still block room-temperature infrared (Week 13).

---

### 8. Emissivity (slides 29–37)
**Definition:** how efficiently a surface emits compared with a blackbody at the same temperature. **0 ≤ ε ≤ 1.** Close to 1 means an efficient emitter, close to 0 a poor one.
**Real (non-black) surface:** **E = εσT⁴** (total hemispherical emissivity).
- **Spectral and directional effects:** a real surface's emission varies with wavelength (spectral distribution) and direction (directional distribution). The magnitude and distribution depend on the surface's nature and temperature.
- **Grey body (slide 33):** spectral emissivity values are very uncertain, so surfaces are often assumed **grey**: ε is constant across the spectrum, ε = ε_λ. The slide's figure shows a grey body with ε ≈ 0.5 as a scaled-down blackbody curve.
  - No real body is grey, but many are approximately: copper, aluminium oxide and certain paints at normal temperatures.
  - The Sun, seen from Earth, behaves roughly like a grey body with ε ≈ 0.6. The dips in its spectrum come from atmospheric gases absorbing at specific wavelengths.

**Typical emissivities (slides 35–36; Çengel and Ghajar)**
| Surface | ε | Surface | ε |
|---|---|---|---|
| Aluminium, polished | 0.04–0.06 | Brick, red rough | 0.93 |
| Aluminium foil | 0.07 | Concrete, rough | 0.94 |
| Aluminium, heavily oxidised | 0.20–0.33 | Glass, polished | 0.87–0.92 |
| Copper, highly polished | 0.03 | Plaster, rough | 0.89 |
| Steel, polished | 0.07–0.10 | Paint, white | 0.89–0.97 |
| Steel, oxidised | 0.80 | Paint, black gloss | 0.90 |
| Stainless, polished | 0.07–0.17 | Water | 0.98 |
| Asphalt | 0.88 | Snow | 0.82 |
| Marble, polished or white | 0.89–0.92 | Granite | 0.44 |
| Gypsum | 0.80–0.90 | Soil | 0.94 |
The slides also list: aluminium roofing 0.24; copper slightly polished 0.12–0.15 and black oxidised 0.76; silica brick 0.80–0.85; fireclay 0.75; ordinary refractory 0.59; white refractory 0.29; limestone 0.92; smooth marble 0.56; lime mortar 0.90; various oil paints 0.92–0.96; smooth glass 0.91; sand 0.75; gravel 0.33.
**Pattern (slide 34):**
- **Polished metals are very low.** Free electrons reflect infrared.
- **Oxidised metals are higher.**
- **Non-metals** (oxides, ceramics, glass, minerals, vegetation, water, skin, most paints) are high, about 0.8–0.98.
- **White paint is as high as black paint in the IR (≈0.9)**, even though they look completely different.

> **Demonstration (slide 37):** a thermal camera "sees" emitted IR. A polished metal surface at the same temperature as a painted one looks **cold** on the camera, because it emits less (low ε) and reflects the surroundings instead. Always set ε on an IR camera, or readings of shiny surfaces are wrong (this matters for in-situ U-value surveys, CW1 and BS ISO 9869).

### 9. Absorptivity, reflectivity, transmissivity (slides 38–42)
When radiation G hits a medium:
- **Absorption (αG):** it interacts with the medium and **raises its internal energy** (the medium heats up).
- **Reflection (ρG):** it is redirected away from the surface, with **no effect** on the medium.
- **Transmission (τG):** it passes **through** the medium.
Definitions: α = absorbed part / total incident, ρ = reflected part / total incident, τ = transmitted part / total incident.
**Energy balance:** absorbed + reflected + transmitted = incident, so
- semi-transparent (glass, water, polymer sheet): **α + ρ + τ = 1**
- opaque (walls, roofs): τ = 0, so **α + ρ = 1**.
α, ρ and τ are functions of wavelength, temperature, incoming direction and outgoing direction (except absorption).

**Diffuse vs specular reflection (slide 43)**
- **Diffuse:** the reflected intensity is the same in every direction, whatever the incident direction. Rough surfaces approximate this.
- **Specular:** mirror-like, with reflection angle θ₂ = incidence angle θ₁. Polished surfaces approximate this.
- No surface is perfectly either. **Assuming diffuse is reasonable for most engineering applications.**

### 10. Perception of colour (slides 44–47)
- Unless a surface is very hot (T_s > 1000 K), its **colour is not due to emission**. At room temperature, emission is in the IR, which the eye can't see.
- Colour comes from **selective reflection and absorption** of the **visible** part of light from the Sun or a lamp.
  - **Red shirt:** its pigment preferentially absorbs the blue, green and yellow components, so red is what is reflected.
  - **Green leaf:** chlorophyll absorbs strongly in blue and red and preferentially reflects green.
- In the visible, **"black" absorbs all** incident light and **"white" reflects all** of it.
- **Outside the visible spectrum, colour tells you nothing.** Much incident radiation may be IR. **Snow** is highly reflective in the visible but **strongly absorbs IR**. "Be careful how you interpret visual effects."

### 11. Why α is harder than ε (slide 48)
- **Total emissivity ε** depends only on the surface's own physical properties and **its own temperature**.
- **Total absorptivity α** also depends on the **source**. A surface absorbs some wavelengths better than others, so α depends on the wavelength mix of the incoming radiation, which depends on the **temperature and properties of the emitting body**.
- So **α depends on the properties and temperatures of all the bodies involved.** A roof's α for sunlight (from 5800 K) differs from its α for radiation from the sky or nearby walls (about 280 K).

### 12. Kirchhoff's law (slides 49–51)
A body in thermodynamic equilibrium emits as much as it absorbs in each direction and at each wavelength:
- ε_λ(T, θ, φ) = α_λ(T, θ, φ) in general
- ε_λ(T) = α_λ(T) for a **diffuse** body, with no angle dependence
- ε(T) = α(T) for a **grey** body.
"Most widely used = often dangerous." **Examples:**
- **Black-painted warm roof in the sun:** ε ≈ α ≈ 0.90. The grey form ε = α **works**.
- **White-painted roof in the sun:** ε ≈ 0.90 in the IR, but sunlight arrives in **visible** wavelengths, where white reflects 80–90%. So α_solar ≈ 0.1–0.2. The grey form **fails**, and only the spectral form ε_λ = α_λ holds. This is why **white "cool roofs"** stay cool: they absorb little sunlight but still emit heat well.
- **Selective surfaces:** solar collector absorber panels have **α_6000 > ε_300**. They absorb strongly at solar wavelengths (about 6000 K source) but emit weakly at their own temperature (about 300 K), so they trap heat. Low-e glazing coatings are the reverse trick (Week 13).

---

### 13. Net radiative heat exchange (slides 52–56)
**When does it matter in buildings?** Between the Sun and the envelope, the envelope and the sky, internal surfaces and occupants (comfort), across cavities, and to cold windows. Consequences: heat gains and losses, surface temperatures, comfort, and condensation risk.

**General problem (slide 54).** The net exchange from hot surface 1 (T₁) to cooler surface 2 depends on:
- T₁ and T₂
- the areas of 1 and 2
- their **shape, orientation and spacing** (view factors, later years)
- the **radiative properties** of the surfaces
- **additional surfaces** that may reflect radiation from 1 to 2
- the **medium** between them (negligible for air).
Q_net = Q₁→₂ − Q₂→₁.

**The building case: a small surface enclosed by large surroundings (slide 55).** A surface of emissivity ε, area A and temperature T_s, completely enclosed by a much larger surface at T_surr, with a non-participating gas such as air in between:
  **Q_net = εσA(T_s⁴ − T_surr⁴)**   [W]
> **Why only one ε?** The surroundings are so large that almost none of the radiation they reflect finds its way back to the small surface. Statistically, they behave like a blackbody cavity. So only the small surface's emissivity matters.

*Worked example (mine):* a person (skin 31 °C, ε = 0.95, radiating area 1.8 m²) in a room whose surfaces are at 20 °C loses Q_net = 0.95 × 5.67×10⁻⁸ × 1.8 × (304.15⁴ − 293.15⁴) ≈ **114 W**. That is a large share of a resting metabolic rate of about 100–120 W, which is why cold walls and windows feel uncomfortable.

### 14. Radiation balance for opaque solids and the radiative heat transfer coefficient (slides 56–59)
Like Fourier's law (Week 8), make the flux proportional to a temperature difference:
  **q̇_rad = h_r (T_s1 − T_surr)**   [W/m²]
and compare with the net radiative flux from the energy balance:
  **q̇_rad = E − αG = εσT_s1⁴ − εσT_surr⁴**   [W/m²]
(emission E minus the absorbed part of the incident radiation αG, taking α = ε for grey longwave exchange). Equating them:
  **h_r = εσ(T_s1⁴ − T_surr⁴)/(T_s1 − T_surr)**.

**Approximate treatment used in building calculations (slide 56):**
- **External surface:** T_surr ≈ **external air temperature** (an overcast sky). Solar radiation, radiation to the night sky and nearby surfaces are **neglected** here. Solar is added back through the sol-air temperature in Week 13.
- **Internal surface:** T_surr ≈ the **operative temperature** (roughly the average of air and mean radiant temperature).

**Exercise (slides 57–59), official solution.** Calculate h_r,e and h_r,i, given T_surr,e ≈ T_e = 7.8 °C, T_surr,i ≈ T_operative,i = 23 °C, T_se = 10 °C, T_si = 20 °C, ε = 0.9 and σ = 5.67×10⁻⁸ W/(m²K⁴).
- **Exterior:** h_r,e = 0.9 × 5.67×10⁻⁸ × [(10 + 273.15)⁴ − (7.8 + 273.15)⁴] / (10 − 7.8) = **4.58 W/m²K**.
- **Interior:** h_r,i = 0.9 × 5.67×10⁻⁸ × [(20 + 273.15)⁴ − (23 + 273.15)⁴] / (20 − 23) = **5.22 W/m²K**.
- Unit check (slide 58): (W/m²K⁴ × K⁴)/K = W/m²K ✓. The top is in K⁴ (kelvin **required**). The bottom is a temperature difference (the same in K or °C).
- Note the interior case: the surface (20 °C) is **colder** than its surroundings (23 °C). Top and bottom are both negative, so h_r is still positive. Heat flows *to* the surface.
(Checked in Python: 4.580 and 5.222.)

> **Why it works: the linearised h_r.** Factor the difference of fourth powers: T₁⁴ − T₂⁴ = (T₁ − T₂)(T₁ + T₂)(T₁² + T₂²). So h_r = εσ(T₁ + T₂)(T₁² + T₂²) ≈ **4εσT_m³**, where T_m is the mean absolute temperature. At T_m ≈ 282 K this gives 4.58 W/m²K, and at 295 K it gives 5.22 W/m²K, which matches the exact values. h_r is only weakly dependent on temperature near room temperature. That is why design guides can tabulate fixed surface resistances.

> **Connection to U-values (🔁 Week 8):** the surface resistances combine convection and radiation: R_s = 1/(h_c + h_r). Externally h_e = h_c,e + h_r,e (Week 13 uses h_e = 25 W/m²K, dominated by wind-driven convection). Internally, h_r ≈ 5 W/m²K is comparable to h_c, so radiation is about half of the surface heat transfer indoors.

### 15. Group activity: radiation and design (slides 60–61)
**How can understanding radiation reduce heating and cooling loads?**
- **Cold climates (reduce heating):**
  - Passive solar design: south glazing (northern hemisphere) and thermal mass to absorb and store sunlight.
  - Low-e coatings to stop longwave loss from the room.
  - Reflective foils facing cavities (low ε means less radiation across the gap).
  - Dark absorbing surfaces on Trombe walls.
- **Hot climates (reduce cooling):**
  - **Cool roofs**: white or reflective, with low α_solar and high ε, so they reflect sunlight and still radiate heat away.
  - Solar-control glazing (low g-value) and external shading.
  - Radiant cooling panels.
  - Night-sky radiative cooling.
  - Light-coloured façades in Mediterranean towns.
- Lecture examples: passive solar design; insulation and heat management; advanced glazing for windows; radiant heating and cooling systems for better thermal comfort.

### 16. Lecture summary (slide 62)
- Radiation heat transfer happens through electromagnetic waves across a wide range of wavelengths.
- All solids, liquids and gases emit, absorb or transmit radiation to varying degrees.
- The parameters that matter are emissivity, absorptivity, reflectivity and transmissivity.
- A surface's "colour" may not indicate its overall capacity as an absorber or reflector.
- Applying this understanding to design and material choice can reduce heating and cooling loads.

### Connections
- **Week 13:** solar (shortwave) gains on opaque surfaces use α_solar in the sol-air temperature, and windows use the g-value.
- **Week 14:** design heating and cooling loads use these surface coefficients and solar gains.
- **BARC0006 Materials:** the metals' surface finishes explain their emissivities (galvanised vs oxidised steel; aluminium cladding).
- **Coding (Python), computing h_r exactly and in linearised form:**
  ```python
  sigma, eps = 5.67e-8, 0.9                 # Stefan–Boltzmann constant, emissivity
  def h_r(Ts, Tsurr):                        # temperatures given in °C
      T1, T2 = Ts + 273.15, Tsurr + 273.15   # convert to kelvin BEFORE the 4th power
      return eps*sigma*(T1**4 - T2**4)/(Ts - Tsurr)  # the denominator is a difference, so °C is fine
  print(h_r(10, 7.8), h_r(20, 23))           # 4.58, 5.22 W/m²K
  Tm = (10 + 7.8)/2 + 273.15
  print(4*eps*sigma*Tm**3)                   # linearised ≈ 4.58
  ```
  1. Set the constants.
  2. The function converts to kelvin for the fourth powers but keeps the difference in °C, mirroring the slide's units.
  3. The last lines confirm that the linear approximation matches the exact value.

## Flashcards
- Three heat transfer modes in buildings :: Conduction (transmission through solids), convection (fluid movement) and radiation (electromagnetic waves).
- Which bodies emit thermal radiation? :: All matter above 0 K.
- Does radiation need a medium? :: No: it works in a vacuum, unlike conduction and convection.
- Two theories of radiation :: Maxwell: electromagnetic waves. Planck: photons (quanta).
- Wavelength–frequency relation :: λ = c/ν (c = speed of light in the medium).
- Thermal radiation band :: About 0.1–100 μm: UV, visible and IR.
- Why treat radiation as a surface phenomenon in solids :: Radiation from interior molecules is absorbed by neighbouring molecules before reaching the surface.
- Blackbody :: An ideal perfect emitter and absorber: it absorbs all incident radiation, emits the maximum possible at each T and λ, and emits diffusely.
- Planck's law :: E_b(λ, T) = C₁/(λ⁵[e^{C₂/(λT)} − 1]), with C₁ = 3.742×10⁻¹⁶ W·m² and C₂ = 0.014388 m·K.
- Wien's displacement law :: λ_max = b/T, with b = 2.897×10⁻³ m·K.
- Peak wavelength of the Sun (5772 K) :: 0.502 μm (visible).
- Peak wavelength at 300 K :: About 9.7 μm (longwave IR).
- Stefan–Boltzmann law :: E_b = σT⁴, with σ = 5.67×10⁻⁸ W/m²K⁴ and T in kelvin.
- Blackbody emission at 300 K :: About 459 W/m².
- Shortwave vs longwave :: Shortwave comes from the Sun (about 5800 K, peak about 0.5 μm). Longwave comes from ambient bodies (250–350 K, peak about 10 μm).
- Emissivity ε :: The ratio of a surface's emission to a blackbody's at the same T; 0 ≤ ε ≤ 1; E = εσT⁴.
- Grey body :: Emissivity constant across all wavelengths (ε = ε_λ). An approximation: no real body is exactly grey.
- Polished aluminium vs white paint emissivity :: About 0.05 vs about 0.9: metals are low, non-metals and paints high.
- α, ρ, τ definitions :: The absorbed, reflected and transmitted fractions of the incident radiation G.
- Energy balance for incident radiation :: Semi-transparent: α + ρ + τ = 1. Opaque: α + ρ = 1.
- Diffuse vs specular reflection :: Diffuse: the same intensity in all directions (rough surfaces). Specular: mirror, θ₁ = θ₂ (polished surfaces).
- What causes colour at room temperature :: Selective reflection and absorption of visible light, not emission.
- Snow and radiation :: White (reflective) in the visible but strongly absorbing in the IR.
- Why α is harder to predict than ε :: α depends on the spectrum of the source (its temperature and properties), not just on the surface.
- Kirchhoff's law :: ε_λ = α_λ at each wavelength (and direction); ε = α in total only for grey bodies.
- White roof and Kirchhoff :: ε ≈ 0.9 (IR) but α_solar ≈ 0.1–0.2, so the grey form ε = α fails.
- Selective surface (solar collector) :: α_6000 > ε_300: absorbs sunlight well and emits little at its own temperature.
- Small surface in large enclosure :: Q_net = εσA(T_s⁴ − T_surr⁴).
- Radiative heat transfer coefficient :: h_r = εσ(T_s⁴ − T_surr⁴)/(T_s − T_surr) ≈ 4εσT_m³.
- External T_surr approximation :: The external air temperature (overcast sky). Solar, night sky and nearby surfaces are neglected.
- Internal T_surr approximation :: The operative temperature.
- Lecture exercise results :: h_r,e = 4.58 W/m²K (10 °C surface, 7.8 °C surroundings); h_r,i = 5.22 W/m²K (20 °C surface, 23 °C surroundings).
- Must T be in kelvin? :: Yes, in any T⁴ term. A temperature difference can be in °C or K.

## Questions
- Use Wien's law to find the peak wavelengths of the Sun (5772 K) and a radiator (65 °C), and classify each as shortwave or longwave. :: Sun: 2.897×10⁻³/5772 = 5.02×10⁻⁷ m = 0.502 μm, shortwave (visible). Radiator: T = 338 K, so λ_max ≈ 8.6 μm, longwave IR.
- Explain why a white-painted roof stays cooler in sunshine than a black one, even though both have ε ≈ 0.9. :: Sunlight is mostly visible and near-IR. White paint reflects 80–90% of it (α_solar ≈ 0.1–0.2), while black absorbs about 90%. Both emit IR equally well (ε ≈ 0.9). Kirchhoff holds per wavelength (ε_λ = α_λ), not in total, because the source spectrum differs.
- (Lecture exercise) Calculate h_r,e and h_r,i for ε = 0.9, T_se = 10 °C, T_e = 7.8 °C, T_si = 20 °C and T_op,i = 23 °C. :: h_r,e = 0.9·5.67×10⁻⁸·(283.15⁴ − 280.95⁴)/(10 − 7.8) = 4.58 W/m²K. h_r,i = 0.9·5.67×10⁻⁸·(293.15⁴ − 296.15⁴)/(20 − 23) = 5.22 W/m²K.
- Show that h_r ≈ 4εσT_m³ for small temperature differences, and check it against the exercise. :: T₁⁴ − T₂⁴ = (T₁ − T₂)(T₁ + T₂)(T₁² + T₂²) ≈ (T₁ − T₂)·4T_m³. T_m = 282.05 K gives 4·0.9·5.67×10⁻⁸·282.05³ = 4.58 W/m²K ✓.
- A person (skin 31 °C, ε = 0.95, area 1.8 m²) sits in a room whose surfaces are at 20 °C. Estimate the net radiative loss and comment. :: Q = 0.95·5.67×10⁻⁸·1.8·(304.15⁴ − 293.15⁴) ≈ 114 W, comparable to resting metabolic heat. So cold surfaces strongly affect comfort, which is why radiant temperature matters as much as air temperature.
- Why does a polished metal surface appear cold on a thermal camera even at the same temperature as a painted surface next to it? :: Its emissivity is low (≈0.05), so it emits far less IR, and it mostly reflects the surroundings. The camera assumes a high ε and reads a low temperature.
- What determines total absorptivity, and why is it source-dependent while emissivity is not? :: ε depends only on the surface and its own T. α weights the spectral absorptivity by the incoming spectrum, which is set by the source's temperature and properties.

## Quiz
- Wien's law gives the peak wavelength as… | *λ_max = b/T | λ_max = bT | λ_max = σT⁴ | λ_max = c/ν :: λ_max T = 2.897×10⁻³ m·K, so the peak moves to shorter λ as T rises.
- The Sun's emission peaks at about… | *0.5 μm | 10 μm | 100 μm | 0.05 μm :: 2.897×10⁻³/5772 ≈ 5.02×10⁻⁷ m, in the visible.
- Blackbody emission at 300 K is about… | *459 W/m² | 46 W/m² | 1373 W/m² | 5.67 W/m² :: σT⁴ = 5.67×10⁻⁸ × 300⁴ ≈ 459 W/m².
- For an opaque surface… | *α + ρ = 1 | α + ρ + τ = 1 with τ > 0 | α = ρ | ε + α = 1 :: There is no transmission, so absorbed + reflected = incident.
- Which surface has the lowest emissivity? | *Polished aluminium | White paint | Red brick | Water :: Polished metals are about 0.04–0.06; non-metals are about 0.9.
- A white roof in sunshine shows that… | *ε = α can fail when the source spectrum differs | Kirchhoff's law is wrong | white surfaces have low ε | α depends only on the surface :: α_solar ≈ 0.1–0.2 but ε_IR ≈ 0.9; only ε_λ = α_λ holds.
- Colour at room temperature is due to… | *selective reflection and absorption of visible light | emission | transmission of IR | temperature :: Emission at room temperature is IR and invisible.
- Q_net between a small surface and large surroundings is… | *εσA(T_s⁴ − T_surr⁴) | σA(T_s − T_surr)⁴ | εσA(T_s − T_surr) | hA(T_s⁴ − T_surr⁴) :: Only the small surface's ε matters for an enclosure.
- At the external surface, the course approximates T_surr by… | *the external air temperature | the sky temperature | the sol-air temperature | the operative temperature :: This is the overcast-sky assumption; solar radiation is handled separately.
- h_r,e in the lecture exercise is… | *4.58 W/m²K | 5.22 W/m²K | 25 W/m²K | 0.9 W/m²K :: 0.9σ(283.15⁴ − 280.95⁴)/2.2 = 4.58.
- A selective solar collector surface has… | *high α for sunlight, low ε at its own temperature | low α, high ε | α = ε | τ = 1 :: α_6000 > ε_300 traps heat.
