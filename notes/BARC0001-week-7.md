---
id: BARC0001-week-7
course: BARC0001
week: Week 7
title: Introduction to the energy balance of buildings (conservation of energy, heat paths, thermal mass, sign convention, winter and summer balances), plus the CW1 introduction and report-writing tutorial
lecturer: Dr Sung Min Hong
sources: BARC0001_Introduction to Energy Balance of Buildings 2026.pdf; BARC0001 CW1 Introduction and Tutorial.pdf
related: BARC0001 BPE Module Introduction 2026.pdf; BARC0001_Coursework1 brief 102026.pdf; BARC0001_Heating and Cooling Design Loads 2026.pdf
---
## Summary
- **Conservation of energy:** energy can't be created or destroyed, only transformed. Energy entering a system equals energy leaving plus the change in stored energy: **E_In − E_Out = ΔE_System**. A building's energy balance is the equilibrium between heat gains and losses over a period.
- Energy is counted at three stages: **primary** (at the source: gas rig, coal, power station), **delivered** (at the meter) and **useful** (heat actually delivered into rooms). There are four ways to cut fuel use in houses: reduce losses, increase solar use, use better boilers and controls, and use waste heat.
- Heat moves by **conduction** (through solids, called "transmission" in buildings), **convection** (collective movement of fluid, such as air) and **radiation** (especially short-wave solar radiation through windows).
- **Building energy balance:** Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS, with heat **into** the building positive. Q_int and Q_sol are always +; the rest are ±.
- The **building fabric** (roof, external walls, ground floor, windows, doors) is the system boundary between indoors and outdoors (climate, urban or suburban setting, microclimate).
- **Thermal mass:** areal heat capacity = ρ·c·d (J/m²K). High-mass materials (concrete, brick, stone) absorb and release heat slowly. That buffers temperature swings, cuts peak loads, and shifts daytime solar heat into the night (night ventilation cooling, passive solar heating).
- **Winter example** (20 °C in, 2 °C out): Q_int + Q_sol + Q_HVAC − Q_trans − Q_inf − Q_vent = ΔS. Holding the temperature constant (ΔS = 0) sets the heating needed. **Summer** (25 °C desired, 35 °C out): Q_int + Q_sol + Q_trans + Q_inf + Q_vent = −Q_HVAC (cooling).
- Energy balance models are simple, transparent, need little data and compute fast, so they suit early design, preliminary HVAC sizing, compliance (SAP and SBEM use monthly balances) and retrofit scenarios. But they have coarse time resolution, a single zone, generic occupant behaviour, and can't capture complex systems. Use dynamic simulation (such as DesignBuilder) for detail.
- **CW1 (30%, up to 750 words, due 26 Nov 2026):** you act as a building surveyor. Topic A: U-value (in-situ versus theoretical) and interface temperatures. Topic B: heater power in the Here East lab HVAC. Topic C: ventilation adequacy. The tutorial's report-writing advice: be succinct, back claims with evidence, use SI units, quantify, think critically, and tabulate.

## Key ideas
- Every building energy question is a bookkeeping exercise: inputs − outputs = change in storage.
- A single sign convention (into the building = +) lets the algebra decide whether a term is a gain or a loss.
- Steady temperature means ΔS = 0. That's the assumption used to size heating and cooling.
- Thermal mass doesn't change the long-run average energy needed much. It changes **when** and **how sharply** heating or cooling is needed (peak loads and comfort).
- Energy at the meter (delivered) is more than useful heat because of system losses; primary energy is more again because of generation and transmission losses.
- Design levers for reducing Q_HVAC: in winter, cut Q_trans (insulation, better glazing), Q_inf (airtightness) and Q_vent (heat recovery), and use Q_sol (passive solar). In summer, cut Q_sol (shading, low g) and Q_int (efficient equipment), and use thermal mass with night ventilation.
- A model is only as good as its assumptions. Know the strengths and weaknesses of whichever tool you use.

## Notes
> **Before you start: what this week builds on**
> - 🔁 Week 6 (units and the tutorial's Q10–Q11): E_in − E_out = ΔE and closed systems.
> - 🟢 A-level Physics: conservation of energy; conduction, convection and radiation; specific heat capacity, Q = mcΔT; density.
> - 🟢 A-level Maths: rearranging linear equations; rates of change (power is energy per time).
> - 🟠 New: the six-term building energy balance and its sign convention, areal heat capacity ρcd, and primary, delivered and useful energy.

> **Notation (copy the course)**
> - E_In, E_Out and ΔE_System for a general system.
> - Q_trans (transmission), Q_int (internal), Q_sol (solar), Q_inf (infiltration), Q_vent (ventilation), Q_HVAC (heating, ventilation and air-conditioning) in W; ΔS is the change in stored heat.
> - ρ density (kg/m³), c specific heat capacity (J/kg·K), d thickness (m); ρ·c·d is the areal heat capacity (J/m²·K).

### The big picture
Every later BARC0001 topic fills in one term of a single equation. Conduction (Week 8) gives Q_trans, convection and ventilation (Week 9) give Q_inf and Q_vent, radiation and solar (Weeks 12–13) give Q_sol and the sol-air temperature, occupants (Week 12) give Q_int, and design loads (Week 14) solve the equation for Q_HVAC. This lecture sets up the equation.

---

### 1. Why energy efficiency matters (recap, slides 1–8)
**Session:** 14:00–16:00 introduction to the energy balance of buildings; 16:00–18:00 CIBSE talk, CW1 introduction and tutorial.

Recap from Week 6:
- Buildings are dynamic systems, varying in space and time, shaped by fabric, services, occupants and the external environment.
- Adults spend ~90% of their time indoors; buildings are ~30% of global energy demand and CO₂ emissions.

**Activity:** list the spaces you spent time in yesterday (gym, library…). What did each use energy for?

**What do we use energy for in buildings? (slide 8, UNEP 2021).** A stacked bar chart of global final energy use in buildings, 2010–2020, split into space heating, space cooling, water heating, lighting, cooking, and appliances and other.
- Total demand grows from about 118k to 130k on the chart's scale.
- **Space cooling** and **appliances** grow steadily; space heating is the largest single end use.
- Questions on the slide: which end uses have changed over the decade, why, and which can we influence through design? (Design mostly influences space heating, cooling and lighting; appliances and cooking depend more on occupants.)

> ⚠️ **Axis label on slide 8.** The y-axis reads "Final energy (EJ)" with ticks up to "140k". That would be 140,000 EJ, hundreds of times the world's entire energy use. The values are in **PJ** (130k PJ = 130 EJ), which matches the UNEP figure for buildings.

---

### 2. The energy balance of a system (slides 9–11)
**Law of conservation of energy:**
- "Energy cannot be created or destroyed, only transformed from one form to another, ensuring that the total energy in an isolated system remains constant."
- "Energy entering a system must equal the energy leaving, plus any change in stored energy."

**E_In − E_Out = ΔE_System**

"The energy balance of a building is the equilibrium between heat gains and heat losses over a given period."

**Primary, delivered and useful energy (slide 11; an "energy supply and use in an average house" diagram):**
- **Primary energy:** at the source: North Sea gas rig, coal pit head, power station.
- **Delivered energy:** what arrives at the gas and electricity meters, after waste heat at the power station, transmission and pipe losses.
- **Useful energy:** what actually warms the rooms (space heating) or does useful work, after boiler and distribution losses.
- Heat then leaves through windows, walls, floor and roof, and in draughts. Occupants and solar gain add heat.
- The diagram's **four ways of reducing fuel use in houses:** (1) reduce losses; (2) increase solar use; (3) use better boilers and controls; (4) use waste heat.

> **Why the three stages matter (my example).** Suppose a room needs 1,000 kWh of useful heat. From a 90% gas boiler, that's 1,000/0.9 = 1,111 kWh delivered. Gas extraction and transport add a few percent more primary energy. From direct electric heating it's 1,000 kWh delivered but, if the electricity came from a 40%-efficient gas power station, about 2,500 kWh primary. Carbon factors (Week 15) follow from the primary energy.

---

### 3. How energy flows in and out (slides 12–20)
**Three mechanisms:**
| Mechanism | What it is | In buildings | Covered in |
|---|---|---|---|
| Conduction | Heat through solids by molecular contact | Through the fabric: called **transmission** | Week 8 (guest lecture, Dr Samuel Stamp) |
| Convection | "Concerted, collective movement of groups or aggregates of molecules in a fluid (e.g. air)" | Air movement, ventilation, infiltration, surface heat transfer | Week 9 (Jalal Ahmed) |
| Radiation | Electromagnetic energy exchange | Short-wave solar radiation, especially through windows, is a key heat path | Weeks 12–13 (Jalal Ahmed) |

**The five heat paths of a building:**
- **transmission** heat gains or losses through envelope elements
- **infiltration** air heat gains or losses
- **fresh-air ventilation** heat gains or losses
- **solar** heat gains through glazed areas
- **internal** heat gains from artificial lighting and office equipment
- plus **Q_HVAC** from heating, ventilation and air-conditioning

---

### 4. The building energy balance equation (slides 21–32)
**Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS**

**Sign convention (slide 32):** positive heat transfer is **into** the system.
| Q_trans | Q_int | Q_sol | Q_inf | Q_vent | Q_HVAC | ΔS |
|---|---|---|---|---|---|---|
| + or − | + | + | + or − | + or − | + or − | + or − |

**Building fabric and system boundary (slides 22–24):**
- The fabric divides indoors from the outdoor environment: the climate (sun, seasons), urban or suburban surroundings, and the local microclimate.
- The outdoors interacts with the building through energy transfer across the fabric.
- **Key elements:** roof, external walls, ground floor, windows, doors.
- **Materials:** wood, concrete, glass…
- "Have we forgotten anything?" Yes: the building's ability to **store** energy (ΔS).

**Energy storage and thermal mass (slides 26–31).** "Look around this room. Which parts of it could store heat?" (Concrete floors and ceilings, masonry walls, even furniture.)
- High-mass materials such as concrete, brick and stone **absorb and release heat slowly**.
- **Specific heat capacity c** is the heat needed to raise 1 kg of a material by 1 K (J/kg·K).
- **Heat capacity per unit area = ρ·c·d** (J/m²·K): ρ density (kg/m³), c specific heat capacity (J/kg·K), d thickness (m).
- **Dynamic effect:** buffers temperature swings and reduces peak heating and cooling loads.
- **Time lag:** heat stored from solar gains during the day can be released at night.
- **Design strategies:** night ventilation cooling; passive solar heating.

> **Why ρ·c·d (derivation).** Take 1 m² of wall of thickness d. Its volume is d × 1 m², so its mass is m = ρd. Heating it by ΔT takes Q = mcΔT = ρcd·ΔT. Per kelvin, that's ρcd joules per m². The units check: kg/m³ × J/(kg·K) × m = J/(m²·K).

**Worked example (mine, typical property values).** Areal heat capacity of 100 mm layers:
| Material | ρ (kg/m³) | c (J/kg·K) | ρcd for d = 0.1 m (kJ/m²K) |
|---|---|---|---|
| Dense concrete | 2,300 | 1,000 | **230** |
| Brick | 1,800 | 840 | **151** |
| Softwood timber | 500 | 1,600 | **80** |
- A 200 m² exposed concrete slab cooling by 2 K overnight releases 230,000 × 200 × 2 J = 92 MJ ≈ **25.6 kWh**. That's daytime heat absorbed by the slab rather than by the air, which is why the room stays cooler.

**What the model is, and isn't (slide 31):**
- "The building energy balance model is a simplified representation of how energy enters, leaves, and is stored in a building."
- Storage doesn't behave instantly.
- Storage depends on materials and thickness.
- Storage changes over time.

---

### 5. A home in winter (slides 33–37)
You're in your living room: **indoor 20 °C, outdoor 2 °C**. Heat flows from **inside to outside**.
- **Losses:** conduction (Q_trans), ventilation (Q_vent), infiltration (Q_inf).
- **Gains:** internal (Q_int), solar (Q_sol), heating (Q_HVAC).

In this lecture's style, the losses are written as positive magnitudes with a minus sign:
**Q_int + Q_sol + Q_HVAC − Q_trans − Q_inf − Q_vent = ΔS**
- If losses > gains, ΔS < 0: the **internal temperature drops**, or more heat input is needed.
- If **losses = gains**, ΔS = 0 and the internal temperature is constant:
  **Q_int + Q_sol + Q_HVAC − Q_trans − Q_inf − Q_vent = 0**, so **Q_HVAC = Q_trans + Q_inf + Q_vent − Q_int − Q_sol**.
- The slide shows 22 Gordon Street. "What design changes can we make to reduce Q_HVAC?" (Mine: insulate (↓Q_trans), seal (↓Q_inf), use heat-recovery ventilation (↓Q_vent), use south glazing to capture winter sun (↑Q_sol).)

**Worked example (mine).** Suppose the house's fabric has ΣUA = 150 W/K. Then Q_trans = 150 × (20 − 2) = 2,700 W. If Q_inf + Q_vent = 900 W, Q_int = 400 W and Q_sol = 200 W, then Q_HVAC = 2,700 + 900 − 400 − 200 = **3,000 W** to hold 20 °C.

> ⚠️ **Two sign styles; don't mix them.** In the general equation (section 4) each Q carries its own sign: a winter Q_trans is a negative number and there's a + in front. In the winter and summer examples here, Q_trans is a positive magnitude and the sign is written in front of it. Both give the same answer. Mixing them double-counts the minus sign.

---

### 6. A building in summer (slides 38–42)
Desired indoor **25 °C**, outdoor **35 °C**. Now heat flows **into** the building through the fabric and air exchange.
- **Gains:** internal, solar, conduction (Q_trans), ventilation (Q_vent), infiltration (Q_inf).
- Losses < gains, so the **internal temperature rises**:
  **Q_int + Q_sol + Q_trans + Q_inf + Q_vent = ΔS**.
- To hold the temperature (ΔS = 0), HVAC must remove the excess: **Q_int + Q_sol + Q_trans + Q_inf + Q_vent = −Q_HVAC** (Q_HVAC is negative: cooling).
- The slide shows UCL's Paul O'Gorman Building. "What design changes can we make to reduce Q_HVAC?" (Mine: external shading and low-g glazing (↓Q_sol), efficient lighting and equipment (↓Q_int), insulation (↓Q_trans), and exposed thermal mass with night purge ventilation.)

---

### 7. What can the model be used for? (slides 43–49)
**Uses:**
- early-stage design comparisons
- preliminary HVAC system sizing
- policy compliance and benchmarking
- rapid scenario testing in retrofit planning
- For detailed design, operational optimisation or spatially resolved analysis, use **dynamic simulation** tools (for example DesignBuilder) or hybrid approaches.

**Preliminary HVAC sizing (slides 44–46):**
- HVAC = Heating, Ventilation and Air-Conditioning.
- Estimates design loads simply, especially when detailed geometry or usage data isn't available yet.
- Allows quick comparisons between envelope options, orientations or retrofit strategies.
- **SAP and SBEM** (used for UK EPCs and Part L compliance) are based on **monthly** energy balance methods.
- **Heating design loads:** Q_int = 0, Q_sol = 0, Q_HVAC > 0 and ΔS = 0. The air temperature is held constant by the HVAC system, so there's no change in internal energy. (Details in Week 14.)
- **Cooling design loads:** Q_HVAC < 0 and ΔS = 0.
- Questions to ask: what should we account for when designing systems, and what are the uncertainties?

**Strengths (slide 47):**
- **simplicity and transparency:** fundamental thermodynamic principles, easy to understand, communicate and audit
- **low data requirements:** few inputs (suits early design)
- **quick computation:** fast enough for rapid scenario testing
- **whole-building metrics:** annual heating and cooling loads, benchmarking, compliance (SAP, EPC ratings)

**Weaknesses (slide 48):**
- **limited temporal resolution:** often annual or monthly averages, which can hide peak loads, occupancy-driven variation and control strategies
- **no spatial granularity:** usually a single thermal zone, ignoring room-level differences, zoning and façade-specific effects
- **simplified occupant behaviour:** static or generic internal gains, ventilation and usage, which can misrepresent real variation
- **inadequate for complex systems:** struggles with advanced HVAC, renewable integration or demand-side management

**Summary (slide 49):**
- Buildings are made of key components (roof, floor, walls, windows) and materials.
- The main heat transfer processes are conduction, convection and radiation.
- The building fabric is a system boundary that interacts with outdoor conditions.
- The building energy balance equation explains how a system's energy changes.
- It's used in design to understand how a proposed design and measures affect the indoor environment.
- It can calculate a building's heating and cooling loads.
- Bear in mind the strengths and weaknesses of any tool you use.

---

### 8. CW1 introduction and tutorial (second session)
> **About coursework:** CW1 was due **12:00 Thursday 26 November 2026** and has been submitted. This section records the guidance because the same rubric, rules and report advice carry over to CW2 (70%).

**Overview:** a portfolio of two courseworks.
- **CW1 (30%, up to 750 words):** "You are a building surveyor running a consultancy specialised in assessing the post-construction thermal performance of buildings' fabric and systems."
- **CW2 (70%, up to 2,500 words):** announced later (heating and cooling loads plus a simulation tool).

**Aims:** understand the physical principles behind energy balance calculations, including the impact of building characteristics and activity factors; understand building performance evaluation techniques; apply principles to determine heating and cooling loads; synthesise and analyse data with visualisation tools.

**Where to find information:** Moodle. "Everything you need to know about the coursework can be found in the brief." Data is provided for each task, and **input values vary across the cohort**.

**CW1 tasks:**
| Topic | What was asked |
|---|---|
| A: heat transfer and U-value | U-value of the wall from in-situ measurements at the Sustainability Centre (residential trip); U-value from the cross-section (theory); temperature at each layer interface; discuss assumptions |
| B: heat and mass transfer | For the Here East environmental lab HVAC (a demonstration was given): for a given inlet air flow rate, fan speed and heating, calculate the power delivered by the heating unit from the heater-outlet temperature T3; discuss assumptions |
| C: ventilation | Calculate the fresh-air requirement for occupants in a workplace of your choice; compare it with a given HVAC air flow rate; discuss how under-ventilation affects occupants and the building manager |

**Marking scheme (% of the 30% overall):**
| Item | % |
|---|---|
| A: calculation of tabulated and in-situ U-values and temperature drops, and assumptions | 23 |
| A: discussion of the practical implications of discrepancies | 10 |
| A: discussion of potential sources of the discrepancies between tabulated and in-situ U-values | 10 |
| B: calculation of the power delivered by the heating unit | 13 |
| B: discussion of assumptions | 10 |
| C: calculation of appropriate ventilation rates | 13 |
| C: discussion of the implications of under-ventilating | 10 |
| Presentation, language, references | 10 |
So about 49% is calculation and about 51% is discussion and presentation.

**Rubric bands (slide).** "High marks come not from doing more work, but from demonstrating the qualities described in the higher-grade bands."
- **~58%:** calculations mostly correct, basic discussion, some assumptions.
- **~72%:** well-justified assumptions, appropriate literature, clear presentation, good analysis.
- **~85%:** critical discussion, a wide range of quality literature, creative application, strong critique of limitations.
- UCL grades: A 70–100%, B 60–69.99%, C 50–59.99%, D 40–49.99% (all pass); E 1–39.99% fail; F 0–0.99% (no or minimal attempt).

**What does a good engineering report look like?** The slides contrast pairs of extracts:
| Bad | Good | Lesson |
|---|---|---|
| A long, hedged paragraph about "temperature changes and other stuff" affecting sustainability | "Global warming threatens sustainability by disrupting ecosystems, intensifying resource scarcity, and undermining long-term environmental resilience" | **Succinct and clear:** less is more |
| "People say that if you eat less… you'll probably lose weight eventually" | A claim with a source (NICE, 2025) | **Evidence-based argument:** cite documents and data sources |
| "Rainfall was 0.5 inches per hour, and runoff was about 800 litres a second" | "Rainfall intensity peaked at 12 mm/h… runoff exceeding 0.8 m³/s" | **Correct SI units** throughout |
| "PE = 3000 · 9.81 · 5 = 147150" with no units or explanation | The equation, each symbol defined with its unit, and PE = 3000 kg · 9.81 m/s² · 5 m = 147,150 J | **Define variables and carry units** |
| "Some routes support faster travel than others" | "Cyclists on segregated lanes averaged 18.2 km/h, nearly 3 km/h faster than on shared roads" | **Quantify** when you can |
| "The elephant has 147,150 J of potential energy" | The same number, plus what it assumes and the uncertainty (tree flexibility, movement, terrain) | **Critical thinking:** don't take things for granted |
| Seven temperatures listed in a sentence | The same data in a table (location against temperature) | **Tabulate** so patterns are visible |

**The temperature-table example.** "Can you quickly identify where the largest temperature drop occurs?"
| Location | Temperature (°C) | Drop to the next point (K) |
|---|---|---|
| Internal air | 20.0 | 1.3 |
| Internal surface | 18.7 | 0.8 |
| After plasterboard | 17.9 | 3.6 |
| After insulation | 14.3 | 2.5 |
| After blockwork | 11.8 | 1.6 |
| External surface | 10.2 | 5.2 |
| External air | 5.0 | n/a |
(The drop column is mine.)
- Within the wall, the largest drop is across a layer of the construction (3.6 K, labelled as ending "after insulation").
- But the largest drop overall is from the external surface to the outside air (**5.2 K**).
- **Critical check (mine).** In steady state the same heat flux passes every layer, so each drop is proportional to that layer's thermal resistance. The external surface resistance R_se is typically only 0.04 m²K/W, the smallest in the wall, so it should have the **smallest** drop, not the largest. Insulation should have the largest. These illustrative numbers therefore aren't physically consistent: exactly the kind of thing the "don't take things for granted" advice asks you to spot. (The layer labels may also be shifted by one interface.)

**Report structure:** sections A (heat transfer and U-value), B (heat and mass transfer), C (ventilation), then the bibliography and appendices (methods and evidence of calculations). For each task: **Method** (equations, inputs, sources), **Results** (U-values, interface temperatures), **Discussion** (why values differ, implications for retrofit).
- The slide's list says "Biography"; it means **Bibliography**.

**Good reports (from the rubric):** justified assumptions; several high-quality references; figures with informative captions; comparison of results; discussion linked to engineering practice; critical reflection on uncertainty; concise writing.
**Poor reports:** calculations without explanation; screenshots with no caption; unexplained equations; references only from lecture slides; descriptive discussion; no rationale for input values.

**Penalties:**
- **Word limit:** within the limit, no penalty. If the word count exceeds the specified maximum, a 10% reduction (not below the pass mark if the work merited a pass).
- **Late submission:** up to 2 working days (48 h) late, 10% reduction (not below the pass mark); 2–5 working days (48–120 h) late, mark capped at 40%; more than 5 working days late, a mark of 1%.

**GenAI (Category 2: assistive role).** GenAI may be used "in a limited, critical and responsible way." For example, input choices such as thermal conductivity strongly affect results, so robustly identify suitable values, cite them, and consider their variability and uncertainty. If you use GenAI, the appendix must give the system's name and version, publisher, URL, and a one-sentence description of how it was used.

---

### 9. Connections
- **Week 6:** the tutorial's ΔE = Q_in + W_in − Q_out is this lecture's E_In − E_Out = ΔE_System.
- **Week 8 (conduction):** Q_trans = ΣUA(T_out − T_in), and layer temperature drops ∝ R (the CW1 table).
- **Week 9 (convection and ventilation):** Q_inf and Q_vent = ρV̇c_pΔT; CW1 Topics B and C.
- **Week 14 (design loads):** the heating and cooling design cases sketched on slides 45–46, done in full.
- **Week 15:** primary versus delivered energy becomes carbon factors and heat pump COP.
- **Architecture:** thermal mass and passive solar design are architectural decisions (exposed slabs, masonry, orientation) that change the energy balance before any plant is chosen.
- **Computation (Python),** a steady-state winter balance:
  ```python
  UA = 150                      # sum of U*A for the fabric (W/K), assumed
  T_in, T_out = 20, 2           # slide's living-room example (degC)
  Q_trans = UA*(T_in - T_out)   # transmission loss magnitude (W)
  Q_air, Q_int, Q_sol = 900, 400, 200   # assumed air-exchange loss and gains (W)
  Q_HVAC = Q_trans + Q_air - Q_int - Q_sol   # from Q_int+Q_sol+Q_HVAC-losses = 0
  print(Q_trans, Q_HVAC)        # 2700 3000
  ```
  Line by line:
  1. ΣUA collects every fabric element's U-value times its area (Week 8 shows how to get U).
  2. The slide's temperatures.
  3. Loss magnitude, written the lecture's way (positive, with the minus sign in the balance).
  4. Assumed values for the other terms.
  5. Rearranged balance with ΔS = 0.
  6. Print: 2,700 W lost through the fabric, 3,000 W of heating needed.

## Flashcards
- Conservation of energy for a system :: E_In − E_Out = ΔE_System.
- Building energy balance :: Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS.
- Sign convention :: Heat into the building is positive. Q_int and Q_sol are always +; the others are ±.
- Primary, delivered and useful energy :: Primary at the source, delivered at the meter, useful as heat in the room.
- Four ways to reduce fuel use (slide 11) :: Reduce losses, increase solar use, better boilers and controls, use waste heat.
- Transmission :: Heat conducted through solid building elements.
- Convection :: Collective movement of groups of molecules in a fluid such as air.
- Key radiative path in buildings :: Short-wave solar radiation through windows.
- Key fabric elements :: Roof, external walls, ground floor, windows, doors.
- Areal heat capacity :: ρ·c·d in J/m²K.
- Specific heat capacity :: Heat needed to raise 1 kg by 1 K (J/kg·K).
- Effects of thermal mass :: Buffers temperature swings, cuts peak loads, delays daytime solar heat into the night.
- Design strategies using thermal mass :: Night ventilation cooling and passive solar heating.
- Winter balance (lecture form) :: Q_int + Q_sol + Q_HVAC − Q_trans − Q_inf − Q_vent = ΔS.
- Summer balance with cooling :: Q_int + Q_sol + Q_trans + Q_inf + Q_vent = −Q_HVAC.
- Constant indoor temperature :: ΔS = 0.
- Uses of energy balance models :: Early design comparisons, preliminary HVAC sizing, compliance and benchmarking, retrofit scenarios.
- UK compliance tools using monthly energy balances :: SAP and SBEM.
- Strengths of energy balance models :: Simple and transparent, low data needs, quick, good for whole-building metrics.
- Weaknesses of energy balance models :: Coarse time resolution, single zone, generic occupant behaviour, can't handle complex systems.
- CW1 weight and length :: 30%, up to 750 words.
- CW1 topics :: A: U-value (in-situ versus theory) and interface temperatures; B: lab heater power; C: ventilation adequacy.
- Rubric: what earns 85%? :: Critical discussion, wide quality literature, creative application, strong critique of limitations.
- Late by 2–5 working days :: Mark capped at 40%.
- GenAI category for BARC0001 coursework :: Category 2: assistive use, acknowledged in the appendix.

## Questions
- State the law of conservation of energy for a system and write the building energy balance with its sign convention. :: E_In − E_Out = ΔE_System. Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS, with heat into the building positive; Q_int and Q_sol always +, the others ±.
- Derive the areal heat capacity of a wall layer and find it for 100 mm of concrete (ρ = 2,300 kg/m³, c = 1,000 J/kgK). :: m per m² = ρd, so Q = ρcdΔT and the capacity per m² per K is ρcd = 2,300 × 1,000 × 0.1 = 230 kJ/m²K.
- A living room is at 20 °C with 2 °C outside. List the gains and losses and write the balance that sets the heating needed. :: Losses: Q_trans, Q_inf, Q_vent. Gains: Q_int, Q_sol, Q_HVAC. With ΔS = 0: Q_HVAC = Q_trans + Q_inf + Q_vent − Q_int − Q_sol.
- Suggest design changes that reduce Q_HVAC in winter and in summer. :: Winter: insulation, airtightness, heat-recovery ventilation, passive solar glazing. Summer: shading and low-g glass, efficient lighting and equipment, exposed thermal mass with night ventilation.
- Give two strengths and two weaknesses of the building energy balance model. :: Strengths: simple and transparent; low data and quick to compute. Weaknesses: coarse time resolution hides peaks; single zone ignores room differences (also generic occupants, poor for complex systems).
- (CW1 tutorial) Use the layer temperature table to find each temperature drop and critique the data. :: Drops 1.3, 0.8, 3.6, 2.5, 1.6 and 5.2 K. In steady state each drop ∝ R, and R_se (about 0.04 m²K/W) is the smallest, so a 5.2 K external film drop is implausible; the insulation should show the largest drop.
- Explain primary, delivered and useful energy with an electric-heating example. :: Useful heat 1,000 kWh. Direct electric gives 1,000 kWh delivered, but at about 40% power-station efficiency that's about 2,500 kWh primary. A 90% gas boiler needs about 1,111 kWh delivered.

## Quiz
- E_In − E_Out equals… | *ΔE_System | zero always | E_In + E_Out | the efficiency :: Conservation of energy with storage.
- Which terms in the building energy balance are always positive? | *Q_int and Q_sol | Q_trans and Q_vent | Q_HVAC and ΔS | Q_inf and Q_trans :: People, equipment and sunlight only add heat.
- Heat conducted through walls is called… | *transmission | infiltration | ventilation | insolation :: Q_trans.
- Areal heat capacity is… | *ρ·c·d in J/m²K | λ/d in W/m²K | m·c in J/K | ρ·V in kg :: Density × specific heat × thickness.
- For a constant indoor temperature… | *ΔS = 0 | Q_HVAC = 0 | Q_sol = 0 | Q_trans = Q_int :: No change in stored heat.
- In the summer example (25 °C inside, 35 °C outside), conduction is… | *a gain | a loss | zero | always negative :: Heat flows from hot outside to cooler inside.
- SAP and SBEM are based on… | *monthly energy balance methods | CFD | hourly dynamic simulation | measured bills only :: As stated on slide 44.
- A weakness of energy balance models is… | *no spatial granularity (single zone) | high data needs | slow computation | lack of transparency :: They usually treat the building as one zone.
- Thermal mass mainly… | *buffers temperature swings and shifts peak loads | eliminates heating demand | increases infiltration | raises the U-value :: Storage delays and smooths heat flows.
- CW1 was worth… | *30% | 70% | 50% | 10% :: CW2 is 70%.
- A report that lists seven temperatures in a sentence should instead… | *put them in a table | add more adjectives | remove the units | round them to whole numbers :: Tabulating makes patterns, such as the largest drop, visible.
- Submitting 3 working days late… | *caps the mark at 40% | costs 10% | gets 1% | has no penalty :: 2–5 working days late caps at 40%.
