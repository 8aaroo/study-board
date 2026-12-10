---
id: BARC0001-week-13
course: BARC0001
week: Week 13
title: Buildings and solar radiation: sun angles, incidence on surfaces, direct/diffuse/global irradiance, sol-air temperature, windows (g-value, U-value) and shading
lecturer: Jalal Ahmed
sources: BARC0001_Buildings and Solar Radiation 2026.pdf; BARC0001_2021_Building and Solar Radiation_Tutorial.pdf; BARC0001_Tutorial_SolarRadiation.pdf
related: BARC0001_radiation fundamentals 2026 v2.pdf; BARC0001_Heating and Cooling Design Loads 2026.pdf
---
## Summary
- Solar radiation enters the building energy balance Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS in two ways: through windows (Q_sol) and by heating opaque walls and roofs (Q_trans, through the sol-air temperature). It drives **cooling** design loads.
- **Four steps:** Find the Sun's position: altitude, zenith θ_s and azimuth φ_s; Find the incidence angle θ_i on each surface: cos θ_i = sin θ_s sin θ_p cos(φ_s − φ_p) + cos θ_s cos θ_p; Find the irradiance: direct I_dir = I₀[a₀ + a₁exp(−k/cos θ_s)] (Hottel clear-sky model); diffuse I_dif = (0.271I₀ − 0.2939I_dir)cos θ_s; global I = I_dir cos θ_i + I_dif(1 + cos θ_p)/2; Find the sol-air temperature: T_eo = T_air + αI/h_e.
- **Windows:** glass transmits visible light but is nearly opaque to UV and longwave IR ("when solar radiation enters, it cannot leave"). Solar gain is q̇_solar = g·I, with g the total solar energy transmittance. Heat loss uses the U-value. Low-e coatings cut ε from about 0.9 to below 0.2.
- **Tutorial (London, 21 Aug, 3 pm), official answers:** Sun angles: φ_s = 41° from south, θ_s = 46°; Direct and diffuse irradiance: I_dir = 753 W/m², I_dif = 105 W/m²; Global irradiance: west wall 408, south wall 461 and flat roof 628 W/m²; Sol-air temperature, white surfaces (α = 0.2): 23.3, 23.7 and 25.0 °C; Window solar gains: q̇_solar = 73–323 W/m² for g = 0.18–0.7.
- **Shading:** internal (blinds, rollers) and external (shades, reveals, vertical fins, overhangs, brise soleil).

## Key ideas
- Irradiance I is power per area (W/m²); irradiation H is energy per area (J/m²), because it includes time.
- The solar constant I₀ = 1373 W/m² is the irradiance at the top of the atmosphere, at the mean Sun–Earth distance (±3.3% over the year).
- What reaches the ground depends on Sun–Earth distance (a little), path length through the atmosphere (the angle), particles and pollution, and clouds. The calculations assume clear skies with good visibility.
- Zenith θ_s is the angle from the vertical. Altitude = 90° − θ_s. Azimuth φ_s is measured from south (or north): **use one convention for both the Sun and the surfaces**.
- Direct radiation is a vector (parallel rays); diffuse is a scalar from the whole sky dome; ground-reflected radiation is ignored in the course calculations.
- A surface tilted by θ_p sees the fraction (1 + cos θ_p)/2 of the sky's diffuse radiation: 1 for a roof, ½ for a wall.
- Sol-air temperature is the outdoor air temperature that would give the same heat flow as the real air temperature plus sunshine. It varies through the day and with orientation.
- g-value: a low g suits hot sunny climates (cut overheating); a higher g lets in winter solar gain in cold climates.
- The U-value covers the glass centre-pane, the frame and the spacer. Inert gas fills (argon, krypton) and low-e coatings lower it.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths: trigonometry in 3-D (sin, cos of angles), bearings, exponential functions.
> - 🔵 Further Maths: the dot product. cos θ_i is the dot product of the unit sun vector and the surface normal (derived below).
> - 🟢 GCSE/A-level Geography and Physics: Earth's tilt (23.5°), seasons, latitude and longitude.
> - 🔁 Week 12 (radiation): shortwave vs longwave, α + ρ + τ = 1, Kirchhoff (a white surface has low α_solar but high ε), h_r.
> - 🔁 Week 8 (conduction): U-values, q = UΔT. Week 9: convective coefficients h_c.
> - 🔁 Week 7: the heat balance model.
> - 🟠 New at university: solar geometry (zenith, azimuth, incidence on tilted surfaces); the Hottel and Liu–Jordan clear-sky models; sol-air temperature; g-value vs U-value vs light transmittance; reading CIBSE Guide A and manufacturer glazing data.

> **Notation (copy it exactly)**
> - θ_s: solar **zenith** angle. φ_s: solar **azimuth**.
> - θ_p: **tilt** of the surface (plane) from horizontal (0° roof, 90° wall). φ_p: **azimuth of the surface** (the direction its outward normal faces).
> - θ_i: **incidence angle** between the Sun's rays and the surface normal.
> - I₀: solar constant. I_dir: direct normal irradiance (the magnitude ‖I_dir‖). I_dif: diffuse horizontal irradiance. I: global irradiance on the surface.
> - α: solar absorptivity. h_e: external surface coefficient. T_eo: sol-air (equivalent outdoor) temperature. g: total solar energy transmittance.
> - Units: W/m² for irradiance; W/(m²K) for h and U; °C or K for temperatures.

### The big picture
On a clear summer afternoon a London roof can receive about 600 W/m², and a large west-facing glazed façade can admit hundreds of watts per square metre straight into the room. That is why fully glazed offices overheat and need cooling even in the UK. The same sunshine is free heating in winter. This lecture turns the Sun's position into numbers (W/m² on each surface, and an equivalent outdoor temperature) that feed the design loads in Week 14 and your coursework.

---

### 1. Recap and definitions (slides 3–6)
- Radiation is heat transfer by electromagnetic waves. It works in a vacuum and is treated as a surface phenomenon in solids. All bodies above 0 K emit, and emission depends on temperature and emissivity.
- **Irradiance, I:** radiative **power** per area, in W/m². For example, at noon on a sunny day, the irradiance on a flat roof might be **1000 W/m²**.
- **Irradiation, H:** radiative **energy** per area, in J/m². It "considers time": H = ∫I dt.
- **Energy balance (slide 6):** Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS.
  - Solar radiation contributes to the **cooling load** and is used in **cooling design load** calculations.
  - It is usually associated with windows (Q_sol), but it also **raises the surface temperatures of walls and roofs**.
  - The **sol-air temperature** combines outdoor air temperature and solar gain into one temperature, making transmission (Q_trans) through the envelope easy to analyse.

### 2. Steps to the sol-air temperature (slide 8)
1. **The Sun's position** at a given time: solar altitude and azimuth.
2. **The incidence angle** on the building surface, using its orientation (azimuth) and tilt (inclination).
3. **Solar irradiance on the surface:** direct, diffuse, and their sum, the global irradiance (W/m²).
4. **The sol-air temperature**, from the global irradiance, the outdoor air temperature and the surface's absorptivity.

### 3. Solar radiation from the Sun to the building (slides 9–12)
- **At the source:** the Sun is **not a perfect blackbody** (its layers have different temperatures, and atoms in its atmosphere absorb specific wavelengths). Its emissive power is the sum over the spectrum. The Sun (about 5800 K) is **shortwave**. Bodies at ambient temperature (below 800 K) exchange **longwave**. Thermal radiation spans 0.1–100 μm.
- **Oblique rays:** when the Sun is low (winter, sunset), its rays hit at an oblique angle, so the same beam is spread over a bigger area (lower W/m²) and travels a longer path through the atmosphere.
- **What reaches the Earth's surface** depends on:
  - the Sun–Earth distance (minor: it sets the solar constant at the top of the atmosphere)
  - the **path length in the atmosphere**, set by the angle
  - **particles** (pollutants)
  - **clouds**.
  The calculations assume **clear sky with good visibility**.
- **Solar constant (slide 12):** I₀ = **1373 W/m²** outside the atmosphere at the mean Sun–Earth distance. It varies by ±3.3% because the orbit is eccentric.
- **Tools for sun angles:** sun path diagrams, www.suncalc.org, and PVLIB (a Python library used for PV sizing). For building surfaces you must also account for each surface's inclination and orientation.

### 4. Sun angles on the Earth's surface (slides 13–22)
**Definitions (slide 14)**
- The **normal** to a surface is the line perpendicular (90°) to it.
- **Zenith angle θ_s:** the angle between the Sun's rays and the **normal to the Earth's surface** (the vertical).
- **Solar altitude = 90° − θ_s:** the angle above the horizon.
- **Azimuth φ_s:** the angle between the projection of the Sun's rays on the ground and **south**. Depending on the convention, it is measured clockwise or anticlockwise.

> ⚠️ **Conventions trap (slides 15–20)**
> - **SunCalc** measures azimuth from **north, clockwise** (a bearing, 0–360°).
> - **Sun path charts** use a **signed** angle from **south**: negative to the east, positive to the west.
> - **Slide example, a SunCalc screenshot for London on 11 Dec, 10:00:** altitude 11.46° and azimuth 153.43° from north, clockwise. From south this is 153 + 180 = 333° clockwise, which equals 360 − 333 = **27° anticlockwise from south**, i.e. 27° east of south. That makes sense for a winter morning, with the Sun in the south-east.
> - Whatever you choose, **use the same convention for the Sun and for every surface** (slides 25–27).

**Lecture example (slides 21–22): London, 21 Sept, 2 pm GMT, from the sun path chart for latitude 50°**
- Solar altitude = **32°**.
- Zenith θ_s = 90 − 32 = **58°**.
- Azimuth φ_s = **35°** (from south; positive means towards the west, since it is afternoon).
- Slide 21 also shows Earth's tilt (±23.5°) at the summer (21 June) and winter (21 Dec) solstices. That explains why the sun-path arcs are high in June and low in December.

**Solar time (slide 22):** sun path charts use **solar time**, where solar noon is when the Sun is highest. You convert from standard (clock) time using longitude (and the equation of time). Tools such as SunCalc do this automatically. London is at about 0° longitude, so GMT ≈ solar time to within a few minutes. In summer, remember BST = GMT + 1.

### 5. Incidence angle on a building surface (slides 23–27)
**Formula:**
  **cos θ_i = sin θ_s sin θ_p cos(φ_s − φ_p) + cos θ_s cos θ_p**

> **Why it works: a dot product (🔵 Further Maths).** Use axes x = south, y = west (or east), z = up.
> - Unit vector towards the Sun: s = (sin θ_s cos φ_s, sin θ_s sin φ_s, cos θ_s).
> - Outward normal of a plane tilted by θ_p and facing φ_p: n = (sin θ_p cos φ_p, sin θ_p sin φ_p, cos θ_p).
> - Then cos θ_i = s·n = sin θ_s sin θ_p (cos φ_s cos φ_p + sin φ_s sin φ_p) + cos θ_s cos θ_p, and the bracket is cos(φ_s − φ_p) by the compound-angle formula.
> - Special cases:
>   - **Horizontal roof** (θ_p = 0): cos θ_i = cos θ_s, so the incidence angle equals the zenith angle.
>   - **Vertical wall** (θ_p = 90°): cos θ_i = sin θ_s cos(φ_s − φ_p).
>   - If cos θ_i < 0, the Sun is **behind** the surface, which then gets no direct radiation.

**Lecture example: the south wall** (θ_s = 58°, θ_p = 90°, φ_s = 35°, φ_p = 0°):
cos θ_i = sin 58 sin 90 cos(35 − 0) + cos 58 cos 90 = 0.848 × 1 × 0.819 + 0 = **0.695**, so θ_i ≈ **46°**. (Mine, from the slide's set-up.)

**Surface azimuths (slides 26–27), measured from south:**
- clockwise convention: S = 0°, W = 90°, N = 180°, E = 270°
- anticlockwise convention: S = 0°, E = 90°, N = 180°, W = 270°.
Match whichever convention the Sun's azimuth uses.

### 6. Direct, diffuse and reflected radiation (slides 31–33)
The atmosphere scatters part of the incoming solar radiation. The radiation reaching a surface splits into three parts:
- **Direct (I_dir):** a **vector**, since the Sun's rays are assumed parallel. It depends on the time of year, location, orientation and inclination.
- **Diffuse (I_dif):** a **scalar** arriving from the whole sky hemisphere. It depends on the time of year, location and the surface's inclination (but not its orientation, in this isotropic model).
- **Reflected (I_r):** from the ground, depending on ground reflectivity. **It is not included in the course calculations.**

**Global irradiance on a surface:**
  **I = I_dir cos θ_i + I_dif (1 + cos θ_p)/2**
- **I_dir cos θ_i** is the component of the direct beam normal to the surface. A beam hitting obliquely spreads over a larger area, the same "cosine effect" as low winter sun.
- **(1 + cos θ_p)/2** is the **fraction of the sky dome the surface sees**: 1 for a horizontal roof (the whole sky) and ½ for a vertical wall (half the sky).
- **On a horizontal surface:** I_glo,hor = I_dir cos θ_s + I_dif.

**"Where do we have direct radiation?" (slide 33):** a south-facing and a north-facing façade of the same brick building in London (51.52° N). In the northern hemisphere, a north façade gets almost no direct sun (only early morning and late evening in summer), so it receives mostly diffuse radiation. Tilts of 90° (walls) and 60° (roof pitch) see different shares of each.

### 7. Clear-sky irradiance model (slides 34–37)
**Direct normal irradiance (Hottel, 1976):**
  I_dir = ‖I_dir‖ = I₀[a₀ + a₁ exp(−k/cos θ_s)]
- Here 1/cos θ_s is roughly the **air mass**, the relative path length through the atmosphere. A lower Sun means a longer path and more attenuation.

**Diffuse irradiance on a horizontal plane, clear sky (Liu and Jordan, 1960):**
  I_dif = (0.271I₀ − 0.2939I_dir) cos θ_s

**Coefficients (Table 6.2)** for 23 km visibility, mid-latitude summer, at altitude A above sea level (km):
- a₀ = r₀[0.4237 − 0.00821(6.0 − A)²], with r₀ = 0.97
- a₁ = r₁[0.5055 + 0.00595(6.5 − A)²], with r₁ = 0.99
- k = r_k[0.2711 + 0.01858(2.5 − A)²], with r_k = 1.02

Correction factors from the full table:
| Climate | r₀ (23 km) | r₀ (5 km) | r₁ | r_k |
|---|---|---|---|---|
| Tropical | 0.95 | 0.92 | 0.98 | 1.02 |
| Mid-latitude summer | 0.97 | 0.96 | 0.99 | 1.02 |
| Subarctic summer | 0.99 | 0.98 | 0.99 | 1.01 |
| Mid-latitude winter | 1.03 | 1.04 | 1.01 | 1.00 |

For 5 km visibility (hazier), the bases are a₀ = r₀[0.2538 − 0.0063(6.0 − A)²], a₁ = r₁[0.7678 + 0.0010(6.5 − A)²] and k = r_k[0.2490 + 0.0810(2.5 − A)²].
For London (A ≈ 0): **a₀ = 0.124, a₁ = 0.749, k = 0.395**.

*Lecture example completed (my numbers, same model):* 21 Sept, 2 pm, θ_s = 58°.
- I_dir = 1373[0.124 + 0.749 e^{−0.395/0.530}] ≈ **659 W/m²**.
- I_dif = (372.1 − 193.7) × 0.530 ≈ **95 W/m²**.
- South wall: I = 659 × 0.695 + 95 × ½ ≈ **505 W/m²**.
- Flat roof: I = 659 × 0.530 + 95 ≈ **444 W/m²**.
- In September afternoon sun, the south **wall** gets more than the roof, because the Sun is fairly low.

### 8. Sol-air temperature: opaque surfaces (slides 40–43)
**Surface heat transfer (from the conduction lecture 🔁):**
- Convective: q̇_c = −h_c(T_s − T_air).
- Radiative: q̇_r = −h_r(T_s − T_surr), with T_surr ≈ the external air temperature (overcast sky).
- Combined: **q̇ = −h_e(T_s − T_air)**, with **h_e = h_c,e + h_r,e** in W/m²K. q̇ is the heat flow rate from the environment to the surface (W/m²).

**Surface coefficients used in the course (CIBSE values), in W/(m²K):**
| | Upwards | Horizontal | Downwards |
|---|---|---|---|
| h_i (internal) | 10 | 7.69 | 5.88 |
| h_e (external) | 25 | 25 | 25 |
"Upwards", "horizontal" and "downwards" refer to the direction of heat flow (a ceiling losing heat upwards, a wall horizontally, a floor downwards).

**Adding the sun:** the surface also absorbs a radiative flux αI, so
  q̇ = −h_e(T_s − T_air) + αI.
Here α is the **solar absorptivity** (which depends on the material, colour, texture and the radiation's wavelength) and I is the **global solar irradiance** on the surface (W/m²). Rewrite it as −h_e[T_s − (T_air + αI/h_e)]. The surface behaves as if the outdoor air were hotter, at the **sol-air temperature**:
  **T_eo = T_air + αI/h_e**   (T_eo = equivalent outdoor temperature)

**Solar absorption coefficients of paints (slide 42 table):**
| Colour | α | Colour | α |
|---|---|---|---|
| Oil white | 0.15–0.24 | Light green | 0.33–0.60 |
| Lime white | 0.15–0.30 | Dark green | 0.78–0.90 |
| Beige | 0.30–0.40 | Grass green | 0.80–0.88 |
| Creamy | 0.28–0.44 | Middle brown | 0.59–0.73 |
| Straw coloured | 0.33–0.45 | Light blue | 0.45–0.69 |
| Chrome yellow | 0.33–0.45 | Turquoise | 0.85–0.90 |
| Gold | 0.41–0.56 | Ultramarine | 0.90–0.93 |
| Light red | 0.45–0.68 | Dark red | 0.73–0.90 |
| Vermilion | 0.80 | Brick red | 0.90 |
The slide circles pairs to show that the darker shade of the same hue roughly doubles α (light vs dark green, blue and red).

**Is the sol-air temperature constant? (slide 43)** **No.** The ASHRAE figure (21 July, 40° N, α/h_e = 0.30 in imperial units, about 0.052 m²K/W in SI) shows sol-air curves for each orientation over a day:
- the **horizontal** roof peaks highest around noon (about 75 °C)
- **E/NE/SE** walls peak in the morning
- **W/SW/NW** walls peak in the late afternoon (about 70 °C)
- **N** only slightly exceeds air temperature
- all curves coincide with air temperature at night.
This is why west façades overheat in the afternoon and why roofs need the most insulation.

**Use in transmission:** q̇_transmission = U·ΔT = U·(T_eo − T_indoor,air).

> ⚠️ **Assumptions and limits**
> - Clear sky; ground reflection ignored.
> - Longwave exchange with the sky is not treated separately (the overcast-sky assumption).
> - Steady state: thermal mass delays the heat flow by hours, which Week 14 and dynamic simulation handle.
> - α is a solar value, **not** ε. A white wall has α ≈ 0.2 but ε ≈ 0.9 (🔁 Kirchhoff, Week 12).

### 9. Windows: translucent elements (slides 44–56)
**Radiation at glazing:** incident I splits into absorbed αI, reflected ρI and transmitted τI, and the warm glass also **emits** longwave radiation.
**Spectral transmissivity of glass (slide 48, curves for 0.038, 0.318 and 0.635 cm thick glass):**
- In the **visible**, transmissivity is high (about 0.8–0.9) and absorptivity small.
- In **UV and IR**, transmissivity approaches 0 and absorptivity about 0.9.
- **"When solar radiation enters, it cannot leave!"** Shortwave sunlight passes through. The room surfaces absorb it and re-emit longwave IR, which glass blocks. This is the **greenhouse effect** in buildings.

**Total solar transmittance, the g-value (slides 49–50):**
  **q̇_solar = g · I**   [W/m²]
- g is the fraction of incident solar radiation **totally** transmitted. It includes:
  - the **primary** direct solar transmittance (shortwave straight through)
  - the **secondary** transmittance: radiation absorbed by the glass and re-emitted or convected inward as longwave.
- Defined in **BS EN 410:2011**.
- **Hot sunny climate:** you want a **low g-value** to limit overheating. In a cold climate, a higher g gives useful winter gains.

**Window characteristics (slide 52)**
- **Thermal:** thermal transmittance (U-value) and solar transmittance (g-value).
- **Visual:** light transmittance.
- **Other:** colour rendering, acoustic performance, safety, cost, embodied carbon.

**Window U-value (slides 53–54)** combines the **centre-pane** glazing U, the **frame**, and the glass–frame interaction (**spacer bars**). Improvements:
- double or triple glazing
- gas fill with lower conductivity (argon, krypton)
- **coatings**.

**Coatings (slide 55):**
- Metal-oxide layers.
- **Low-e** coatings reduce glass emissivity from about **0.9 to below 0.2**, cutting the longwave radiation across the cavity.
- **Reflective/solar-control** glazing reflects solar radiation back out to reduce summer gain, at the cost of winter solar gain.
- **The position (which face) matters.**
- Coating properties are included in the window's U-value.
- Urban-scale issue: highly reflective façades can concentrate glare and heat onto neighbouring streets and buildings.

**CIBSE Guide A U-value tables (slide 57)**, for vertical glazing in normal, sheltered and severe exposure. Examples:
- single glazing about 5.75 W/m²K (normal exposure)
- double glazing (12 mm gap) about 2.8–2.9
- triple about 1.9–2.0
- low-e argon-filled double about 1.5–1.6
- windows with frames (wood or PVC-U) 1.7–3.1 depending on the build-up.

**Manufacturer example (slide 59, Pilkington, 6 mm outer pane):**
| Product | Light transmittance | g-value | U (argon 90%) |
|---|---|---|---|
| 6 mm 70/40 | 70% | 0.42 | 1.1 |
| 6 mm 70/35 | 69% | 0.37 | 1.0 |
| 6 mm 66/33 | 65% | 0.36 | 1.0 |
| 6 mm 60/31 | 59% | 0.31 | 1.0 |
| 6 mm 50/25 | 49% | 0.27 | 1.0 |
| 6 mm 40/22 | 39% | 0.23 | 1.1 |
| 6 mm 30/17 | 30% | 0.18 | 1.1 |
The product name is "light transmittance / g" in %. Good solar-control glass keeps **high light** while cutting **solar heat**: the "selectivity" LT/g ≈ 1.6–1.9. The table also gives reflectance, absorptance, shading coefficient and acoustic R_w (about 31–40 dB).

### 10. Solar gain reduction techniques (slides 61–62)
- **Interior shading:** blinds, rollers. They are cheaper, but the heat is already inside the glass.
- **Exterior shading:** shades, **reveals**, **vertical fins** (good for low east and west sun), **overhangs** (good for high south sun in summer while admitting low winter sun), **brise soleil**. External shading is far more effective, because it stops the radiation before it passes the glass.

---

### 11. Tutorial on solar radiation (official questions and solutions)
**Case study:** a building in London on **21 August at 3 pm (standard time)**. It is a flat box with walls facing N, E, S and W and a flat roof.

**Tutorial 1, part 1: Sun angles.** London: latitude 51.5°, longitude about 0°.
- *With the sun path diagram* (only a 50° latitude chart is available, so assume 50°): φ_s = **60°** from south, altitude **36°**, θ_s = 90 − 36 = **54°**.
- *With online tools (suncalc.org):* azimuth 221° from north, so φ_s = 221° − 180° = **41°** from south; altitude **44°**; θ_s = 90 − 44 = **46°**.
- **The tutorial uses the SunCalc angles (41°, 46°).** Make sure the solar azimuth and the surface orientations are measured from the same direction (south).

> ⚠️ **Why do the two methods disagree so much?** The chart is for 50° N in **solar time**, read by eye between the Apr/Aug curves. SunCalc uses the exact date, latitude and clock time. Either way, 3 pm is mid-afternoon with the Sun in the south-west. State your method and use one consistently. (With the chart values, the west wall would get far more sun, I ≈ 537 W/m², than with SunCalc's, so the choice matters.)

**Tutorial 1, part 2: incidence on surfaces exposed to the Sun.**
- West wall: tilt θ_p = 90°, orientation φ_p = 90°. South wall: θ_p = 90°, φ_p = 0°. Flat roof: θ_p = 0°.
- **West wall:** cos θ_i = sin 46° sin 90° cos(41° − 90°) + cos 46° cos 90° = 0.72 × 1 × 0.66 + 0.69 × 0 = **0.47**.
- **South wall:** cos θ_i = sin 46° sin 90° cos(41° − 0°) + 0 = **0.54**.
- **Flat roof:** cos θ_i = sin 46° sin 0° (…) + cos 46° cos 0° = cos θ_s = **0.69**.
- "Make sure you consider the correct dimensions for the calculation of sine and cosine": use degrees mode, or convert to radians.

**Tutorial 2: direct, diffuse and global irradiance** (I₀ = 1373 W/m²).
- Coefficients (23 km visibility, mid-latitude summer, A = 0 km):
  - a₀ = 0.97[0.4237 − 0.00821·(6.0 − 0)²] = **0.124**
  - a₁ = 0.99[0.5055 + 0.00595·(6.5)²] = **0.749**
  - k = 1.02[0.2711 + 0.01858·(2.5)²] = **0.395**
- **Direct:** I_dir = 1373 × [0.124 + 0.749 e^{−0.395/cos 46°}] = **753 W/m²**.
- **Diffuse (horizontal):** I_dif = (0.271 × 1373 − 0.2939 × 753) cos 46° = **105 W/m²**.
- **Global, I = I_dir cos θ_i + I_dif(1 + cos θ_p)/2:**
  - West wall: 753·0.47 + 105·(1 + cos 90°)/2 = **408 W/m²**
  - South wall: 753·0.54 + 105·½ = **461 W/m²**
  - Flat roof: 753·0.69 + 105·(1 + 1)/2 = **628 W/m²**
- (My Python check with unrounded values gives 407.8, 461.3 and 628.0. With the rounded cosines you get 406, 459 and 625, so keep 3–4 significant figures until the end.)

**Tutorial 3: sol-air temperature** (T_air = 20 °C; **white** surfaces, α = 0.2; only surfaces in direct sun; ignore longwave; h_e = 25 W/m²K):
- West wall: T_eo = 20 + 0.2·408/25 = **23.3 °C**
- South wall: T_eo = 20 + 0.2·461/25 = **23.7 °C**
- Flat roof: T_eo = 20 + 0.2·628/25 = **25.0 °C**
- Then q̇_transmission = U·(T_eo − T_i).
- *Extension (mine):* for a dark surface (α = 0.9), the sol-air temperatures become 34.7, 36.6 and 42.6 °C. Colour changes the roof's effective outdoor temperature by about 18 K. This is the case for cool roofs (🔁 Week 12).
- *Note (mine):* the east and north walls still receive diffuse radiation (I ≈ 52 W/m²), giving T_eo ≈ 20.4 °C for white. The tutorial ignores these.

**Tutorial 4: solar heat gains through windows**, q̇_solar = g·I for vertical windows facing west (I = 408) and south (I = 461):
| g [−] | q̇_solar, west [W/m²] | q̇_solar, south [W/m²] |
|---|---|---|
| 0.18 | 73 | 83 |
| 0.42 | 171 | 194 |
| 0.7 | 286 | 323 |
The question also mentions the **transmission** heat flux through the window. The official solutions give only the solar part. Transmission would be U·(T_out − T_in) using the window's U-value (from the tables above) and air temperatures. Note it is the **air** temperature here, not sol-air, because glass transmits the sun directly instead of heating an opaque layer.

> **Interpretation:** a clear window (g = 0.7) facing south admits about 320 W/m². A 2 m² window then adds about 650 W, like six or seven people's body heat. Solar-control glass (g = 0.18) cuts that by about 75%.

### 12. Connections
- **Week 14 (design loads):** the peak cooling load uses sol-air temperatures for opaque elements and g·I for glazing at the worst summer hour.
- **Coursework 2 (due 20 Jan 2027):** expect to use these steps. Read the CW2 brief alongside these notes.
- **Architecture:** orientation, overhang depth and glazing ratios are design decisions that change I and g. The brise soleil is Le Corbusier's device. Passive solar housing uses south glazing with summer overhangs.
- **ENGF0003:** the incidence formula is a vector dot product (Week 2). Data from SunCalc or PVLIB could be fitted and plotted in MATLAB.
- **Python (PVLIB-style workflow), the tutorial in code:**
  ```python
  from math import sin, cos, radians, exp
  I0 = 1373; ts, ps = 46, 41                     # solar constant; zenith and azimuth (deg, from south)
  a0 = 0.97*(0.4237 - 0.00821*6.0**2)            # Hottel coefficients, A = 0 km
  a1 = 0.99*(0.5055 + 0.00595*6.5**2)
  k  = 1.02*(0.2711 + 0.01858*2.5**2)
  Idir = I0*(a0 + a1*exp(-k/cos(radians(ts))))  # direct normal irradiance
  Idif = (0.271*I0 - 0.2939*Idir)*cos(radians(ts))  # diffuse on horizontal
  for name, tp, pp in [('W', 90, 90), ('S', 90, 0), ('roof', 0, 0)]:
      ci = sin(radians(ts))*sin(radians(tp))*cos(radians(ps - pp)) + cos(radians(ts))*cos(radians(tp))
      I = Idir*max(ci, 0) + Idif*(1 + cos(radians(tp)))/2   # no direct radiation if the sun is behind
      print(name, round(I), round(20 + 0.2*I/25, 1))      # global irradiance, sol-air temp
  ```
  1. Set the inputs.
  2. Compute the Hottel coefficients for sea level.
  3. Compute the direct and diffuse irradiance.
  4. Loop over the surfaces: the incidence formula (`max(ci, 0)` handles surfaces facing away), the global irradiance, then the sol-air temperature. It prints 408/23.3, 461/23.7 and 628/25.0 ✓.

## Flashcards
- Irradiance vs irradiation :: Irradiance I is power per area (W/m²); irradiation H is energy per area (J/m²), because it includes time.
- Solar constant I₀ :: 1373 W/m² at the top of the atmosphere, mean Sun–Earth distance (±3.3%).
- What reduces solar radiation reaching the ground :: The path length through the atmosphere (sun angle), particles and pollution, clouds, and (a little) the Sun–Earth distance.
- Zenith angle θ_s :: The angle between the Sun's rays and the vertical (normal to the Earth's surface).
- Solar altitude :: 90° − θ_s.
- Solar azimuth φ_s :: The angle between the horizontal projection of the rays and south (or north); the convention must match the surfaces'.
- SunCalc azimuth convention :: From north, clockwise (bearing 0–360°); subtract 180° to get from-south clockwise.
- Solar time :: Time based on the Sun's motion; solar noon = the Sun at its highest. Convert using longitude.
- Incidence angle formula :: cos θ_i = sin θ_s sin θ_p cos(φ_s − φ_p) + cos θ_s cos θ_p.
- Incidence on a horizontal roof :: θ_i = θ_s.
- Incidence on a vertical wall :: cos θ_i = sin θ_s cos(φ_s − φ_p).
- cos θ_i < 0 means… :: The Sun is behind the surface: no direct radiation.
- Three components of solar radiation :: Direct (vector), diffuse (scalar, from the sky dome) and reflected (from the ground; ignored in the course).
- Global irradiance on a surface :: I = I_dir cos θ_i + I_dif(1 + cos θ_p)/2.
- Sky-view fraction (1 + cos θ_p)/2 :: 1 for a horizontal roof and ½ for a vertical wall.
- Hottel direct irradiance :: I_dir = I₀[a₀ + a₁exp(−k/cos θ_s)].
- Liu–Jordan diffuse irradiance :: I_dif = (0.271I₀ − 0.2939I_dir)cos θ_s.
- London clear-sky coefficients (23 km, mid-latitude summer, A = 0) :: a₀ = 0.124, a₁ = 0.749, k = 0.395.
- Combined external coefficient :: h_e = h_c,e + h_r,e; the course uses h_e = 25 W/m²K.
- Internal surface coefficients h_i :: 10 (heat flow upwards), 7.69 (horizontal), 5.88 (downwards) W/m²K.
- Sol-air temperature :: T_eo = T_air + αI/h_e: the air temperature that gives the same heat flow as air plus sun.
- Is sol-air temperature constant? :: No: it varies with time of day and orientation (east peaks in the morning, west in the afternoon, roof at midday).
- Transmission with solar gain on opaque walls :: q̇ = U(T_eo − T_indoor,air).
- Absorptivity of oil white vs dark green paint :: About 0.15–0.24 vs 0.78–0.90.
- Glass transmissivity :: High in the visible, about 0 in UV and longwave IR, so solar heat gets in but cannot radiate out.
- g-value :: The total solar energy transmittance: primary shortwave transmission plus the secondary inward re-emission of absorbed heat; q̇_solar = g·I.
- g-value for a hot, sunny climate :: Low, to limit overheating.
- Window U-value includes… :: The centre-pane glazing, the frame and the spacer (edge) effects.
- Low-e coating :: A metal-oxide layer that lowers glass emissivity from about 0.9 to below 0.2, cutting longwave heat transfer.
- External vs internal shading :: External (fins, overhangs, brise soleil, reveals) stops sun before the glass and is more effective. Internal (blinds, rollers) acts after the heat is inside.
- Tutorial: London, 21 Aug, 3 pm angles :: φ_s = 41° (from south), altitude 44°, θ_s = 46° (SunCalc).
- Tutorial: I_dir and I_dif :: 753 W/m² and 105 W/m².
- Tutorial: global irradiance on W, S and roof :: 408, 461 and 628 W/m².
- Tutorial: sol-air for white surfaces (α = 0.2, T_air = 20 °C) :: W 23.3 °C, S 23.7 °C, roof 25.0 °C.
- Tutorial: solar gain for g = 0.42 :: West 171 W/m², south 194 W/m².

## Questions
- Derive the incidence-angle formula as a dot product, and give the special cases for a roof and a wall. :: Sun unit vector (sin θ_s cos φ_s, sin θ_s sin φ_s, cos θ_s); surface normal (sin θ_p cos φ_p, sin θ_p sin φ_p, cos θ_p). The dot product is sin θ_s sin θ_p cos(φ_s − φ_p) + cos θ_s cos θ_p. Roof (θ_p = 0): cos θ_i = cos θ_s. Wall: cos θ_i = sin θ_s cos(φ_s − φ_p).
- (Tutorial 1) London, 21 Aug, 3 pm, with SunCalc angles: find cos θ_i for the west wall, south wall and flat roof. :: φ_s = 41° and θ_s = 46°. West (φ_p = 90°): 0.719·cos(−49°) = 0.47. South: 0.719·cos 41° = 0.54. Roof: cos 46° = 0.69.
- (Tutorial 2) Compute I_dir, I_dif and the global irradiance on those surfaces. :: a₀ = 0.124, a₁ = 0.749, k = 0.395. I_dir = 1373[0.124 + 0.749e^{−0.395/0.695}] = 753. I_dif = (372.1 − 221.3)·0.695 = 105. I: W = 753·0.47 + 52.5 = 408; S = 461; roof = 753·0.69 + 105 = 628 W/m².
- (Tutorial 3) Sol-air temperatures for white surfaces at T_air = 20 °C, and what changes for a dark roof (α = 0.9)? :: White: W 23.3, S 23.7, roof 25.0 °C (T_eo = 20 + 0.2I/25). Dark roof: 20 + 0.9·628/25 = 42.6 °C, so the roof's heat gain would be much larger.
- (Tutorial 4) Solar heat flux through west and south windows for g = 0.18, 0.42 and 0.7. :: q = gI with I_W = 408 and I_S = 461: 73/83, 171/194 and 286/323 W/m².
- Explain why glazing produces a greenhouse effect in a room. :: Glass transmits visible and near-IR sunlight (high τ) but is almost opaque to longwave IR (τ ≈ 0, α ≈ 0.9). Room surfaces absorb the sunlight and re-emit longwave radiation that cannot pass back out, so the heat is trapped.
- For the lecture example (21 Sept, 2 pm, θ_s = 58°, φ_s = 35°), find θ_i on the south wall and the global irradiance. :: cos θ_i = sin 58 cos 35 = 0.695, so θ_i ≈ 46°. I_dir ≈ 659 and I_dif ≈ 95 W/m², so I ≈ 659·0.695 + 47 ≈ 505 W/m² (my calculation; the slides stop at the angle).
- Why does the sun-path-chart method give different angles from SunCalc in the tutorial, and why does it matter? :: The chart is for 50° N, uses solar time and is read by eye. SunCalc uses the exact location and time. The chart gives φ_s = 60° and θ_s = 54° vs 41° and 46°, which changes, for example, the west-wall irradiance from about 408 to about 537 W/m². Be consistent and state your method.

## Quiz
- The solar constant used in the course is… | *1373 W/m² | 1000 W/m² | 5.67 W/m² | 753 W/m² :: Irradiance at the top of the atmosphere at the mean Sun–Earth distance.
- For a horizontal roof, the incidence angle equals… | *the zenith angle θ_s | the altitude | the azimuth | 90° :: θ_p = 0 gives cos θ_i = cos θ_s.
- The fraction of diffuse sky radiation seen by a vertical wall is… | *½ | 1 | 0 | cos θ_s :: (1 + cos 90°)/2 = ½.
- Which radiation component does the course ignore? | *Ground-reflected | Direct | Diffuse | Global :: Reflected radiation is not considered in the calculations.
- The sol-air temperature is… | *T_air + αI/h_e | T_air + εσT⁴ | T_s − T_air | I/h_e :: It adds the absorbed solar flux, converted to an equivalent temperature rise.
- In the tutorial, the global irradiance on the flat roof was… | *628 W/m² | 408 W/m² | 461 W/m² | 753 W/m² :: 753 × 0.69 + 105 × 1.
- The g-value of glazing is… | *the total solar energy transmittance | the thermal transmittance | the light transmittance | the emissivity :: q̇_solar = g·I; it includes the primary and secondary components.
- In a hot sunny climate you would choose… | *a low g-value | a high g-value | single glazing | high-emissivity glass :: To cut solar gains and overheating.
- Low-e coatings reduce glass emissivity from about 0.9 to… | *below 0.2 | 0.5 | 0.8 | 1.0 :: Less longwave radiation crosses the cavity.
- SunCalc gives azimuth 221°. From south, clockwise, this is… | *41° | 221° | 139° | 319° :: 221 − 180 = 41° (south-west).
- The most effective way to reduce solar gains is… | *external shading | internal blinds | a darker floor | a higher U-value :: External devices stop the radiation before it passes the glass.
- Sol-air temperature over a summer day… | *varies with time and orientation | is constant | equals air temperature | is highest on north walls :: The ASHRAE curves peak east in the morning, the roof at midday and west in the afternoon.
