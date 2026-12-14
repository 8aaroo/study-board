---
id: BARC0001-week-6
course: BARC0001
week: Week 6
title: Introduction to Building Physics and Energy, and the dimensions and units ("back to basics") tutorial
lecturer: Dr Sung Min Hong
sources: BARC0001 BPE Module Introduction 2026.pdf; BARC0001Dimensions and Units Tutorial 2026.pdf; Dimension and Unit Tutorial Questions 2026.pdf
related: BARC0001 Building Physics and Energy.pdf; BARC0001_Introduction to Energy Balance of Buildings 2026.pdf
---
## Summary
- **Building physics and energy** is "the study of the flows of energy, both natural and artificial, within and through buildings": air movement, thermal performance, ambient energy, biology. Buildings are dynamic systems that vary in space (climate down to room scale) and time (seasons, occupancy, system operation).
- **Why it matters:** we spend ~90% of our time indoors, and buildings are ~30% of global energy demand and CO₂ emissions. Atmospheric CO₂ was 380.60 ppm in August 2006 and 427.55 ppm in August 2026 (pre-industrial < 300 ppm). The IPCC (2021) estimates about 1.07 °C of human-caused warming.
- **Mitigation** reduces greenhouse gas emissions (insulation, efficient systems such as MVHR, on-site renewables such as PV). **Adaptation** adjusts to actual or expected climate impacts (passive solar design and green space for heatwaves, rainwater harvesting for drought, flood-resistant houses).
- It's not only carbon. Heating is ~78% of UK building emissions and ~21% of all UK emissions; 85% of UK homes are on the gas network. Fuel poverty affected 9.4% of households in England (2.36 million) in 2025, and 37% of UK energy was imported in 2022 (energy security).
- Building physics turns intuition into **evidence-based design**: from "add some insulation" to "x mm of insulation saves y kWh a year".
- **Module:** 15 credits (150 hours). Assessment is CW1 (30%, building monitoring data and physics calculations, due late November) and CW2 (70%, heating and cooling loads plus a simulation tool, due January 2027).
- **Dimensional homogeneity:** every term in an equation must have the same unit. Carry units through every step. Example: 30 MW for 20 minutes = 36 × 10⁹ J = 10 × 10³ kWh.
- **Tutorial (official answers):** ΔT = 6 K; 1 m³ of water = 1,000 kg; 150 N ÷ 9.8 = ~15 kg; 1.2 kW × 5 h = 6 kWh = 21,600 kJ; 120 kW × 45 min = 90 kWh = 324 MJ; "50 kW per year" is wrong (kW is power); ΔPE ≈ 2,038 J; duct air 16 (J/s); a sealed can is a closed system; a fridge with its door open in an adiabatic house **warms** the room; ΔE = 15 + 6 − 3 = 18 kJ.

## Key ideas
- Power (W, kW) is a **rate**; energy (J, kWh) is an **amount**. E = P·t. Confusing kW and kWh is the commonest and most costly units error in building energy work.
- 1 kWh = 1,000 W × 3,600 s = 3.6 × 10⁶ J = 3,600 kJ.
- A temperature **difference** of 1 °C equals 1 K. Heat flow depends on temperature differences, not absolute values.
- Mass (kg) and weight (N) are different: W = mg.
- Closed system: energy crosses the boundary, mass doesn't. Open system: mass crosses too. Isolated: neither.
- First law of thermodynamics: ΔE_system = E_in − E_out. Every joule of electricity used in a sealed room ends up as heat in it.
- Good design is performance-driven: comfort, health and wellbeing first, then minimum energy and carbon.

## Notes
> **Before you start: what this week builds on**
> - 🟢 A-level Physics and Maths: SI units and prefixes (k, M, G), unit conversion, W = mg, E = Pt, PE = mgh, KE = ½mv², density ρ = m/V.
> - 🟢 A-level Physics: the first law of thermodynamics (ΔU = Q + W), specific heat capacity.
> - 🟠 New: building-specific units (kWh, kWh/m²/year, W/m²K), closed and open systems in a building context, and the module's framing of energy, carbon, fuel poverty and energy security.
> - 🔁 ENGF0003: dimensional reasoning is also how you check every derivation there.

> **Notation (copy the course)**
> - E is energy (J or kWh), P power (W), t time (s or h).
> - ρ density (kg/m³), V volume (m³), m mass (kg), g = 9.8 or 9.81 m/s² (the tutorial uses both).
> - PE = mgh and KE = ½mv². Q_in and Q_out are heat in and out; W_sh,in is shaft work in; ΔE is the change in system energy.

### The big picture
This module is about numbers you can design with. Before U-values, heat balances and design loads, you need two habits: always attach units, and never mix up power and energy. Almost every wrong answer in building energy coursework comes from one of those.

---

### 1. What is building physics and energy about? (module intro slides 1–12)
**Module tutor:** Dr Sung Min Hong, Associate Professor of Building Performance Analysis, Deputy Director of Education (BSEER), Personal Academic Tutor. Expertise: data-driven building performance analysis, evaluating building performance, decarbonising the built environment.
**Session:** 14:00–16:00 introduction to the module; 16:00–18:00 units and dimensions tutorial.

**Definition:** "the study of the flows of energy, both natural and artificial, within and through buildings", including air movement, thermal performance, ambient energy and biology.
- Buildings are **dynamic systems** shaped by continuous variation:
  - **spatial** differences, from large-scale climate to small-scale room conditions, influence how heat, air and light move
  - **temporal** changes (seasons, occupancy, system operation) constantly shift a building's performance
- It helps us understand how buildings behave under different conditions, and how these flows shape comfort and energy use.

**The four groups of factors (slide diagram):**
| Group | Examples |
|---|---|
| Building fabric | Insulation, airtightness, glazing (solar gains), orientation, size, thermal mass |
| Building services | Heating system efficiency, distribution losses, controls, ventilation system |
| Building occupants | Occupancy schedule, occupant density, activities, desired comfort |
| External environment | External temperature, solar radiation (gains and lighting), wind, ground temperatures, pollutants, noise |

---

### 2. Why does it matter? (slides 13–28)
- Adults in modern societies spend **~90%** of their time indoors (homes, workplaces, vehicles), so buildings shape comfort, health and wellbeing.
- Buildings account for **~30%** of global energy demand and CO₂ emissions (sources: UCL, BPIE, UNEP, CCC, IEA; Global Status Report for Buildings and Construction 2025/2026).
- **Climate change** makes building performance a critical societal challenge. Consider the carbon cycle, including the extra greenhouse gases from human activity.
- Global energy demand keeps growing: it grew by **1.3% in 2025**. The slide's chart shows dips for the Global Recession and Covid-19.
- **CO₂ concentration** has risen sharply in the past 100 years: pre-industrial **< 300 ppm**; Mauna Loa readings **380.60 ppm (August 2006)** and **427.55 ppm (August 2026)** (NASA).
- **IPCC (2021), Sixth Assessment Report:**
  - human influence on the climate system is clear
  - human activities have caused approximately **1.07 °C** of warming above pre-industrial levels
  - 1.5 °C and 2 °C of warming will be exceeded during the 21st century unless deep reductions in CO₂ and other greenhouse gases happen in the coming decades
- News items: the UN admits exceeding the Paris Agreement's 1.5 °C target is "unavoidable"; sinking Pacific island states.

**Mitigation versus adaptation:**
| | Mitigation | Adaptation |
|---|---|---|
| Definition | "making the impacts of climate change less severe by preventing or reducing the emission of greenhouse gases (GHG) into the atmosphere" (EEA) | "adjustments in ecological, social, or economic systems in response to actual or expected climatic stimuli and their effects or impacts" (UNFCCC) |
| Building design examples | Improve thermal performance (insulation); switch to more efficient systems (MVHR); install on-site renewables (PV). See London Plan policy SI2 | Heatwaves: passive solar design, urban green space, thermal comfort criteria. Drought: rainwater harvesting. Coastal flooding and sea-level rise: flood-resistant houses (UNEP) |
Good design does **both**.

**It's not just about energy, carbon or climate (slides 27–28):**
- Including indirect emissions (for example from electricity generation), heating buildings makes up **~78% of all building emissions** and **~21% of all UK emissions**.
- **85%** of UK homes are on the gas network, using fossil fuels (EST 2021).
- **Fuel poverty:** a household is fuel poor if its required fuel costs are above average (the national median) and spending that amount would leave a residual income below the poverty line. In 2025 an estimated **9.4% of households (2.36 million)** in England were in fuel poverty. "Evidence strongly suggests that growing up and living in cold homes and poor housing have a direct and detrimental effect on health" (Whitehead et al., 2022).
- **Energy security:** "the uninterrupted availability of energy sources at an affordable price" (IEA). Supply issues (for example Russia halting gas through Nord Stream 1 in August 2022) raise prices for consumers. **37%** of UK energy was imported in 2022, the highest since 2015 as Covid lockdown restrictions eased.

---

### 3. How can building physics help design "good" buildings? (slides 29–34)
**What makes a building "good"?**
| Key aspect | Question | Examples |
|---|---|---|
| Functionality | Does it serve its intended purpose well? | Clear circulation, inclusive access, adaptability to future use |
| Sustainability | Does it minimise environmental impact across its lifecycle? | Passive design, low-carbon materials, renewables |
| Aesthetic quality | Does it contribute positively to its surroundings and cultural context? | Proportion, materiality and detailing in harmony with the site |
| User experience | Is it comfortable, healthy and inclusive for occupants? | Daylight, ventilation, thermal comfort |
| Social value | Does it support community, equity and wellbeing? | Public space, affordability, cultural relevance |
| Contextual fit | Does it respond to its site, climate and culture? | Local materials, vernacular forms |

**What makes a building sustainable?**
| Key aspect | Question | Examples |
|---|---|---|
| Energy efficiency | Does it reduce energy demand and use low-carbon sources? | Passivhaus principles, solar PV, air-source heat pumps |
| Material selection | Are materials responsibly sourced and low in embodied carbon? | FSC-certified timber, recycled aggregates, lime-based mortars |
| Water management | Does it conserve water and manage rainfall responsibly? | Low-flow fittings, rainwater harvesting |
| Indoor environment | Is it healthy, comfortable and supportive of wellbeing? | Natural ventilation, daylighting, acoustic comfort |
| Lifecycle thinking | Is it designed for longevity, adaptability and circularity? | Modular construction, design for disassembly, retrofit-ability |
"Good design is not just aesthetic, it is performance-driven."

**From intuition to evidence:** building physics gives the tools to quantify these ideas.
| Heat path | Intuition-based | Evidence-based |
|---|---|---|
| Transmission through the envelope | "If you add some insulation to the walls, you'll save quite a bit on heating costs" | "If you add x mm of insulation to the external walls and roofs, you'll reduce the heat loss by x kWh over the year" |
| Solar gains through glazing | "Adding shading will reduce overheating" | "Shading that blocks x% of solar radiation reduces solar gains by y kWh during summer" |
| Fresh-air ventilation | "Opening a window will help with fresh air" | "x m² of opening area gives y fresh air per person, keeping CO₂ within the recommended limit of z ppm" |
- Building physics "allows designers to manipulate the thermal and environmental characteristics of buildings to achieve performance criteria without necessarily relying on energy consuming building services installations" (Royal Academy of Engineering).
- **Case study: UCL School of Slavonic and East European Studies (SSEES)**, a low-energy ventilation and cooling strategy in an urban heat island (Short et al., 2004; 2009).
- "The most important priority in any building is the comfort, health and wellbeing of its occupants. Everything else follows from that."

---

### 4. What you will learn this term (slides 35–44)
**Aim:** "to introduce core building physics principles contextualised to energy-conscious building design and operation."

**Intended learning outcomes:**
- understand the physical principles and parameters behind a building's energy balance, including the impact of building and activity factors
- apply them to find a building's heating and cooling loads
- understand and monitor the thermophysical performance of real buildings
- critically analyse the parameters affecting thermal performance and their impact on energy calculations
- appreciate the effect of thermal bridging and thermal mass on energy performance
- use visualisation tools for simplified design calculations to synthesise and analyse data

**Key topics:** units and dimensions; thermodynamics and heat and mass transfer; the building energy balance equation; cooling and heating loads; renewable energy technologies; building performance modelling and software. Each topic covers the most important equations, the most significant parameters, and the principles applied to buildings.

**Timetable (2026):**
| Date | 14:00–16:00 (Maths 505, Gordon St) | 16:00–18:00 (LG11, Bentham House) |
|---|---|---|
| 08/10 | Introduction to BP&E | Back to basics tutorial |
| 15/10 | Introduction to the heat balance model | CIBSE talk, CW1 introduction and tutorial |
| 22/10 | Heat transfer: conduction 1 | Conduction tutorial |
| 29/10 | 10:00–12:00 convection, advection, ventilation and infiltration (Here East mezzanine) | 13:00–15:00 lab day: environmental labs (Here East) |
| 05/11 | Residential trip | |
| 12/11 | Reading week | |
| 19/11 | Heat transfer: radiation | Buildings and occupants, internal heat gains |
| 26/11 | Heat transfer: solar radiation | Solar radiation tutorial |
| 03/12 | Heating and cooling design loads, CW2 introduction | "Design Practice" (guest lecturers Ian Durbin and Ian Taylor) |
| 10/12 | Low carbon technologies | Low carbon technologies tutorial |
| 17/12 | Building performance modelling 1 | Building performance modelling 2, CW2 Q&A, term reflection |

**Learning outcomes (formal):**
- a global perspective on limited fossil fuel resources, carbon emissions and climate change, and their consequences for environmental and structural design, engineering and regulation in the built environment
- basic thermodynamics, and heat and mass transfer principles for building energy supply and demand
- identify basic heat and mass transfer mechanisms and do simple calculations on building components and services
- identify energy transfer mechanisms and do energy and mass transfer calculations to assess building performance and the influence of services
- explore how passive building systems (materials, orientation, glazing, thermal mass, technologies) affect the energy balance, and apply them creatively in design
- use "shoebox" building physics models to explore how environmental design features affect the internal environment and energy use

**People:** PGTAs Ying Yan Li (UCL IEDE) and Zoe Xie (UCL Energy). Guest lecturers: Jalal Ahmed (UCL Energy), Ian Durbin (Hoare Lea), Dr Samuel Stamp (UCL IEDE), Ian Taylor (FCBStudios).

**Learning hours and assessment:** 15 credits = 150 study hours. Lectures with practical examples and discussion (up to 2 h) plus tutorials with exercises and calculations (up to 2 h).
- **CW1 (30%):** building monitoring data analysis and building physics calculations, due late November 2026.
- **CW2 (70%):** building heating and cooling loads and use of a simulation tool, due January 2027.
- All communication is on Moodle. Use the **Moodle forum**: give posts a meaningful subject, check whether your question has been asked already, and contribute. Staff check it regularly.

---

### 5. Dimensions and units (tutorial deck, slides 1–12)
**Why do we need dimensions and units?**
- To describe natural phenomena by measuring them. Each measurement is associated with a physical quantity (such as the length of an object).
- In building design, **dimensions** are the measurable physical properties of a structure or its components. **Units** give those numbers meaning and scale.

**Group exercise:** list all the dimensions to measure when designing a lecture theatre that minimises energy use while keeping comfort and function.
- Physical: room size, window area, wall thickness.
- Environmental: sunlight exposure, temperature variation, humidity, wind direction.
- Usage patterns: occupancy rates, time of use, equipment load.

**Units of measurement:** "a standard quantity of a defined magnitude, adopted by convention or law, used to quantify and express the size or magnitude of other quantities of the same kind." To report a measurement so that others understand and can reproduce it, you need a **measurement standard**, which must:
- be readily accessible and have a property that can be measured reliably
- give the same result for different people in different places "throughout the Universe"
- not change with time

**Systems in use (slide 8):** the **metric system, SI** (Système International): simple and logical, decimal relationships between units, used for science and engineering in most of the world including the UK. The **English** system: British Imperial and US Customary units.

**Why clarity matters (slide 9):**
- At UCL, including coursework:
  - **avoids confusion**: "heat loss is 500" means nothing. 500 what, joules or watts?
  - **supports credibility**: clear units show you understand the physics and the conventions
  - **enables peer review**: others can only replicate or critique dimensionally sound work
- In design practice:
  - **prevents costly errors**: a misused unit (inches versus millimetres) can cause underperforming insulation or structural failure
  - **ensures interoperability**: systems and components must align dimensionally
  - **supports simulation accuracy**: software relies on correct units; errors can invalidate a whole design

**Dimensional homogeneity (slide 11).** "All equations have to be dimensionally homogeneous; every term in an equation has to have the same unit."

**Worked example (slide 11):** how much electricity, in J and kWh, does a power plant rated at 30 MW produce in 20 minutes at rated power?
- In joules: E = P·t = 30 MW · 20 min = (30 · 10⁶) W · (20 · 60) s = (30 · 10⁶) J/s · 1200 s = 36000 · 10⁶ J = **36 · 10⁹ J**.
- In kWh: E = 30 MW · 20 min = (30 · 10³) kW · 20 · (1/60) h = (30 · 10³) kW · (1/3) h = **10 · 10³ kWh**.
- Check (mine): 10,000 kWh × 3.6 × 10⁶ J/kWh = 3.6 × 10¹⁰ J = 36 × 10⁹ J. ✓

**Tips (slide 12):**
- Include the units for every quantity and carry them through the entire calculation.
- Don't drop units early and then attach the expected unit at the end.
- If you carry units at every step, a wrong unit in the answer exposes the error.

> **Why carrying units works.** Units obey algebra. kW × h = kWh, W × s = J, and J/s × s = J. If you end up with kW/h or J·s for an energy, you've divided where you should have multiplied. The units check the physics for free.

---

### 6. Tutorial questions with the official answers (slides 13–24)
**Q1.** A south-facing studio warms from 22 °C to 28 °C. (a) What is the increase in kelvin? (b) Why do designers care about temperature differences rather than absolute temperatures?
- **Official answer:** (a) **6 K**, because a change of 1 °C equals a change of 1 K. (b) Heat flow depends on temperature **differences**, not absolute temperature. A 6 K rise tells us how much extra heat entered the space and whether comfort thresholds were exceeded.
- Why (mine): T(K) = T(°C) + 273.15. Subtracting two temperatures cancels the 273.15, so differences are identical in °C and K. But never use °C in a formula that needs absolute temperature, such as Stefan–Boltzmann (Week 12).

**Q2.** A concrete slab needs about 1 m³ of water while it cures. Estimate the weight of the water. Can you carry it?
- **Official answer: No.** m = ρ·V = 1,000 kg/m³ · 1 m³ = **1,000 kg**.
- ⚠️ **Wording note:** the question asks for **weight**, but the answer gives **mass**. The weight is W = mg = 1,000 × 9.81 = **9,810 N** (about 9.8 kN). In everyday language "weight" often means mass, but in engineering they're different quantities with different units.

**Q3.** A façade shading panel exerts a downward force of 150 N on its bracket. What is its mass, and why does mass matter for design?
- **Official answer:** F = m·g, so m = F/g = 150 N / 9.8 m/s² = **~15 kg** (15.3 kg). Mass matters because heavier elements need stronger fixings and are more affected by wind loads, which can increase stress on the façade.

**Q4.** A small heat pump uses 1.2 kW of electricity for 5 hours. How much energy in (a) kWh and (b) kJ? Why does it matter?
- **Official answer:** E = P·t = 1.2 kW · 5 h = **6 kWh**. In kJ: 6 kWh × 3600 = **21,600 kJ** (21.6 MJ). Energy use matters because it affects running costs, comfort and carbon emissions.
- ⚠️ **Units note:** the slide writes "E = 6 kWh · 3600 s = 21,600 kJ". Taken literally, kWh × s isn't kJ. The step is 6 kWh × (3,600 kJ per kWh), because 1 kWh = 1 kJ/s × 3,600 s = 3,600 kJ. The number is right; write the conversion factor with its units.

**Q5.** An office HVAC system has a peak demand of 120 kW and runs at peak for 45 minutes during a heatwave. How much energy, in kWh and J?
- **Official answer:**
  - E = (120 · 10³) J/s × (45 × 60) s = (120 · 10³) J/s × 2,700 s = **324 · 10⁶ J = 324 MJ**.
  - E = 120 kW × 45 min × (1 h/60 min) = 120 kW × 0.75 h = **90 kWh**.
- Check (mine): 90 kWh × 3.6 MJ/kWh = 324 MJ. ✓

**Q6.** A design team says a small wind turbine "will generate 50 kW of electricity per year." Is this correct? Why does confusing kW and kWh cause major errors?
- **Official answer: No.** kW is a unit of **power**, not energy. Annual generation must be in kWh or MWh. Energy demand and carbon calculations use kWh, so mixing units gives unrealistic predictions.
- Illustration (mine): a 50 kW turbine running flat out all year would make 50 × 8,760 = 438,000 kWh. At a realistic small-turbine capacity factor of about 20%, it makes about 88,000 kWh. "50 kW per year" could mean either, or nothing.

**Q7.** A 52 kg package is lifted 4 m from the floor to a top shelf. How much does its potential energy increase? Why does PE matter in building design and services engineering?
- **Official answer:** ΔPE = PE₂ − PE₁ = mg(h₂ − h₁) = 52 kg · 9.81 m/s² · 4 m = **~2,038 J**. Any mechanical lifting system (goods lifts, dumbwaiters, automated storage) uses energy in proportion to the change in potential energy of the load.
- ⚠️ **Slide arithmetic:** with g = 9.81, 52 × 9.81 × 4 = **2,040 J** (2,040.5). The slide's 2,038 J comes from g = 9.8. Either is fine as an estimate; just be consistent with the g you state.

**Q8.** Air moves through a duct at 4 m/s with a mass flow rate of 2 kg/s. Find the kinetic energy of the moving air.
- **Official answer:** KE = ½mv² = ½ × 2 kg × (4 m/s)² = 1 kg × 16 m²/s² = **16 J**. This affects fan power, because fans must supply enough energy to keep air moving.
- ⚠️ **Units error on the slide.** The data is a mass flow **rate** (kg/s), not a mass. So ½ṁv² is a kinetic energy **flow rate**: ½ × 2 kg/s × 16 m²/s² = **16 J/s = 16 W**. That's the more useful answer anyway, since it is the minimum power a fan must keep supplying. A good example of why carrying units through catches errors.

**Q9.** A can of soft drink at room temperature is put in the fridge. Would you model it as a closed system?
- **Official answer: Yes.** A closed system allows energy transfer (such as heat) but not mass exchange. Heat flows from the drink to the colder air in the fridge; no liquid or gas enters or leaves the sealed can.

**Q10.** An adiabatic (perfectly insulated) house has a fridge with its door open, plugged into the wall socket. What happens to the room's average temperature?
- **Official answer:** the average temperature **increases**, because electrical energy enters the system through the socket.
- Why (mine): take the whole house as the system. The fridge only moves heat from its inside to its back coils; that moving is internal to the system. The only energy crossing the boundary is electricity, and all of it ends up as heat. With the door open, the cooling and heating mix in the same room, so the net effect is the electrical input warming it. This is also why every appliance counts as an internal gain (Week 14).

**Q11.** A system has Q_in = 15 kJ, shaft work W_sh,in = 6 kJ, and Q_out = 3 kJ (diagram: heat in at the bottom, a paddle wheel doing work on the right, heat out at the top). Does its total energy increase or decrease, and by how much?
- **Official answer: increase.** ΔE = Q_in + W_sh,in − Q_out = 15 kJ + 6 kJ − 3 kJ = **18 kJ**.
- This is the system energy balance E_in − E_out = ΔE_system that Week 7 turns into the building energy balance.

> ⚠️ **Common mistakes in this tutorial's topics**
> - **kW versus kWh.** kW measures how fast; kWh measures how much.
> - **Mass versus weight.** kg versus N; multiply by g.
> - **Minutes in E = P·t.** Convert to hours (for kWh) or seconds (for J) first: 45 min = 0.75 h = 2,700 s.
> - **Mass flow rate treated as a mass.** kg/s × m²/s² = W, not J.
> - **Thinking an open fridge cools a sealed room.** Energy in from the socket must end up as heat.

---

### 7. Connections
- **Week 7 (energy balance):** Q11's ΔE = Q_in + W_in − Q_out becomes Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS.
- **Weeks 8–9:** U-values (W/m²K) and ventilation heat flows (ρV̇c_pΔT, in W) are rates. Multiply by hours to get kWh.
- **Week 15:** PV and heat pump outputs, carbon factors in kgCO₂/kWh, and the fuel-poverty and energy-security context.
- **ENGF0003:** dimensional homogeneity is a quick check on any equation you derive.
- **Computation (Python),** carrying units as conversion factors:
  ```python
  kW, h = 1e3, 3600          # 1 kW in W, 1 hour in s
  kWh = kW * h               # 1 kWh in J = 3.6e6
  E = 120*kW * 0.75*h        # Q5: 120 kW for 45 min, in J
  print(E/1e6, E/kWh)        # 324.0 MJ and 90.0 kWh
  ```
  Line by line:
  1. Define units as numbers in SI base units: a kilowatt is 1,000 W and an hour is 3,600 s.
  2. A kilowatt-hour is their product, 3.6 × 10⁶ J.
  3. Multiplying by unit names keeps the calculation readable and dimensionally honest.
  4. Divide by the unit you want to express the answer in.

## Flashcards
- Building physics and energy (definition) :: The study of the flows of energy, both natural and artificial, within and through buildings.
- Four groups of factors in building performance :: Building fabric, building services, occupants, external environment.
- Time spent indoors :: About 90%.
- Buildings' share of global energy and CO₂ (module intro) :: About 30%.
- Atmospheric CO₂, Mauna Loa :: 380.60 ppm in August 2006; 427.55 ppm in August 2026; pre-industrial below 300 ppm.
- Human-caused warming (IPCC 2021) :: About 1.07 °C above pre-industrial.
- Mitigation :: Reducing or preventing greenhouse gas emissions (insulation, MVHR, PV).
- Adaptation :: Adjusting to actual or expected climate impacts (passive solar design, rainwater harvesting, flood-resistant houses).
- Heating's share of emissions :: About 78% of building emissions and 21% of all UK emissions.
- UK homes on the gas network :: 85% (EST 2021).
- Fuel poverty in England (2025) :: 9.4% of households, 2.36 million.
- Energy security (IEA) :: The uninterrupted availability of energy sources at an affordable price.
- UK energy imported in 2022 :: 37%.
- BARC0001 assessment :: CW1 30% (monitoring data and calculations) and CW2 70% (heating and cooling loads plus a simulation tool).
- Measurement standard requirements :: Accessible and reliably measurable; the same result everywhere; unchanging with time.
- Dimensional homogeneity :: Every term in an equation must have the same unit.
- 30 MW for 20 minutes :: 36 × 10⁹ J = 10 × 10³ kWh.
- 1 kWh in joules :: 3.6 × 10⁶ J (3,600 kJ).
- A rise from 22 °C to 28 °C :: 6 K.
- Mass of 1 m³ of water :: 1,000 kg (weight about 9,810 N).
- Mass of a panel exerting 150 N :: About 15 kg (150/9.8).
- 1.2 kW for 5 hours :: 6 kWh = 21,600 kJ.
- 120 kW for 45 minutes :: 90 kWh = 324 MJ.
- "50 kW per year" :: Wrong: kW is power; annual output must be in kWh or MWh.
- PE gain of 52 kg lifted 4 m :: About 2,040 J (2,038 J with g = 9.8).
- Kinetic energy flow, 2 kg/s at 4 m/s :: 16 J/s = 16 W.
- Closed system :: Energy crosses the boundary but mass does not (a sealed can).
- Open fridge in an adiabatic house :: The room warms: electrical energy enters and ends up as heat.
- Q_in 15 kJ, W_sh,in 6 kJ, Q_out 3 kJ :: ΔE = +18 kJ.

## Questions
- (Tutorial Q5) An HVAC system draws 120 kW for 45 minutes. Find the energy in J and kWh, showing units at every step. :: (120 × 10³ J/s)(2,700 s) = 324 × 10⁶ J. 120 kW × 0.75 h = 90 kWh.
- (Tutorial Q6) Explain what's wrong with "the turbine will generate 50 kW per year" and why it matters. :: kW is power, not energy; annual generation is in kWh or MWh. Demand and carbon calculations use kWh, so the mix-up gives meaningless or wildly wrong annual figures.
- (Tutorial Q10) Explain why an open fridge in a perfectly insulated house raises the average room temperature. :: Take the house as the system. Only electrical energy crosses the boundary; the fridge just moves heat around inside. ΔE = W_elec > 0, so the room warms.
- (Tutorial Q11) Find ΔE for Q_in = 15 kJ, W_sh,in = 6 kJ and Q_out = 3 kJ. :: ΔE = 15 + 6 − 3 = 18 kJ (an increase).
- (Tutorial Q8) Find the kinetic energy carried by duct air at 4 m/s with a mass flow of 2 kg/s, and state the correct unit. :: ½ṁv² = ½ × 2 × 16 = 16 J/s = 16 W: a rate, because ṁ is in kg/s.
- (Slide 11) A 30 MW plant runs for 20 minutes. Find the energy in J and kWh. :: 30 × 10⁶ W × 1,200 s = 36 × 10⁹ J. 30 × 10³ kW × (1/3) h = 10 × 10³ kWh.
- Distinguish mitigation and adaptation, with two building examples of each. :: Mitigation reduces emissions: insulation, heat recovery ventilation, PV. Adaptation copes with impacts: shading and passive cooling for heatwaves, rainwater harvesting, flood-resistant design.
- Give three reasons, apart from carbon, why building energy performance matters in the UK. :: Fuel poverty (9.4% of English households in 2025) and health effects of cold homes; energy security (37% imported in 2022, gas price shocks); running costs and comfort.

## Quiz
- Which unit is an amount of energy? | *kWh | kW | W/m²K | kW/h :: kW is a rate; kWh = kW × h is an amount.
- A rise from 22 °C to 28 °C is… | *6 K | 279 K | 301 K | 6 °F :: Differences are the same in °C and K.
- 1 kWh equals… | *3.6 MJ | 1,000 J | 3,600 J | 60 kJ :: 1,000 J/s × 3,600 s.
- A 120 kW system running for 45 minutes uses… | *90 kWh | 5,400 kWh | 160 kWh | 2.7 kWh :: 120 × 0.75 h.
- The mass of a panel pressing 150 N on its bracket is about… | *15 kg | 150 kg | 1,470 kg | 1.5 kg :: m = F/g.
- A sealed can cooling in a fridge is… | *a closed system | an open system | an isolated system | not a system :: Heat crosses the boundary; mass doesn't.
- An open fridge in an adiabatic house makes the room… | *warmer | colder | unchanged | colder, then warmer :: All the electrical input ends up as heat inside.
- Q_in = 15 kJ, W_sh,in = 6 kJ and Q_out = 3 kJ give ΔE = … | *+18 kJ | +24 kJ | +12 kJ | −18 kJ :: Inputs minus outputs.
- ½ × (2 kg/s) × (4 m/s)² has units of… | *W (J/s) | J | kg | N :: A mass flow rate makes it a kinetic energy flow rate.
- Mitigation means… | *reducing greenhouse gas emissions | adjusting to climate impacts | insuring buildings | moving to a cooler climate :: Adaptation is adjusting to impacts.
- In BARC0001, CW2 is worth… | *70% | 30% | 50% | 100% :: CW1 is 30%.
- The 2026 Mauna Loa CO₂ reading on the slide is… | *427.55 ppm | 380.60 ppm | 300 ppm | 1.07 ppm :: 380.60 ppm was August 2006.
