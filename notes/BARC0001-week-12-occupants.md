---
id: BARC0001-week-12-occupants
course: BARC0001
week: Week 12
title: Buildings and occupants: why we design buildings, thermal comfort (heat balance, met, clo, operative temperature, humidity), comfort models and standards, weather and climate
lecturer: Dr Sung Min Hong
sources: BARC0001_Buildings and occupants 2026.pdf
related: BARC0001_radiation fundamentals 2026 v2.pdf; BARC0001_Heating and Cooling Design Loads 2026.pdf; BARC0001_Introduction to Energy Balance of Buildings 2026.pdf
---
## Summary
- We spend about 90% of our lives indoors. Buildings are designed **for us**: privacy and security, durability and structural integrity, functional spaces and furnishings, aesthetic delight, symbolism and meaning, and shelter from the climate for indoor environmental quality (hygrothermal, visual and acoustic comfort, fresh clean air).
- Keeping indoors comfortable needs energy. The heating balance is Q_int + Q_sol + Q_HVAC − Q_trans − Q_inf − Q_vent = ?; in summer, Q_int + Q_sol + Q_trans + Q_inf + Q_vent = −Q_HVAC (cooling). In 2023, buildings were 32% of global energy demand and 34% of CO₂ emissions.
- The design objective is to **provide a healthy and comfortable indoor environment with minimum environmental impact**. Energy use depends strongly on the indoor temperature: a 1 °C lower thermostat can cut a UK heating bill by up to 10%.
- **Thermal comfort** is "that condition of mind which expresses satisfaction with the thermal environment" (ISO 7730). It needs two conditions: a heat balance (metabolic heat produced = heat lost, ΔS = 0) and a skin and core temperature combination that feels comfortable.
- **Human heat balance:** M ± R_d ± C_v ± C_d − E_v = ΔS. Vasoconstriction and shivering warm the body; vasodilation and sweating cool it.
- **Six classic factors:** physical (air temperature, humidity, air speed, mean radiant temperature) and behavioural (clothing in **clo**, metabolic rate in **met**). Physiological and psychological factors matter too. 1 clo = 0.155 m²K/W and 1 met = 58.2 W/m².
- **Operative temperature** T_o = (T_a + T_r)/2 when air movement is minimal. Relative humidity of 40–70% is generally acceptable; ≤ 30% causes dryness, dust and static, and high humidity causes mould and condensation.
- **Two comfort models:** Fanger's heat-balance model (PMV and PPD, ISO 7730, from lab studies) and Humphreys' **adaptive** model (field studies, free-running buildings, ASHRAE 55 and BS EN 16798). The design flow: try adaptive comfort without HVAC; if it fails for heating or cooling, provide HVAC by the heat-balance approach (or a hybrid).
- **Weather** is the atmospheric conditions at a given place and time; **climate** is weather integrated over time for a location (Köppen–Geiger classes A–E). Climate parameters (temperature, humidity, solar radiation, wind, cloud cover, precipitation) drive HVAC sizing, shading, daylight, natural ventilation and renewables.

## Key ideas
- Comfort is a state of mind, so it can't be measured with one instrument. Engineers turn it into physical quantities (temperatures, humidity, air speed, clo, met) and statistical predictions (PMV and PPD).
- The body is a heat engine that must lose its metabolic heat at the same rate it makes it. Buildings help or hinder that by setting air temperature, radiant temperature, humidity and air speed.
- Radiant temperature matters as much as air temperature: next to a cold window you feel cold even in warm air. Operative temperature combines the two.
- Energy-efficient design means **maximising comfort while minimising energy demand**, not just low energy (an unheated, uncomfortable building uses little energy but fails its purpose).
- Heat-balance (PMV) models suit air-conditioned buildings. Adaptive models recognise that people in free-running buildings accept a wider range because they adapt (clothing, windows, expectations).
- Indoor set-points (design temperatures) come from tables such as CIBSE Guide A Table 1.5 and are chosen by space type, activity and clothing.
- Climate decides strategy: whether a building can be free-running, needs heating and/or cooling, how to shade, and how to ventilate.

## Notes
> **Before you start: what this week builds on**
> - 🔁 Week 7 (Energy balance of buildings): Q_trans, Q_int, Q_sol, Q_inf, Q_vent, Q_HVAC and ΔS. This lecture shows **why** we control the indoor environment and to what temperature.
> - 🔁 Week 12 (Radiation fundamentals, same week): radiative exchange with surfaces; the mean radiant temperature is a radiation idea.
> - 🔁 Week 9 (Convection and ventilation): air speed increases convective heat transfer.
> - 🟢 A-level Physics and Biology: thermal equilibrium, evaporation needing latent heat, homeostasis (vasodilation and vasoconstriction, sweating, shivering).
> - 🟠 New: comfort indices (met, clo, PMV, PPD, operative temperature), comfort standards (ISO 7730, ASHRAE 55, BS EN 16798), the adaptive comfort idea, and climate classification for design.

> **Notation (copy the course)**
> - Human heat balance: M (metabolic heat production), R_d (net radiation exchange), C_v (convection, including respiration), C_d (conduction), E_v (evaporation, including respiration), ΔS (change in stored heat).
> - T_o is the operative temperature, T_a the air temperature and T_r the mean radiant temperature (°C). MRT also means mean radiant temperature.
> - clo is the clothing insulation unit; met is the metabolic rate unit.
> - PMV is the predicted mean vote and PPD the predicted percentage dissatisfied.

### The big picture
Every number in building physics (U-values, design loads, ventilation rates) serves one aim: keeping people healthy and comfortable. This lecture asks the questions that set the targets. Which indoor temperature is right? How do we define an acceptable environment? Is it actually delivered? The answers decide how big the heating and cooling plant must be (Week 14) and how much energy a building uses for its whole life.

---

### 1. Why do we design buildings? (slides 3–6)
- We spend **~90% of our lives indoors**.
- **Why design buildings? For us:**
  - privacy and security against outsiders
  - durability and structural integrity
  - ergonomically functional spaces and furnishings, and aesthetic delight
  - symbolism, representation and communication of meaning
  - shelter against the external climate for **indoor environmental quality**, which includes hygrothermal comfort, visual and acoustic comfort, and fresh, clean air

**Keeping the indoor environment comfortable requires energy (slide 6).**
- **Winter:** losses are Q_trans, Q_vent and Q_inf; gains are Q_int, Q_sol and heating Q_HVAC. Balance: **Q_int + Q_sol + Q_HVAC − Q_trans − Q_inf − Q_vent = ?**
- **Summer:** conduction, ventilation and infiltration become gains, and HVAC provides cooling. Balance: **Q_int + Q_sol + Q_trans + Q_inf + Q_vent = −Q_HVAC**.

> ⚠️ **Sign convention reminder.** On this slide Q_trans, Q_inf and Q_vent are written as positive magnitudes with explicit + or − signs in front. In Week 14, every term uses "into the building = positive" and carries its own sign. Both describe the same physics; don't mix the two styles in one calculation.

---

### 2. Why reduce energy demand? (slides 7–11)
**Global figures (slide 8; sources UCL, BPIE, UNEP, CCC, IEA):**
- In 2023, buildings accounted for **32%** of global energy demand and **34%** of CO₂ emissions.
- About **26%** comes from building operations (energy used in buildings).
- **5%** comes from cement, steel and aluminium, and **~3%** from glass and bricks used in construction. (26 + 5 + 3 = 34%.)

**Energy-efficient design: what is it? (slide 9)**
- **Efficiency (of conversion) = useful energy output / total energy input.**
- **Conservation of energy:** total energy input = useful energy + waste energy (E_in = E_out + E_waste).
- A modern condensing boiler is about **90% efficient**.

**Low energy or energy efficient? (slide 10).** Two homes are pictured, a Georgian terrace and a modern terrace, each labelled "heating energy use: 100 kWh/m²/year". The same energy use per m² can come from very different buildings, with different comfort and different efficiency. A low energy figure alone doesn't tell you whether the building is efficient or whether it's comfortable.

**The balance (slide 11).** "What should be our objective when designing a building?" Answer: **provide a healthy and comfortable indoor environment with minimum environmental impact.** The slide shows the Lloyd's building, 30 St Mary Axe (the Gherkin) and Bath's Georgian terraces: very different answers to the same brief.

---

### 3. Energy consumption and indoor environment (slide 12)
- A building's energy consumption depends crucially on the indoor temperatures it and its services provide.
- **UK rule of thumb:** a 1 °C drop in thermostat setting can cut a heating bill by **up to 10%**.

> **Why so much? (my derivation).** Heating demand is roughly proportional to (T_in − T_out) averaged over the season. In the UK the average heating-season difference is only about 10 K (for example 20 °C inside, ~10 °C outside, minus free gains). So 1 K is about a tenth of it. In a colder climate with a bigger average ΔT, the percentage saving is smaller.

Questions the slide raises:
- Which temperature is appropriate for occupants?
- How do we define an acceptable indoor environment?
- Is the chosen temperature delivered and achieved?

---

### 4. Thermal comfort and the human heat balance (slides 13–22)
**Definition (ISO 7730):** "That condition of mind which expresses satisfaction with the thermal environment." Most people can agree with it, but it isn't easily converted into physical parameters.

**Two conditions for thermal comfort (slide 16):**
1. The heat produced by metabolism equals the heat lost by the body (**equilibrium, ΔS = 0**).
2. The actual combination of skin and core temperature gives a **sensation** of comfort.

**Human thermal balance (slide 17):**
**M ± R_d ± C_v ± C_d − E_v = ΔS**
| Symbol | Meaning | Sign |
|---|---|---|
| M | Metabolic heat production | Always + (the body always makes heat) |
| R_d | Net radiation exchange with surroundings | + or − (warm sun or cold windows) |
| C_v | Convection, including respiration | + or − (hot or cool air) |
| C_d | Conduction (contact with surfaces) | + or − |
| E_v | Evaporation, including respiration | Always − (evaporation only removes heat) |
| ΔS | Change in stored heat | + means the body warms, − means it cools |
(Source of the body model: Fiala, Lomas and Stohrer, 1999.)

> **Why E_v has only a minus sign.** Evaporating sweat takes its latent heat from the skin. It can only cool you, never warm you. That's why sweating is the body's most powerful cooling mechanism in hot conditions, and why humid air (which slows evaporation) feels so much hotter.

**Mechanisms to maintain body temperature (slides 19–20):**
- **When cold (heat gains):**
  - **Vasoconstriction**: less blood flow to the skin keeps warm blood in the core instead of letting it cool at the surface.
  - **Shivering**: small muscle contractions produce heat.
- **When hot (heat losses):**
  - **Vasodilation**: more blood flow to the skin carries core heat to where it can be released.
  - **Sweating** (evaporative cooling): a rise of a few tenths of a degree in core temperature can trigger sweating, which **quadruples** the body's heat loss.

**Critical body temperatures (slide 21, an approximate guide):**
| Deep body | Skin | Zone |
|---|---|---|
| 42 °C | pain at 45 °C | Death |
| 40 °C | | Hyperthermia |
| | | Evaporative zone, vasodilation |
| **37 °C** | **31–34 °C** | **Comfort** |
| | | Vasoconstriction, thermogenesis |
| 35 °C | | Hypothermia |
| 25 °C | pain at 10 °C | Death |
The regulatory zone is narrow: the core must stay within about ±2 °C of 37 °C.

---

### 5. Factors that affect thermal comfort (slides 22–34)
| Group | Factors |
|---|---|
| Physical (environmental) | Air temperature (convection); humidity of air (evaporation); air speed (convection, evaporation); mean radiant temperature (radiant heat transfer: surfaces, sun) |
| Behavioural (personal) | Clothing level (insulation); metabolic rate (activity) |
| Physiological | Weight, age, gender, wellness |
| Psychological | Cultural, social |
(See the "Introduction to thermal comfort" pre-reading on Moodle for definitions and measurement methods.)

#### 5.1 Air temperature (slide 24)
- **Dry-bulb temperature:** the temperature of the air, removing radiation and moisture effects.
- It is the **dominant** environmental factor: it sets the **convective** heat loss from exposed skin and from the clothing surface.

#### 5.2 Mean radiant temperature (slide 25)
- Radiation exchange depends on the temperature of the surrounding surfaces, measured by the **mean radiant temperature (MRT)**.
- **Definition:** "the uniform surface temperature of a radiantly black enclosure in which an occupant would exchange the same amount of radiant heat as in the actual non-uniform space."
- It expresses how surrounding surface temperatures affect comfort, and depends on posture and orientation.

> **Why it matters for architects.** A large single-glazed window at 5 °C lowers the MRT of everyone near it. That's why people feel cold beside windows even in warm air, and why good glazing (Week 13 U-values) improves comfort as well as saving energy. Radiant heating and chilled ceilings (slide 29) work by changing MRT rather than air temperature.

#### 5.3 Air velocity (slides 26–27)
- Air movement speeds up convection and increases evaporation from the skin. That produces a physiological **cooling** effect, which is welcome in warm conditions.
- If cooling isn't wanted, it causes complaints of **draught**.
- The moving air's temperature can be anywhere between the incoming ventilation air and the room air.
- The slide's scale runs from **stuffy → unnoticed → pleasant → awareness → annoying → draughty**. A draught "may be welcome under overheated conditions."

#### 5.4 Operative temperature (slides 28–29)
- Combines air temperature and mean radiant temperature into one value expressing their joint effect.
- In well-insulated rooms away from sunshine or other high-temperature radiant sources, air and mean radiant temperature differ little.
- Where air movement is minimal: **T_o = (T_a + T_r)/2**, where T_a is the air temperature around a person and T_r the mean radiant temperature (a weighted average of all surrounding surface temperatures: walls, windows and so on).
- Slide 29's diagram shows chilled panels, passive chilled beams and active chilled beams: systems that cool partly by lowering surface (radiant) temperature.

**Worked example (mine).** A room has air at 21 °C, but cold external walls and windows give T_r = 17 °C. T_o = (21 + 17)/2 = **19 °C**. To bring T_o up to 21 °C with the same cold surfaces you'd need air at 25 °C, or you could insulate so that T_r rises. Insulation buys comfort at a lower air temperature.

#### 5.5 Humidity (slides 30–32)
**What is humidity?**
- **Absolute humidity:** the amount of water in a given **volume** of air (g/m³).
- **Humidity ratio** (moisture content): the amount of water in a given **mass** of air (g/kg).
- **Relative humidity:** relative to a temperature, expressed as a percentage of the maximum possible absolute humidity at that temperature.
- The slide's graph of moisture content against air temperature (−20 to 40 °C) shows the 100% RH (saturation) curve rising steeply, to about 47 g/kg at 40 °C, with the 50% RH curve at half its height. **Warm air can hold much more water**, so the same moisture content gives a lower RH in warm air.

**Acceptable range:** **40–70% RH** is generally acceptable.
- **High humidity** restricts evaporation from the skin and in breathing. It can come from moisture sources combined with low ventilation, and/or high outdoor humidity. It raises the risk of **mould growth and condensation on cold surfaces**.
- **Very low humidity** dries out the mucous membranes (mouth, throat) and the skin. At **30% or below**, dust, airborne irritants and static discharge to or from occupants increase. Lower humidity is acceptable for short periods.

> ⚠️ **Misconception: "relative humidity tells you how much water is in the air."** It doesn't on its own. 50% RH at 30 °C holds about three and a half times as much water as 50% RH at 10 °C (saturation is about 27 g/kg against 7.7 g/kg). Heating cold outdoor air in winter keeps its moisture content but sends its RH down, which is why heated buildings feel dry in winter.

#### 5.6 Clothing (slide 33)
- Clothing is thermal insulation for the body, measured in **clo**.
- **1 clo = 0.155 m²K/W** (a thermal resistance). The slide also writes 6.45 W/m²K, which is the equivalent conductance: 1/0.155 = 6.45.
- 1 clo corresponds to a three-piece business suit with cotton underwear.
- It's an important adjustment if people can choose freely. Indoor clothing changes with season, weather and the indoor environment.
- Typical summer clothing: **0.35–0.6 clo**. Typical indoor winter clothing: **0.8–1.0 clo**.

> ⚠️ **Units note on slide 33.** It writes "1 clo = 6.45 W/m²K = 0.155 m²K/W". Strictly a conductance (W/m²K) and a resistance (m²K/W) can't be equal; they're reciprocals. Use 0.155 m²K/W as the definition, like an R-value in Week 8.

#### 5.7 Metabolic rate (slide 34)
- Metabolic heat production depends on activity, measured in **met**.
- **1 met = 58.2 W/m²**: the heat given off, on average, by a person **seated quietly at rest**, per m² of body surface.
- For higher met levels, a **cooler** environment is usually preferred to help heat loss. (Slide question: what space might be an example? Answer: gyms, sports halls and squash courts. CIBSE Table 1.5 gives 13–16 °C for a sports hall at 3.0 met and 10–12 °C for squash at 4.0 met.)

**Worked example (mine).** A typical adult has about 1.8 m² of body surface (an assumed value). At 1 met: 58.2 × 1.8 ≈ **105 W**. That's close to the 95–115 W "seated at theatre" values in CIBSE Table 6.3 used in Week 14's internal gains. The cartoon on slide 12 of Week 14 gives 0.8 met lying down, 1 met sitting, 4 met tennis and 8 met running.

---

### 6. Thermal comfort and design: two models (slides 37–42)
**How is comfort predicted and used in design?** Two main models:
| | Heat balance approach | Adaptive approach |
|---|---|---|
| Who | Prof. P. O. Fanger | Prof. M. Humphreys |
| Basis | Physics and physiology of the human heat balance, calibrated in controlled laboratory conditions | Statistical analysis of field studies of comfort in real buildings |
| Output | Comfort standards with **PMV** and **PPD** | Comfort temperature that tracks outdoor temperature |
| Finding | People are comfortable in a fairly narrow, predictable range | In many real situations people tolerate more change than lab studies suggest |
| Applies to | Mainly heated and air-conditioned buildings | Generally only **free-running** buildings |

**PMV and PPD (my addition, ISO 7730).**
- **PMV** (predicted mean vote) predicts the average vote on a 7-point scale from −3 (cold) through 0 (neutral) to +3 (hot).
- **PPD** (predicted percentage dissatisfied) follows from it: PPD = 100 − 95 exp(−0.03353 PMV⁴ − 0.2179 PMV²).
- Even at PMV = 0, **5% are dissatisfied**: you can never please everyone. At PMV = ±0.5 (the usual design band), PPD ≈ 10%.

**Relevant standards (slide 39):**
- **Heat balance model only:** **ISO 7730:2005**, Ergonomics of the thermal environment: analytical determination and interpretation of thermal comfort using calculation of the PMV and PPD indices and local thermal comfort criteria (via the UCL library).
- **Both heat balance and adaptive models:** these consider how people adjust to their indoor environment based on outdoor conditions, personal behaviour and expectations, especially in **naturally ventilated** buildings.
  - **ASHRAE Standard 55:2017**, Thermal Environmental Conditions for Human Occupancy.
  - **BS EN 16798:2019**, indoor environmental input parameters for design and assessment of energy performance of buildings, addressing indoor air quality, thermal environment, lighting and acoustics (via the UCL library).

**Thermal comfort tool (slide 40).**
- The **CBE Thermal Comfort Tool** (Center for the Built Environment, UC Berkeley, comfort.cbe.berkeley.edu) "specifies the combinations of indoor thermal environmental factors and personal factors that will produce satisfactory thermal environmental conditions for a majority of the occupants." (The slide misspells "specifies" as "Species".)
- The screenshot shows a psychrometric chart (operative temperature against humidity ratio) with the comfort zone in blue, and a result of PMV = −0.16 (sensation "neutral"), PPD = 6% and SET = 24.8 °C.
- Check (mine): PPD = 100 − 95 exp(−0.03353 × 0.16⁴ − 0.2179 × 0.16²) = 5.5% ≈ 6%. ✓

**Adaptation and expectation (slide 41).**
- People adapt to the average conditions they experience.
- In **free-running** (unheated or uncooled) buildings, the indoor temperature tracks the outside temperature, so the **comfort temperature follows changes in outside temperature**.
- In heated and cooled buildings, the comfort temperature is **decoupled** from external conditions.
- The slide's graph (Sat 22 July) shows internal and external temperatures over a day. The internal temperature lags and damps the external swing (from about 24 °C to 34 °C outside), and there is a comfort band at about 24–25 °C.

**Thermal comfort in design practice (slide 42).** "Can, by careful design, indoor conditions be within the acceptable comfort range, according to the adaptive approach, without using an HVAC system for both heating and cooling?"
- **Yes:** a free-running building.
- **No, failed for heating only:** HVAC provides heating according to the heat balance approach.
- **No, failed for cooling only:** HVAC provides cooling according to the heat balance approach.
- **No, failed for both:** HVAC provides both, according to the heat balance approach.
- **Hybrid design:** when conditions favour adaptive comfort, apply the adaptive approach; otherwise rely on HVAC operated by the heat balance approach (for example, a mixed-mode office that opens windows in spring and autumn).

---

### 7. Winter and summer design temperatures (slides 43–44)
- HVAC systems can control air velocity, humidity and room temperature.
- **Humidification and dehumidification can have a large impact on energy requirements.** Many climates and building types don't need strict humidity control.
- **Air temperature** is often the only space condition that is tightly controlled. It affects thermal comfort, building energy consumption and HVAC system size.
- Suitable winter and summer design air temperatures depend on space and building type. These are often called **set-point temperatures**.
- Guidance: **CIBSE Guide A: Environmental design (2015), section 1.15**, and the **ASHRAE Handbook 2015: HVAC Applications** (both via the UCL library).

**CIBSE Guide A Table 1.5 extract (slide 44):**
| Space | Winter op. temp (°C) | Activity (met) | Clothing (clo) | Summer op. temp, air-conditioned (°C) | Activity (met) | Clothing (clo) | Fresh air | Lighting (lux) | Noise (NR) |
|---|---|---|---|---|---|---|---|---|---|
| Sports hall: changing rooms | 22–24 | 1.4 | 0.55 | 24–25 | 1.4 | 0.35 | 6–10 ACH | 100 | 35–45 |
| Sports hall: hall | 13–16 | 3.0 | 0.4 | 14–16 | 3.0 | 0.35 | 10 L/s per person | 300 | 40–50 |
| Squash courts | 10–12 | 4.0 | 0.25 | n/a | n/a | n/a | 4 ACH | n/a | 50 |
(The table also lists filtration grades, G3 to F5.) Notice the pattern: **higher activity → lower design temperature**, and less clothing in changing rooms → warmer.

---

### 8. Weather and climate (slides 46–51)
Buildings are fixed to one location, so the weather and climate there affect them.
- **Weather:** "the set of atmospheric conditions prevailing at a given place and time."
- **Climate:** "the integration in time of weather conditions, characteristic of a certain geographical location."

**World climate classification (Köppen–Geiger, slide 48).** The first letter is the main group, the second and third add detail:
| 1st | Group | 2nd letter | 3rd letter |
|---|---|---|---|
| A | Tropical | f rainforest, m monsoon, w savanna (wet), s savanna (dry) | n/a |
| B | Arid | W desert, S steppe | h hot, k cold, n mild |
| C | Temperate | s dry summer, w dry winter, f without dry season | a hot summer, b warm summer, c cold summer |
| D | Cold (continental) | s dry summer, w dry winter, f without dry season | a hot summer, b warm summer, c cold summer, d very cold winter |
| E | Polar | T tundra, F eternal winter (ice cap) | n/a |
- Examples (mine): London is **Cfb** (temperate, no dry season, warm summer). Dubai is **BWh** (hot desert). Moscow is **Dfb**. Slide 52 contrasts Dubai and Moscow: same comfortable indoor condition, very different outdoor climates.
- (The slide's table prints W and S just above B's h, k and n rows, which can make them look like tropical subtypes. They belong to B: BWh, BSk and so on.)

**Climate parameters (slide 49):**
- air temperature (dry-bulb)
- humidity (as relative humidity, absolute humidity, wet-bulb temperature or dew-point temperature)
- solar radiation
- air movement: wind velocity and direction
- cloud cover
- precipitation (rain, hail, snow or dew)

**What each parameter is used for in design (slides 50–51):**
| Parameter | Design uses |
|---|---|
| Air temperature (dry-bulb) | Assess whether the building can be free-running or needs heating and/or cooling; size HVAC; find heating and cooling energy requirements |
| Humidity | Decide whether humidification or dehumidification is needed; calculate its energy; test for condensation issues |
| Solar radiation | Solar radiation on surfaces and through windows; shading strategies; daylight availability and glare; renewables potential (solar thermal, PV) |
| Air movement | Wind pressures on building surfaces; natural ventilation strategies |

**Thermal comfort and outdoor climate (slides 52–55).** Student examples (MSc EDE BENV0029):
- **Microclimate analysis (2018):** monthly average maximum and minimum temperature charts, a wind rose (prevailing south-westerly winds in London), and a site sketch near Euston Road showing the sun path through the seasons, the noisy road, and pedestrian flow.
- **Passive design (2021):** a section showing winter sun entering through high-level glazing to heat the space, with airflow arrows for ventilation.

---

### 9. Lecture summary (slide 56)
- We spend most of our lives in buildings (~90%).
- Buildings are designed to provide a comfortable and healthy indoor environment for occupants.
- Energy-efficient building design should focus on **maximising comfort whilst minimising demand for energy**.
- Understanding the key parameters of thermal comfort helps us design buildings for occupants.
- Weather and climate play an important role in setting the environmental parameters that influence thermal comfort.

**Main readings (slide 58):**
1. Djongyang, Tchinda and Njomo (2010), Thermal comfort: a review paper. *Renewable and Sustainable Energy Reviews* 14(9), 2626–2640.
2. Yang, Yan and Lam (2014), Thermal comfort and building energy consumption implications: a review. *Applied Energy* 115, 164–173.
3. CIBSE TM52 (2013), The limits of thermal comfort: avoiding overheating in European buildings (via the UCL library).

---

### 10. Connections
- **Week 14 (design loads):** T_in,air for heating and cooling comes from these comfort criteria. Occupant gains in W are metabolic heat (met × body area).
- **Week 12 (radiation fundamentals):** MRT is a radiation-exchange idea; operative temperature combines it with air temperature.
- **Week 13 (solar radiation):** direct sun on a person raises MRT sharply; shading controls both overheating and glare.
- **Week 15 (low and zero carbon technologies):** "be lean" first, meaning reduce demand by design (insulation, shading, adaptive comfort), before adding heat pumps or PV.
- **Architecture:** passive design (orientation, thermal mass, opening windows, shading) widens the free-running season, which is the adaptive model in practice.
- **Computation (Python),** PPD from PMV:
  ```python
  import math                                   # for exp
  def ppd(pmv):                                 # ISO 7730 relation between PMV and PPD
      return 100 - 95*math.exp(-0.03353*pmv**4 - 0.2179*pmv**2)
  for v in (-0.5, -0.16, 0, 0.5):               # try a few PMV values
      print(v, round(ppd(v), 1))                # 10.2, 5.5, 5.0, 10.2 (%)
  ```
  Line by line:
  1. Import the exponential function.
  2. Define a function: give it a PMV and it returns the predicted percentage dissatisfied.
  3. The formula is symmetric in PMV (only even powers), so too warm and too cold are equally bad, and the minimum is 5% at PMV = 0.
  4. Loop over sample PMVs. −0.16 is the CBE tool screenshot's value.
  5. Print each PPD to one decimal place.

## Flashcards
- Share of life spent indoors :: About 90%.
- Buildings' share of global energy demand and CO₂ (2023) :: 32% of energy and 34% of CO₂ emissions.
- Breakdown of buildings' 34% of CO₂ :: About 26% operations, 5% cement, steel and aluminium, ~3% glass and bricks.
- Efficiency of conversion :: Useful energy output / total energy input.
- Design objective (slide 11) :: A healthy and comfortable indoor environment with minimum environmental impact.
- Thermostat rule of thumb (UK) :: 1 °C lower can cut the heating bill by up to 10%.
- Thermal comfort (ISO 7730) :: That condition of mind which expresses satisfaction with the thermal environment.
- Two conditions for thermal comfort :: Heat balance (metabolic heat = heat lost, ΔS = 0) and a comfortable combination of skin and core temperature.
- Human thermal balance :: M ± R_d ± C_v ± C_d − E_v = ΔS.
- Body responses to cold :: Vasoconstriction (keeps blood in the core) and shivering.
- Body responses to heat :: Vasodilation (blood to the skin) and sweating, which can quadruple heat loss.
- Comfortable core and skin temperatures :: About 37 °C core and 31–34 °C skin.
- Four physical comfort factors :: Air temperature, humidity, air speed, mean radiant temperature.
- Two behavioural comfort factors :: Clothing (clo) and metabolic rate (met).
- Mean radiant temperature :: The uniform surface temperature of a black enclosure giving the same radiant exchange as the real space.
- Operative temperature (low air speed) :: T_o = (T_a + T_r)/2.
- Absolute humidity, humidity ratio, relative humidity :: g/m³; g/kg; % of the maximum at that temperature.
- Acceptable relative humidity :: 40–70%. At ≤ 30%: dryness, dust and static. High: mould and condensation.
- 1 clo :: 0.155 m²K/W, a three-piece business suit.
- Typical summer and winter indoor clothing :: 0.35–0.6 clo in summer, 0.8–1.0 clo in winter.
- 1 met :: 58.2 W/m², seated quietly at rest.
- Heat balance comfort model :: Fanger: lab-calibrated physics and physiology, giving PMV and PPD (ISO 7730).
- Adaptive comfort model :: Humphreys: field studies; comfort temperature tracks outdoor temperature in free-running buildings.
- Standards covering both models :: ASHRAE 55:2017 and BS EN 16798:2019.
- Minimum PPD :: 5% at PMV = 0: someone is always dissatisfied.
- Free-running versus HVAC buildings :: In free-running buildings, comfort temperature follows outdoor temperature; with HVAC it is decoupled.
- Design flow for HVAC :: Try adaptive comfort without HVAC. If it fails for heating and/or cooling, provide that by the heat balance approach (or a hybrid).
- Set-point temperature :: The design indoor air temperature for winter or summer, by space type (CIBSE Guide A section 1.15).
- Weather versus climate :: Weather is conditions at a given place and time; climate is weather integrated over time for a location.
- Köppen main groups :: A tropical, B arid, C temperate, D cold (continental), E polar.
- London's Köppen class :: Cfb: temperate, no dry season, warm summer.
- Six climate parameters :: Air temperature, humidity, solar radiation, wind, cloud cover, precipitation.

## Questions
- State the two conditions for thermal comfort and write the human heat balance, explaining each term. :: Heat production equals heat loss (ΔS = 0), and the skin and core temperatures feel comfortable. M ± R_d ± C_v ± C_d − E_v = ΔS: metabolism, radiation, convection (with respiration), conduction, evaporation (always a loss), stored heat.
- A room has air at 22 °C but a mean radiant temperature of 16 °C. Find the operative temperature and suggest two ways to raise it. :: T_o = (22 + 16)/2 = 19 °C. Raise the surface temperatures (insulate walls, better glazing, radiant heating) or raise the air temperature.
- Explain the difference between the heat balance and adaptive comfort models, and where each applies. :: Heat balance (Fanger): lab-calibrated physics, giving PMV and PPD, for heated and air-conditioned buildings. Adaptive (Humphreys): field surveys show people adapt, so comfort temperature tracks outdoor temperature; for free-running buildings.
- Why does a 1 °C thermostat reduction save up to 10% of UK heating? :: Heating demand is roughly proportional to the indoor–outdoor temperature difference averaged over the season, which in the UK is only about 10 K, so 1 K is about 10% of it.
- Explain why relative humidity drops when cold outdoor air is heated indoors in winter. :: Heating doesn't change the moisture content (g/kg), but warm air can hold much more water, so the same moisture is a smaller percentage of saturation.
- Why does CIBSE recommend 13–16 °C for a sports hall but 22–24 °C for its changing rooms? :: The hall has high activity (3.0 met), so more metabolic heat must be lost; the changing rooms have low activity (1.4 met) and people wear little clothing (0.55 clo or less).
- Describe the design decision flow on slide 42. :: Check whether careful design keeps conditions in the adaptive comfort range without HVAC. If it fails for heating, cooling or both, provide that service by the heat balance approach. Use a hybrid when the adaptive approach works for part of the year.
- Give one design use each for air temperature, humidity, solar radiation and air movement data. :: Temperature: whether free-running is possible, and HVAC sizing. Humidity: whether dehumidification is needed, and condensation risk. Solar: shading, daylight and glare, PV potential. Air movement: wind pressures and natural ventilation.

## Quiz
- ISO 7730 defines thermal comfort as… | *a condition of mind expressing satisfaction with the thermal environment | an air temperature of 21 °C | a PMV of exactly zero | a relative humidity of 50% :: It is a subjective state, which is why it's hard to turn into physical parameters.
- In M ± R_d ± C_v ± C_d − E_v = ΔS, which term can only remove heat? | *E_v (evaporation) | R_d (radiation) | C_v (convection) | M (metabolism) :: Evaporation always takes latent heat from the body.
- With low air speed, the operative temperature is… | *(T_a + T_r)/2 | T_a only | T_r only | T_a − T_r :: The average of air and mean radiant temperatures.
- 1 met is… | *58.2 W/m², seated quietly at rest | 0.155 m²K/W | 100 W per person exactly | the heat given off while running :: met measures metabolic rate per body surface area.
- 1 clo is… | *0.155 m²K/W, about a business suit | 58.2 W/m² | 6.45 m²K/W | the clothing worn in summer :: clo is a thermal resistance; 6.45 W/m²K is its reciprocal.
- Generally acceptable indoor relative humidity is… | *40–70% | 10–30% | 70–100% | exactly 50% :: Below 30% causes dryness and static; high humidity risks mould.
- The adaptive comfort model generally applies to… | *free-running buildings | air-conditioned offices only | hospitals only | buildings with no windows :: Comfort temperature tracks outdoor temperature only when the building isn't conditioned.
- Even at PMV = 0, the predicted percentage dissatisfied is… | *5% | 0% | 10% | 50% :: PPD = 100 − 95e⁰ = 5%.
- Which standard covers both heat balance and adaptive models? | *ASHRAE 55:2017 | ISO 7730:2005 | CIBSE TM52 only | BS ISO 9869 :: ISO 7730 is heat balance only; ASHRAE 55 and BS EN 16798 include adaptive comfort.
- London's Köppen climate class is… | *Cfb | BWh | Dfb | Af :: Temperate, without a dry season, warm summer.
- Higher activity levels usually call for… | *a cooler design temperature | a warmer design temperature | higher humidity | more clothing :: The body must lose more metabolic heat.
- A 1 °C lower thermostat in the UK can cut the heating bill by up to… | *10% | 1% | 25% | 50% :: The UK rule of thumb on slide 12.
