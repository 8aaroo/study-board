---
id: ENGF0003-week-8
course: ENGF0003
week: Week 8
title: Second-order ODEs (homogeneous and nonhomogeneous, damped oscillators) and the drug-transport project brief
lecturer: Dr Mat de Andrade
sources: S_ENGF0003_QA_Week8.pptx
related: ENGF0003_2627P_Final.docx; Formula_Sheet_2526.pdf
---
## Summary
- Week 8 has no separate lecture deck. The core topics "Week 8: Second Order ODEs" are Moodle activities, and the Q&A deck reviews them and introduces the project.
- **Homogeneous ODE** a₂x'' + a₁x' + a₀x = 0. Try x = Ke^{mt} to get the characteristic equation a₂m² + a₁m + a₀ = 0. It has three cases: distinct real roots give K₁e^{m₁t} + K₂e^{m₂t}; a repeated root gives (K₁ + K₂t)e^{mt}; complex roots φ ± jω give e^{φt}(K₁cos ωt + K₂sin ωt).
- **Nonhomogeneous ODE** (f(t) ≠ 0): x = x_CF + x_PI. The complementary function x_CF solves the homogeneous equation. The particular integral x_PI comes from a trial function shaped like f(t), **multiplied by t if f(t) already appears in x_CF**.
- Physical meaning: mx'' + cx' + kx = f(t) is a **forced damped oscillator**. x_CF is the natural response and x_PI the forced response. Forcing near the natural behaviour gives growing oscillations (resonance).
- 25/26 exam question: z'' − 4z' − 5z = e^{−t} with z(0) = 1 and z'(0) = 0. The answer is z = (7/36)e^{5t} + (29/36)e^{−t} − (t/6)e^{−t}.
- **Project (released 27 Nov 2026, due 22 Jan 2027, feedback 26 Feb 2027):** a three-compartment drug-transport ODE model (vascular, extracellular, intracellular) based on El-Kareh and Secomb (2000). Marks: Task 1, mathematical analysis, 15 (2 pages); Task 2, parameter estimation in MATLAB, 25 (2 pages); Task 3, numerical solution and parameter sweeps, 40 (4 pages); presentation and communication, 20.

## Key ideas
- Constant-coefficient linear ODEs: e^{mt} turns calculus into algebra, because each derivative just multiplies by m.
- The discriminant of the characteristic quadratic decides the behaviour: real roots mean exponential growth or decay, and complex roots mean oscillation.
- A repeated root needs a second, independent solution: te^{mt}.
- Complex roots: Euler turns Ae^{(φ+jω)t} + Be^{(φ−jω)t} into e^{φt}(K₁cos ωt + K₂sin ωt). φ < 0 means decaying oscillation; ω is the angular frequency.
- General solution = CF (2 arbitrary constants) + PI (no arbitrary constants). Apply the initial conditions **last**, to the full solution.
- Trial-function table: sin or cos → A sin + B cos; e^{kt} → Ae^{kt}; polynomial → a full polynomial of the same degree. If the trial duplicates a CF term, multiply by t.
- Damped oscillator mx'' + cx' + kx = 0: c² > 4mk overdamped, c² = 4mk critically damped, c² < 4mk underdamped (oscillates).
- Project rules: anonymous, Arial 12, Word Equation Editor or LaTeX, page limits (exceeding one caps presentation at 20%). Do not paste the brief into GenAI tools; you may use AI only to assist (brainstorm, code help, proofreading).

## Notes
> **Before you start: what this week builds on**
> - 🟢 A-level Maths: solving quadratics (discriminant b² − 4ac), product rule, chain rule, exponentials.
> - 🔵 A-level Further Maths (Further Pure / Core Pure 2, "Differential equations"): **most of this is in the Further Maths spec**: auxiliary equations, complementary function and particular integral, and SHM / damped SHM. The new parts are the engineering framing and the project.
> - 🔁 Week 5: first-order ODEs, separation of variables, integrating factors, and the bioreactor and lake-pollution compartment models. The project model is a bigger version of these.
> - 🔁 Week 7: e^{jθ} = cos θ + j sin θ, and the pendulum m = ±i√(g/l).
> - 🔁 Week 3: stationary points and second-derivative tests (used again in project Task 1).
> - 🟠 New at university: the **resonance rule for trial functions** as an engineering idea; forced damped oscillator design; **systems of nonlinear ODEs** solved numerically in MATLAB (ode45); **parameter sweeps**; writing a mathematical report to a marking rubric.

> **Notation (copy the course)**
> - a₂, a₁, a₀ are the coefficients, m is the characteristic root and K₁, K₂, K₃ are arbitrary constants.
> - Complex roots are written **m = φ ± jω**.
> - x_CF is the complementary function and x_PI the particular integral. The exam question uses z_c and z_p instead.
> - In mx'' + cx' + kx = f(t), the letter **m means mass**, not a root. Watch for the clash.

### The big picture
Every structure (floors, footbridges, towers, cables) is a spring–mass–damper system to first order. Second-order ODEs tell you whether it vibrates when disturbed, how quickly the vibration dies away, and what happens when it is pushed repeatedly by footsteps, wind gusts, machinery or an earthquake. The Millennium Bridge in London wobbled on opening day in 2000 because pedestrians' sideways footfall forced it close to a natural frequency. It was fixed by adding dampers, which increased c.

---

### 1. Homogeneous second-order ODEs (Q&A slides 4–7)
**Form:** a₂ d²x/dt² + a₁ dx/dt + a₀x = f(t), with a₂, a₁, a₀ ∈ ℝ. It is homogeneous when f(t) = 0.

**Derivation of the characteristic equation.** Assume x(t) = Ke^{mt}. Then x' = Kme^{mt} and x'' = Km²e^{mt}. Substitute:
a₂Km²e^{mt} + a₁Kme^{mt} + a₀Ke^{mt} = 0, so Ke^{mt}(a₂m² + a₁m + a₀) = 0.
K ≠ 0 (non-trivial solution) and e^{mt} ≠ 0, so **a₂m² + a₁m + a₀ = 0**.

**Slide examples:**
- x'' + x' − 2x = 0: m² + m − 2 = (m − 1)(m + 2) = 0, so m = 1, −2.
- 2x'' − 2x' − 12x = 0: divide by 2, m² − m − 6 = (m − 3)(m + 2), so m = 3, −2.
- x'' + x' = 0: m(m + 1) = 0, so m = 0, −1. (m = 0 gives a constant solution: e^{0t} = 1.)

**The three solution types (slide 6), and why**
| Roots | General solution | Why |
|---|---|---|
| Distinct real m₁ ≠ m₂ | x = K₁e^{m₁t} + K₂e^{m₂t} | Both exponentials solve it; linear, so any combination does |
| Repeated m | x = K₁e^{mt} + tK₂e^{mt} | e^{mt} alone gives only one constant; te^{mt} also works when m is a double root (check by substitution: the terms cancel because a₂(2m) + a₁ = 0) |
| Complex m = φ ± jω | x = e^{φt}(K₁cos ωt + K₂sin ωt) | Ae^{(φ+jω)t} + Be^{(φ−jω)t} = e^{φt}[(A + B)cos ωt + j(A − B)sin ωt]; rename the constants. A physical x is real, so K₁ and K₂ are real |

> **Why exactly two constants?** A second-order ODE needs two pieces of information to fix a unique solution: initial position and initial velocity. A third-order ODE needs three, which is why y''' − 5y'' + 6y' = 0 below has K₁, K₂ and K₃.

**Exercise (slides 5 and 7), with full answers (checked symbolically)**
1. **y'' − 3y' = 0:** m² − 3m = m(m − 3) = 0, so m = 0, 3. **y = K₁ + K₂e^{3t}**.
2. **y''' − 5y'' + 6y' = 0:** m³ − 5m² + 6m = m(m − 2)(m − 3) = 0, so m = 0, 2, 3. **y = K₁ + K₂e^{2t} + K₃e^{3t}**.
3. **ẍ + 4x = 0:** m² + 4 = 0, so m = ±2j (φ = 0, ω = 2). **x = K₁cos 2t + K₂sin 2t**: undamped oscillation with period π.
4. **ẍ + 4ẋ + 13x = 0:** m = [−4 ± √(16 − 52)]/2 = −2 ± 3j. **x = e^{−2t}(K₁cos 3t + K₂sin 3t)**: decaying oscillation.
5. **z'' + 6z' + 9z = 0:** (m + 3)² = 0, so m = −3 repeated. **z = (K₁ + K₂t)e^{−3t}**.

(The dot notation ẋ means d/dt. The slide extraction drops the dots, so "x + 4x = 0" on the slide is ẍ + 4x = 0.)

---

### 2. Damped oscillators: why this matters (slide 9)
**m d²x/dt² + c dx/dt + kx = f(t)**, with mass m (kg), damping c (N s/m), stiffness k (N/m) and force f(t) (N).
- The homogeneous solution is the **natural behaviour**: what the system does when disturbed and left alone.
- The nonhomogeneous solution is the **response to the force**.
- "If f(t) forces the system in a way that is close to its natural behaviour, the system will respond oscillating with higher and higher magnitudes." That is **resonance**.

**Classifying the natural response** (my derivation, standard). To avoid the clash with mass m, call the root λ: mλ² + cλ + k = 0, so λ = [−c ± √(c² − 4mk)]/(2m).
| Discriminant | Name | Behaviour |
|---|---|---|
| c² > 4mk | overdamped | two negative real roots: creeps back, no oscillation (heavy door closer) |
| c² = 4mk | critically damped | repeated root −c/(2m): fastest return with no overshoot (car suspension target) |
| c² < 4mk | underdamped | λ = −c/(2m) ± jω_d with ω_d = √(4mk − c²)/(2m): decaying oscillation (most buildings and bridges) |
| c = 0 | undamped | λ = ±j√(k/m): oscillates forever at the natural frequency ω_n = √(k/m) (the pendulum from Week 7, with k/m ↔ g/l) |

---

### 3. Nonhomogeneous ODEs: CF + PI (slides 8, 10–12)
**x(t) = x_CF(t) + x_PI(t).**
- x_CF solves the homogeneous version and carries the two arbitrary constants.
- x_PI is **any one** solution of the full equation, chosen to match the form of f(t).

> **Why does adding them work?** The operator L[x] = a₂x'' + a₁x' + a₀x is **linear**. So L[x_CF + x_PI] = L[x_CF] + L[x_PI] = 0 + f(t) = f(t).

**Trial functions (slide 10)** for d²x/dt² + dx/dt − 2x = f(t), where m₁ = 1 and m₂ = −2, so x_CF = K₁e^{−2t} + K₂e^{t}:
| f(t) | Trial x_PI(t) | Result (my working, checked) |
|---|---|---|
| sin 3t | A sin 3t + B cos 3t | A = −11/130, B = −3/130 |
| e^{2t} | Ae^{2t} | A = 1/4 (slide 11) |
| t² − 3t + 1 | At² + Bt + C | A = −1/2, B = 1, C = −1/2 |
| e^{−2t} | **t**Ae^{−2t} | A = −1/3 |
"Notice t multiplying because f(t) is similar to one of the exponentials in the homogeneous solution." Ae^{−2t} would make the left-hand side **zero** (it is part of the CF), so it can never equal e^{−2t}.

> ⚠️ **Misconceptions about trial functions**
> - **For sin 3t, include both sin and cos.** Differentiating swaps them, so the x' term produces cos 3t even if you started with only sin.
> - **For a polynomial, include every lower power**, even when f(t) is missing some (t² needs At² + Bt + C).
> - **If the multiplied-by-t trial still duplicates a CF term** (a repeated root), multiply by t².

**Worked PI (slide 11):** for f = e^{2t}, x_PI = Ae^{2t}, x' = 2Ae^{2t} and x'' = 4Ae^{2t}.
4Ae^{2t} + 2Ae^{2t} − 2Ae^{2t} = e^{2t}, so 4A = 1 and A = 1/4.
**General solution (slide 12):** x(t) = K₁e^{−2t} + K₂e^{t} + ¼e^{2t}.

**Worked resonance case (mine):** for f = e^{−2t}, x_PI = Ate^{−2t}. Then x' = Ae^{−2t}(1 − 2t) and x'' = Ae^{−2t}(4t − 4).
Sum: Ae^{−2t}[(4t − 4) + (1 − 2t) − 2t] = −3Ae^{−2t} = e^{−2t}, so A = −1/3.
The t terms cancel. They always do when the trial is set up correctly, which is a good check.

**Worked sinusoid (mine):** x_PI = A sin 3t + B cos 3t gives x'' = −9x_PI and x' = 3A cos 3t − 3B sin 3t.
- sin terms: −9A − 3B − 2A = 1, so −11A − 3B = 1.
- cos terms: −9B + 3A − 2B = 0, so B = 3A/11.
- Hence −11A − 9A/11 = 1, giving A = −11/130 and B = −3/130.

---

### 4. 25/26 exam question (Q&A slides 14–15; the solution slide was worked live)
**c) [11 marks]** d²z/dt² − 4 dz/dt − 5z = e^{−t}.
**i. [4] Complementary function.** m² − 4m − 5 = (m − 5)(m + 1) = 0, so m = 5, −1.
  **z_c(t) = K₁e^{5t} + K₂e^{−t}**.
**ii. [4] Particular integral.** f = e^{−t} **is in z_c** (m = −1), so try z_p = Ate^{−t}.
  - z_p' = Ae^{−t}(1 − t) and z_p'' = Ae^{−t}(t − 2).
  - Substitute: Ae^{−t}[(t − 2) − 4(1 − t) − 5t] = Ae^{−t}(−6) = e^{−t}, so A = −1/6.
  - **z_p(t) = −(t/6)e^{−t}**.
**iii. [3] With z(0) = 1 and z'(0) = 0.** z = K₁e^{5t} + K₂e^{−t} − (t/6)e^{−t}.
  - z(0) = K₁ + K₂ = 1.
  - z'(t) = 5K₁e^{5t} − K₂e^{−t} − (1/6)e^{−t} + (t/6)e^{−t}, so z'(0) = 5K₁ − K₂ − 1/6 = 0.
  - Add the two equations: 6K₁ = 7/6, so **K₁ = 7/36** and **K₂ = 29/36**.
  - **z(t) = (7/36)e^{5t} + (29/36)e^{−t} − (t/6)e^{−t}**. (Checked with sympy.)

> **Exam technique:** state the reason for the factor t ("e^{−t} is already in the CF"). Apply initial conditions to the **general** solution, never to z_c alone. That mistake loses most of part iii.

---

### 5. The ENGF0003 project: a guide to the brief (Q&A slides 17–25; the project brief)
> **Academic integrity first (from the brief).**
> - Do **not** paste assessment material into GenAI tools (Copilot, ChatGPT, Gemini, **Claude**, DeepSeek…).
> - Do not let AI write any part of the project, including figures.
> - Assistive use (brainstorming, breaking tasks down, help with code, proofreading) is allowed, but **you must run, check and explain every result yourself**.
> - Don't share or copy solutions, figures or code with peers. Reference what you use on the last page (references don't count toward page limits).
> - So these notes explain **what is asked and which course tools apply**. They deliberately do **not** solve any task. Use the Revise tab to practise the underlying maths, not the project itself.

**Dates:** released 27 Nov 2026, **submission 22 Jan 2027**, grades and feedback 26 Feb 2027. Questions go on the Moodle forum. None are answered in the week before the deadline.

**The model (Q&A slides 19–21).** There are three compartments, with concentrations in kg m⁻³:
- **v**: vascular (blood plasma)
- **e**: extracellular (fluid around cells)
- **i**: intracellular (inside cells)

  dc_v/dt = −k_v(c_v − c_e) − αc_v
  dc_e/dt = k_e(c_v − c_e) − d_c r(c_e/(c_e + K_eφ) − c_i/(c_i + K_i))
  dc_i/dt = r(c_e/(c_e + K_eφ) − c_i/(c_i + K_i))

How to read each term, using the course's own analogy (Q&A slide 20):
- **k_v(c_v − c_e):** exchange driven by the concentration difference. If c_v > c_e, drug flows from blood to tissue. It is linear, just like the lake-pollution and bioreactor models in Week 5 🔁.
- **αc_v:** plasma elimination, first-order decay (like radioactive decay or a leaky tank).
- **c/(c + K) terms:** **saturating** uptake. The rate rises with c but levels off at a maximum r. This is the same saturation behaviour seen in Week 5. It makes the equations **nonlinear**, which is why Task 3 needs a numerical solver.
- **Why different constants k_v and k_e, and the factor d_c?** Mass is conserved, but **concentration = mass/volume** and each compartment has a different volume. The slide shows k_vV_v = k_eV_e, so k_v/k_e = V_v/V_e, and d_c r V_e = rV_i, so d_c = V_i/V_e. The same mass moved changes the concentration of a small compartment more.
- **Limitations (stated in the brief):** these are ODEs in time only. Concentrations are uniform in each compartment (well-mixed), with no variation in space or vascularisation. Modelling those needs PDEs (Year 2).

**Tasks, marks and page limits**
| Part | Marks | Page limit | What is asked (paraphrased) | Course tools to revise |
|---|---|---|---|---|
| Presentation and communication | 20 | n/a | Formatting, clarity, concision | See the formatting rules below |
| Task 1: mathematical analysis | 15 (5 + 5 + 5) | 2 | A: stationary solution of all three ODEs. B: conditions for the maximum intracellular concentration, and interpretation. C: interpret Eq. 3 against the experimental figure to get an implicit analytical solution | Week 5 (equilibria, separable ODEs, partial fractions); Week 3 (stationary points, second derivatives); MATLAB Symbolic Math Toolbox allowed |
| Task 2: estimate parameters | 25 (8 + 10 + 7) | 2 | A: linear regression for a parameter of Eq. 3 with `fit()`, comparing a normal fit with a through-origin fit (`fit(x,y,'r*x')`). B: your own method to estimate further parameters. C: absolute % errors and evaluation | Regression (coursework / MATLAB workshops); calculus and ODEs; R² and residuals |
| Task 3: explore the model | 40 (10 + 5 + 5 + 5 + 5 + 10) | 4 | A: numerical solution and plots, then parameter sweeps of two parameter pairs. B: schematic of the method. C: results table. D: boxplots (tiled). E: `contourf` plots (≥ 25 levels) relative to baseline. F: discussion of trends linked to Task 1 | MATLAB ODE solvers (workshops in weeks 9–10), `Task3_Template.mlx`, `boxplot`, `tiledlayout`, `contourf` |

**Rules that cost marks if missed** (from the brief's formatting guidance and marking criteria):
- **Anonymous:** no name and no student number. Any identifying information caps presentation at **0%**.
- **Page limits:** going over any one caps presentation at **20%**. Font below 12 pt or narrow margins can count the same way.
- **Formatting:** Arial 12 pt for text, captions and legends. Margins: top and bottom 2.54 cm, left and right 1.9 cm. Use heading styles and page numbers. Number and caption every figure and table. Use bullet points for long paragraphs.
- **Equations:** typed in the Word Equation Editor or LaTeX. Without them, or if the work is handwritten, you drop to the 40% band.
- **Submission:** a single PDF of a document named **ENGF0003Project**.
- **Task 3:** if you can't implement the numerical model, you may use the provided linearised datasets (`Linear_Results.mat`, `Linear_Sweep.mat`). Task 3 is then **capped at 60%**. Say so clearly and discuss the limits of the linear approximation.
- **Task 1** is marked cumulatively, a mark per criterion. Every sub-part includes "+1: correct references to course material", so cite the relevant Moodle week or workshop.

**Suggested timeline** (deadline Fri 22 Jan; your plan has project work from 12 Jan):
1. **Before Christmas:** reread the brief. Revise Week 5 (separable ODEs, equilibria) and this week. Make sure MATLAB runs.
2. **Weeks 9–10 MATLAB workshops:** learn ode45 and the template.
3. **12–17 Jan:** Tasks 1 and 2.
4. **15–20 Jan:** Task 3 sweeps and figures.
5. **20–21 Jan:** formatting pass, page-limit check, anonymity check, then the PDF.

---

### 6. Connections
- **Week 7 → Week 8:** complex roots give oscillations; the pendulum is the c = 0 case.
- **Structures (BARC0006):** natural frequency ω_n = √(k/m). Stiffer means higher frequency, and more mass means lower frequency. Footbridge design keeps vertical natural frequencies above roughly 5 Hz, away from walking pace (about 2 Hz). The stiffness matrices of Week 6 turn into eigenvalue problems for multi-mass systems.
- **Building physics:** a second-order response also appears in thermal mass and RC circuit analogies for heat flow.
- **Computation (MATLAB),** solving the slide example numerically:
  ```matlab
  f = @(t,X) [X(2); exp(2*t) - X(2) + 2*X(1)];  % X(1)=x, X(2)=x'; x'' = f - x' + 2x
  [t,X] = ode45(f, [0 2], [1; 0]);              % integrate from t=0 to 2 with x(0)=1, x'(0)=0
  plot(t, X(:,1)); xlabel('t'); ylabel('x(t)')  % plot x against t
  ```
  Line by line:
  1. Any second-order ODE becomes **two first-order ODEs** by setting X₁ = x and X₂ = x'. Then X₁' = X₂ and X₂' = x'' rearranged from the ODE.
  2. `ode45` steps that system forward in time from the initial vector [x(0); x'(0)].
  3. Plot the first column (x).
  This first-order system form is exactly what Task 3 uses for three coupled equations.

## Flashcards
- Characteristic equation of a₂x'' + a₁x' + a₀x = 0 :: Try x = Ke^{mt}: a₂m² + a₁m + a₀ = 0.
- Distinct real roots m₁, m₂ :: x = K₁e^{m₁t} + K₂e^{m₂t}.
- Repeated root m :: x = K₁e^{mt} + K₂te^{mt}.
- Complex roots φ ± jω :: x = e^{φt}(K₁cos ωt + K₂sin ωt).
- Root m = 0 :: Gives a constant term K (e^{0t} = 1).
- y'' − 3y' = 0 :: y = K₁ + K₂e^{3t}.
- y''' − 5y'' + 6y' = 0 :: m = 0, 2, 3: y = K₁ + K₂e^{2t} + K₃e^{3t}.
- ẍ + 4x = 0 :: x = K₁cos 2t + K₂sin 2t.
- ẍ + 4ẋ + 13x = 0 :: m = −2 ± 3j: x = e^{−2t}(K₁cos 3t + K₂sin 3t).
- z'' + 6z' + 9z = 0 :: m = −3 repeated: z = (K₁ + K₂t)e^{−3t}.
- General solution of a nonhomogeneous ODE :: x = x_CF + x_PI.
- Why CF + PI works :: The operator is linear: L[x_CF] = 0 and L[x_PI] = f.
- Trial for f = sin 3t :: A sin 3t + B cos 3t.
- Trial for f = e^{kt} :: Ae^{kt}, or Ate^{kt} if k is a CF root (At²e^{kt} if it is a repeated root).
- Trial for f = t² − 3t + 1 :: At² + Bt + C.
- PI of x'' + x' − 2x = e^{2t} :: ¼e^{2t}.
- PI of x'' + x' − 2x = e^{−2t} :: −(1/3)te^{−2t} (resonant case).
- When do you apply initial conditions? :: Last, to the full general solution x_CF + x_PI.
- Damped oscillator equation :: mx'' + cx' + kx = f(t): mass, damping, stiffness, forcing.
- Underdamped condition :: c² < 4mk: decaying oscillation at ω_d = √(4mk − c²)/(2m).
- Critically damped :: c² = 4mk: fastest return without overshoot.
- Undamped natural frequency :: ω_n = √(k/m).
- Resonance :: Forcing at or near the natural behaviour gives a growing response.
- 25/26 exam CF of z'' − 4z' − 5z :: K₁e^{5t} + K₂e^{−t}.
- 25/26 exam PI for e^{−t} :: −(t/6)e^{−t}.
- 25/26 exam full solution :: z = (7/36)e^{5t} + (29/36)e^{−t} − (t/6)e^{−t}.
- Second-order ODE in MATLAB :: Write it as a first-order system X = [x; x'] and use ode45.
- Project deadline and weights :: 22 Jan 2027. Task 1: 15; Task 2: 25; Task 3: 40; presentation: 20.
- Project page limits :: 2 + 2 + 4 pages. Exceeding one caps presentation at 20%.
- Project GenAI rule :: Don't paste the brief into AI or let AI write any part; assistive use only, and check and explain everything yourself.
- Why k_v ≠ k_e in the drug model :: The compartments have different volumes; concentration = mass/volume, so k_v/k_e = V_v/V_e.
- Saturating term c/(c + K) :: The uptake rate rises with c and levels off at the maximum r. It is nonlinear.
- Task 3 linear-dataset penalty :: Using the provided linearised results caps Task 3 at 60%.

## Questions
- Derive the characteristic equation of a₂x'' + a₁x' + a₀x = 0 and explain why each root type gives the stated solution. :: Substitute Ke^{mt} and factor Ke^{mt}(a₂m² + a₁m + a₀) = 0. Distinct roots: two independent exponentials. Repeated root: te^{mt} also satisfies the ODE because 2a₂m + a₁ = 0. Complex φ ± jω: Euler turns the exponentials into e^{φt}(K₁cos ωt + K₂sin ωt).
- Solve ẍ + 4ẋ + 13x = 0 with x(0) = 1 and ẋ(0) = 0. :: m = −2 ± 3j, so x = e^{−2t}(K₁cos 3t + K₂sin 3t). x(0) = K₁ = 1. ẋ(0) = −2K₁ + 3K₂ = 0, so K₂ = 2/3. x = e^{−2t}(cos 3t + (2/3)sin 3t).
- Find the PI of x'' + x' − 2x = sin 3t. :: Try A sin 3t + B cos 3t. sin: −11A − 3B = 1; cos: 3A − 11B = 0. So A = −11/130 and B = −3/130.
- Find the PI of x'' + x' − 2x = t² − 3t + 1. :: Try At² + Bt + C: −2A = 1, 2A − 2B = −3 and 2A + B − 2C = 1. So A = −1/2, B = 1, C = −1/2.
- (25/26 exam c) Solve z'' − 4z' − 5z = e^{−t} with z(0) = 1 and z'(0) = 0. :: CF: m = 5, −1, so K₁e^{5t} + K₂e^{−t}. PI: e^{−t} is in the CF, so try Ate^{−t}; −6A = 1 gives A = −1/6. ICs: K₁ + K₂ = 1 and 5K₁ − K₂ − 1/6 = 0, so K₁ = 7/36 and K₂ = 29/36.
- Classify mx'' + cx' + kx = 0 for m = 1 kg, k = 100 N/m and c = 4, 20 and 40 N s/m. :: 4mk = 400. c = 4: c² = 16 < 400, underdamped with ω_d = √(400 − 16)/2 ≈ 9.80 rad/s. c = 20: c² = 400, critically damped. c = 40: c² = 1600 > 400, overdamped.
- Explain why the trial Ae^{−2t} fails for x'' + x' − 2x = e^{−2t}, and what to use instead. :: e^{−2t} is part of the CF, so substituting it gives 0, never e^{−2t}. Use Ate^{−2t}, which gives −3A = 1, so A = −1/3.
- In the project model, explain the physical meaning of each term in dc_v/dt = −k_v(c_v − c_e) − αc_v. :: −k_v(c_v − c_e) is exchange with the extracellular space, driven by the concentration difference (out of the blood when c_v > c_e). −αc_v is first-order elimination from plasma. Both are linear, like the Week 5 compartment models.

## Quiz
- The characteristic equation of 2x'' − 2x' − 12x = 0 has roots… | *3 and −2 | −3 and 2 | 6 and −2 | 2 and −3 :: m² − m − 6 = (m − 3)(m + 2).
- The general solution for a repeated root m is… | *(K₁ + K₂t)e^{mt} | K₁e^{mt} + K₂e^{mt} | K₁e^{mt} + K₂e^{−mt} | K₁cos mt + K₂sin mt :: Two equal exponentials only give one constant; te^{mt} is the second solution.
- ẍ + 4x = 0 describes… | *undamped oscillation at ω = 2 rad/s | exponential growth | critical damping | decaying oscillation :: m = ±2j, so φ = 0 and ω = 2.
- For x'' + x' − 2x = e^{−2t}, the correct trial is… | *Ate^{−2t} | Ae^{−2t} | Ae^{2t} | A sin 2t + B cos 2t :: e^{−2t} is already in the CF (m = −2), so multiply by t.
- For f(t) = sin 3t, the trial must be… | *A sin 3t + B cos 3t | A sin 3t | A cos 3t | At sin 3t :: The x' term turns sin into cos, so both are needed (no CF clash here).
- Initial conditions should be applied to… | *the full solution x_CF + x_PI | the CF only | the PI only | the characteristic equation :: The PI contributes to x(0) and x'(0) too.
- mx'' + cx' + kx = 0 is underdamped when… | *c² < 4mk | c² > 4mk | c² = 4mk | c = 0 only :: A negative discriminant gives complex roots, which means oscillation.
- In the 25/26 exam ODE z'' − 4z' − 5z = e^{−t}, A in z_p = Ate^{−t} is… | *−1/6 | 1/6 | −1/4 | 1/36 :: Substituting gives −6A = 1.
- Exceeding a page limit in the ENGF0003 project… | *caps presentation and communication at 20% | is ignored | loses 5 marks | caps the task at 60% :: As stated in the brief's marking criteria.
- Under the brief's rules, which use of GenAI is allowed? | *Help debugging your own MATLAB code | Pasting the brief to get solutions | Generating figures | Writing the discussion section :: Assistive use only; you must run, check and explain everything yourself.
