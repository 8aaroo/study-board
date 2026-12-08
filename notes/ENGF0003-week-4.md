---
id: ENGF0003-week-4
course: ENGF0003
week: Week 4
title: Integrals in engineering: substitution, limits, trigonometric integrals, integrating both sides
lecturer: Dr Mat de Andrade
sources: Week 4 - Integrals.pptx
related: S_ENGF0003_QA_Week4.pptx; Formula_Sheet_2526.pdf
---
## Summary
- Integration reverses differentiation. Each constant of integration has a physical meaning: initial velocity, initial displacement, or the initial number of atoms.
- Arc length L = ∫√(1 + (dy/dx)²) dx comes from Pythagoras on tiny segments. When you substitute, change the limits as well.
- Split piecewise functions at the break point and integrate each piece; improper integrals to ∞ use limits.
- Trig identities make integrals tractable. For example, cos²ωt = ½(1 + cos 2ωt) gives the average AC power, V₀²/(2R).
- Separable equations such as dN/N = −λdt are solved by integrating both sides: N = N₀e^(−λt), with half-life τ = ln2/λ.

## Key ideas
- Constant acceleration gives v = at + v₀ and s = ½at² + v₀t + s₀.
- Substitution pattern: ∫f(g(x))g′(x)dx = ∫f(u)du with u = g(x).
- Linear inner function: ∫(ax+b)ⁿdx = (ax+b)ⁿ⁺¹/(a(n+1)) + c.
- Odd powers of sin or cos: peel one factor off, use sin² + cos² = 1, then substitute.
- a sin x + b cos x = r cos(x − φ) with r = √(a² + b²), a = r sin φ and b = r cos φ.
- Area under the concentration curve: AUC = ∫₀^∞ c dt = DA/α.

## Notes
### Overview (all assessed)
The lecture covers:
- integrals in engineering
- integrating polynomials
- integration by substitution
- breaking down limits of integration
- trigonometric integrals
- integrating both sides of an equation

### 1. Kinematics
- a = dv/dt and v = ds/dt. On a velocity–time graph, the area under the curve is the displacement Δs.
- **(a) Velocity:** v(t) = ∫a dt = at + C for constant a. The constant is the velocity at t = 0, so **v(t) = at + v₀**.
- **(b) Displacement:** s(t) = ∫(at + v₀)dt = ½at² + v₀t + C. The constant is the initial displacement, so **s(t) = ½at² + v₀t + s₀**.
- These are the constant-acceleration (SUVAT) equations, derived rather than memorised.

### 2. Arc length (line integrals)
- Real paths are curved, not straight. For a small step Δx, Pythagoras gives:
  - L² ≈ Δx² + Δy², so L ≈ √(1 + (Δy/Δx)²) Δx
  - As Δx → 0, **L = ∫√(1 + (dy/dx)²) dx**
- **Example:** y = x^(3/2) from x = 0 to 4. Since y′ = (3/2)x^(1/2):
  - L = ∫₀⁴ √(1 + (9/4)x) dx
- **Substitute** u = 1 + (9/4)x, so du = (9/4)dx and dx = (4/9)du.
  - The **limits change** too: u(0) = 1 and u(4) = 10.
- **Evaluate:**
  - L = (4/9)∫₁¹⁰ u^(1/2) du = (4/9)(2/3)[u^(3/2)]₁¹⁰
  - = (8/27)(10^(3/2) − 1) ≈ **9.07**
- Alternatively, convert the result back to x and keep the original limits. Either way works; don't mix the two.

### 3. Medication exposure (piecewise and improper integrals)
- An infusion runs for time T. The concentration is:
  - c(t ≤ T) = (DA/(Tα))(1 − e^(−αt))
  - c(t > T) = (DA/(Tα))(e^(αT) − 1)e^(−αt)
- The quantities are:
  - t: time, in min
  - D: dose, in mg
  - A: inverse volume, in L⁻¹
  - α: elimination rate, in min⁻¹ (related to the half-life)
  - T: infusion time, in min
- **(a) Continuity at t = T.** Both pieces give (DA/(Tα))(1 − e^(−αT)), because (e^(αT) − 1)e^(−αT) = 1 − e^(−αT).
  - Example: T = 30, D = 100, A = 0.2, α = 0.05 gives c(T) = (20/1.5)(1 − e^(−1.5)) ≈ **10.4 mg/L**.
- **(b) Exposure** is the area under the curve, AUC = ∫₀^∞ c(t)dt, in mg·min·L⁻¹. Split the integral at T:
  - Left: (1/T)∫₀ᵀ(1 − e^(−αt))dt = (1/T)[T + e^(−αT)/α − 1/α]
  - Right: (1/T)∫_T^∞(e^(αT) − 1)e^(−αt)dt = (1/T)[1/α − e^(−αT)/α], using the limit as t → ∞
  - The bracketed terms sum to 1, so **AUC = DA/α**.
- The exposure depends only on the dose, the volume and the elimination rate, not on how long the infusion lasts. With the numbers above, AUC = 20/0.05 = **400 mg·min/L**.

### 4. Average power in an AC circuit (trig integral)
- With v(t) = V₀cos(ωt) and p = v²/R: **p(t) = (V₀²/R)cos²(ωt)**. Squaring removes the negative values of v, so p is never negative.
- **Average over one cycle**, T = 2π/ω: P_avg = (1/T)∫₀ᵀ p dt.
- Use **cos²(ωt) = ½(1 + cos 2ωt)**:
  - ∫₀ᵀcos²(ωt)dt = ½[t + sin(2ωt)/(2ω)]₀ᵀ = ½T + sin(2ωT)/(4ω)
  - sin(2ωT) = sin 4π = 0, so the integral is ½T
- Therefore **P_avg = V₀²/(2R)**. That's why the RMS voltage is V₀/√2.

### 5. Carbon dating (integrating both sides)
- Living things take in carbon-14. After death, it decays at a rate proportional to the amount left: **dN/N = −λdt**.
- **(a) Integrate both sides.** Only one constant is needed: ln N = −λt + C. So N = e^(−λt+C) = Ke^(−λt), with K = e^C.
- At t = 0, N = K, so K is the number of carbon-14 nuclei at death. This gives **N(t) = N₀e^(−λt)**.
- **(b) Half-life.** N(τ) = N₀/2 gives 1 = 2e^(−λτ), so 0 = ln 2 − λτ and **λ = ln2/τ**.
  - With τ = 5730 years: λ ≈ **1.21 × 10⁻⁴ per year**.

### Q&A: integration by substitution techniques
- **The pattern:** ∫f(g(x))g′(x)dx, e.g.:
  - ∫(3x²+2x)e^(x³+x²)dx = **e^(x³+x²) + C**
  - ∫2x cos(x²)dx = **sin(x²) + C**
  - ∫cos x/(1+sin x)dx = **ln|1 + sin x| + C**
  - In exam questions, the g′(x)dx is often rearranged or hidden. Practise spotting it.
- **Hidden substitutions:** multiply by a clever form of 1.
  - ∫√(1 − sin x)dx = ∫√(1 − sin x)·√(1+sin x)/√(1+sin x) dx = ∫√(1 − sin²x)/√(1+sin x) dx = ∫cos x/√(1 + sin x) dx
  - Then u = 1 + sin x, du = cos x dx, giving **2√(1 + sin x) + C** (where cos x ≥ 0).
- **Linear inner function:** ∫(ax+b)ⁿdx: put u = ax + b, so dx = du/a, giving (ax+b)ⁿ⁺¹/(a(n+1)) + c.
  - Example: ∫(2x+3)¹⁰dx = (2x+3)¹¹/22 + c.
- **Check the argument:** if dx multiplies the derivative of a function's argument, use u = that argument.
  - ∫(3x²+2x)/(x³+x²)·ln(x³+x²)dx: with u = x³+x² it becomes ∫(ln u)/u du = ½[ln(x³+x²)]² + C.
  - ∫(cos x + 1/x)/(sin x + ln x)dx: with u = sin x + ln x it becomes ln|sin x + ln x| + C.
- **Trig products** (same argument):
  - ∫sin x cos x dx: u = sin x gives ½sin²x + C.
  - ∫sin x cos³x dx: u = cos x, −du = sin x dx, gives −¼cos⁴x + C.
- **Odd powers:** take one factor out and use Pythagoras.
  - sin⁵x = sin x(1 − cos²x)². With u = cos x: ∫sin⁵x dx = −cos x + (2/3)cos³x − (1/5)cos⁵x + C.
  - cos⁷x = cos x(1 − sin²x)³. With u = sin x: sin x − sin³x + (3/5)sin⁵x − (1/7)sin⁷x + C.
  - Rule: start with sine → use u = cos x; start with cosine → use u = sin x.
- **Difference of squares**, a² − b² = (a+b)(a−b), tames roots in denominators:
  - 1/(√(x−1) + √(x+1)) = (√(x−1) − √(x+1))/((x−1) − (x+1)) = −½(√(x−1) − √(x+1))
  - So the integral is ⅓[(x+1)^(3/2) − (x−1)^(3/2)] + C.
- **Waveform canonical form:** a sin x + b cos x = r cos(x − φ) = r cos x cos φ + r sin x sin φ.
  - Matching terms: a = r sin φ and b = r cos φ, so **r = √(a² + b²)** and φ = sin⁻¹(a/r) = cos⁻¹(b/r).
  - Then ∫1/(a sin x + b cos x)dx = (1/r)∫sec(x − φ)dx = (1/r)ln|sec(x−φ) + tan(x−φ)| + C.

## Flashcards
- Velocity from constant acceleration :: v = ∫a dt = at + v₀; the constant is the initial velocity.
- Displacement from velocity :: s = ½at² + v₀t + s₀; the constant is the initial position.
- Arc length :: L = ∫√(1 + (dy/dx)²) dx, from Pythagoras on small segments.
- Length of y = x^(3/2) from 0 to 4 :: (8/27)(10^(3/2) − 1) ≈ 9.07.
- Changing limits in substitution :: Convert the x-limits to u-limits, or convert back to x before evaluating.
- AUC for the infusion model :: ∫₀^∞ c dt = DA/α, independent of the infusion time T.
- cos² identity :: cos²θ = ½(1 + cos 2θ).
- Average AC power in a resistor :: P_avg = V₀²/(2R).
- Radioactive decay :: dN/N = −λdt gives N = N₀e^(−λt).
- Half-life :: τ = ln 2/λ; for C-14, λ = ln2/5730 ≈ 1.21×10⁻⁴ yr⁻¹.
- Substitution pattern :: ∫f(g(x))g′(x)dx = ∫f(u)du, with u = g(x).
- ∫(ax+b)ⁿdx :: (ax+b)ⁿ⁺¹/(a(n+1)) + c.
- Odd power of sine :: Peel off one sin x, write the rest in cos x using sin² = 1 − cos², then u = cos x.
- a sin x + b cos x :: r cos(x − φ), with r = √(a²+b²), a = r sin φ, b = r cos φ.

## Questions
- Derive the constant-acceleration equations and interpret the constants. :: v = ∫a dt = at + C, and at t = 0, C = v₀. s = ∫(at + v₀)dt = ½at² + v₀t + C′, and at t = 0, C′ = s₀ (the initial position).
- Find the length of y = x^(3/2) from x = 0 to 4. :: L = ∫₀⁴√(1 + 9x/4)dx. With u = 1 + 9x/4 (limits 1 to 10), L = (4/9)(2/3)[u^(3/2)]₁¹⁰ = (8/27)(10√10 − 1) ≈ 9.07.
- Show that the average power over one cycle is V₀²/(2R). :: p = (V₀²/R)cos²ωt = (V₀²/2R)(1 + cos2ωt). Integrating over T = 2π/ω, the cosine term gives sin(4π)/(2ω) = 0, so the integral is V₀²T/(2R). Dividing by T gives V₀²/(2R).
- Find λ for carbon-14 (half-life 5730 years) and the fraction left after 10,000 years. :: λ = ln2/5730 ≈ 1.21×10⁻⁴ yr⁻¹. N/N₀ = e^(−1.21) ≈ 0.30, so about 30% remains.
- Why does the drug exposure AUC not depend on the infusion time T? :: Splitting the integral at T, the T-dependent terms (e^(−αT)/α) cancel between the two pieces. The total area is DA/α: all the dose is eventually eliminated at rate α, however it was delivered.

## Quiz
- What is the constant of integration in v(t) = ∫a dt? | *The initial velocity | The acceleration | The displacement | Always zero :: At t = 0, v = C.
- In ∫₀⁴√(1 + 9x/4)dx with u = 1 + 9x/4, what are the new limits? | *1 to 10 | 0 to 4 | 1 to 4 | 0 to 10 :: u(0) = 1 and u(4) = 1 + 9 = 10.
- What is the average power of v = V₀cos ωt across a resistor R? | *V₀²/(2R) | V₀²/R | V₀/(2R) | 0 :: The average of cos² over a cycle is ½.
- What is the half-life of N = N₀e^(−λt)? | *ln 2/λ | λ/ln 2 | 1/λ | 2/λ :: Solve e^(−λτ) = ½.
- What is ∫2x cos(x²)dx? | *sin(x²) + C | −sin(x²) + C | x² sin(x²) + C | cos(x²) + C :: Substitute u = x², du = 2x dx.
- For ∫sin⁵x dx, the best substitution is: | *u = cos x | u = sin x | u = tan x | u = sin⁵x :: Peel off one sin x and write sin⁴ in terms of cos.
- What is the AUC for the infusion model? | *DA/α | DA/(Tα) | D/α | DAT :: The T-dependent terms cancel.
- 3 sin x + 4 cos x = r cos(x − φ). What is r? | *5 | 7 | 1 | 12 :: r = √(9 + 16).
