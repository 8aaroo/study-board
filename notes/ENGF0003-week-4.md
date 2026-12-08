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
- Integration reverses differentiation and adds up small pieces (area, length, total exposure). Each constant of integration has a physical meaning: initial velocity, initial position, initial number of atoms.
- Arc length L = ∫√(1 + (dy/dx)²) dx comes from Pythagoras on tiny segments. With substitution, change the limits too.
- Piecewise functions are integrated piece by piece. Integrals to ∞ (improper integrals) are limits.
- Trig identities make integrals tractable: cos²ωt = ½(1 + cos 2ωt) gives average AC power V₀²/(2R).
- Separable equations such as dN/N = −λdt are solved by integrating both sides: N = N₀e^(−λt), half-life τ = ln2/λ.

## Key ideas
- Constant acceleration: v = at + v₀ and s = ½at² + v₀t + s₀ (SUVAT, derived).
- Substitution undoes the chain rule: ∫f(g(x))g′(x)dx = ∫f(u)du.
- ∫(ax+b)ⁿdx = (ax+b)ⁿ⁺¹/(a(n+1)) + c for n ≠ −1.
- Odd powers of sin/cos: split one factor off, use sin² + cos² = 1, then substitute.
- a sin x + b cos x = r cos(x − φ) with r = √(a² + b²).
- Infusion model exposure: AUC = ∫₀^∞ c dt = DA/α, independent of the infusion time.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths: integration as anti-differentiation and as area; definite integrals; integration by substitution and by parts; standard integrals of eˣ, 1/x, sin and cos; trig identities (double angle, R cos(x − α) form); separable differential equations; exponential growth and decay; SUVAT.
> - 🔵 A-level Further Maths: improper integrals; arc length and volumes of revolution (depending on options); partial fractions in integration.
> - 🟠 New at university: piecewise models with real parameters; average values and RMS in AC circuits; dose exposure (AUC) as an engineering quantity.

### The big picture
Integration answers "how much in total?":
- total distance from a velocity
- total length of a curved cable or roof
- total drug a patient is exposed to
- average power a resistor dissipates
- the age of a fossil

For an architect-engineer: the length of a curved beam, the load from a varying pressure, the energy a building uses over a year. All are integrals of a rate.

### 1. Kinematics: deriving SUVAT
- **Definitions:** a = dv/dt and v = ds/dt. On a v–t graph, the **area under the curve is the displacement** Δs.
- **(a) Velocity:** if a is constant, v(t) = ∫a dt = at + C.
  - **What is C?** Put t = 0: v(0) = C, so C is the **initial velocity v₀**. Hence **v = at + v₀**.
- **(b) Displacement:** s(t) = ∫(at + v₀)dt = ½at² + v₀t + C′.
  - At t = 0, s(0) = C′ = **s₀**, the initial position. So **s = ½at² + v₀t + s₀**.
- 🟢 These are the A-level SUVAT equations, now *derived* rather than memorised. They only hold for **constant** acceleration. If a = a(t) varies, you must integrate the actual function.

### 2. Arc length: from Pythagoras to an integral
- **Why we need it:** displacement assumes a straight line, but cables, arches and roads curve.
- **Derivation, step by step:**
  1. Take a tiny piece of the curve between x and x + Δx. It is almost straight, the hypotenuse of a right triangle with sides Δx and Δy.
  2. Pythagoras: ΔL² ≈ Δx² + Δy².
  3. Factor out Δx²: ΔL ≈ √(Δx²(1 + Δy²/Δx²)) = √(1 + (Δy/Δx)²)·Δx.
  4. Add up all the pieces and let Δx → 0. The sum becomes an integral and Δy/Δx becomes dy/dx:
     **L = ∫ₐᵇ √(1 + (dy/dx)²) dx**
- **Example:** y = x^(3/2) from x = 0 to 4.
  - y′ = (3/2)x^(1/2), so (y′)² = (9/4)x and L = ∫₀⁴ √(1 + (9/4)x) dx.
  - **Substitute** u = 1 + (9/4)x, so du/dx = 9/4 and dx = (4/9)du.
  - **Change the limits:** x = 0 gives u = 1; x = 4 gives u = 1 + 9 = 10.
  - L = (4/9)∫₁¹⁰ u^(1/2) du = (4/9)·(2/3)[u^(3/2)]₁¹⁰ = (8/27)(10^(3/2) − 1) = (8/27)(31.62 − 1) ≈ **9.07** (units of length).
- **Sanity check:** the straight-line distance from (0,0) to (4,8) is √(16+64) ≈ 8.94. The curve is slightly longer ✓.
- Either change the limits to u-values, or substitute back to x and use the original limits. **Never mix the two.**

> **Why it works:** an integral is the limit of a sum. Any formula of the form "total = Σ(small piece)" becomes an integral once you can write each piece in terms of dx. You'll reuse this idea for areas, volumes, moments of inertia and loads.

### 3. Medication exposure: piecewise and improper integrals
- **Model:** a drug is infused for T minutes. The blood concentration is:
  - **during infusion** (t ≤ T): c = (DA/(Tα))(1 − e^(−αt)), rising towards a plateau
  - **after it stops** (t > T): c = (DA/(Tα))(e^(αT) − 1)e^(−αt), decaying exponentially
- **Quantities:**
  - D: dose, in mg
  - A: 1/(volume of distribution), in L⁻¹
  - α: elimination rate, in min⁻¹ (half-life = ln2/α)
  - T: infusion time, in min
- **(a) Continuity check:** a physical concentration can't jump, so both formulas must agree at t = T.
  - Left formula: (DA/(Tα))(1 − e^(−αT)).
  - Right formula: (DA/(Tα))(e^(αT) − 1)e^(−αT) = (DA/(Tα))(1 − e^(−αT)) ✓.
  - With T = 30, D = 100, A = 0.2 and α = 0.05: c(T) = (20/1.5)(1 − e^(−1.5)) = 13.33 × 0.777 ≈ **10.4 mg/L**.
- **(b) Total exposure, AUC = ∫₀^∞ c(t)dt** (in mg·min/L). The formula changes at T, so **split the integral there**.
  - Left part: (1/T)∫₀ᵀ(1 − e^(−αt))dt = (1/T)[t + e^(−αt)/α]₀ᵀ = (1/T)[T + e^(−αT)/α − 1/α]
  - Right part (improper): (1/T)∫_T^∞(e^(αT) − 1)e^(−αt)dt = (1/T)(e^(αT) − 1)·lim(b→∞)[−e^(−αt)/α]_T^b = (1/T)(e^(αT) − 1)e^(−αT)/α = (1/T)[1/α − e^(−αT)/α]
  - Add them: (1/T)[T + e^(−αT)/α − 1/α + 1/α − e^(−αT)/α] = (1/T)·T = 1.
  - So **AUC = (DA/α) × 1 = DA/α**. With the numbers above, AUC = 20/0.05 = **400 mg·min/L**.

> **Why it doesn't depend on T:** the body removes the drug at rate α × (amount present). Whether the dose goes in quickly or slowly, all of it is eventually removed, so the total area depends only on how much went in (D), how diluted it is (A) and how fast it's cleared (α). Infusion time changes the *shape* of the curve (the peak height), not its area.

### 4. Average power in an AC circuit
- **Setup:** v(t) = V₀cos(ωt), with amplitude V₀ and angular frequency ω. The instantaneous power in a resistor is p = v²/R = **(V₀²/R)cos²(ωt)**.
  - Squaring makes p ≥ 0 always: a resistor heats up whichever way the current flows.
- **Average over one cycle** T = 2π/ω: 🟢 the mean value of a function is (1/(b−a))∫ₐᵇ f dt, so P_avg = (1/T)∫₀ᵀ p dt.
- **The key trick:** cos² is hard to integrate directly, so use the double-angle identity **cos²θ = ½(1 + cos 2θ)** (from cos 2θ = 2cos²θ − 1).
  - ∫₀ᵀcos²(ωt)dt = ½∫₀ᵀ(1 + cos 2ωt)dt = ½[t + sin(2ωt)/(2ω)]₀ᵀ = ½T + sin(2ωT)/(4ω)
  - 2ωT = 4π and sin 4π = 0, so the integral is **½T**: cos² averages to exactly ½ over a full cycle.
- So **P_avg = (1/T)(V₀²/R)(½T) = V₀²/(2R)**.
- **Meaning:** a DC voltage V_rms gives the same average power if V_rms²/R = V₀²/(2R), so **V_rms = V₀/√2**. UK mains is 230 V rms, so the peak is 325 V.

### 5. Carbon dating: integrating both sides
- **Physics:** a living organism keeps topping up its carbon-14. After death the C-14 decays, at a rate **proportional to how much is left**: dN/dt = −λN, rearranged as dN/N = −λ dt.
- 🟢 This is a separable differential equation, as at A-level.
- **(a)** Integrate both sides: ∫dN/N = ∫−λ dt, giving ln N = −λt + C. Only one constant is needed, because constants on both sides combine.
  - Exponentiate: N = e^(−λt + C) = e^C·e^(−λt) = Ke^(−λt).
  - At t = 0, N = K, so K = **N₀**, the C-14 present at death: **N(t) = N₀e^(−λt)**.
- **(b) Half-life τ:** N(τ) = N₀/2.
  - ½ = e^(−λτ), so ln ½ = −λτ, i.e. −ln 2 = −λτ, and **λ = ln 2/τ**.
  - With τ = 5730 years: λ = 0.6931/5730 ≈ **1.21 × 10⁻⁴ per year**.
- **Using it:** a sample with 30% of its C-14 left has t = −ln(0.30)/λ = 1.204/1.21×10⁻⁴ ≈ **9950 years**.

### Q&A: integration by substitution, technique by technique
**The core pattern** is ∫f(g(x))·g′(x)dx = ∫f(u)du with u = g(x). It is the **chain rule in reverse**. Look for a function *and its derivative* multiplying each other.

**Examples:**
- ∫(3x² + 2x)e^(x³+x²)dx: u = x³ + x², du = (3x² + 2x)dx, giving **e^(x³+x²) + C**.
- ∫2x cos(x²)dx: u = x², giving **sin(x²) + C**.
- ∫cos x/(1 + sin x)dx: u = 1 + sin x, giving **ln|1 + sin x| + C**. This is the ∫f′/f = ln|f| pattern.

**Hidden substitutions: multiply by a clever form of 1.**
- ∫√(1 − sin x)dx. Multiply inside the root by (1 + sin x)/(1 + sin x):
  - √((1 − sin²x)/(1 + sin x)) = √(cos²x/(1 + sin x)) = cos x/√(1 + sin x), where cos x ≥ 0.
  - Then u = 1 + sin x gives ∫u^(−1/2)du = **2√(1 + sin x) + C**.

**Linear inner function:** ∫(ax + b)ⁿdx. Put u = ax + b, so du = a dx and dx = du/a:
- ∫uⁿ du/a = uⁿ⁺¹/(a(n+1)) + c
- Example: ∫(2x + 3)¹⁰dx = **(2x + 3)¹¹/22 + c**. Don't forget to divide by a.

**Check the argument.** If dx multiplies the derivative of something's argument, substitute that argument:
- ∫(3x² + 2x)ln(x³ + x²)/(x³ + x²)dx: u = x³ + x² gives ∫(ln u)/u du = **½[ln(x³ + x²)]² + C**.
- ∫(cos x + 1/x)/(sin x + ln x)dx: u = sin x + ln x gives **ln|sin x + ln x| + C**.

**Trig products with the same argument:**
- ∫sin x cos x dx: u = sin x gives **½sin²x + C**.
- ∫sin x cos³x dx: u = cos x, −du = sin x dx, gives **−¼cos⁴x + C**.

**Odd powers.** Take out one factor and use Pythagoras on the even power that's left:
- ∫sin⁵x dx = ∫sin x(1 − cos²x)²dx. With u = cos x and du = −sin x dx:
  - −∫(1 − u²)²du = −∫(1 − 2u² + u⁴)du
  - = **−cos x + (2/3)cos³x − (1/5)cos⁵x + C**
- ∫cos⁷x dx = ∫cos x(1 − sin²x)³dx. With u = sin x: **sin x − sin³x + (3/5)sin⁵x − (1/7)sin⁷x + C**.
- Rule: odd power of sin → u = cos x; odd power of cos → u = sin x.

**Difference of two squares** (a + b)(a − b) = a² − b² removes roots from denominators:
- 1/(√(x−1) + √(x+1)). Multiply top and bottom by (√(x−1) − √(x+1)). The bottom becomes (x−1) − (x+1) = −2.
- The integrand is −½(√(x−1) − √(x+1)), which integrates to **⅓[(x+1)^(3/2) − (x−1)^(3/2)] + C**.

**Waveform (harmonic) form** 🟢 (the A-level "R cos(x − α)"):
- a sin x + b cos x = r cos(x − φ) = r cos x cos φ + r sin x sin φ.
- Match coefficients: a = r sin φ and b = r cos φ.
- Square and add: r² = a² + b², so **r = √(a² + b²)**. Then φ = sin⁻¹(a/r) or cos⁻¹(b/r), checking the quadrant.
- So ∫dx/(a sin x + b cos x) = (1/r)∫sec(x − φ)dx = **(1/r)ln|sec(x − φ) + tan(x − φ)| + C**.

### ⚠️ Common mistakes and misconceptions
- **Changing variables without changing the limits**, or changing both and then substituting back as well.
- **Forgetting the 1/a** in ∫(ax + b)ⁿdx, or forgetting the sign in du = −sin x dx.
- **Adding a constant to both sides** when integrating a separable equation. One constant is enough.
- **Thinking ∫₀^∞ of anything is infinite.** Decaying exponentials have finite area: ∫₀^∞e^(−αt)dt = 1/α.
- **"Average of cos is ½."** The average of cos over a cycle is **0**; the average of **cos²** is ½.
- **Using SUVAT when acceleration isn't constant.**
- **Dropping |·| in ln|f|.** The absolute value matters when f can be negative.

### Assumptions and limitations
- Kinematics: straight-line motion with constant acceleration.
- Drug model: a single, well-mixed compartment with first-order elimination; real bodies have several compartments (see the Project, Week 8 Q&A).
- AC power: a purely resistive load. With inductors or capacitors, a power factor appears.
- Carbon dating: assumes the atmospheric C-14 level was constant in the past (corrected with calibration curves in practice); limited to about 50,000 years.

### Connections
- **BARC0006 Structures:** a distributed load w(x) gives the total force ∫w dx, acting at the centroid ∫xw dx/∫w dx (see the "Integration of distributed loads" notes).
- **BARC0001 Building Physics:** annual energy use = ∫(heating power)dt. Degree-days are an integral of temperature difference over time.
- **Architecture and geometry:** the arc length of a curved façade or roof sets how much material you order. In Rhino/Grasshopper, the *Length* component computes this integral numerically.
- **Week 5 (ODEs):** "integrate both sides" becomes separation of variables.

### Try it in MATLAB / Python
```matlab
f = @(x) sqrt(1 + (9/4)*x);     % anonymous function: the arc-length integrand
L = integral(f, 0, 4)           % numerical integration, about 9.0734
c = @(t) (20/1.5)*(1-exp(-0.05*t)).*(t<=30) + (20/1.5)*(exp(1.5)-1)*exp(-0.05*t).*(t>30);
AUC = integral(c, 0, Inf)       % about 400, matching DA/alpha
```
- `@(x) ...` creates an **anonymous function**: a one-line formula you can pass to other functions.
- `integral(f, a, b)` integrates numerically; `Inf` gives an improper integral.
- `(t<=30)` is 1 when true and 0 when false. Multiplying by it switches each piece of the piecewise formula on or off.
- `.*` keeps everything element by element, because `integral` passes in vectors of t.
- Python: `from scipy.integrate import quad` and `quad(f, 0, 4)`.

## Flashcards
- Velocity from constant acceleration :: v = at + v₀; the constant is the initial velocity.
- Displacement from velocity :: s = ½at² + v₀t + s₀; the constant is the initial position.
- When SUVAT fails :: When acceleration isn't constant; integrate a(t) directly instead.
- Arc length :: L = ∫√(1 + (dy/dx)²) dx, from Pythagoras on small segments.
- Length of y = x^(3/2) from 0 to 4 :: (8/27)(10^(3/2) − 1) ≈ 9.07.
- Substitution as the reverse chain rule :: ∫f(g(x))g′(x)dx = ∫f(u)du with u = g(x).
- Changing limits :: Convert x-limits into u-limits, or substitute back to x; never both.
- ∫f′(x)/f(x)dx :: ln|f(x)| + C.
- ∫(ax+b)ⁿdx :: (ax+b)ⁿ⁺¹/(a(n+1)) + c, for n ≠ −1.
- Odd power of sine :: Peel off one sin x, write the rest in cos using sin² = 1 − cos², then u = cos x.
- cos² identity :: cos²θ = ½(1 + cos 2θ).
- Average of cos² over a cycle :: ½ (the average of cos itself is 0).
- Average AC power in a resistor :: P_avg = V₀²/(2R).
- RMS voltage :: V_rms = V₀/√2 (UK: 230 V rms, about 325 V peak).
- AUC of the infusion model :: DA/α, independent of the infusion time T.
- Why AUC doesn't depend on T :: All the dose is eventually eliminated at rate α; T only changes the curve's shape, not its area.
- Improper integral of a decay :: ∫₀^∞ e^(−αt)dt = 1/α.
- Radioactive decay :: dN/dt = −λN gives N = N₀e^(−λt).
- Half-life :: τ = ln 2/λ; for C-14, λ ≈ 1.21×10⁻⁴ per year.
- a sin x + b cos x :: r cos(x − φ) with r = √(a²+b²), a = r sin φ, b = r cos φ.
- MATLAB numerical integral :: integral(@(x) f(x), a, b); use Inf for ∞.

## Questions
- Derive the constant-acceleration equations and interpret the constants of integration. :: v = ∫a dt = at + C; at t = 0, C = v₀. s = ∫(at + v₀)dt = ½at² + v₀t + C′; at t = 0, C′ = s₀. They hold only for constant a.
- Derive the arc-length formula and find the length of y = x^(3/2) for 0 ≤ x ≤ 4. :: A small piece has ΔL² ≈ Δx² + Δy², so ΔL ≈ √(1 + (Δy/Δx)²)Δx. Summing and letting Δx → 0 gives L = ∫√(1 + y′²)dx. Here y′² = 9x/4; with u = 1 + 9x/4 (limits 1 to 10), L = (8/27)(10√10 − 1) ≈ 9.07.
- Show that the average power over one cycle is V₀²/(2R), and deduce V_rms. :: p = (V₀²/R)cos²ωt = (V₀²/2R)(1 + cos 2ωt). Over T = 2π/ω the cosine part integrates to sin(4π)/(2ω) = 0, so the integral is V₀²T/(2R) and P_avg = V₀²/(2R). Setting V_rms²/R equal to this gives V_rms = V₀/√2.
- Find λ for carbon-14 and the age of a sample with 30% of its C-14 left. :: λ = ln2/5730 ≈ 1.21×10⁻⁴ per year. 0.30 = e^(−λt) gives t = ln(1/0.30)/λ = 1.204/1.21×10⁻⁴ ≈ 9950 years.
- Show that the infusion AUC equals DA/α and explain physically why T drops out. :: Split at T. Left part: (1/T)[T + e^(−αT)/α − 1/α]. Right part: (1/T)[1/α − e^(−αT)/α]. They sum to 1, so AUC = DA/α. All of the drug is eventually cleared at a rate proportional to the amount present; T only changes how the dose is spread in time.
- Integrate ∫sin⁵x dx. :: sin⁵x = sin x(1 − cos²x)². With u = cos x, du = −sin x dx: −∫(1 − 2u² + u⁴)du = −u + (2/3)u³ − u⁵/5. So −cos x + (2/3)cos³x − (1/5)cos⁵x + C.
- Write 3 sin x + 4 cos x in the form r cos(x − φ). :: r = √(9 + 16) = 5. sin φ = 3/5 and cos φ = 4/5, so φ = tan⁻¹(3/4) ≈ 0.6435 rad (36.87°). So 3 sin x + 4 cos x = 5cos(x − 0.6435).

## Quiz
- What is the constant of integration in v(t) = ∫a dt? | *The initial velocity | The acceleration | The displacement | Always zero :: At t = 0, v = C.
- In ∫₀⁴√(1 + 9x/4)dx with u = 1 + 9x/4, what are the new limits? | *1 to 10 | 0 to 4 | 1 to 4 | 0 to 10 :: u(0) = 1 and u(4) = 10.
- What is the average power of v = V₀cos ωt across a resistor R? | *V₀²/(2R) | V₀²/R | V₀/(2R) | 0 :: The average of cos² over a cycle is ½.
- What is the average value of cos(ωt) over one full cycle? | *0 | ½ | 1 | 1/√2 :: Positive and negative halves cancel.
- What is the half-life of N = N₀e^(−λt)? | *ln 2/λ | λ/ln 2 | 1/λ | 2/λ :: Solve e^(−λτ) = ½.
- What is ∫2x cos(x²)dx? | *sin(x²) + C | −sin(x²) + C | x²sin(x²) + C | cos(x²) + C :: Substitute u = x².
- For ∫sin⁵x dx, the best substitution is: | *u = cos x | u = sin x | u = tan x | u = sin⁵x :: Peel off one sin x and write sin⁴ in terms of cos.
- What is ∫₀^∞ e^(−0.05t)dt? | *20 | ∞ | 0.05 | 1 :: 1/α = 1/0.05.
- 3 sin x + 4 cos x = r cos(x − φ). What is r? | *5 | 7 | 1 | 12 :: r = √(9 + 16).
- What is ∫(2x+3)¹⁰dx? | *(2x+3)¹¹/22 + c | (2x+3)¹¹/11 + c | 2(2x+3)¹¹/11 + c | (2x+3)¹¹ + c :: Divide by a(n+1) = 2 × 11.
