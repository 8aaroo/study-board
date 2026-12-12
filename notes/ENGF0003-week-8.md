---
id: ENGF0003-week-8
course: ENGF0003
week: Week 8
title: Second-order ODEs (spring–mass and LCR oscillators, damping ratio ζ, CF + PI) and the drug-transport project brief
lecturer: Dr Mat de Andrade
sources: Week 8 - Second Order ODEs.pptx; S_ENGF0003_QA_Week8.pptx
related: ENGF0003_2627P_Final.docx; Formula_Sheet_2526.pdf
---
## Summary
- Sources: the lecture deck "Week 8 - Second Order ODEs" (five worked problems: free spring–mass oscillation, a vertical spring with gravity, the standard form with ζ and ω, the three damping cases, forced critically damped responses) and the Q&A deck, which reviews the method and introduces the project.
- **Standard form** d²X/dt² + 2ζω dX/dt + ω²X = f(t): ω = √(k/m) and ζ = c/(2√(km)) for a spring–mass–damper; ω = 1/√(LC) and ζ = (R/2)√(C/L) for an LCR circuit. The analogies are m ↔ L, c ↔ R and k ↔ 1/C. ζ = 1 is critically damped, ζ > 1 overdamped, 0 < ζ < 1 underdamped (ω_d = ω√(1 − ζ²)) and ζ = 0 undamped.
- Free oscillation x(t) = x₀cos(√(k/m) t) + v₀√(m/k) sin(√(k/m) t) = √(x₀² + v₀²m/k) cos(√(k/m) t − φ). The amplitude depends on x₀, v₀, m and k; the angular speed √(k/m) depends only on k and m. Gravity only shifts the centre to mg/k.
- Slide errors flagged: slide 14's phase is upside down, and slide 26 labels the ζ = 1 formula as "ζ ≥ 1". Q&A slide errors are flagged in their sections.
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
- Standard form X'' + 2ζωX' + ω²X = 0: roots −ζω ± ω√(ζ² − 1), so ζ alone decides the behaviour: ζ = 1 critical, ζ > 1 overdamped, 0 < ζ < 1 underdamped with ω_d = ω√(1 − ζ²), ζ = 0 undamped.
- Mechanical ↔ electrical analogy: m ↔ L, c ↔ R, k ↔ 1/C. The same maths describes a floor vibrating and a circuit ringing.
- A constant force (gravity) gives a constant PI, mg/k: it moves the equilibrium but leaves the frequency √(k/m) unchanged.
- Superposition: for f = f₁ + f₂, the PI is X_p1 + X_p2 (and scaling f scales the PI).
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

### 2b. The lecture deck, worked problem by problem ("Week 8 - Second Order ODEs.pptx")
The lecture works through five problems. Notation changes between them, so watch it:
- Problems 1–2 use **x(t) = Ae^{λt}** (λ is the root, because m is the mass) and constants A₁, A₂ → B₁, B₂.
- Problems 3–5 use the **standard form** with X(t) = Ae^{mt}, damping parameter **ζ** (zeta), natural frequency **ω**, damped frequency **ω_d**, and X_c, X_p for the complementary function and particular integral.
- The lecture writes complex roots with **i**; the Q&A deck uses **j**. They mean the same thing.

#### Problem 1: free (unforced) oscillation of a mass on a spring (slides 4–10)
**Set-up.** A mass m on a spring with stiffness k. Displace it by x and the spring pulls back with F = −kx (Hooke's law 🟢). Newton's second law: **m d²x/dt² = −kx**, with x(0) = x₀ and dx/dt(0) = v₀.

**a) Characteristic equation.** Rearrange: m x'' + kx = 0. Try x = Ae^{λt}, so x'' = λ²Ae^{λt}:
- mλ²Ae^{λt} + kAe^{λt} = 0, so Ae^{λt}(mλ² + k) = 0.
- mλ² = −k, so **λ = ±i√(k/m)**.

**General solution.** x = A₁e^{i√(k/m) t} + A₂e^{−i√(k/m) t}. Expand with Euler 🔁 Week 7:
- x = (A₁ + A₂)cos(√(k/m) t) + i(A₁ − A₂)sin(√(k/m) t).
- Rename **B₁ = A₁ + A₂** and **B₂ = i(A₁ − A₂)**: **x(t) = B₁cos(√(k/m) t) + B₂sin(√(k/m) t)**.

> **Why is B₂ real when it has an i in it?** For a real x(t), A₁ and A₂ must be complex conjugates. Then A₁ − A₂ is purely imaginary, and i times it is real. You never need to compute A₁ and A₂: just treat B₁ and B₂ as real constants.

**b) Initial conditions.** dx/dt = √(k/m)(−B₁sin(√(k/m) t) + B₂cos(√(k/m) t)).
- At t = 0: x₀ = B₁cos 0 + B₂sin 0 = **B₁**.
- v₀ = √(k/m)(−x₀ sin 0 + B₂cos 0) = √(k/m) B₂, so **B₂ = v₀√(m/k)**.
- **x(t) = x₀cos(√(k/m) t) + v₀√(m/k) sin(√(k/m) t)**.

**c) Amplitude, phase and angular speed.** Write it as a single cosine, A cos(√(k/m) t − φ) = A cos φ cos(√(k/m) t) + A sin φ sin(√(k/m) t) (compound-angle formula 🟢). Compare coefficients:
- A cos φ = x₀ and A sin φ = v₀√(m/k).
- Square and add (cos² + sin² = 1): **A = √(x₀² + v₀²m/k)**.
- Divide: **φ = tan⁻¹( v₀√(m/k) / x₀ )**.
- **x(t) = √(x₀² + v₀²m/k) cos(√(k/m) t − φ)**.

What the slide concludes:
- The **amplitude** depends on the initial position, the initial velocity, the mass and the spring constant.
- The **angular speed** √(k/m) depends only on the spring constant and the mass. It does **not** depend on how hard you push it: that is why a pendulum clock keeps time.

> **Physical meaning.** A = √(x₀² + v₀²m/k) is energy conservation in disguise. Multiply by k/2: ½kA² = ½kx₀² + ½mv₀². All the starting energy (spring + kinetic) becomes spring energy at the extreme of the swing.

> ⚠️ **Quadrant trap.** tan⁻¹ only returns −90° to 90°. If x₀ < 0, add 180° to φ. Check the signs of A cos φ and A sin φ, just like finding arg z in Week 7 🔁.

#### Problem 2: vertical spring, with gravity as a constant force (slides 11–14)
**Set-up.** Hanging vertically, the weight adds a constant force: **m d²x/dt² = mg − kx** (x measured downwards from the spring's natural length).

**a) Particular integral.** The forcing is constant, so try a constant: x_p = A. Then x_p'' = 0, so 0 = mg − kA and **A = mg/k**.
- **x(t) = B₁cos(√(k/m) t) + B₂sin(√(k/m) t) + mg/k**.
- mg/k is the **static equilibrium extension**: where the mass would hang at rest, with the spring force kx balancing the weight mg.

**b) Initial conditions.** x₀ = B₁ + mg/k, so **B₁ = x₀ − mg/k**. v₀ = √(k/m)B₂, so **B₂ = v₀√(m/k)** (the constant PI has zero derivative, so B₂ is unchanged).
- x(t) = (x₀ − mg/k)cos(√(k/m) t) + v₀√(m/k) sin(√(k/m) t) + mg/k (checked with sympy).

**Phased cosine (slide 14).** As in problem 1: A sin φ = v₀√(m/k) and A cos φ = x₀ − mg/k, so
- **A = √((x₀ − mg/k)² + v₀²m/k)**
- **φ = tan⁻¹( v₀√(m/k) / (x₀ − mg/k) )**

> ⚠️ **Slide error (slide 14).** The slide prints φ = tan⁻¹((x₀ − mg/k)/(v₀√(m/k))), which is upside down. From its own two lines above, tan φ = A sin φ / A cos φ = v₀√(m/k)/(x₀ − mg/k). Slide 10 has it the right way up for problem 1.

> **Why it works.** Gravity doesn't change the frequency at all. It only shifts the centre of the oscillation from 0 to mg/k. Measure from the equilibrium position (y = x − mg/k) and you get problem 1 again: m y'' + ky = 0.

#### Problem 3: one standard form for mechanical and electrical systems (slides 15–19)
Two systems that look unrelated:
- **Spring–mass–damper:** m d²x/dt² + c dx/dt + kx = 0 (the diagram shows a cart on wheels attached to a wall by a spring k and a dashpot c).
- **LCR circuit** with V_i = 0 and V_o ≡ v: LC d²v/dt² + RC dv/dt + v = 0.

**Standard form:** **d²X/dt² + 2ζω dX/dt + ω²X = 0.**

**Mechanical (slides 16–17).** Divide by m: x'' + (c/m)x' + (k/m)x = 0.
- Match ω² = k/m, so **ω = √(k/m)**.
- Match 2ζω = c/m, so ζ = c/(2m√(k/m)) = c√m/(2m√k) = **c/(2√(km))**.

**LCR (slide 18).** Divide by LC: v'' + (R/L)v' + v/(LC) = 0.
- Match ω² = 1/(LC), so **ω = 1/√(LC)**.
- Match 2ζω = R/L, so ζ = R√(LC)/(2L) = **(R/2)√(C/L)**.

**Analogy table (slide 19).** Parameters with the same role:
| Mechanical | LCR |
|---|---|
| m (mass: inertia, resists change in velocity) | L (inductance: resists change in current) |
| c (damper: dissipates energy as heat) | R (resistance: dissipates energy as heat) |
| k (spring: stores energy) | 1/C (capacitor: stores energy) |

> **Why 1/C and not C?** Divide the LCR equation by C: L v'' + R v' + (1/C)v = 0. Now it lines up term by term with m x'' + c x' + kx = 0. A big capacitor is like a soft spring.

#### Problem 4: how ζ decides the behaviour (slides 20–26)
**a) Characteristic equation.** Try X = Ae^{mt}: **m² + 2ζωm + ω² = 0**, so
m₁,₂ = (−2ζω ± √(4(ζ²ω² − ω²)))/2 = **−ζω ± ω√(ζ² − 1)** (take the 4 out of the root as 2, then cancel the 2 in the denominator).

**b) Three cases.** The sign of ζ² − 1 decides:
| ζ | Roots | Name | General solution |
|---|---|---|---|
| ζ = 1 | repeated real, m = −ω | critically damped | X = e^{−ωt}(A₁ + A₂t) |
| ζ > 1 | two distinct real, −ζω ± ω√(ζ² − 1) | overdamped | X = e^{−ζωt}(A₁e^{ω√(ζ²−1) t} + A₂e^{−ω√(ζ²−1) t}) |
| 0 < ζ < 1 | complex, −ζω ± iω√(1 − ζ²) | underdamped | X = e^{−ζωt}(A cos ω_d t + B sin ω_d t), with ω_d = ω√(1 − ζ²) |
| ζ = 0 | ±iω | undamped | x = A₁e^{iωt} + A₂e^{−iωt} (pure oscillation) |

- **Repeated root (slide 23):** "since the two roots are equal, the second component (A₂) is multiplied by t to make it linearly independent from the first part."
- **Complex roots (slides 24–25):** factor out e^{−ζωt}, use Euler, and collect terms: A = A₁ + A₂ and B = i(A₁ − A₂), exactly as in problem 1.
- **The graphs (slide 26):**
  - ζ = 0 oscillates forever at constant amplitude.
  - ζ = 0.1 and 0.2 oscillate inside a decaying envelope ±e^{−ζωt}. Bigger ζ decays faster.
  - ζ = 1 and ζ = 2 never cross zero. ζ = 1 returns fastest; ζ = 2 creeps back more slowly.

> ⚠️ **Slide error (slide 26).** The overview labels the right-hand panel "ζ ≥ 1: X = e^{−ωt}(A₁ + A₂t)". That formula is only for ζ = 1. For ζ > 1 (the ζ = 2 graph) you need the two-exponential form from slide 23.

> **Why ω_d < ω.** Damping slows the oscillation down as well as shrinking it. For ζ = 0.1, ω_d = ω√0.99 ≈ 0.995ω, so it's barely changed. For ζ = 0.7, ω_d ≈ 0.71ω. Most buildings have ζ ≈ 0.01–0.05, so ω_d ≈ ω in practice.

**Link to the Q&A classification (section 2).** ζ = c/(2√(km)), so ζ < 1 ⇔ c < 2√(km) ⇔ **c² < 4mk**: the same underdamped condition.

#### Problem 5: forced, critically damped (ζ = 1) (slides 27–33)
**d²X/dt² + 2ζωX' + ω²X = f(t)** with ζ = 1, so X_c(t) = e^{−ωt}(A₁ + A₂t). The slide calls this the "complimentary function" (it means complementary).

**a) f(t) = 2t + 1.** Try X_p = At + B, so X_p' = A and X_p'' = 0.
- Substitute: 0 + 2ωA + ω²(At + B) = 2t + 1, i.e. ω²At + (2ωA + ω²B) = 2t + 1.
- t terms: ω²A = 2, so **A = 2/ω²**.
- Constants: 2ω(2/ω²) + ω²B = 1, so 4/ω + ω²B = 1 and **B = 1/ω² − 4/ω³**.
- **X(t) = e^{−ωt}(A₁ + A₂t) + (2/ω²)t + 1/ω² − 4/ω³**, valid for ω ≠ 0.

**b) f(t) = e^{−3t}.** Try X_p = Ae^{−3t}, so X_p' = −3Ae^{−3t} and X_p'' = 9Ae^{−3t}.
- 9A − 6ωA + ω²A = 1, so A(9 − 6ω + ω²) = 1 and **A = 1/(ω − 3)²**.
- **X(t) = e^{−ωt}(A₁ + A₂t) + e^{−3t}/(ω − 3)²**, valid for ω ≠ 3.
- **If ω = 3:** e^{−3t} and te^{−3t} are both already in X_c (repeated root −3), so try **X_p = A₃t²e^{−3t}**. Working it through gives A₃ = 1/2 (my working, checked with sympy): X_p = ½t²e^{−3t}.

**c) f(t) = 4t + 2 + 2e^{−3t}.** Notice 4t + 2 = 2(2t + 1). By **linearity and superposition**, the PI is the sum of the PIs for each piece, each scaled by 2:
- X = X_c + 2(X_p1 + X_p2)
- **X(t) = e^{−ωt}(A₁ + A₂t) + 2e^{−3t}/(ω − 3)² + (4/ω²)t + 2/ω² − 8/ω³**, valid for ω ∉ {0, 3}.

(The slide keeps everything inside a bracket multiplied by 2: X = e^{−ωt}(A₁ + A₂t) + 2(e^{−3t}/(ω − 3)² + (2/ω²)t + 1/ω² − 4/ω³). Expanding the bracket gives the line above. Checked with sympy.)

> **Why superposition works.** L[X] = X'' + 2ωX' + ω²X is linear: if L[X_p1] = 2t + 1 and L[X_p2] = e^{−3t}, then L[2X_p1 + 2X_p2] = 2(2t + 1) + 2e^{−3t}. This is the same reason CF + PI works (section 3).

**What now? (slide 34):** complete the Core Topics in "Week 9: Introduction to Data Analysis" (see the ENGF0003 Week 9 notes). Small-group tutoring is available; students who completed the Moodle activities get priority.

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
- Free spring–mass solution with x(0) = x₀ and x'(0) = v₀ :: x = x₀cos(√(k/m) t) + v₀√(m/k) sin(√(k/m) t).
- Amplitude of free oscillation :: A = √(x₀² + v₀²m/k): depends on x₀, v₀, m and k.
- Phase of free oscillation :: φ = tan⁻¹(v₀√(m/k)/x₀) (add 180° if x₀ < 0).
- Angular speed of a spring–mass system :: √(k/m): depends only on stiffness and mass, not on the initial conditions.
- PI for m x'' = mg − kx :: x_p = mg/k, the static equilibrium extension.
- Standard second-order form :: X'' + 2ζωX' + ω²X = f(t).
- ω and ζ for a spring–mass–damper :: ω = √(k/m), ζ = c/(2√(km)).
- ω and ζ for an LCR circuit :: ω = 1/√(LC), ζ = (R/2)√(C/L).
- Mechanical ↔ LCR analogy :: m ↔ L, c ↔ R, k ↔ 1/C.
- Roots of m² + 2ζωm + ω² = 0 :: m = −ζω ± ω√(ζ² − 1).
- Solution for ζ = 1 :: X = e^{−ωt}(A₁ + A₂t) (critically damped).
- Solution for ζ > 1 :: X = e^{−ζωt}(A₁e^{ω√(ζ²−1)t} + A₂e^{−ω√(ζ²−1)t}) (overdamped).
- Solution for 0 < ζ < 1 :: X = e^{−ζωt}(A cos ω_d t + B sin ω_d t), with ω_d = ω√(1 − ζ²).
- PI of X'' + 2ωX' + ω²X = 2t + 1 :: X_p = (2/ω²)t + 1/ω² − 4/ω³.
- PI of X'' + 2ωX' + ω²X = e^{−3t} :: e^{−3t}/(ω − 3)², for ω ≠ 3.
- PI of X'' + 6X' + 9X = e^{−3t} :: ½t²e^{−3t}: −3 is a repeated CF root, so the trial is At²e^{−3t}.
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
- (Lecture problem 1) Solve m x'' = −kx with x(0) = x₀ and x'(0) = v₀, and write it as a single cosine. :: λ = ±i√(k/m), so x = B₁cos(√(k/m)t) + B₂sin(√(k/m)t). B₁ = x₀ and B₂ = v₀√(m/k). A = √(x₀² + v₀²m/k) and φ = tan⁻¹(v₀√(m/k)/x₀).
- (Lecture problem 2) Solve m x'' = mg − kx with x(0) = x₀ and x'(0) = v₀. :: PI = mg/k. x = (x₀ − mg/k)cos(√(k/m)t) + v₀√(m/k) sin(√(k/m)t) + mg/k. Amplitude √((x₀ − mg/k)² + v₀²m/k); the frequency is unchanged.
- (Lecture problem 3) Put LC v'' + RC v' + v = 0 into standard form and find ω and ζ. :: Divide by LC: v'' + (R/L)v' + v/(LC) = 0. ω² = 1/(LC), so ω = 1/√(LC). 2ζω = R/L, so ζ = (R/2)√(C/L).
- (Lecture problem 5c) Solve X'' + 2ωX' + ω²X = 4t + 2 + 2e^{−3t}. :: X_c = e^{−ωt}(A₁ + A₂t). By superposition, X_p = 2[(2/ω²)t + 1/ω² − 4/ω³] + 2e^{−3t}/(ω − 3)², valid for ω ≠ 0, 3.
- A floor has m = 2000 kg, k = 8 × 10⁶ N/m and c = 4000 N s/m. Find ω, ζ and ω_d. :: ω = √(k/m) = √4000 ≈ 63.2 rad/s. ζ = c/(2√(km)) = 4000/(2 × 126 491) ≈ 0.0158 (underdamped). ω_d = ω√(1 − ζ²) ≈ 63.2 rad/s (barely changed).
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
- For m x'' + c x' + kx = 0, the damping parameter ζ is… | *c/(2√(km)) | c/(2m) | c√(km)/2 | 2c/√(km) :: Divide by m and match 2ζω = c/m with ω = √(k/m).
- In the mechanical–LCR analogy, the spring stiffness k corresponds to… | *1/C | C | L | R :: Divide the LCR equation by C: L v'' + R v' + (1/C)v = 0.
- Adding gravity to a spring–mass system (m x'' = mg − kx)… | *shifts the equilibrium to mg/k but leaves the frequency unchanged | increases the frequency | adds damping | makes the motion grow :: The PI is the constant mg/k; the CF (and so √(k/m)) is unchanged.
- The amplitude of free oscillation x = x₀cos ωt + v₀√(m/k) sin ωt is… | *√(x₀² + v₀²m/k) | x₀ + v₀√(m/k) | x₀v₀ | √(x₀² + v₀²) :: A cos φ = x₀ and A sin φ = v₀√(m/k); square and add.
- With ζ = 2, the response… | *returns to zero without oscillating, more slowly than ζ = 1 | oscillates and decays | oscillates forever | grows :: ζ > 1 gives two negative real roots: overdamped.
- Initial conditions should be applied to… | *the full solution x_CF + x_PI | the CF only | the PI only | the characteristic equation :: The PI contributes to x(0) and x'(0) too.
- mx'' + cx' + kx = 0 is underdamped when… | *c² < 4mk | c² > 4mk | c² = 4mk | c = 0 only :: A negative discriminant gives complex roots, which means oscillation.
- In the 25/26 exam ODE z'' − 4z' − 5z = e^{−t}, A in z_p = Ate^{−t} is… | *−1/6 | 1/6 | −1/4 | 1/36 :: Substituting gives −6A = 1.
- Exceeding a page limit in the ENGF0003 project… | *caps presentation and communication at 20% | is ignored | loses 5 marks | caps the task at 60% :: As stated in the brief's marking criteria.
- Under the brief's rules, which use of GenAI is allowed? | *Help debugging your own MATLAB code | Pasting the brief to get solutions | Generating figures | Writing the discussion section :: Assistive use only; you must run, check and explain everything yourself.
