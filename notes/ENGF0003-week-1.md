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
- Each week: do the Moodle Core Topics activities first, then the 2-hour in-person Q&A and the workshop; workshop answers are released at 18:00, but only to students who finished the activities.
- Assessment: Coursework 20% (released 16/10/26, due 06/11/26, feedback 04/12/26), Project 30% (released 27/11/26, due 22/01/27, feedback 26/02/27) and an invigilated Exam 50% in the first week of May, with the formula sheet provided (resit in August).
- The worked example builds a conservation-of-mass model of water volume in the Great Lakes: ΔV/Δt = flow in − flow out for each lake.

## Key ideas
- Modelling means translating an engineering problem into the language of mathematics.
- Choose units and time scales that fit the problem (km³ and months for the Great Lakes, not litres and seconds).
- Simplifying assumptions (merging Michigan and Huron, ignoring St Clair) make a model workable but cost some accuracy.
- Leaving out a small term changes the result little; leaving out a large term makes the model badly wrong.
- Indices label lakes (subscripts 1–4) and flow direction (superscripts i/o); D marks engineered diversions.
- Linked lakes give a coupled system of equations: the outflow of one lake is the inflow of the next.

## Notes
### The module
- **ENGF0003 Mathematical Modelling and Analysis I**, module lead **Dr Mat de Andrade**; about 1200 students across engineering.
- The focus is on *applying* mathematics to engineering problems, not on maths for its own sake.
- **Weekly journey:**
  - Learning activities for the next topic are released.
  - Attend the in-person 2 h Q&A for the current topic.
  - Attend the in-person workshops for the current topic (one extra workshop for ME only).
  - Workshop answers are released at 18:00, but only to students who completed the Moodle activities.
  - Complete the activities for the next topic, and ask questions on Moodle.
- The teaching is hybrid: you prepare on your own with auto-graded Moodle activities that give instant feedback, then come to class.

### Moodle resources
- **Core Topics**: the most important content. It is covered in the workshop and is **assessed**, and it must be finished *before* the workshop.
- **Fundamentals**: optional revision of the high-school maths you need. If these are still hard after you've done them, sign up for the **small group tutoring** sessions; students who finished the Moodle activities get priority.
- **Computational Modelling**: MATLAB activities to do after the core learning. They prepare you directly for the Coursework and Project and earn MathWorks certificates for your CV. Real engineers do most calculations by computer.
- **Module Information** tab: the Announcements forum (check it weekly) and the Q&A forum. Ask questions in the *existing* threads; don't start new ones.

### Contact
- Don't email Mat's personal UCL address: those emails are deleted or ignored.
- General questions go to the "Ask a Question" Moodle forum.
- Personal questions go to **faceng.mma@ucl.ac.uk** (Mat) or **faceng.iep@ucl.ac.uk** (IEP team).
- Support: UCL Engineering links, and Disability or Mental Health support.

### Assessment pattern
| Component | Release | Deadline | Feedback |
|---|---|---|---|
| Coursework (20%) | 16/10/26 | 06/11/26 | 04/12/26 |
| Project (30%) | 27/11/26 | 22/01/27 | 26/02/27 |
| Exam (50%) | – | First week of May | Resit: August |

- **Coursework**: trains you in writing reports and analysing data.
- **Project**: trains you to create, implement and analyse complex mathematical models.
- **Exam**: tests your maths knowledge under controlled conditions. The **formula sheet** is provided, so download it and bring it to the sessions.

### What is mathematical modelling?
- Engineers use mathematics as a tool to analyse a problem, **build a model** and get a solution.
- The Computational Modelling workshops use MATLAB for problems that are hard or impossible to solve by hand.
- The Coursework and Project take you through the full process, from a real-world problem to reporting results.
- Unlike school maths, there is usually more than one valid way to model a problem.

### Worked problem: modelling a network of lakes
- The **Great Lakes** (US/Canada border) hold about **21% of the planet's fresh water by volume**, **22,617 km³**. They support fishing, recreation and manufacturing, and are part of the continent's cultural heritage.
- The goal is to model how the water volume in each lake changes with time.
- **Schematic:** the lakes are connected by rivers. Solid arrows are natural rivers, dashed arrows are engineered diversions, and each lake is numbered.
- **Simplification 1:** Michigan and Huron are connected, so they are treated as one lake with index 2.
- **Simplification 2:** Lake St Clair is much smaller than the others, so it is ignored. The St Clair River flow is then assumed equal to the Detroit River flow.

**Activity 1: units and scale.** Conservation of mass gives ΔV/Δt = flow in − flow out.
- Volume: **km³**, because the lakes hold 22,617 km³; litres or m³ would give huge, unhelpful numbers. Thinking about "how big or small" things are is thinking about the **scale** of the model.
- Time: changes over seconds or hours are irrelevant for lakes this size, and you couldn't sensibly measure rainfall per second. **Days, months or years** are more relevant and easier to measure, at some cost in accuracy.
- Modelling always involves **trade-offs between accuracy and feasibility**.

**Activity 2: what enters and leaves?**
- In (+): **precipitation**, and **rivers or channels flowing in**.
- Out (−): **evaporation**, and **rivers or channels flowing out**.
- Leaving out a factor much **smaller** than the others probably changes the result very little.
- Leaving out a factor much **larger** than the others makes the model **severely inaccurate**.

**Activities 3–5: the equations.** Variables: P is precipitation (+), E is evaporation (−), Fⁱ is river inflow (+), Fᵒ is river outflow (−), and D is an engineered diversion.
- **Lake Superior (1):** ΔV₁/Δt = P₁ + F₁ⁱ − E₁ − F₁ᵒ
  - Evaporation depends on the lake's surface area and its temperature, which is different for each lake.
  - Precipitation also depends on surface area, plus geography: mountains, wind direction and so on.
- **Michigan–Huron (2):** ΔV₂/Δt = P₂ + F₁ᵒ − E₂ − F₂ᵒ − D₂ᵒ
  - The inflow is Superior's outflow: F₂ⁱ = F₁ᵒ.
  - D₂ᵒ is the **Chicago** diversion out.
  - F₂ᵒ is the St Clair River.
- **Erie (3):** ΔV₃/Δt = P₃ + F₂ᵒ − E₃ − F₃ᵒ − D₃ᵒ
  - The inflow is the outflow from St Clair, which is ignored, so it equals F₂ᵒ.
  - D₃ᵒ is the **Welland Canal** diversion out.
- **Ontario (4):** ΔV₄/Δt = P₄ + F₃ᵒ + D₃ᵒ − E₄ − F₄ᵒ
  - The inflow is F₄ⁱ = F₃ᵒ, plus the Welland Canal diversion D₃ᵒ coming in.

**The final product** is a coupled system of four equations, linked because each lake's outflow feeds the next.
- This was the 2020–21 Project. Students got monthly data from 1950–2019 (840 rows × 21 columns) for precipitation, evaporation and flows, then wrote MATLAB code to analyse the data and solve the model.
- Week 1 covered the first two stages of the modelling process: understanding the problem and formulating equations. Later weeks add the maths to solve such models.

### Q&A Week 1: exam-style question (2024/25, 10 marks)
f(x) = 3x⁸ − 16x⁶ + 18x⁴
- **(a)** Substitute y = x²: **g(y) = 3y⁴ − 16y³ + 18y²**.
- **(b)** g′(y) = 12y³ − 48y² + 36y = 12y(y² − 4y + 3) = **12y(y − 1)(y − 3)**, so g′ = 0 at **y = 0, 1, 3**.
- **(c)** g″(y) = 36y² − 96y + 36:
  - g″(0) = 36 > 0, a minimum.
  - g″(1) = −24 < 0, a maximum.
  - g″(3) = 324 − 288 + 36 = 72 > 0, a minimum.
- Q&A sessions run as: review of last week (30 min), exam-style question (25), break (10), questions (10), then guidance for next week. Previous exams are on Moodle.

## Flashcards
- Mathematical modelling :: Translating an engineering problem into mathematics, solving it and interpreting the result.
- ENGF0003 assessment split :: Coursework 20%, Project 30%, invigilated Exam 50% (with formula sheet).
- Coursework dates :: Released 16/10/26, due 06/11/26, feedback 04/12/26.
- Project dates :: Released 27/11/26, due 22/01/27, feedback 26/02/27.
- Exam timing :: First week of May (Term 3), with the module formula sheet; resit in August.
- Core Topics vs Fundamentals :: Core Topics are assessed and must be done before the workshop; Fundamentals are optional high-school revision.
- Conservation of mass for a lake :: ΔV/Δt = flow in − flow out.
- Lake inflows :: Precipitation and rivers or channels flowing in (positive terms).
- Lake outflows :: Evaporation and rivers or channels flowing out (negative terms).
- Michigan–Huron equation :: ΔV₂/Δt = P₂ + F₁ᵒ − E₂ − F₂ᵒ − D₂ᵒ, where D₂ᵒ is the Chicago diversion.
- Lake Ontario equation :: ΔV₄/Δt = P₄ + F₃ᵒ + D₃ᵒ − E₄ − F₄ᵒ (gains the Welland Canal diversion).
- Neglecting a term :: A much smaller term makes little difference; a much larger term makes the model severely inaccurate.
- Scale :: How big or small the quantities in a model are; it decides sensible units (km³ for the Great Lakes).
- Accuracy vs feasibility :: Longer time steps (months) are easier to measure but less accurate; every model trades these off.

## Questions
- Why does the Great Lakes model use km³ and months instead of m³ and seconds? :: The lakes hold 22,617 km³, so km³ keeps numbers manageable. Changes over seconds or hours are negligible and impractical to measure (rainfall per second), while monthly data is available and captures meaningful change. It trades some accuracy for feasibility.
- Explain why the four lake equations form a coupled system. :: Each lake's outflow is the next lake's inflow (F₂ⁱ = F₁ᵒ, F₄ⁱ = F₃ᵒ), and diversions take water out of one lake and add it to another (Welland Canal D₃ᵒ). So you can't solve one lake's volume without knowing the upstream lakes: the equations must be solved together.
- What are the risks of the two simplifications made? :: Merging Michigan and Huron assumes they behave as one well-connected body, so any level difference between them is lost. Ignoring Lake St Clair assumes its storage change is negligible and that St Clair River flow equals Detroit River flow. Both are reasonable because St Clair is tiny, but they add small errors.
- For f(x) = 3x⁸ − 16x⁶ + 18x⁴, use y = x² to find and classify the stationary points of g(y). :: g = 3y⁴ − 16y³ + 18y², so g′ = 12y(y−1)(y−3) = 0 at y = 0, 1, 3. g″ = 36y² − 96y + 36 gives 36 (min) at 0, −24 (max) at 1, and 72 (min) at 3.

## Quiz
- What weighting does the ENGF0003 exam carry? | *50% | 30% | 20% | 100% :: Coursework 20%, Project 30%, Exam 50%.
- In the Great Lakes model, which term is negative? | *Evaporation | Precipitation | River inflow | Welland Canal diversion into Lake Ontario :: Evaporation removes water; the diversion is positive for Ontario, which receives it.
- Why is Lake St Clair ignored? | *Its volume is much smaller than the other lakes | It has no rivers | It is in Canada | It has no evaporation :: Its storage is negligible compared with the others.
- What is the Chicago diversion in the model? | *D₂ᵒ, an outflow from Michigan–Huron | An inflow to Superior | Part of Lake Erie's precipitation | The St Clair River :: It is an engineered diversion out of lake 2.
- If you neglect a factor much larger than the others, the model will be: | *Severely inaccurate | Slightly less accurate | Unchanged | More feasible but just as accurate :: Large terms dominate the balance.
- When are ENGF0003 workshop answers released? | *18:00, only to students who completed the Moodle activities | Before the workshop to everyone | At the end of term | Never :: Completing the activities unlocks the answers.
- For g(y) = 3y⁴ − 16y³ + 18y², the stationary point at y = 1 is a: | *Maximum | Minimum | Point of inflection | Not stationary :: g″(1) = 36 − 96 + 36 = −24 < 0.
