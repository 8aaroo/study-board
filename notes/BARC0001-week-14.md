---
id: BARC0001-week-14
course: BARC0001
week: Week 14
title: Heating and cooling design loads: internal gains (sensible and latent), design conditions, worst-case energy balances
lecturer: Dr Sung Min Hong
sources: BARC0001_Heating and Cooling Design Loads 2026.pdf
related: BARC0001_Buildings and occupants 2026.pdf; BARC0001_Buildings and Solar Radiation 2026.pdf; BARC0001 BPE_Coursework 2 brief 2026.pdf; BARC0001 CW2 Introduction 2026.pdf
---
## Summary
- The session runs 11:00–13:00 (internal heat gains, heating and cooling load calculation, introduction to CW2), then 14:00–16:00 for a "Design Practice" guest lecture.
- **Energy balance with sign convention:** Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS. Heat flowing **into** the system (the building) is positive. Q_int and Q_sol are always + (gains). The others can be + or −.
- **Internal gains** are "the sensible and latent heat released from any heat source within an internal space": occupants, lighting, cooking and hot water, machinery and appliances. Sensible heat changes temperature; latent heat changes state (moisture) at constant temperature.
- Occupant gains come from CIBSE Guide A Table 6.3. Cinema example: 50 people × 65 W sensible = 3,250 W, or 3,250/60 m² = 54.2 W/m².
- The energy balance gives the **heat required, not the fuel consumed**. Divide by efficiency: 10,000 kWh/0.78 = 12,821 kWh, × £0.0742/kWh = £951.
- **Design conditions** are near-extreme values from 25–30 years of data. Heating uses the 99.6% (or 99.0%) value, exceeded on the cold side for only about 35 h (88 h) a year. Cooling uses 0.4%, 1% or 2% (about 35, 88 or 175 h a year above). London's 99.6% dry-bulb is −3.0 °C.
- **Heating design load:** the worst case is cold, cloudy and empty, so set Q_int = Q_sol = 0 and ΔS = 0. Then Q_HVAC = −(Q_trans + Q_inf + Q_vent) > 0, with Q_trans = ΣU_iA_i(T_out,air − T_in,air) and Q_inf (or Q_vent) = ρ_air V̇ c_p,air (T_out,air − T_in,air).
- **Cooling design load:** the worst case is hot, sunny and full ("there is a party!"), with maximum internal gains. Use T_sol,air for sunlit opaque surfaces, Q_sol = g·A_win·I, Q_int = Q_occ + Q_light + Q_eq, and ΔS = 0, so Q_HVAC < 0 (heat removed).

## Key ideas
- Design loads size the plant: an undersized system can't hold comfort at peak; an oversized one costs more, cycles on and off, and controls temperature unevenly.
- One energy balance, two worst cases. For heating, drop the gains you can't rely on (sun, people). For cooling, include every gain at its maximum.
- Sign convention: heat into the building is positive. In winter T_out < T_in, so Q_trans = ΣUA(T_out − T_in) comes out negative (a loss) automatically.
- Latent gains from occupants are usually **left out of heating loads** (heating is sized for sensible losses). They matter for cooling and dehumidification (gyms, pools, tropical climates).
- All the electrical power used by lights and equipment ends up as heat in the space (lighting radiation counts once it's absorbed by room surfaces).
- Percentile design temperatures are a risk decision: a heating system sized for 99.6% will fall short for about 35 hours in a typical year.
- Delivered energy = useful heat ÷ efficiency. Primary energy also counts power-station and distribution losses: electric heating can be 100% efficient at the heater but only about 29% from primary energy (the slide's diagram), against 58% for the gas heating system.

## Notes
> **Before you start: what this week builds on**
> - 🔁 Week 7 (Introduction to the energy balance model): the Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS framework. This lecture applies it twice, to two worst cases.
> - 🔁 Week 8 (Conduction): U = 1/(R_si + ΣR_i + R_se), with R_i = d_i/λ_i.
> - 🔁 Week 9 (Convection, ventilation and infiltration): Q = ρ V̇ c_p ΔT and air changes per hour.
> - 🔁 Week 13 (Solar radiation): the sol-air temperature T_eo = T_air + αI/h_e, Q_sol = g·A·I, and incidence angles.
> - 🔁 Week 12 (Buildings and occupants): met, clo and comfort set-points; the occupant heat gains here are the same metabolic heat.
> - 🟢 A-level Physics: specific heat capacity and specific latent heat (E = mcΔT and E = mL); power = energy/time; efficiency.
> - 🟠 New: CIBSE Guide A tables, percentile design conditions, the heating/cooling worst-case method, and the sizing consequences.

> **Notation (copy the course)**
> - Q_trans, Q_int, Q_sol, Q_inf, Q_vent, Q_HVAC in W; ΔS is the change in stored heat.
> - T_out,air is the outdoor design temperature; T_in,air the recommended indoor (set-point) temperature; T_sol,air the outdoor sol-air temperature (all in °C).
> - U_i in W/m²K; A_i in m²; R_si, R_se and R_i in m²K/W; d_i in m; λ_i in W/mK.
> - ρ_air in kg/m³; V̇_inf and V̇_vent in m³/s; c_p,air in J/kgK.
> - g is the total solar energy transmittance (dimensionless); A_win in m²; I in W/m².
> - Q_int = Q_occ + Q_light + Q_eq (+ Q_other,int,gains).

### The big picture
Before an engineer can choose a boiler, heat pump, chiller or ventilation system, they need one number: the **peak** heat it must add (in winter) or remove (in summer). Get it wrong one way and occupants are cold or overheat on the worst days. Get it wrong the other way and you've paid for oversized plant that runs inefficiently for the rest of the year. This lecture is the method for that number, and it is what Coursework 2 asks you to do.

---

### 1. The energy balance and its sign convention (slides 3–4)
How energy flows in and out of a building:
- **transmission** gains or losses through envelope elements (walls, roof, floor, windows)
- **infiltration** air gains or losses (uncontrolled leakage)
- **fresh-air ventilation** gains or losses (deliberate)
- **solar** gains through glazed areas
- **internal** gains from artificial lighting and office equipment (and people)

**Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS**

Sign convention (slide 4): heat transfer **into the system is positive**.
| Term | Sign | Why |
|---|---|---|
| Q_trans | + or − | Depends on whether outside is warmer or colder than inside |
| Q_int | + | People, lights and equipment only ever add heat |
| Q_sol | + | Sunlight through windows only adds heat |
| Q_inf, Q_vent | + or − | Incoming air can be warmer or colder |
| Q_HVAC | + or − | + when heating, − when cooling |
| ΔS | + or − | Stored heat rises (warming up) or falls (cooling down) |

> **Why a sign convention matters.** If every term uses "into the building = positive", you never have to decide in advance whether something is a gain or a loss. Put in the temperatures and the sign comes out on its own. A winter Q_trans = ΣUA(T_out − T_in) is negative because T_out < T_in.

---

### 2. Internal heat gains (slides 5–22)
**Definition (slide 6):** "Internal heat gains relate to the sensible and latent heat released from any heat source within an internal space."
- They raise the temperature and humidity of a space, so often they must be removed, by ventilation (natural or mechanical) or other means.
- They can be **one of the main contributions to the cooling load** in a modern building. Better envelopes keep the heat in, and there are more appliances.

#### 2.1 Sensible and latent heat (slides 7–10)
- **Sensible heat:** "thermal energy transferred to or from a system that results in a change of the system's temperature" (the heat you can feel). 🟢 Q = mcΔT.
- **Latent heat:** "thermal energy that causes a change in the state of matter with no change in temperature." 🟢 Q = mL.
- **Kettle example:** the water's temperature rises until it boils at 100 °C (sensible heat). While it boils, some becomes vapour with no temperature change (latent heat).
- The slide 15 phase diagram gives water's heat of fusion as **6.01 kJ/mol** and heat of vaporisation as **40.65 kJ/mol**. The flat parts of the temperature–energy graph are the phase changes.

**"Latent heat doesn't cause change in temperature. So why do we consider latent heat?"** (slides 9–10)
- To manage thermal comfort in humid spaces: gyms, swimming pools, buildings in tropical climates.
- High indoor humidity causes a sticky, uncomfortable feeling and increases the risk of mould and poor air quality.
- **Ways to remove moisture:**
  - **Natural ventilation:** replace indoor air with fresh outdoor air of lower moisture content. But in winter that brings in cold air, which then needs heating.
  - **HVAC systems:** remove water vapour from the air. Condensing vapour to liquid means removing its latent heat, and that needs energy.

> **Why latent load costs energy (my addition).** To dehumidify, an air conditioner cools the air below its dew point so vapour condenses on the coil. Every kilogram condensed releases about 2,450 kJ of latent heat (40.65 kJ/mol ÷ 0.018 kg/mol ≈ 2,258 kJ/kg at 100 °C, more at room temperature) that the chiller must remove, even though the room temperature doesn't change.

#### 2.2 Gains from occupants (slides 12–18)
How a body loses its metabolic heat:
- **Sensible:** through the skin and lungs by convection and radiation.
- **Latent:** by sweating and breathing (evaporation). Sweat at the skin surface is close to the surrounding temperature. As the air absorbs it, the air's humidity rises while its temperature stays the same.

Slide 12's cartoon gives activity levels: 0.8 met lying sunbathing, 1 met sitting, 4 met playing tennis, 8 met running (see Week 12, Buildings and occupants, for the met unit).

What decides the occupant gain:
- the **number** of people (often given as people per m² of floor)
- **activity, age and gender**; sensible and latent values come from **CIBSE Guide A** or similar
- the **occupancy pattern**, which varies across the day, month and year. Slide 14 shows a weekday heating pattern for two zones: about 21 °C during occupied periods (roughly 07:00–09:00 and 16:00–23:00) and off otherwise.

**Implications for the heating load (slide 15):**
- Latent heat from occupants is **not usually included** in heating-load equations.
- Heating systems are sized mainly to offset **sensible** losses (fabric, infiltration, ventilation).
- Some heating systems add humidity (humidifiers) in dry winter months, which means adding latent heat to the air.

**CIBSE Guide A Table 6.3** (typical heat given off by people; selected rows, all in W):
| Activity | Typical building | Total, adult male | Total, mixed | Sensible | Latent |
|---|---|---|---|---|---|
| Seated at theatre | Theatre, cinema (matinee) | 115 | 95 | 65 | 30 |
| Seated at theatre, night | Theatre, cinema (night) | 115 | 105 | 70 | 35 |
| Seated, very light work | Offices, hotels, apartments | 130 | 115 | 70 | 45 |
| Moderate office work | Offices, hotels, apartments | 140 | 130 | 75 | 55 |
| Standing, light work; walking | Department store, retail | 160 | 130 | 75 | 55 |
| Walking; standing | Bank | 160 | 145 | 75 | 70 |
| Sedentary work | Restaurant | 145 | 160 | 80 | 80 |
| Light bench work | Factory | 235 | 220 | 80 | 140 |
| Moderate dancing | Dance hall | 265 | 250 | 90 | 160 |
| Walking; light machine work | Factory | 295 | 295 | 110 | 185 |
| Bowling | Bowling alley | 440 | 425 | 170 | 255 |
| Heavy work | Factory | 440 | 425 | 170 | 255 |
| Heavy machine work; lifting | Factory | 470 | 470 | 185 | 285 |
| Athletics | Gymnasium | 585 | 525 | 210 | 315 |
The "mixed" columns are for a typical mixture of males and females. The table also gives the percentage of sensible heat that is radiant (for example 60% high / 27% low air movement for seated at theatre, night).

**Worked example (slide 17): 50 people watching a film in a 60 m² cinema.**
- Total gain: 65 W/person × 50 people = **3,250 W** (using the **sensible** column for "seated at theatre").
- Per floor area: 3,250 W / 60 m² = **54.2 W/m²**.
- Note (mine): the slide uses sensible heat only. For a cooling and dehumidification design you'd also count the latent part: 50 × 30 = 1,500 W, giving 50 × 95 = 4,750 W in total. Which column you use depends on the question. State it.

> ⚠️ **Common mistakes with Table 6.3**
> - **Using the "adult male" total (115 W)** when the space has a mixed audience. Use the mixture columns.
> - **Adding latent heat into a heating load.** Heating sizing uses sensible losses; latent gain doesn't warm the air.
> - **Forgetting the occupancy pattern.** For a heating design load, assume nobody is there (see section 5).

#### 2.3 Gains from lighting (slides 19–20)
- "All the electrical energy used by a lamp is ultimately released as heat," by conduction, convection or radiation.
- The **radiant** part (visible and invisible) heats the space only after it's absorbed by room surfaces. That delays its effect on air temperature.
- Lighting gain depends mainly on the **total electrical input power** and the **fraction of heat emitted that enters the space** (for example, some may go into a ceiling void with extract-air luminaires).

**CIBSE Guide A Table 6.4 (lighting energy targets, from the Code for Lighting 2002):** the average installed power density in W/m² depends on lamp type and task illuminance.
| Application | Lamp type | 300 lux | 500 lux | 750 lux | 1000 lux |
|---|---|---|---|---|---|
| Commercial (offices, shops, schools) | Fluorescent-triphosphor | 7 | 11 | 17 | n/a |
| Commercial | Compact fluorescent | 8 | 14 | 21 | n/a |
| Commercial | Metal halide | 11 | 18 | 27 | n/a |
| Industrial and manufacturing | Fluorescent-triphosphor | 6 | 10 | 14 | 19 |
| Industrial and manufacturing | Metal halide | 7 | 12 | 17 | 23 |
| Industrial and manufacturing | High pressure sodium | 6 | 11 | 16 | 21 |
(Shops exclude display lighting.) Modern LED lighting typically needs well under these values.

#### 2.4 Gains from equipment and appliances (slides 21–22)
- PCs and office equipment give heat gains **equal to their total power input**.
- These are normally allocated as an allowance in **W/m² of net usable floor area**.
- Allow for **diversity of use** (not everything is on at once), idle operation and energy-saving features.

**CIBSE Guide A Table 6.15 (domestic equipment, W):** full operation / standby / average on a residential summer day (07:30–17:30).
- Televisions: CRT small 45/3/22; CRT large 90/7/24; plasma (large) 400/1/81; LCD up to 60 cm 50/1/11; digital light projection 130/1/27.
- Digital TV adapter box 9/7/8; video recorder 17/6/7; DVD player 17/4/5; component stereo 44/3/11; compact stereo 22/10/12; microwave oven 1390/4/9.
- Refrigerators: A-rated 16, C-rated 31. Freezers: chest A 24, chest C 36, upright A 24, upright C 41. Fridge-freezers: A 36, C 60 (these run continuously, so the full and average values are the same).

> **Why the "average" column matters.** A microwave draws 1,390 W, but only for minutes: its average over the day is 9 W. A fridge-freezer draws only 60 W but all day. For a peak load, consider what could be on at once; for energy use, use the averages.

---

### 3. From heat required to fuel and cost (slides 23–26)
- **Heating and cooling loads** are the energy needed to heat or cool a building to maintain a desired **set-point** temperature, calculated from energy balance equations.
- The energy balance gives the **heat required, not the final fuel consumption**. For fuel, you need the performance (efficiency) of the heating or cooling system.

**Energy chain (slides 24–25):**
- **Gas heating:** appliance efficiency 65%, system efficiency 58% (from primary energy, after distribution losses).
- **Electric heating:** appliance efficiency 100% (all electricity becomes heat at the heater), but **system efficiency only 29%**. The primary energy delivered to the power station loses power-station losses, transmission and distribution losses before reaching the home.

**Worked example (slide 26):** 10,000 kWh of useful heat is needed, and the boiler efficiency is 78%.
- Fuel = 10,000 / 0.78 = **12,821 kWh**.
- Cost = 12,821 kWh × £0.0742/kWh = **£951**. (Checked: £951.28.)

**Why sizing matters (slide 26):**
- **Undersized** systems struggle to maintain comfort at peak conditions, leading to discomfort and possible failure from overwork.
- **Oversized** systems mean higher upfront costs, inefficient operation, frequent cycling and uneven temperature control.
- The results guide the choice of **boiler capacity** (heating), **air conditioner or chiller capacity** (cooling), **ventilation system design**, and **humidity control** (if latent loads are significant).

---

### 4. Design conditions: how cold, how hot? (slides 27–30)
**Near-extreme design conditions** (slide 27):
- derived from actual climate data (**25–30 years** of records)
- values of ambient air temperature (dry-bulb), humidity (dew-point and wet-bulb temperature) and wind speed
- a percentile value is "the value that is **exceeded** on average by the indicated percentage of the total number of hours in a year (**8760**)."

| | Heating design day | Cooling design day |
|---|---|---|
| Which month | The month with the **lowest** mean dry-bulb temperature | The month with the **highest** mean dry-bulb temperature |
| Percentiles used | **99.6%** and 99.0% | **0.4%**, 1% and 2% |
| Meaning | Outdoor temperature is lower than the design value for only about **35 h** and **88 h** a year | Outdoor temperature is higher than the design value for about **35 h, 88 h** and **175 h** a year |

Check: 0.4% × 8760 = 35.0 h, 1% × 8760 = 87.6 ≈ 88 h, 2% × 8760 = 175.2 ≈ 175 h. For heating, 99.6% of hours are **at or above** the design value, so 0.4% (35 h) are below.

**CIBSE Guide A Table 2.5 (low temperatures, 1982–2011):** dry-bulb (DB) and coincident wet-bulb (WB) temperature in °C, equalled or exceeded for the stated percentage of the year. Selected sites:
| Location | 99.6% DB | 99.6% WB | 99% DB | 98% DB | 95% DB |
|---|---|---|---|---|---|
| Belfast | −3.2 | −3.4 | −1.5 | −0.3 | 1.2 |
| Birmingham | −5.1 | −5.2 | −3.2 | −1.8 | 0.3 |
| Cardiff | −3.1 | −3.8 | −1.5 | −0.3 | 1.5 |
| Edinburgh | −5.4 | −5.6 | −3.2 | −1.7 | 0.3 |
| Glasgow | −5.6 | −5.8 | −3.5 | −1.9 | 0.2 |
| Leeds | −3.3 | −3.6 | −1.9 | −0.8 | 1.0 |
| **London** | **−3.0** | −3.6 | −1.7 | −0.5 | 1.5 |
| Manchester | −4.5 | −4.8 | −2.7 | −1.3 | 0.7 |
| Newcastle | −3.7 | −4.1 | −2.0 | −0.8 | 0.9 |
| Norwich | −4.6 | −4.9 | −3.1 | −1.8 | 0.2 |
| Nottingham | −3.9 | −4.2 | −2.4 | −1.3 | 0.4 |
| Plymouth | −1.5 | −2.3 | −0.2 | 0.9 | 2.8 |
| Southampton | −4.8 | −5.1 | −3.4 | −2.1 | 0.1 |
| Swindon | −4.6 | −5.0 | −2.9 | −1.7 | 0.3 |
(Leeds uses 1989–2011 and Newcastle 1983–2011.) London is mild because of the urban heat island; Plymouth is mildest because of the sea.

**Sources of design data (slide 30):**
- CIBSE Guide A: Environmental design (2015), external design data section (via the UCL library)
- ASHRAE Handbook 2013: Fundamentals, climatic design information chapter
- synthetic weather files, often accompanied by files with design conditions (.stat or .ddy)

> **Why not design for the coldest day ever recorded?** The plant would be far bigger, and expensive, to cover a few hours in 30 years. Buildings also have thermal mass, so a short cold snap below the design temperature makes the indoor temperature dip a little rather than collapse. Choosing a percentile is a cost–risk trade-off.

---

### 5. Heating design load (slides 31–41)
**Worst case (slide 35):**
- Heat gains vary through the season.
- Worst is **a cold and cloudy day with very few people** in the building and not much internal gain from equipment or appliances.
- If the HVAC system can't offset the losses, the internal temperature falls.
- So **disregard solar and internal gains** to simulate the worst case.

**Energy balance (slides 33 and 36).** With losses greater than gains, the internal temperature drops unless more heat is supplied. Set:
- Q_int = 0 and Q_sol = 0 (worst case)
- **ΔS = 0**: the HVAC system keeps the air temperature constant, so there is no change in the internal energy of the system
- Q_HVAC > 0 (heat supplied)

**Q_trans + Q_inf + Q_vent + Q_HVAC = 0**, so **Q_HVAC = −(Q_trans + Q_inf + Q_vent)**.

**Transmission losses (slides 37–38):**
**Q_trans = Σ_{i=1}^{n} U_i · A_i · (T_out,air − T_in,air)**
- T_out,air: outdoor winter design temperature (based on the location and the 99.6% criterion)
- T_in,air: recommended winter (heating) temperature, satisfying a comfort criterion for the stated activity
- For opaque elements, **U_i = 1/(R_si + ΣR_i + R_se)** with R_i = d_i/λ_i. For glazing, U comes from manufacturer specifications or the literature.
- Elements: external walls (U_ex,wall, A_ex,wall), roof (U_roof, A_roof), ground floor (U_floor, A_floor) and windows (U_win, A_win).

**Infiltration losses (slide 39):** **Q_inf = ρ_air · V̇_inf · c_p,air · (T_out,air − T_in,air)**, where V̇_inf is the volumetric flow rate of air due to infiltration (m³/s).
**Ventilation losses (slide 40):** **Q_vent = ρ_air · V̇_vent · c_p,air · (T_out,air − T_in,air)**, where V̇_vent is the ventilation flow rate.

> **Why ρ V̇ c_p ΔT.** ρV̇ is the mass of air per second (kg/s). Each kilogram needs c_p ΔT joules to be warmed from T_out to T_in. Multiply and you get joules per second, i.e. watts. It's 🟢 Q = mcΔT per unit time.

**Worked example (mine, with assumed values).** A small house in London. T_out,air = −3.0 °C (99.6% DB, Table 2.5) and T_in,air = 21 °C, so ΔT = T_out − T_in = −24 K.
| Element | U (W/m²K) | A (m²) | UA (W/K) | Q_trans = UA·ΔT (W) |
|---|---|---|---|---|
| External walls | 0.30 | 80 | 24.0 | −576 |
| Roof | 0.15 | 50 | 7.5 | −180 |
| Ground floor | 0.20 | 50 | 10.0 | −240 |
| Windows | 1.4 | 15 | 21.0 | −504 |
| Total | | | 62.5 | **−1,500** |
- Volume 250 m³, infiltration 0.5 air changes per hour: V̇_inf = 0.5 × 250/3600 = 0.0347 m³/s. Q_inf = 1.2 × 0.0347 × 1005 × (−24) = **−1,005 W**.
- Ventilation also 0.5 ACH: Q_vent = **−1,005 W**.
- **Q_HVAC = −(−1,500 − 1,005 − 1,005) = 3,510 W ≈ 3.5 kW** of heating capacity. (Checked in Python.)
- Notice that the windows are 15 m² of 195 m² of envelope but cause a third of the fabric loss, and the two air terms together (2,010 W) are bigger than the whole fabric loss (1,500 W). Airtightness and heat-recovery ventilation matter as much as insulation.

---

### 6. Cooling design load (slides 42–52)
**Worst case (slide 43):**
- A **hot and sunny** summer day.
- **Maximum internal gain** from occupants, equipment and appliances ("there is a party!").
- If HVAC can't offset the gains, the internal temperature rises.
- So **consider maximum internal heat gains**.

**Energy balance (slides 44–45).** Now losses are smaller than gains. The internal temperature rises, or the excess energy must be removed. The slide writes Q_trans + Q_int + Q_sol + Q_inf + Q_vent − Q_HVAC = ΔS. With **ΔS = 0** and the course's sign convention (slide 45 marks **Q_HVAC < 0**):
**Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = 0**, so the cooling plant removes −Q_HVAC = Q_trans + Q_int + Q_sol + Q_inf + Q_vent.

> ⚠️ **Notation clash (slides 44 vs 45–52).** Slide 44 writes "−Q_HVAC" (treating Q_HVAC as the positive amount of heat removed). Slides 45–52 keep "+Q_HVAC" and say Q_HVAC < 0. Both give the same cooling capacity. In an answer, state which convention you use and keep to it.

**Transmission gains (slides 47–48):**
- Surfaces **not exposed** to direct sun (opaque and windows): Q_trans = ΣU_i A_i (T_out,air − T_in,air).
- Surfaces **exposed** to direct sun: Q_trans = ΣU_i A_i (**T_sol,air** − T_in,air).
- T_in,air is the recommended summer (cooling) temperature; T_out,air is the outdoor summer design temperature (location and **0.4%** criterion).

**Sol-air temperature (slide 49; 🔁 Week 13).** It depends on the outdoor summer design temperature, the external convective heat transfer coefficient, surface absorptivity and incident solar radiation. The incident radiation in turn depends on:
- building location (longitude and latitude), which set the solar azimuth and zenith
- time of day, day of the month and month of the year
- surface orientation and tilt (incidence angle, and the fraction of diffuse irradiance the surface sees)
- the solar constant
- visibility, climate type and altitude (the size of the direct and diffuse irradiance)

**Internal gains (slide 50):** **Q_int = Q_occ + Q_light + Q_eq (+ Q_other,int,gains)**: occupants (by space activity), artificial lighting and equipment.
**Solar gains (slide 51):** **Q_sol = g · A_win · I**, with g the total solar energy transmittance (a window property), A_win the window area and I the incident solar radiation (depending on location, date and time, orientation, tilt, solar constant and visibility).
**Infiltration and ventilation gains (slides 52–53):** the same formulas as for heating, with summer design temperatures. When T_out > T_in they come out positive.

**Worked example (mine, assumed values).** The same house on a summer design day.
- Assume T_out,air = 28 °C and T_in,air = 24 °C. The roof is sunlit with T_sol,air = 40 °C; the walls and windows are treated as shaded for simplicity. The floor is on cool ground and is ignored.
- Q_trans = 0.30 × 80 × 4 + 0.15 × 50 × 16 + 1.4 × 15 × 4 = 96 + 120 + 84 = **300 W**.
- Q_sol = 0.6 × 15 m² × 400 W/m² = **3,600 W** (g = 0.6 and I = 400 W/m² assumed).
- Q_int: 4 people at "seated, very light work" sensible 70 W gives 280 W; lighting 8 W/m² × 50 m² = 400 W; equipment 10 W/m² × 50 m² = 500 W. Total **1,180 W**.
- Q_inf = Q_vent = 1.2 × 0.0347 × 1005 × 4 = **167.5 W** each.
- Cooling capacity = 300 + 3,600 + 1,180 + 167.5 + 167.5 = **5,415 W** (Q_HVAC = −5,415 W). Add the occupants' latent 4 × 45 = 180 W if the plant also dehumidifies.
- **Solar gain is two-thirds of the cooling load.** That's why shading and the g-value (Week 13) are the first design moves against overheating, before any mechanical plant.

---

### 7. Lecture summary (slide 53)
- Internal heat gains are the sensible and latent heat released from any heat source within an internal space.
- The energy balance generally gives the amount of heat required, not the final fuel consumption.
- Near-extreme design conditions are used to size heating and cooling equipment.
- Heating load calculations should consider a scenario with **no internal or solar gains**.
- Cooling load calculations consider **maximum internal gains**.

---

### 8. Assumptions and limits of this method
- **Steady state (ΔS = 0):** thermal mass is ignored, so peaks are treated as if they lasted indefinitely. Real heavyweight buildings ride through short peaks, which is one reason design loads are conservative.
- **One set-point temperature** for the whole building, with no zoning. Real buildings have rooms with different uses and orientations.
- **Ground floor:** using T_out for the floor overestimates the loss. The ground is warmer than air in winter (real methods use a ground temperature or a special U-value calculation).
- **Thermal bridges** (junctions, lintels) are ignored unless added as extra ψ-values.
- **Diversity:** not every occupant, light and machine is at maximum at once. The cooling worst case deliberately ignores this.

---

### 9. Connections
- **CW2 (due 20 Jan 2027):** the session introduced CW2. Read the CW2 brief and CW2 introduction slides alongside this lecture. This note explains the method; it doesn't do the coursework.
- **Week 15 (low and zero carbon technologies):** a design heating load of 3.5 kW is what you'd size a heat pump to. Dividing by its COP gives the electrical demand.
- **Week 12 (Buildings and occupants):** the indoor set-point T_in,air comes from comfort criteria (CIBSE Guide A Table 1.5), and occupant gains are metabolic heat in met.
- **ENGF0003 Week 9:** the design-condition percentiles are the tail of a probability distribution, like P(X ≥ 18) for project durations.
- **Computation (Python),** the heating-load calculation:
  ```python
  rho, cp = 1.2, 1005                      # air density (kg/m3), specific heat capacity (J/kgK)
  T_out, T_in = -3.0, 21.0                 # London 99.6% design temperature and set-point (degC)
  UA = 0.30*80 + 0.15*50 + 0.20*50 + 1.4*15     # sum of U_i * A_i over the envelope (W/K)
  V_dot = 0.5 * 250 / 3600                  # 0.5 air changes per hour for 250 m3, in m3/s
  Q_trans = UA * (T_out - T_in)            # transmission (negative = loss)
  Q_air = rho * V_dot * cp * (T_out - T_in)    # infiltration or ventilation (each)
  Q_HVAC = -(Q_trans + 2*Q_air)            # heating needed to keep Delta S = 0
  print(round(Q_HVAC))                     # 3510 W
  ```
  Line by line:
  1. Set the air properties used in ρ V̇ c_p ΔT.
  2. Set the design temperatures. The order T_out − T_in follows the course's sign convention.
  3. Add up the UA values of the walls, roof, floor and windows.
  4. Convert air changes per hour to m³/s: ACH × volume ÷ 3600.
  5. Transmission term, negative in winter.
  6. Air term. Infiltration and ventilation share the same ΔT, so one variable serves both.
  7. Rearranged balance: Q_HVAC = −(sum of the other terms).
  8. Print the plant size.

## Flashcards
- Building energy balance :: Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = ΔS.
- Sign convention in BARC0001 :: Heat transfer into the system (the building) is positive.
- Which terms are always positive? :: Q_int and Q_sol (gains only).
- Internal heat gains (definition) :: The sensible and latent heat released from any heat source within an internal space.
- Sensible heat :: Heat that changes a system's temperature (the heat you can feel).
- Latent heat :: Heat that changes a state of matter with no change in temperature.
- Heat of fusion and vaporisation of water (slide 15) :: 6.01 kJ/mol and 40.65 kJ/mol.
- Two ways to remove indoor moisture :: Natural ventilation with drier outdoor air (but cold air needs heating in winter); HVAC dehumidification, removing latent heat by condensing vapour.
- Latent occupant heat in heating loads :: Usually not included: heating is sized for sensible losses.
- Occupant gain, seated at theatre (mixed) :: 95 W total: 65 W sensible and 30 W latent.
- Cinema example (50 people, 60 m²) :: 65 × 50 = 3,250 W sensible; 54.2 W/m².
- Lighting heat gain :: All the electrical input ends up as heat; radiant heat counts once absorbed by surfaces.
- Office equipment heat gain :: Equal to its total power input; allocated in W/m², with diversity allowed for.
- Heat required versus fuel :: Fuel = heat required ÷ system efficiency.
- Boiler example :: 10,000 kWh / 0.78 = 12,821 kWh; × £0.0742 = £951.
- Electric heating efficiency (slide diagram) :: 100% at the appliance, about 29% from primary energy.
- Risks of an undersized system :: Can't hold comfort at peak; overwork and possible failure.
- Risks of an oversized system :: Higher cost, inefficient operation, frequent cycling, uneven temperatures.
- Meaning of a percentile design condition :: The value exceeded on average for that percentage of the 8760 hours in a year.
- Heating design percentiles :: 99.6% and 99.0%: colder for only about 35 h and 88 h a year.
- Cooling design percentiles :: 0.4%, 1% and 2%: hotter for about 35, 88 and 175 h a year.
- London 99.6% winter design dry-bulb :: −3.0 °C (CIBSE Guide A Table 2.5).
- Design data sources :: CIBSE Guide A (2015), ASHRAE Handbook Fundamentals, and weather-file .stat or .ddy files.
- Heating worst case :: Cold, cloudy and nearly empty: set Q_int = Q_sol = 0 and ΔS = 0.
- Heating design equation :: Q_trans + Q_inf + Q_vent + Q_HVAC = 0.
- Transmission term :: Q_trans = ΣU_iA_i(T_out,air − T_in,air).
- U-value of an opaque element :: U = 1/(R_si + ΣR_i + R_se), with R_i = d_i/λ_i.
- Infiltration (or ventilation) term :: Q = ρ_air V̇ c_p,air (T_out,air − T_in,air).
- Cooling worst case :: Hot, sunny, full building ("a party"): maximum internal gains.
- Transmission through a sunlit surface in cooling :: Use T_sol,air instead of T_out,air.
- Solar gain through windows :: Q_sol = g · A_win · I.
- Internal gains in cooling :: Q_int = Q_occ + Q_light + Q_eq (+ other gains).
- Sign of Q_HVAC in cooling :: Negative (heat removed), with ΔS = 0.

## Questions
- Explain why the heating design load ignores internal and solar gains while the cooling load maximises them. :: Each is the worst case for its plant. In winter the plant must cope on a cold, cloudy day with few people, so gains you can't rely on are set to zero. In summer the worst case is hot, sunny and full, so every gain is at its maximum.
- (Slide 17) Find the occupant gain from 50 people watching a film in a 60 m² cinema, in W and W/m². :: Table 6.3, seated at theatre, sensible 65 W: 65 × 50 = 3,250 W; 3,250/60 = 54.2 W/m². (Total with latent: 95 × 50 = 4,750 W.)
- (Slide 26) 10,000 kWh of useful heat is needed and the boiler is 78% efficient. Find the fuel used and its cost at £0.0742/kWh. :: 10,000/0.78 = 12,821 kWh; × 0.0742 = £951.
- What does "99.6% design temperature" mean, and how many hours a year is it beaten? :: The outdoor temperature is at or above it for 99.6% of the 8760 hours, so it is colder for only about 0.4% × 8760 ≈ 35 h a year.
- A house in London has ΣUA = 62.5 W/K and volume 250 m³, with 0.5 ACH infiltration and 0.5 ACH ventilation. Find the heating design load for T_in = 21 °C. :: ΔT = −3.0 − 21 = −24 K. Q_trans = −1,500 W. V̇ = 0.0347 m³/s, so Q_inf = Q_vent = 1.2 × 0.0347 × 1005 × (−24) = −1,005 W each. Q_HVAC = 3,510 W.
- Write the cooling design balance and list what each term needs. :: Q_trans + Q_int + Q_sol + Q_inf + Q_vent + Q_HVAC = 0 with Q_HVAC < 0. Q_trans: U, A and T_sol,air for sunlit surfaces, T_out,air otherwise. Q_int: occupants, lighting, equipment. Q_sol: g, A_win, I. Q_inf and Q_vent: ρ, V̇, c_p, summer ΔT.
- Explain why latent heat matters to HVAC design even though it doesn't change temperature. :: Humidity affects comfort and mould risk (gyms, pools, tropics). Removing moisture means condensing vapour, which removes latent heat and costs energy. Ventilating to remove moisture in winter brings in cold air that must then be heated.
- Give two consequences each of undersizing and oversizing a heating system. :: Undersized: discomfort at peak conditions; overwork and possible failure. Oversized: higher upfront cost; inefficient operation, frequent cycling and uneven temperature control.

## Quiz
- In the BARC0001 sign convention, heat flowing into the building is… | *positive | negative | always zero | positive only for Q_HVAC :: All terms use "into the system = positive".
- For a heating design load, Q_int and Q_sol are set to… | *zero | their maximum values | their average values | the same value as Q_trans :: The worst case is a cold, cloudy, empty building.
- Latent heat from occupants is usually… | *left out of heating-load calculations | the largest part of the heating load | added to Q_trans | counted twice :: Heating is sized for sensible losses.
- The 50-person cinema example gives a sensible occupant gain of… | *3,250 W | 4,750 W | 5,750 W | 1,500 W :: 65 W × 50 (sensible, seated at theatre).
- A 0.4% cooling design condition is exceeded for about… | *35 hours a year | 4 hours a year | 88 hours a year | 175 hours a year :: 0.004 × 8760 ≈ 35 h.
- For a sunlit roof in a cooling calculation, Q_trans uses… | *T_sol,air − T_in,air | T_out,air − T_in,air | T_in,air only | the solar constant :: The sol-air temperature includes absorbed sunshine.
- Solar gain through glazing is… | *g · A_win · I | U · A · ΔT | ρ V̇ c_p ΔT | α I / h_e :: The g-value is the total solar energy transmittance.
- 10,000 kWh of heat from a 78% efficient boiler needs… | *12,821 kWh of fuel | 7,800 kWh of fuel | 10,078 kWh of fuel | 22,000 kWh of fuel :: Divide the heat by the efficiency.
- An oversized heating system typically causes… | *frequent cycling and uneven temperature control | failure to reach set-point | lower upfront cost | higher comfort at peak :: Oversizing wastes money and controls poorly.
- In the heating balance, ΔS = 0 because… | *the HVAC system holds the air temperature constant | there is no heat loss | the building has no mass | solar gains cancel losses :: Constant internal temperature means no change in stored heat.
- In CIBSE Table 2.5, London's 99.6% winter design dry-bulb temperature is… | *−3.0 °C | −5.6 °C | 1.5 °C | −1.7 °C :: −5.6 °C is Glasgow, 1.5 °C London's 95% value and −1.7 °C London's 99% value.
- All the electrical power drawn by office computers becomes… | *heat in the room | stored chemical energy | light only | negligible :: Equipment gains equal total power input.
