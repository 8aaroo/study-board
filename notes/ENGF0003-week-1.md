---
id: ENGF0003-week-1
course: ENGF0003
week: Week 1
title: Introduction to the module and mathematical modelling (Great Lakes)
lecturer: Dr Mat de Andrade
sources: Week 1 - Introduction.pptx
related: S_ENGF0003_QA_Week1.pptx; Formula_Sheet_2526.pdf
---
## Summary
- ENGF0003 (Mathematical Modelling and Analysis I) teaches maths as an engineering tool: turning a real problem into equations, solving them and interpreting the answer.
- Each week: do the Moodle Core Topics first, then the 2-hour in-person Q&A and the workshop. Workshop answers are released at 18:00, but only to students who finished the activities.
- Assessment:
  - Coursework 20%: released 16/10/26, due 06/11/26, feedback 04/12/26
  - Project 30%: released 27/11/26, due 22/01/27, feedback 26/02/27
  - Invigilated exam 50%: first week of May, formula sheet provided; resit in August
- The worked example builds a conservation-of-mass model of water in the Great Lakes, ΔV/Δt = flow in − flow out for each lake, which gives a coupled system of equations.

## Key ideas
- Modelling = translate a real problem into mathematics, solve it, then interpret and check the answer against reality.
- Every model rests on simplifying assumptions. Good modellers state them and judge their effect.
- Pick units and a time scale to suit the problem: km³ and months for the Great Lakes.
- Conservation law: rate of change of a stored quantity = rate in − rate out. This one idea underlies most of the module.
- Linked reservoirs give a coupled system: one lake's outflow is the next lake's inflow.
- The discrete form ΔV/Δt becomes the derivative dV/dt as Δt → 0. That's how this week links to ODEs in Week 5.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths: rates of change and gradients; the derivative as a limit; units and dimensional consistency.
> - 🔵 A-level Further Maths: first-order differential equations; Euler's step-by-step numerical method.
> - 🟠 New at university: *systems* of coupled equations; the formal "modelling cycle"; using MATLAB to solve models with real data.

### The big picture
At A-level, most questions hand you the equation and ask you to solve it. At university, and as an engineer, **you usually have to write the equation yourself**. That step is mathematical modelling. ENGF0003 teaches it with calculus, vectors, matrices, complex numbers and differential equations, applied to real systems.

The same skill underpins your architecture work:
- estimating heat loss from a building (BARC0001)
- sizing a beam (BARC0006)
- parametric models in Grasshopper, which are models too: rules turning inputs into geometry

### The module: how it runs
- **Module lead:** Dr Mat de Andrade. About 1200 students across engineering take it.
- **Weekly journey:**
  1. Learning activities for the next topic are released on Moodle.
  2. You complete the **Core Topics** activities. These are auto-graded with instant feedback.
  3. In-person 2-hour **Q&A**: a review of last week's topic, an exam-style question and guidance for the next topic.
  4. In-person **workshops** on the current topic (one extra workshop for ME only).
  5. Workshop answers are released at **18:00**, but **only if you completed the Moodle activities**.
- **Moodle sections:**
  - **Core Topics:** the assessed content. Finish it *before* the workshop.
  - **Fundamentals:** optional revision of the school maths you need. If it still feels hard, sign up for **small-group tutoring**; students who did the activities get priority.
  - **Computational Modelling:** MATLAB activities. They prepare you directly for the Coursework and Project, and earn MathWorks certificates for your CV.
  - **Module Information:** the Announcements forum (check it weekly) and the Q&A forum. Post questions in the existing threads; don't start new ones.
- **Contact:** don't email Mat's personal address; those emails are deleted. Use the "Ask a Question" forum. For personal matters, use faceng.mma@ucl.ac.uk (Mat) or faceng.iep@ucl.ac.uk (IEP team). Disability and mental-health support is linked on Moodle.

### Assessment
| Component | Release | Deadline | Feedback | What it trains |
|---|---|---|---|---|
| Coursework (20%) | 16/10/26 | 06/11/26 | 04/12/26 | Writing reports, analysing data |
| Project (30%) | 27/11/26 | 22/01/27 | 26/02/27 | Building, implementing and analysing complex models |
| Exam (50%) | – | First week of May | Resit in August | Maths under exam conditions, with the **formula sheet** |

Download the formula sheet now and use it in every session. Knowing where everything sits on it saves time in the exam.

### What is mathematical modelling?
The **modelling cycle**:
1. **Understand the real problem.** What do we want to predict?
2. **Simplify.** Decide what matters and what to ignore: the assumptions.
3. **Formulate.** Choose variables and units, and write equations.
4. **Solve.** By hand or numerically (MATLAB).
5. **Interpret and validate.** Does the answer make physical sense? Does it match data?
6. **Refine** the assumptions if it doesn't, and go round again.

This week covers steps 1–3. Later weeks supply the maths for step 4. The Coursework and Project take you through the whole cycle.

> **Why there's no single right answer:** at school each question has one method. In modelling, different simplifications give different (valid) models. They are judged by how well they predict reality and how honestly their limits are stated.

### Worked problem: water in the Great Lakes
**The real problem.** The Great Lakes on the US–Canada border hold about **21% of the world's fresh surface water**, **22,617 km³**. They support fishing, recreation and manufacturing, and are part of the continent's cultural heritage. We want to predict how each lake's volume changes over time.

**The schematic.** Lakes are boxes and rivers are arrows. Solid arrows are natural rivers; dashed arrows are engineered **diversions** (canals). Each lake gets a number (an **index**).

**Simplifications:**
1. **Michigan and Huron are joined** at the Straits of Mackinac, so they behave like one lake. Give them the single index 2.
2. **Lake St Clair is tiny** compared with the others, so ignore its storage. This assumes the water flowing into St Clair from Huron equals the water flowing out to Erie (the St Clair River flow equals the Detroit River flow).

**Activity 1: units and scale.** Start from conservation of mass. Water is (nearly) incompressible, so conserving mass means conserving volume:

  ΔV/Δt = (flow in) − (flow out)

- **Volume:** in **km³**. The lakes hold 22,617 km³, so litres (about 2×10¹⁶) would give unreadable numbers. Choosing units to match the size of the quantities is choosing the model's **scale**.
- **Time:** what changes in a minute? Almost nothing measurable for a lake this big, and you can't meaningfully record rainfall per second over 244,000 km² of water. **Days, months or years** capture the real changes (seasons, droughts), and data is collected at those intervals.
- **The trade-off:** a monthly time step is *feasible* (the data exists) but less *accurate* (it averages out short storms). **Every model trades accuracy against feasibility.**

**Activity 2: what goes in and out?**
- **In (+):** precipitation falling directly on the lake; rivers and channels flowing in.
- **Out (−):** evaporation from the surface; rivers and channels flowing out. Diversions remove water (into other catchments).
- **Neglecting a term:**
  - If it is **much smaller** than the others, little changes. Ignoring groundwater seepage, for example, is probably fine.
  - If it is **much larger**, the model becomes **severely inaccurate**. Ignore evaporation and the lakes would "fill" forever.
  - Before neglecting anything, estimate its order of magnitude.

**Activities 3–5: the equations.** Notation:
- P: precipitation
- E: evaporation
- Fⁱ: river flow in
- Fᵒ: river flow out
- D: a diversion
- The **subscript** says which lake; the **superscript** i or o says in or out.

- **Lake 1, Superior:**
  - ΔV₁/Δt = P₁ + F₁ⁱ − E₁ − F₁ᵒ
  - E₁ depends on surface area and water temperature, so it is unique to each lake.
  - P₁ depends on surface area and on geography (mountains, prevailing winds).
- **Lake 2, Michigan–Huron:**
  - ΔV₂/Δt = P₂ + F₁ᵒ − E₂ − F₂ᵒ − D₂ᵒ
  - Its inflow *is* Superior's outflow: F₂ⁱ = F₁ᵒ.
  - D₂ᵒ is the **Chicago diversion**, which takes water out.
  - F₂ᵒ is the St Clair River.
- **Lake 3, Erie:**
  - ΔV₃/Δt = P₃ + F₂ᵒ − E₃ − F₃ᵒ − D₃ᵒ
  - St Clair is ignored, so Erie's inflow is F₂ᵒ.
  - D₃ᵒ is the **Welland Canal**, which takes water out of Erie.
- **Lake 4, Ontario:**
  - ΔV₄/Δt = P₄ + F₃ᵒ + D₃ᵒ − E₄ − F₄ᵒ
  - It receives the Niagara River (F₃ᵒ) **and** the Welland Canal water, so D₃ᵒ appears with a **+** sign here.
  - One lake's loss is another's gain: **conservation across the whole network**.

**The result: a coupled system.**

  ΔV₁/Δt = P₁ + F₁ⁱ − E₁ − F₁ᵒ
  ΔV₂/Δt = P₂ + F₁ᵒ − E₂ − F₂ᵒ − D₂ᵒ
  ΔV₃/Δt = P₃ + F₂ᵒ − E₃ − F₃ᵒ − D₃ᵒ
  ΔV₄/Δt = P₄ + F₃ᵒ + D₃ᵒ − E₄ − F₄ᵒ

> **Why "coupled" matters:** the same quantity (e.g. F₁ᵒ) appears in two equations. You can't find lake 2's volume without lake 1's outflow. In Week 6 you'll see that coupled *linear* systems are written as matrices, Ax = b, and solved together.

- This was the **2020–21 Project**. Students got real monthly data from 1950–2019 (**840 rows × 21 columns**) and wrote MATLAB code to analyse it and run the model.

### From ΔV/Δt to dV/dt: the link to differential equations
- 🟢 At A-level, the derivative is the limit of a gradient: dV/dt = lim(Δt→0) ΔV/Δt. Our model is the **discrete** version with a finite step Δt (one month).
- Rearranged, it predicts the next value from the current one:

  V(t + Δt) = V(t) + Δt × [flow in − flow out]

- 🔵 This is exactly **Euler's method** from Further Maths, used to step a differential equation forward in time. As Δt → 0 it becomes the ODE dV/dt = in − out. You'll solve such ODEs exactly in Week 5.

### Try it in MATLAB: stepping a single lake forward
```matlab
months = 120;                 % simulate 10 years
V = zeros(1, months);         % pre-allocate a row of zeros for the volume
V(1) = 12100;                 % initial volume of Lake Superior, km^3 (approx.)
P = 6; E = 4; Fin = 0.1; Fout = 2;   % made-up monthly flows, km^3/month
for k = 1:months-1            % loop over each month
    V(k+1) = V(k) + (P + Fin - E - Fout);   % Euler step with dt = 1 month
end
plot(1:months, V); xlabel('Month'); ylabel('Volume (km^3)');
```
**Line by line:**
- `%` starts a comment, which MATLAB ignores.
- `zeros(1, months)` makes a 1×120 array, so MATLAB doesn't grow the array inside the loop (slow).
- MATLAB indexes from **1**, not 0 as in Python, so `V(1)` is the first month.
- The `for` loop runs k = 1, 2, …, 119. Each pass applies V(next) = V(now) + Δt·(in − out) with Δt = 1.
- `plot` draws volume against time.
- With real data, P, E and so on become **arrays** (`P(k)` for month k), and the four lakes become four coupled update lines inside the same loop.

### ⚠️ Common mistakes and misconceptions
- **Mixing units.** Rainfall is often given as a depth (mm/month). Convert it to a volume by multiplying by the lake's **surface area**. Since 1 mm = 10⁻⁶ km, 1 mm of rain on Superior's ≈ 82,000 km² is 10⁻⁶ km × 82,000 km² = **0.082 km³**. Always carry units through each step.
- **Sign errors with diversions.** A diversion is negative for the lake it leaves and positive for the lake it enters (D₃ᵒ in Erie and Ontario).
- **"A model with more terms is always better."** Not if you can't measure those terms. Feasibility matters.
- **Forgetting the assumptions.** Merging Michigan–Huron and dropping St Clair are *choices*. State them in your coursework write-up.

### Assumptions and limitations
- Water is treated as incompressible, so volume is conserved.
- Each lake is "well mixed", with one volume number per lake and no internal variation.
- St Clair's storage is ignored.
- Groundwater exchange and human abstraction (drinking water, irrigation) are ignored unless included as extra terms.
- Monthly averaging hides short-term events such as storms and seiches (wind-driven sloshing).

### Connections
- **Week 5 (ODEs):** conservation laws dX/dt = in − out reappear for bioreactors, lake pollution and circuits.
- **Week 6 (matrices):** coupled linear equations become Ax = b.
- **BARC0001 Building Physics:** the building **energy balance** is the same idea, with heat instead of water. The rate of change of stored heat = heat gains − heat losses.
- **Architecture and urban design:** catchment and water-balance thinking drives sustainable drainage, rainwater harvesting and flood design.
- **Grasshopper:** a node-and-wire definition is like the lake schematic. Data flows along wires from one component to the next.

### Q&A Week 1: exam-style question (2024/25, 10 marks)
Question: f(x) = 3x⁸ − 16x⁶ + 18x⁴.

**(a) Substitute y = x².** Since x⁸ = (x²)⁴ = y⁴, x⁶ = y³ and x⁴ = y²:
- **g(y) = 3y⁴ − 16y³ + 18y²**

**(b) Stationary points.**
- Differentiate term by term: g′(y) = 12y³ − 48y² + 36y.
- Take out the common factor 12y: g′(y) = 12y(y² − 4y + 3).
- Factorise the quadratic: **g′(y) = 12y(y − 1)(y − 3)**.
- So g′ = 0 at **y = 0, 1, 3**.

**(c) Second-derivative test.** g″(y) = 36y² − 96y + 36.
- g″(0) = 36 > 0, a minimum.
- g″(1) = 36 − 96 + 36 = −24 < 0, a maximum.
- g″(3) = 324 − 288 + 36 = 72 > 0, a minimum.

> **Why substitute?** It turns a degree-8 polynomial into a quartic you can factorise. In terms of x, y = 0 is x = 0, y = 1 is x = ±1, and y = 3 is x = ±√3. Because y = x² is increasing for x > 0, the nature of each turning point carries over for positive x. Check x = 0 separately if asked about f itself.

**Q&A format:** last week's review (30 min), exam-style question (25), break (10), questions (10), then guidance for next week. Previous exams are on Moodle.

## Flashcards
- Mathematical modelling :: Translating a real problem into equations, solving them, then interpreting and validating the result; then refining.
- The modelling cycle :: Understand → simplify (assumptions) → formulate → solve → interpret/validate → refine.
- ENGF0003 assessment :: Coursework 20%, Project 30%, Exam 50% (formula sheet provided).
- Coursework dates :: Released 16/10/26, due 06/11/26, feedback 04/12/26.
- Project dates :: Released 27/11/26, due 22/01/27, feedback 26/02/27.
- Core Topics vs Fundamentals :: Core Topics are assessed and must be done before the workshop; Fundamentals are optional school-level revision.
- Conservation law (general) :: Rate of change of a stored quantity = rate in − rate out.
- Why conserve volume for water? :: Water is nearly incompressible, so conserving mass is the same as conserving volume.
- Great Lakes inflows :: Precipitation on the lake and rivers/channels flowing in (+).
- Great Lakes outflows :: Evaporation, rivers flowing out, and diversions out (−).
- Michigan–Huron equation :: ΔV₂/Δt = P₂ + F₁ᵒ − E₂ − F₂ᵒ − D₂ᵒ (D₂ᵒ = Chicago diversion).
- Lake Ontario equation :: ΔV₄/Δt = P₄ + F₃ᵒ + D₃ᵒ − E₄ − F₄ᵒ; the Welland Canal water arrives here (+).
- Coupled system :: Equations sharing unknowns (one lake's outflow is the next's inflow), so they must be solved together.
- Scale of a model :: How big or small the quantities are; it sets sensible units (km³ for the Great Lakes).
- Accuracy vs feasibility :: Shorter time steps are more accurate but need more (and harder-to-get) data.
- Neglecting a term :: Safe only if it is much smaller than the others; neglecting a large term ruins the model.
- ΔV/Δt vs dV/dt :: The discrete model with a finite step; as Δt → 0 it becomes the derivative and an ODE.
- Euler's method link :: V(t+Δt) = V(t) + Δt·(in − out) is Euler's method from Further Maths.
- Mistake: rainfall units :: Rain given as a depth must be multiplied by surface area to give a volume.
- MATLAB indexing :: Arrays start at index 1 (Python starts at 0).

## Questions
- Why does the Great Lakes model use km³ and months rather than m³ and seconds? :: The lakes hold 22,617 km³, so km³ keeps numbers readable. Changes over seconds are negligible and impossible to measure meaningfully over such large areas; monthly data exists and captures seasonal change. The cost is accuracy: monthly averages hide short events. That's the accuracy–feasibility trade-off.
- Explain why the four lake equations form a coupled system, and what that means for solving them. :: Terms are shared between equations: F₁ᵒ leaves lake 1 and enters lake 2, and D₃ᵒ leaves Erie and enters Ontario. Lake 2 can't be found without lake 1's outflow, so the system must be solved simultaneously, by hand or numerically.
- Critically assess the two simplifications in the model. :: Merging Michigan and Huron is reasonable because they are connected at the Straits of Mackinac and have nearly equal levels; it loses any difference between them. Ignoring St Clair assumes its storage change is negligible and that inflow equals outflow (St Clair River = Detroit River). St Clair is tiny, so the error is small, but both should be stated as assumptions.
- Show how the discrete lake model relates to a differential equation and to Euler's method. :: Rearranged, ΔV/Δt = in − out gives V(t+Δt) = V(t) + Δt(in − out). That is one Euler step. Letting Δt → 0 turns ΔV/Δt into dV/dt, giving the ODE dV/dt = in − out, which can sometimes be solved exactly (Week 5).
- For f(x) = 3x⁸ − 16x⁶ + 18x⁴, use y = x² to find and classify the stationary points of g(y). :: g = 3y⁴ − 16y³ + 18y², so g′ = 12y(y−1)(y−3) = 0 at y = 0, 1, 3. g″ = 36y² − 96y + 36 gives 36 (min) at 0, −24 (max) at 1, and 72 (min) at 3.
- Give two physical processes ignored by the model and say when each would matter. :: Groundwater exchange matters if aquifers feed or drain the lakes substantially. Water abstraction for cities and agriculture matters in droughts or near large cities. Wind-driven seiches matter for short-term water levels at the shore, but not monthly volumes.

## Quiz
- What weighting does the ENGF0003 exam carry? | *50% | 30% | 20% | 100% :: Coursework 20%, Project 30%, Exam 50%.
- In the Lake Ontario equation, the Welland Canal term D₃ᵒ is: | *Positive, because the water arrives in Ontario | Negative, because it is a diversion | Zero | Counted in evaporation :: A diversion is negative for the lake it leaves (Erie) and positive for the lake it enters.
- Why is Lake St Clair ignored? | *Its volume is much smaller than the others | It has no rivers | It is in Canada | It has no evaporation :: Its storage is negligible compared with the big lakes.
- A rainfall of 1 mm/month on a lake of 82,000 km² adds about: | *0.082 km³ per month | 82 km³ per month | 82,000 km³ per month | 0.001 km³ per month :: 1 mm = 10⁻⁶ km, and 10⁻⁶ × 82,000 = 0.082.
- If you neglect a factor much larger than the others, the model will be: | *Severely inaccurate | Slightly less accurate | Unchanged | More accurate :: Large terms dominate the balance.
- The update V(t+Δt) = V(t) + Δt(in − out) is: | *Euler's method | Newton–Raphson | The trapezium rule | Integration by parts :: It steps a rate equation forward in time.
- When are ENGF0003 workshop answers released? | *18:00, only to students who completed the Moodle activities | Before the workshop, to everyone | At the end of term | Never :: Completing the activities unlocks them.
- For g(y) = 3y⁴ − 16y³ + 18y², the stationary point at y = 1 is a: | *Maximum | Minimum | Point of inflection | Not stationary :: g″(1) = −24 < 0.
- Which step of the modelling cycle checks the answer against real data? | *Interpret and validate | Simplify | Formulate | Solve :: Validation compares predictions with reality.
