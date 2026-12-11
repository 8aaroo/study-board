---
id: BARC0001-week-15
course: BARC0001
week: Week 15
title: Low and zero carbon technologies: net zero, heat pumps, district heating, PV, wind, matching supply and demand (with tutorial)
lecturer: Dr Sung-Min Hong
sources: BARC0001_Low Carbon Technologies 2026.pdf; BARC0001_Low Carbon Technologies Tutorial 2026.pdf
related: BARC0001_Buildings and Solar Radiation 2026.pdf; BARC0001_Heating and Cooling Design Loads 2026.pdf
---
## Summary
- Buildings account for about 30% of global energy demand and CO₂, and people spend about 90% of their time indoors. Net zero means no net release of greenhouse gases. In principle that means electrifying buildings (heat pumps) and supplying them with green electricity, but green supply is limited: UK projections show demand falling from 944 to 374 TWh while zero-carbon supply rises from 153 to 374 TWh by 2050. So **reducing demand is essential**.
- Design hierarchy (London Plan): **Be lean** (cut demand), **be clean** (supply heat efficiently, e.g. CHP or heat networks), **be green** (renewables), then **offset** what remains.
- **Heat pumps** move heat from outside air, ground or water using electricity. COP = useful heat ÷ electricity in. Air-source COP > 2.5 against about 90% for a modern gas boiler. COP falls as the temperature lift grows, so it is lowest on the coldest days, when demand peaks. As the grid decarbonises, a heat pump's emissions keep falling; a gas boiler's cannot.
- **District heating** (e.g. UCL's Bloomsbury Heat and Power Network): one efficient central plant serves many buildings through insulated pipes.
- **PV:** a semiconductor turns photons into DC electricity. Capacity is in watts peak (Wp, at 1000 W/m² and 25 °C). There are about 25% system losses (inverter, wiring, temperature, dust, shading). Panels are 19–24% efficient and last 25–30 years. The UK gets about 1000 kWh/m²·year, best facing south at about 30° tilt.
- **Wind:** P = ½ρAv³, so power grows with the **cube** of wind speed and the square of the diameter. The Betz limit is 59.3% (about 50% in practice). A site needs at least 5 m/s on average. Urban sites are poor (about 10× less resource than exposed sites).
- **The key message:** buildings differ in *when* they use energy, not just how much. Space heating peaks in winter, almost opposite to solar. Mismatch is handled by storing, shifting demand, sharing via the grid, or backing up and curtailing.
- **Tutorial (21 Gordon Square):** site analysis, sketching demand curves, a spreadsheet model of a flat's demand vs PV supply. A June clear day gives 76% PV cover; a January day with the heat pump on gives only 14%.

## Key ideas
- Decarbonising buildings has three parts: cut demand, electrify heat, decarbonise electricity. The scenario Sankey diagram shows all three in most net-zero pathways.
- COP > 1 because a heat pump *moves* heat rather than making it. The electricity drives the compressor, and the extra heat comes from the environment.
- Carbon per kWh of heat = delivered energy × carbon factor. For heat pumps, delivered energy = useful heat ÷ COP.
- PV output follows irradiance and falls as cells get hotter. Wp is rated under standard test conditions, not real ones.
- Wind power ∝ v³: a site with 1.5× the wind speed gives about 3.4× the power, and in practice even more energy (more hours above cut-in).
- A power curve has cut-in, rated and cut-out speeds. Below cut-in there is no output; above cut-out the turbine stops for safety.
- Supply and demand matching: cooling tracks the sun (good for PV); hot water is the flattest load (suits solar thermal and year-round plant); heating is the worst match for solar.
- Technology choice depends on the site: shading, heritage, space for ground loops or outdoor units, noise, wind quality, and network proximity.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 GCSE/A-level Physics: kinetic energy ½mv², power = energy/time, efficiency = useful output/input, P = VI, gravitational potential energy mgh, DC vs AC.
> - 🟢 A-level Maths: scaling with powers (v³, D²), percentages, area of a circle.
> - 🔁 Week 7: the heat balance Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS, which sets the demand.
> - 🔁 Weeks 12–13: solar irradiance, tilt and orientation, sun angles, and the 1000 W/m² peak. The PV and solar thermal yield depend on them.
> - 🔁 Week 14: heating and cooling design loads, the peak demands that a technology must meet.
> - 🟠 New at university: COP/SCOP; carbon factors (kgCO₂e/kWh); Wp and standard test conditions; Betz limit, tip speed ratio, power curves; demand and supply profiles; balancing strategies; London Plan energy hierarchy.

> **Notation and units used in the lecture**
> - Energy in kWh (1 kWh = 3.6 MJ); national energy in TWh_e. Power in W, kW, MW, GW; PV capacity in Wp.
> - CoP/COP: coefficient of performance. SCoP: seasonal COP. SPF: seasonal performance factor.
> - Wind: P_wind = Ė = ½ṁv² = ½ρAv³, with ṁ the mass flow rate, v the wind speed, ρ the air density and A the swept (control) area. P_mech = MΩ = M2πn, with M the torque, n the rotational speed and Ω the angular velocity. Continuity: ṁ = ρA₁v₁ = ρSv = ρA₂v₂. Cp is the overall turbine efficiency (power coefficient).
> - Hydro: P_hydro = ρ·q·g·h·η.

### The big picture
You've spent the term learning how heat moves through a building and how much heating and cooling it needs. This lecture asks: **where does that energy come from, and when?** It is the link between building physics and climate goals. It is also a design question for you as an architect-engineer: roof form, orientation and plant space decide whether PV, heat pumps or a network connection are possible at all.

**Session plan:** 11:00–13:00 LZC technologies (lecture), 14:00–16:00 LZC tutorial.
**Learning outcomes:**
- Explain why building energy demand varies over time.
- Interpret simple daily and seasonal demand profiles.
- Compare the supply profiles of different LZC technologies.
- Judge whether a technology suits a building type.
- Understand that decarbonisation depends on matching supply and demand.

---

### 1. Why buildings matter, and net zero (slides 4–9)
- Adults in modern societies spend **about 90%** of their time indoors (homes, workplaces, vehicles), so buildings shape comfort, health and wellbeing.
- Buildings account for **about 30%** of global energy demand and CO₂ emissions (UCL, BPIE, UNEP, CCC, IEA).
- **Net zero carbon:** an activity that causes **no net release** of CO₂ and other greenhouse gases.
- In principle it is simple: **electrify** buildings (e.g. heat pumps) and supply them with **green/renewable** electricity. But green electricity supply is **limited**.
- **UK trajectory (slide 8):** total energy demand falls from **944 TWh** today to **374 TWh** by 2050, while zero-carbon supply grows from **153 to 374 TWh**. They meet only because demand drops by about 60%.
  - Decarbonising the grid alone is not a viable option. **Reducing demand is essential.**
- **Designing net-zero buildings (London Plan, Policy SI2):**
  1. **Be lean:** minimise energy demand by improving efficiency.
  2. **Be clean:** provide heat using efficient technologies (e.g. CHP, heat networks).
  3. **Be green:** meet the demand with renewable energy.
  4. **Offset:** offset the remaining CO₂ by other means.

**What sets demand (slide 10, using 22 Gordon Street as the example):**
- **Building fabric:** insulation, airtightness, glazing (solar gains), orientation, size, thermal mass.
- **Building services:** heating system efficiency, distribution losses, controls, ventilation.
- **Occupants:** schedule, density, activities, desired comfort.
- **External environment:** temperature, solar radiation (gains and daylight), wind, ground temperatures, pollutants, noise.
- All of these feed the heat balance Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS (🔁 Week 7).

---

### 2. Heat pumps (slides 12–17)
**How they work.** A refrigerant circulates in a closed loop, picking up heat outside and releasing it inside:
1. **Evaporator (1→2):** cool liquid refrigerant absorbs heat from the outdoor air or ground and evaporates.
2. **Compressor (2→3):** electricity compresses the vapour, raising its pressure and temperature.
3. **Condenser (3→4):** the hot vapour releases heat into the home and condenses to a warm liquid.
4. **Expansion valve (4→1):** the pressure drops, cooling the liquid so the cycle can repeat.
"The heat delivered is much greater than the electricity used to run the compressor."

> **Why it works:** heat naturally flows hot → cold. To move it cold → hot (from 5 °C outside to 45 °C radiator water) you must do work: that is the compressor. Energy conservation gives heat out = heat absorbed from outside + electrical work. On the slide's diagram, **11 kW** from the outdoor environment plus **3 kW** of electricity gives **14 kW** of heat indoors. So COP = 14/3 ≈ **4.7** (my calculation from the diagram).

**COP (slide 14):**
- COP = useful heat output ÷ energy input.
- Modern **boilers**: greater than **90%** efficient (an "efficiency" below 1).
- **Air-source heat pumps:** COP **> 2.5**.
- **Seasonal COP (SCoP)** or **seasonal performance factor (SPF)**: the average over a year, which is what matters for bills and carbon.
- **COP falls as the temperature lift grows.** It is lowest on the coldest days, exactly when heating demand peaks. This is why low-temperature heat emitters (underfloor heating, oversized radiators) and good insulation matter for heat pumps.

**Decarbonising heating (slide 15), whole-system view:**
- **Gas heating:** system efficiency about 58% (the Sankey shows transport and appliance losses). Natural gas is hard to decarbonise unless carbon capture and storage (CCS) is used.
- **Direct electric heating:** 100% efficient at the appliance, but only **29%** system efficiency once power station and distribution losses are included (for fossil-fuelled generation).
- **A heat pump with COP 3** on that same grid turns 29% into about 0.29 × 3 ≈ 87% of the primary energy as useful heat (my calculation). And with **clean electricity** the carbon falls further. Access to clean electricity is essential.

**Air-source heat pump (slide 16):** sometimes called air-to-water. It works with radiators or underfloor heating and can heat a hot-water cylinder for taps, showers and baths. Typical cost about **£14,000** (Energy Saving Trust).

**Worked example (slide 17).** Useful heat = 12,800 kWh per year.
| System | Delivered energy (kWh) | Fuel | Carbon factor (kgCO₂e/kWh) | Emissions (kgCO₂e) |
|---|---|---|---|---|
| Gas boiler, 90% | 14,222 | Gas | 0.21 | 2,987 |
| ASHP, COP 2.5, 2012 grid | 5,120 | Electricity | 0.50 | 2,560 |
| ASHP, COP 2.5, 2024 grid | 5,120 | Electricity | 0.21 | 1,075 |
| ASHP, SCOP 3.0, 2025 grid | 4,267 | Electricity | 0.18 | **768** (slide: 755) |

Method:
- **Delivered energy:** gas = 12,800/0.9 = 14,222 kWh; heat pump = 12,800/COP = 12,800/2.5 = 5,120 kWh, or 12,800/3.0 = 4,267 kWh.
- **Emissions:** delivered × carbon factor. For example, 14,222 × 0.21 = 2,987 kgCO₂e.

> ⚠️ **Slide arithmetic check:** the last row gives 755 kgCO₂e, but 4,267 × 0.18 = **768 kgCO₂e**. The other rows check out exactly. The conclusion is unchanged: about a 74% cut against gas.

"A heat pump installed today keeps improving as the grid decarbonises. A gas boiler cannot." Even on the dirty 2012 grid (0.50 kgCO₂e/kWh) the heat pump beat gas. On today's grid it emits roughly a third as much.

**Ground-source heat pump (appendix):**
- Takes heat from the ground through buried pipes (horizontal trenches or boreholes).
- **Stable ground temperature all year**, so a steadier, higher COP than air-source.
- Needs considerable outdoor space.
- Costs about **£28,000** with trenches, up to about **£49,000** with a borehole.

### 3. District heating and CHP (slides 18–19; appendix)
- **District heating network:** an efficient central plant (ASHP or CHP) produces hot water or steam and distributes it through insulated pipes to many buildings.
  - Higher overall efficiency than thousands of separate boilers, and easier to use waste and renewable heat.
  - **UCL is connected to the Bloomsbury Heat and Power Network.** GOV.UK heat network zoning is planning where networks should go.
- **Combined heat and power (CHP, cogeneration), appendix:** generates electricity and useful heat in one process, using the heat that power stations waste.
  - UK centralised generation delivers only about **40%**. CHP reaches up to about **80%** overall.
  - Best for buildings with **year-round heat demand**: hospitals, hotels, leisure centres, residential homes.
  - Combining buildings with different demand profiles on a network increases the CHP's running hours, but the network adds cost.
  - Running on low-carbon fuels (biomass, hydrogen) increases the emission savings. Reference: CIBSE AM12.
- **Scenarios (slide 19, a Sankey of the 2050 energy system):** most net-zero scenarios combine **improved energy efficiency of buildings**, **electrification of heating** and **deep decarbonisation of electricity**. Wind, nuclear and solar dominate electricity generation, and buildings become a major electricity user.

---

### 4. Renewable energy (slides 21–24)
- **Definition:** energy from naturally replenished resources: sunlight, wind, rain, tides, geothermal heat. *How about rubbish?* Energy from waste is only **partially** renewable (see the appendix).
- **Why choose it?** The lecture poses each as a question to examine critically:
  - environmental benefits (zero CO₂ or pollutants?)
  - a long-term solution (will it run out?)
  - investment, economy and jobs
  - energy security (less dependence on others)
  - cost (is it cheaper?)
- **Key technologies covered:** solar, wind, plus hydro in the appendix.

### 5. Solar energy and PV (slides 25–41)
**Resource:**
- The equator gets up to about **2700 kWh/m²** per year (Global Solar Atlas).
- The **UK gets about 1000 kWh/m²·year** (on a 30° south-facing incline), and the UK peak irradiance is about **1 kW/m²** (🔁 Week 13).
- **In London, diffuse radiation is larger than direct** on average (all-weather daily average, horizontal), because of cloud.
- **Angles:** the inclination (tilt from horizontal) and the azimuth (deviation from south; facing south means azimuth = 0, the same convention as Week 13).
- **Best orientation:** due south at about **30°**. The incline also allows self-cleaning by rain. **45° SE or SW** is also viable, with a **5–10% reduction**.

**PV principle (slides 31–33):**
- Converts photons to electricity (volts), hence "photovoltaic".
- Two layers of semiconductor, usually silicon. An absorbed photon releases an electron. More radiation means more electricity. The output is **DC**.
- **Cell:** a 100 mm × 100 mm cell gives about **3 A at 0.5 V = 1.5 W** in bright sunshine. *Check (mine):* the cell receives 1000 W/m² × 0.01 m² = 10 W, so the efficiency is 1.5/10 = **15%**.
- **Module:** 36 or 72 cells connected **in series** to raise the voltage, typically **100–200 Wp**. Modules connect into an **array**.
- **Temperature matters:** cell efficiency **falls as cell temperature rises**, so hot sunny days aren't proportionally better.
- **Watt peak (Wp):** power under **standard test conditions**, 1000 W/m² irradiance and 25 °C cell temperature.
- **Losses:** DC/AC **inverter**, wiring, temperature, dust and shading, about **25% overall**.

*Worked estimate (mine, not on the slides):* a **4 kWp** roof in London. Annual energy ≈ Wp × (annual irradiation ÷ 1 kW/m²) × (1 − losses) = 4 kW × 1000 h × 0.75 ≈ **3000 kWh/year**, about a typical UK household's electricity.
> **Why "× 1000 h"?** 1000 kWh/m² of sunshine per year is equivalent to 1000 hours at the 1 kW/m² test irradiance ("peak sun hours"). A 4 kWp array produces 4 kW at that irradiance.

**Modern panel types (slide 34):**
| Type | Efficiency | Note |
|---|---|---|
| Mono PERC | about 22% | The 2010s standard; being phased out |
| TOPCon | about 23% | Today's standard all-rounder |
| Heterojunction (HJT) | about 23.5% | Loses the least power on hot days; costs more |
| Back contact | about 24% | Wiring hidden behind the cells; sleek all-black look; the highest efficiency |
| Thin-film CdTe | about 19% | A coating on glass; mostly large solar farms |
Lifetime is **25–30 years**. The NREL research-cell chart (slide 35) shows lab records up to about 47% for multi-junction cells: lab ≠ rooftop.

**Price (slide 36):**
- About **$85.4/W in 1976**, **$0.9/W** for cells in 2014, about **$0.20/W** in 2020 (IEA).
- A UK residential quote is about **£2/W installed**, all-inclusive (Energy Saving Trust).
- PV now competes with coal, wind and nuclear.

**BIPV, building-integrated PV (slide 37):**
- Framed or unframed modules, **roof tiles** or other building components.
- **Roof mounting** usually performs best.
- **Façade** arrays can double as rain screen or **sun shading**.
- They can make a clear aesthetic or environmental statement.

**Question (slide 38): would the same PV system benefit an office, a house and a school equally?** No. They use energy at different times:
- **Office:** a flat plateau through working hours, with a base load overnight from IT and servers. A good daytime match.
- **House:** two peaks, getting up and the evening, and low while people are out. A poor match without storage.
- **School:** a sharp start and an early finish around 15:30, and nothing in the holidays. That includes most of the summer, when PV peaks.
"Buildings don't just differ in **how much** energy they use. They differ in **when** they use energy."

**Demand profiles by end use (slide 39):**
| End use | Daily demand | Seasonal demand | Energy type |
|---|---|---|---|
| Space heating | Morning and evening peaks | Large in winter, near zero in summer | Heat (gas, heat pump, network) |
| Hot water | Morning and evening spikes | Nearly flat all year | Heat |
| Cooling | Afternoon peak | Summer only, rising with climate change | Electricity |
| Lighting | Follows occupancy | Slightly higher in winter | Electricity |
| Equipment | Follows occupancy | Similar all year (except holidays) | Electricity |

**Seasonal curves (slide 40):**
- **Space heating and solar are almost opposite.**
- **Hot water is the most even load**, which suits solar thermal and year-round plant.
- **Cooling tracks the sun**, a good match for PV.

**PV farms (slides 41–42):**
- The UK's largest, about **72 MW at Shotwick (2021)**: a flat site with good sun and no overshadowing, a nearby grid connection, economies of scale and subsidies. Sold to Foresight Solar, it supplies Shotton Paper Mill.
- Mounting can be fixed, fixed with 2 or 3 positions a year, or tracking on one or two axes.
- The largest in 2019 was about 1.5 GW (Tengger Desert, China). Now **2.245 GW at Bhadla, India**.

### 6. Wind energy (slides 54–72)
**Resource (slides 54–56):**
- High mean wind speeds are essential: **at least 5 m/s annual average**. Wind is often **overestimated**.
- Wind speed **increases with height**.
- Good sites: coasts, crests of long slopes, passes, open terrain, valleys that channel the wind.
- It is typically windier in **winter than summer** (a good seasonal match for heating) and in the **day than at night**.

**Turbine types and components (slides 57–58):** horizontal-axis or vertical-axis. Components: rotor, gearbox, tower, foundation, controls, generator.

**Power in the wind (slide 60), derivation:**
- The kinetic energy flowing through area A per second is Ė = ½ṁv², with mass flow ṁ = ρAv.
- So **P_wind = ½ρAv³**.
- The mechanical power at the shaft is P_mech = MΩ = M2πn.
- Continuity through the stream tube: ṁ = ρA₁v₁ = ρSv = ρA₂v₂. The wind slows (v₂ < v₁) and the stream tube widens (A₂ > A₁).
- **"Important point: energy is proportional to the cube of the wind speed."**

*Numbers (mine, ρ = 1.225 kg/m³):* power per m² of swept area is about 17 W at 3 m/s, about 77 W at 5 m/s and about 613 W at 10 m/s. Doubling the speed gives **8×** the power.

**Tip speed ratio (slide 61):** TSR (λ) = tip speed of blade ÷ wind speed. Turbines extract energy by slowing the wind.
- Too slow a rotor lets most of the wind pass straight through the gaps.
- Too fast a rotor makes the blurred blades act like a solid wall.
- Designs aim for the **optimal TSR**. The tips move fastest, being farthest from the centre.

**Betz law (slide 62):** the theoretical maximum power coefficient is **Cp = 59.3%** (16/27). In practice it is up to about **50%**.
> **Why not 100%?** To extract all the kinetic energy you would have to stop the air completely behind the rotor, but then no more air could flow through. The best compromise slows the wind to one third of its upstream speed, which gives Cp = 16/27 ≈ 0.593. The figure shows real rotors (three-bladed about 0.45–0.5, Darrieus, Savonius, Dutch windmill) all below this limit.

**Overall efficiency (slide 63):** Cp (overall) = η_t × η_m × η_e (turbine × mechanical × electrical), so **P_out = η_t η_m η_e P_in**, with P_in = ½ρAV³.
- Turbine (aerodynamic) efficiency.
- Mechanical: bearings, gearbox and tooth friction.
- Electrical: windage, bearings, electrical resistance and power electronics.

**Site matters (slide 64):**
- A site with a **3.0 m/s** mean wind yields about **130 kWh/year** and generates only 35% of the time.
- A **4.5 m/s** site yields about **950 kWh/year** and generates 66% of the time.
- That is **7.3×** the energy for 1.5× the mean speed. The cube law alone predicts 3.4×. The rest comes from **more hours above the cut-in speed**, so the speed *distribution* matters.

**Power curve (slide 65):**
- **Region I:** from **cut-in** (output starts) up to the **rated speed**, power rises steeply (∝ v³).
- **Region II:** around rated speed, output levels off at **rated power**.
- **Region III:** flat at rated power, held there by pitch control, until **cut-out**, when the turbine shuts down to protect itself.

**Urban vs exposed (slide 67):** the London urban resource is about **10× lower** than an exposed site, because buildings create turbulence and slow the wind.

**More energy? (slides 68–69):** E = ½ρA_tV_m³.
- **Question:** if turbine T1 has twice the diameter of T2, how much more power can it extract?
- **Answer: 4 times**, because A = πD²/4 ∝ D².
- Turbines have grown from 2 MW (2007) to 14 MW (2025). Blades over 140 m sweep about 61,575 m², enough for 8.6 football pitches.

**Building-integrated wind (slide 70):** Strata Tower (London), Bahrain World Trade Centre, the Omaha Medical Research Facility rooftop. The Strata's turbines rarely spin, a cautionary example of poor urban wind.

**Considerations (slide 71):**
- **Noise:** a wind farm at 350 m gives about 35–45 dB.
- **Electromagnetic interference:** turbines can reflect signals (e.g. TV), so relay transmitters may be installed.
- **Aviation:** interference with military radar.
- **Wildlife:** birds, and marine life offshore. An environmental impact assessment is required.
- **Public attitudes and visual impact.**
- **Planning.**

**Big projects (slide 72):** the Gansu Wind Farm, China, is the largest onshore (about **10 GW**). The UK has the largest offshore farms: **Hornsea 2**, 89 km off Yorkshire. The slide says "capacity of up to 6 GW", but that figure is for the whole Hornsea zone; Hornsea 2 itself is about 1.3 GW.

### 7. Matching supply and demand (slides 73–77)
If PV supply peaks at midday in summer but an office's demand is a flat weekday plateau (with servers running overnight), there is a **mismatch**. There are four ways to balance it:
| Strategy | Too much supply | Too little supply |
|---|---|---|
| **Store energy** | Charge batteries, pump water uphill | Release the stored energy |
| **Shift demand** | Run flexible loads now (EVs, heat pumps) | Delay them until supply recovers |
| **Share via the grid** | Export to other regions | Import from elsewhere |
| **Back up and curtail** | Turn wind and solar down | Run flexible plant (gas, hydro) |

**Battery storage (slide 77):**
- Stores excess generation to meet peak demand.
- Systems are currently small: about **14 kWh** for a Tesla Powerwall, a few days at most. Batteries cover **daily**, not seasonal, mismatch.
- Cost is **over 11p per kWh delivered**, against a grid price of about **30p/kWh**.
- Integrated solutions: solar roof + Powerwall + electric car.

### 8. Summary (slide 78)
- There is a strong motivation to reduce reliance on fossil fuels.
- Decarbonising buildings matters, and **electrifying heating** is a key strategy.
- Renewable energy is abundant around the UK, **especially wind**.
- Low carbon technologies can supply useful heat more efficiently than a boiler.
- A wide range of technologies can supply clean energy.
- **Understanding the demand and supply profiles is key** to an effective system.
- Consider the **local context** to maximise output.

---

### 9. Appendix technologies (slides 80–110)
**Solar thermal (hot water):**
- Uses solar radiation to heat water for storage. Output varies with the season: about **90% of hot-water demand in summer, 25% in winter** (EST). It reduces but does not meet all demand, so a **backup boiler** may be needed.
- Collector types:
  - **Unglazed:** absorbs a large share; low temperature (< 30 °C); robust and light; for outdoor pools; poor in cold or windy weather.
  - **Glazed flat plate:** 30–80 °C; can run at mains pressure; heavy; needs protection from freezing and overheating.
  - **Evacuated tube:** absorber sealed in a vacuum tube, so there are **no convection losses**; the inner tube has a **selective coating** (🔁 Week 12: high α_solar, low ε); 50–95 °C; works at low radiation and high absorber temperatures; fragile; harder to install; more efficient but costs more.
- Efficiency = usable heat ÷ solar energy received. It depends on the collector type, the absorber's spectral response, the insulation and the collector–ambient temperature difference.
- Typical UK output at the taps (55 °C): **350–450 kWh/year per m²** of absorber.
- Design issues:
  - year-round hot-water demand
  - face within **45° of south**
  - size on **summer** demand
  - overshading
  - prevent overheating and freezing
  - **legionella** control
  - storage close to the panels.

**Solar air collectors:**
- **Domestic:** preheats outside air or heats internal air (6 °C in, about 30 °C out); may preheat hot water; about £5,000.
- **Perforated systems (SolarWall):** feed the HVAC, reduce wall heat loss, act as cladding, give **250–350 kWh/m²** a year, scale from a few m² to 10,000 m², suit retrofits, and need ducts near the south wall. Most dark colours have high absorptivity.

**Hydropower:**
- Parts: power plant, dam, reservoir. Types: storage (dams), run-of-river (more variable flow) and pumped storage. Components: civil works, turbine (chosen by head and flow) and electrical equipment.
- **P_hydro = ρ·q·g·h·η**, with ρ the water density (kg/m³), q the flow (m³/s), g gravity, h the head (m) and η the product of all efficiencies (about **70% water-to-wire**). Higher heads are often more cost-effective.
- *Example (mine):* q = 1 m³/s and h = 10 m give 1000 × 1 × 9.81 × 10 × 0.7 ≈ **69 kW**.
- Very site-specific. A **flow-duration curve** (the percentage of time each flow is equalled or exceeded) comes from measurements or catchment studies.
- Considerations: fish habitat and passes (required by the EA), aesthetics and recreation, 2–5 year development, access and grid connection, land ownership, 10–20 year payback (75% of costs are site-specific).

**Biomass and bioenergy:**
- From recently living material (wood, straw, animal waste). It is burned for heat or electricity, sometimes gasified, or used to make biofuels.
- Fuels: wood (chunks, sawdust, pellets, chips), agricultural residues (straw, bagasse, litter, manure), energy crops, and waste (municipal solid waste, refuse-derived fuel, industrial, hospital, tyres, anaerobic digestion, landfill gas).
- **Power density is very low:** commercial forestry gives about **0.2 W/m²**. To produce 100 W you need A = 100/0.2 = **500 m²** of woodland. Covering UK consumption would need many times the UK's area.
- Heating systems need automated fuel supply, waste (ash) disposal, fuel quality and price security, transport, delivery and storage space, and control of emissions (SO₂, dust and CO₂ compared with oil, gas and pellets).
- **Energy from waste:** over 400 incineration plants in Europe. It is **partially** renewable. Routes include incineration, gasification, pyrolysis and anaerobic digestion. Dioxin pollution needs excellent treatment. Recycling reduces both waste and its energy content.
- "Energy density (consider for 2026)": fossil fuels vs batteries vs biomass vs biofuels. Fossil fuels pack far more energy per kg than batteries. An open discussion prompt.

---

### 10. Tutorial: LZC technologies for 21 Gordon Square (tutorial slides)
**Structure:**
1. **Site analysis:** sketch the challenges and opportunities.
2. **Predict the curve:** sketch demand and solar curves, then compare with real data.
3. **Build the demand profile:** model one flat in the spreadsheet; sketch the whole building by hand.
4. **Overlay supply:** add PV, measure the mismatch, submit three numbers.
5. **Wrap up.**

**Step 1, site analysis.** Mark everything that could change demand or supply: **C** for a challenge, **O** for an opportunity. Pick your **top three of each**, and for each say what it changes and **when** (time of day and year).
| Dimension | Question to answer |
|---|---|
| Sun and shade | When is the roof in shadow? Compare the noon sun (**15° in December, 62° in June**) with the angle to the top of the block to the south |
| Trees | Deciduous plane trees: do they cost you more in summer or in winter? |
| Wind | Is a turbine credible at about **3 m/s** in gusty, turbulent air? |
| Noise and air | Can windows open? What does that do to ventilation and cooling? |
| Heritage | What can be seen from the street? What can change on the façade and roof? |
| Networks and ground | What runs under the street? Is there anywhere for ground loops? |
| Climate | How does the urban heat island change heating and cooling? |

*Check the noon altitudes (mine):* London is at about 51.5° N. Noon altitude ≈ 90° − latitude + declination, so 90 − 51.5 − 23.4 ≈ **15°** in December and 90 − 51.5 + 23.4 ≈ **62°** in June ✓ (🔁 Week 13 sun angles).

**Technology options.** Rate each **strong / possible / ruled out** with one reason from your sketch:
- **Rooftop PV:** daytime electricity, strongest in summer. Is the roof in winter shadow? Can panels stay out of sight (heritage)?
- **Façade PV:** vertical panels catch **low winter sun**. Which façades face south, and which are seen from the street?
- **Solar thermal:** daytime hot water, mostly summer. Is it worth roof space that PV could use?
- **Small wind turbine:** power rises with wind speed cubed. Is it credible at about 3 m/s in gusty, turbulent air? *(Almost certainly ruled out: below the 5 m/s minimum, and the 3 m/s site on slide 64 gave only 130 kWh/year.)*
- **Air-source heat pump:** heat from electricity, less efficient in cold weather. Where does the outdoor unit go, and is it quiet enough?
- **Ground-source heat pump:** steadier efficiency. Is there anywhere for boreholes?
- **District heat network:** heat on demand from a shared energy centre. How close is the Bloomsbury network, and how clean is its heat?
- **Question:** "If we were to decide which technology will work, what should we ask?" Think about when it supplies, what the demand is and when, space, cost, heritage, noise and carbon factor.

**Task 1, predict the demand curve.** Individually, sketch 24-hour curves for a London flat, **shape and relative height only, no numbers**: electricity in January, electricity in summer, heat in January, and PV output in January and summer. In groups, find your **biggest disagreement**. Then compare with the model output:
| Day | PV cover | Detail |
|---|---|---|
| **June, clear day** | **76%** | 7.9 of 10.5 kWh of demand met by PV at the time; **14.0 kWh exported** |
| **January, clear day, heat pump on** | **14%** | 4.8 of 34.5 kWh met by PV at the time; **29.6 kWh from the grid** |
*Checks (mine):* 7.9/10.5 = 75.2% (the slide's 76% presumably uses unrounded kWh). June PV generation = 7.9 + 14.0 = 21.9 kWh, so about 64% of the June generation is **exported**, not used. 4.8/34.5 = 13.9% ✓, and 34.5 − 4.8 = 29.7 kWh (the slide says 29.6, a rounding difference). January demand is **3.3×** June's (heat pump), while January PV is far lower. That is the seasonal mismatch in two numbers.

**Task 2, the demand profile, using the "Home Electricity Load Calculator" spreadsheet on Moodle.**
- Estimate your hourly electricity use for a day in kWh, then scale it up to a year.
- Half of the group models **a typical weekday**, the other half **a typical weekend**.
- *Method tip:* energy (kWh) = power (kW) × hours in use, appliance by appliance. For example, a 2 kW kettle used for 6 minutes uses 2 × 0.1 = 0.2 kWh.

**Task 3, the supply profile.** In the **PV Generation** tab, estimate PV output, try different specifications in the **Inputs** section, and compare June with January.

**Task 4, demand vs supply.** In the **Demand vs Supply** tab, see how your demand is matched in each season. *What could be done to use the energy better?* Shift loads to midday (washing, dishwasher, EV charging, heat-pump pre-heating), add a battery for the evening peak, use a thermal store, or export.

**Strategic decisions for net zero (wrap-up), one decision and one number per line:**
- **Reduce demand:** fabric, glazing, shading, ventilation. What does your site let you do, or stop you doing?
- **Electrify heat:** which heat source, and its **January COP**.
- **Generate on site:** which technology, how big, and your **January cover**.
- **Shift and store:** battery, thermal store or controls, and which mismatch each fixes (daily or seasonal).
- **Rely on the grid:** what is left, when in the day and year, and why that is acceptable.

### Connections
- **Week 13:** irradiance, tilt, orientation and noon sun altitude explain the PV yield and the 15°/62° figures.
- **Week 14:** design loads give the peak heat a heat pump must deliver on the coldest day, exactly when its COP is lowest.
- **Week 12:** selective coatings on evacuated-tube collectors.
- **Coursework 2 (due 20 Jan):** low-carbon strategy questions may draw on the be lean, clean, green hierarchy and on demand–supply matching.
- **Architecture:** roof pitch and orientation (PV), plant space and acoustic screening (ASHP), façade BIPV as shading, heritage constraints in Bloomsbury.
- **Python, a quick carbon comparison:**
  ```python
  heat = 12800                                       # useful heat demand, kWh/year
  options = {"Gas 90%": (0.90, 0.21), "ASHP 2.5 (2024)": (2.5, 0.21), "ASHP 3.0 (2025)": (3.0, 0.18)}
  for name, (eff, cf) in options.items():           # eff = boiler efficiency or COP; cf = kgCO2e/kWh
      delivered = heat/eff                           # energy bought: heat ÷ efficiency (or COP)
      print(name, round(delivered), "kWh", round(delivered*cf), "kgCO2e")
  ```
  1. Set the heat demand.
  2. Store each system's efficiency or COP with its fuel carbon factor.
  3. The loop divides heat by efficiency to get the delivered energy, then multiplies by the carbon factor. The output reproduces the slide table and shows 768, not 755, for the last row.

## Flashcards
- Share of global energy and CO₂ from buildings :: About 30%.
- Time spent indoors :: About 90%.
- Net zero carbon :: An activity causing no net release of CO₂ or other greenhouse gases.
- Why reducing demand is essential :: Green electricity supply is limited; UK projections need demand to fall from 944 to 374 TWh to meet zero-carbon supply by 2050.
- London Plan energy hierarchy :: Be lean (reduce demand), be clean (efficient supply), be green (renewables), then offset.
- Heat pump cycle :: Evaporator (absorbs outdoor heat), compressor (electricity raises pressure and temperature), condenser (releases heat indoors), expansion valve (drops pressure).
- COP :: Useful heat output ÷ electrical input; an ASHP is above 2.5.
- Why COP > 1 :: It moves heat from the environment; output = environmental heat + compressor work (11 + 3 = 14 kW, so COP ≈ 4.7).
- When is COP lowest? :: On the coldest days, when the temperature lift is biggest and demand peaks.
- SCoP / SPF :: Seasonal coefficient of performance / seasonal performance factor: the year-average efficiency.
- System efficiency: gas vs direct electric (slide) :: Gas about 58%; direct electric 29% after power station and distribution losses.
- ASHP example emissions (12,800 kWh heat) :: Gas 2,987; ASHP COP 2.5 on the 2012 grid 2,560; on the 2024 grid 1,075; SCOP 3 on the 2025 grid 768 (slide says 755) kgCO₂e.
- Delivered energy for a heat pump :: Useful heat ÷ COP.
- Why heat pumps improve over time :: Their emissions fall as the grid's carbon factor falls; a gas boiler's cannot.
- GSHP vs ASHP :: GSHP uses stable ground temperatures (steadier COP) but needs land or boreholes (£28k–£49k vs about £14k).
- District heating :: A central plant feeds many buildings through insulated pipes (e.g. the Bloomsbury Heat and Power Network).
- CHP :: Generates electricity plus useful heat in one process; up to about 80% overall vs about 40% for central power stations.
- UK solar resource :: About 1000 kWh/m²·year; peak about 1 kW/m²; diffuse > direct in London.
- Best PV orientation in the UK :: Due south at about 30° tilt; SE or SW costs 5–10%.
- PV cell output :: 100 × 100 mm cell: 3 A × 0.5 V = 1.5 W (about 15% efficient).
- Watt peak (Wp) :: Output at standard test conditions: 1000 W/m², 25 °C cell temperature.
- PV losses :: Inverter (DC→AC), wiring, temperature, dust and shading: about 25% overall.
- Effect of cell temperature on PV :: Efficiency falls as temperature rises.
- Modern panel efficiencies :: PERC about 22%, TOPCon about 23%, HJT about 23.5%, back contact about 24%, CdTe thin film about 19%; lifetime 25–30 years.
- PV installed cost (UK residential) :: About £2/W all-inclusive.
- Demand timing: office, house, school :: Office: daytime plateau plus server base load. House: morning and evening peaks. School: day only, ends about 15:30, empty in holidays.
- Which load matches PV best? :: Cooling (it tracks the sun). Space heating is almost opposite.
- Most even load :: Hot water: suits solar thermal and year-round plant.
- Power in the wind :: P = ½ρAv³.
- Double the wind speed :: 8× the power.
- Double the rotor diameter :: 4× the power (area ∝ D²).
- Minimum mean wind speed :: About 5 m/s annual average.
- Betz limit :: Cp,max = 59.3% (16/27); about 50% in practice.
- Tip speed ratio :: Blade tip speed ÷ wind speed; too low lets wind through, too high blocks it.
- Overall turbine efficiency :: Cp = η_t × η_m × η_e (turbine × mechanical × electrical).
- Power curve speeds :: Cut-in (starts), rated (reaches rated power), cut-out (shuts down).
- Urban wind resource :: About 10× lower than an exposed site; the Strata turbines rarely spin.
- Four ways to balance supply and demand :: Store, shift demand, share via the grid, back up and curtail.
- Home battery :: About 14 kWh (Powerwall); covers daily, not seasonal, mismatch; costs over 11p per kWh delivered vs about 30p/kWh grid price.
- Hydro power :: P = ρqghη (about 70% water-to-wire).
- Biomass power density :: About 0.2 W/m² for forestry: 500 m² of woodland for 100 W.
- Solar thermal yield (UK) :: 350–450 kWh/year per m² of absorber at 55 °C.
- Evacuated tube collector :: A vacuum removes convection losses; a selective coating; 50–95 °C.
- Tutorial PV cover :: June clear day 76% (14.0 kWh exported); January with heat pump 14% (29.6 kWh from the grid).
- London noon sun altitude :: About 15° in December, about 62° in June.

## Questions
- Explain why a heat pump can have a COP above 1 without breaking energy conservation, using the slide diagram's numbers. :: It moves heat rather than making it. 11 kW from outside plus 3 kW of compressor electricity gives 14 kW indoors, so COP = 14/3 ≈ 4.7. Energy is conserved; the "extra" heat comes from the environment.
- Reproduce the slide's carbon table for 12,800 kWh of heat, and find the error. :: Gas: 12,800/0.9 = 14,222 kWh × 0.21 = 2,987. ASHP 2.5: 5,120 kWh × 0.50 = 2,560; × 0.21 = 1,075. SCOP 3: 4,267 × 0.18 = 768, not 755 as printed.
- Why does COP fall on cold days, and what are the design consequences? :: The temperature lift (outdoor → flow temperature) is bigger, so the compressor does more work per kWh of heat. COP is lowest at peak demand, so insulate (lower the peak), use low flow temperatures (underfloor heating, large radiators) and size for the design day.
- A 100 × 100 mm PV cell gives 3 A at 0.5 V in 1000 W/m² sun. Find its power and efficiency. Then estimate the annual output of a 4 kWp UK roof. :: P = 1.5 W from 10 W incident, so 15%. Annual output ≈ 4 kW × 1000 h × 0.75 ≈ 3000 kWh (my estimate, about 25% losses).
- Derive P = ½ρAv³, and find the effect of doubling the wind speed or the rotor diameter. :: KE per second = ½ṁv² with ṁ = ρAv, so P = ½ρAv³. Double v gives 8×; double D gives 4× (A ∝ D²).
- Why does a 4.5 m/s site give 7.3× the energy of a 3.0 m/s site, when (1.5)³ is only 3.4? :: The speed distribution: the 4.5 m/s site spends 66% of the time above cut-in vs 35%, and more time in the high-power region of the power curve. The cube law applies to instantaneous power, not to annual energy from mean speed.
- Would the same PV array benefit an office, a house and a school equally? :: No. The office's weekday plateau matches midday PV well; the house peaks in the morning and evening, so it exports at midday and needs storage; the school closes at 15:30 and in summer holidays, when PV peaks.
- (Tutorial) Interpret the June and January cover results and propose strategies. :: June: 76% cover but 14 kWh exported, so shift loads to midday or add a battery. January: 14% cover; demand 34.5 kWh (heat pump) vs 4.8 kWh used from PV, so 29.6 kWh comes from the grid. The seasonal mismatch can't be fixed by batteries: reduce demand (fabric), use façade PV for low winter sun, and rely on a decarbonised grid or the heat network.
- (Tutorial) Is a rooftop wind turbine credible at 21 Gordon Square? :: Almost certainly not. Around 3 m/s in gusty, turbulent urban air is below the 5 m/s minimum; the slide's 3 m/s site gave about 130 kWh/year, and urban resource is about 10× lower than exposed sites.
- List the four ways to balance supply and demand, with an example of each. :: Store (battery, pumped hydro), shift demand (EV charging or heat-pump pre-heating at midday), share via the grid (export/import), back up and curtail (gas or hydro backup; turn wind or solar down).

## Quiz
- The London Plan hierarchy order is… | *be lean, be clean, be green, offset | be green, be lean, be clean | offset first | be clean, be green, be lean :: Reduce demand first, then efficient supply, then renewables.
- An ASHP delivering 14 kW of heat from 3 kW of electricity has a COP of about… | *4.7 | 0.21 | 3 | 11 :: COP = 14/3.
- Heat pump COP is lowest… | *on the coldest days | in summer | at night only | when the grid is clean :: The temperature lift is largest when it is coldest outside.
- 4,267 kWh at 0.18 kgCO₂e/kWh is… | *768 kgCO₂e | 755 kgCO₂e | 2,987 kgCO₂e | 1,075 kgCO₂e :: The slide's 755 is an arithmetic slip.
- PV rating in Wp refers to output at… | *1000 W/m² and 25 °C cell temperature | average UK sun | noon in June | 1373 W/m² :: Standard test conditions.
- The ideal UK PV orientation is… | *south at about 30° | east at 60° | horizontal | north at 30° :: It maximises the annual yield and still self-cleans.
- If the wind speed doubles, the power in the wind… | *increases 8 times | doubles | quadruples | is unchanged :: P ∝ v³.
- If the rotor diameter doubles, the power extracted… | *increases 4 times | doubles | increases 8 times | halves :: The swept area ∝ D².
- The Betz limit is… | *59.3% | 100% | 35% | 80% :: The theoretical maximum fraction of wind power that can be extracted.
- Which end use best matches the PV supply profile? | *Cooling | Space heating | Night lighting | Winter hot water :: Cooling peaks on sunny summer afternoons.
- A home battery mainly fixes… | *daily mismatch | seasonal mismatch | low COP | poor insulation :: About 14 kWh covers hours, not months.
- Biomass power density for forestry is about… | *0.2 W/m² | 20 W/m² | 200 W/m² | 1000 W/m² :: So 100 W needs about 500 m² of woodland.
