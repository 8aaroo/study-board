---
id: ENGF0003-week-3
course: ENGF0003
week: Week 3
title: Derivatives in engineering: product, quotient and chain rules, partial derivatives, optimisation
lecturer: Dr Mat de Andrade
sources: Week 3 - Derivatives.pptx
related: S_ENGF0003_QA_Week3.pptx; Formula_Sheet_2526.pdf
---
## Summary
- A derivative is a rate of change. Its units are (units of output) ÷ (units of input): dP/dh is in Pa/m.
- The product, quotient and chain rules (A-level) are applied to real formulas: a damped motorcycle suspension, an ideal gas in a piston, and the impedance of an RLC circuit.
- New: **partial derivatives** for functions of several variables. ∂P/∂V means "change V, hold T fixed". They link through the chain rule: ∂P/∂y = (∂P/∂V)(dV/dy).
- Optimisation: set the derivative to zero, then classify. In 1D use f″. In 2D use the discriminant D = f_xx f_yy − f_xy².
- The Q&A adds implicit differentiation, inverse trig derivatives, and least-squares linear regression as a 2-variable optimisation.

## Key ideas
- Constants (parameters) differentiate to zero. Identify which symbol is the variable before differentiating.
- Hydrostatic pressure P = P₀ + ρgh gives dP/dh = ρg ≈ 9800 Pa/m: about +1 atmosphere for every 10 m of water.
- Under-damped vibration: y = C₀e^(−ζωt)cos(ω√(1−ζ²)t) is a decaying envelope × oscillation.
- A partial derivative is the slope of a surface along one axis direction.
- An RLC circuit's impedance is smallest at resonance, ω = 1/√(LC), where it equals R.
- 2D test: D > 0 & f_xx > 0 → min; D > 0 & f_xx < 0 → max; D < 0 → saddle; D = 0 → inconclusive.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths: differentiating polynomials, eˣ, ln x, sin and cos; product, quotient and chain rules; stationary points and the second-derivative test; implicit differentiation; rates of change with units.
> - 🔵 A-level Further Maths: derivatives of inverse trig functions (sin⁻¹, cos⁻¹, tan⁻¹); hyperbolic functions; second-order ODEs with damping (if you studied them).
> - 🟠 New at university (taught here): **partial derivatives**; the **multivariable chain rule**; **optimising functions of two variables** (the discriminant test); least squares as optimisation; impedance as a physical idea.

### The big picture
Engineers rarely care about a quantity on its own; they care how it **changes**:
- how fast water pressure grows with depth (dam design)
- how quickly a suspension settles (comfort and safety)
- which frequency makes a circuit or a structure respond most (resonance)

Real quantities also depend on **several** variables. Pressure depends on volume *and* temperature; a building's heat loss depends on wall area, U-value *and* temperature difference. Partial derivatives tell you the effect of changing one thing at a time. That's the basis of sensitivity analysis and optimisation in design.

### Rules you need (formula sheet)
- **Product:** (uv)′ = u′v + uv′
- **Quotient:** (u/v)′ = (u′v − uv′)/v²
- **Chain:** dz/dx = (dz/du)(du/dx)
- **Triple product:** (uvw)′ = u′vw + uv′w + uvw′. Apply the product rule twice: (u·(vw))′ = u′vw + u(vw)′.

### 1. Hydrostatic pressure in a dam
- **Model:** P(h) = P₀ + ρgh, with h the depth measured *down* from the surface.
  - P₀ is atmospheric pressure, in Pa
  - ρ is the density of water, in kg/m³
  - g is gravitational acceleration, in m/s²
- **Sketch:** dam wall, water on one side, h = 0 at the surface and increasing downwards; soil behind the wall.
- **Spot the roles first:**
  - P₀, ρ and g are **parameters**: fixed numbers for this problem.
  - P is the **dependent** variable (like y) and h the **independent** variable (like x).
  - So the function is just "constant + constant × h", a straight line.
- **Differentiate:** dP/dh = 0 + ρg = **ρg**.
- **Numbers:** ρ = 1000 kg/m³ and g = 9.8 m/s² give dP/dh = **9800 Pa/m** at *every* depth, including h = 5 m. Units: Pa ÷ m.
- **Physical meaning:** each extra metre of water adds 9.8 kPa. 10 m adds about 98 kPa, roughly one more atmosphere.
  - That's why dams are **thicker at the base**: the load on the wall grows linearly with depth.
  - The resultant water force on a wall of height H acts at **H/3 above the base**, the centroid of the triangular pressure distribution (you'll use this in structures).

> **Why the derivative is constant:** P is linear in h, and the gradient of a straight line is the same everywhere. A non-constant density (salty, layered water) would make dP/dh vary with depth.

### 2. Shock absorbers: a damped oscillation
- **Model:** the front suspension displacement is y(t) = C₀e^(−ζωt)cos(ω√(1−ζ²)t), where:
  - ζ (zeta) is the **damping ratio**, dimensionless
  - ω is the **natural frequency**, in rad/s
  - C₀ is the initial amplitude
- 🟠 **Reading the formula:**
  - **e^(−ζωt)** is a decaying "envelope": the oscillation shrinks over time.
  - **cos(ω√(1−ζ²)t)** is the oscillation itself, at the *damped* frequency ω_d = ω√(1−ζ²), slightly lower than ω.
  - It only oscillates if **ζ < 1** (under-damped). ζ = 1 is critical damping, which returns fastest without overshooting; that's what car suspension aims for. ζ > 1 is sluggish.
- **(a) Differentiate.** This is a product, so use the product rule.
  - u = C₀e^(−ζωt), so u′ = −ζωC₀e^(−ζωt) by the chain rule (the derivative of e^(kt) is ke^(kt) with k = −ζω).
  - v = cos(ω_d t), so v′ = −ω_d sin(ω_d t) by the chain rule.
  - **dy/dt = u′v + uv′ = −C₀e^(−ζωt)[ζω cos(ω_d t) + ω_d sin(ω_d t)]**
  - This is the **velocity** of the suspension.
- **(b) Initial condition:** y(0) = C₀e⁰cos 0 = C₀, so y(0) = 1 gives **C₀ = 1**. (The slide asks for "C₁", which is a typo for C₀.)

### 3. Ideal gas in a piston: partial derivatives from first principles
- **Model:** P(V, T) = nRT/V. Pressure depends on **two** variables, volume V and temperature T; n and R are constants.
- 🟠 **What a partial derivative is:**
  - For a function of one variable, the derivative is the slope of a curve.
  - For P(V, T), picture a **surface**: V and T on the floor, P as height.
  - At any point you could walk in the V-direction or the T-direction, and the slope differs. The partial derivative **∂P/∂V** is the slope when you walk in the V-direction **with T held constant**.
  - Formally: ∂P/∂V = lim(ΔV→0) [P(V+ΔV, T) − P(V, T)]/ΔV.
  - The curly ∂ ("partial") warns you that other variables exist and are being held fixed.
  - **In practice:** treat every other variable as a constant and differentiate as usual.
- **(a)**
  - ∂P/∂V: treat nRT as a constant, P = (nRT)·V⁻¹, so **∂P/∂V = −nRT/V²**
  - ∂P/∂T: treat n, R and V as constants, P = (nR/V)·T, so **∂P/∂T = nR/V**
- **Meaning:**
  - ∂P/∂V < 0: squeeze the gas (smaller V) at fixed temperature and the pressure rises. The 1/V² means the effect is much stronger at small volumes.
  - ∂P/∂T > 0: heat it at fixed volume and the pressure rises linearly.
- **(b)** A cylinder of cross-section A filled to height y has V = Ay, so P(y, T) = nRT/(Ay) and **∂P/∂y = −nRT/(Ay²)**.
- **(c) Chain rule check:** ∂P/∂y = (∂P/∂V)(dV/dy) = [−nRT/(A²y²)] × A = −nRT/(Ay²) ✓.
  - (∂P/∂V was written using V = Ay.) The multivariable chain rule works just like the A-level one, as long as you keep track of what's held fixed.

### 4. RLC circuit: chain rule and optimisation
- 🟠 **Impedance** (taught from scratch): in an AC circuit, a resistor R, an inductor L and a capacitor C all oppose the current. Resistance does so regardless of frequency.
  - An inductor's opposition (reactance) **grows** with frequency: ωL.
  - A capacitor's **shrinks**: 1/(ωC).
  - They act in opposite senses, so they partly cancel.
  - The total opposition (impedance magnitude) is **z(ω) = √(R² + (ωL − 1/(ωC))²)**: Pythagoras on "resistance" and "net reactance".
- **(a) Chain rule.**
  - Let u = R² + (ωL − 1/(ωC))², so z = u^(1/2).
  - du/dω = 2(ωL − 1/(ωC)) × d/dω(ωL − (1/C)ω⁻¹) = 2(ωL − 1/(ωC))(L + 1/(ω²C)). The inner chain rule applies here.
  - dz/du = ½u^(−1/2).
  - **dz/dω = (ωL − 1/(ωC))(L + 1/(ω²C)) / √(R² + (ωL − 1/(ωC))²)**
- **(b) Critical points.** A fraction is zero only if its numerator is.
  - L + 1/(ω²C) is a sum of positive terms, so it is never zero.
  - That leaves ωL − 1/(ωC) = 0, so ω²LC = 1 and **ω = 1/√(LC)**, the **resonant frequency**.
- **(c) Classify it.** Write z′ = u·v·w with u = (ωL − 1/(ωC)), v = (L + 1/(ω²C)) and w = (R² + u²)^(−1/2). Then z″ = u′vw + uv′w + uvw′.
  - At resonance u = 0, so the last two terms vanish: z″ = u′vw.
  - u′ = L + 1/(ω²C) = L + LC/C = 2L
  - v = 2L
  - w = 1/R
  - So **z″ = (2L)(2L)/R = 4L²/R > 0**: a **minimum**, where z = √(R² + 0) = **R**.
  - ⚠️ The slide's last line is garbled; the evaluation above is the correct one.
- **Meaning:** at resonance the inductor and capacitor cancel exactly. The circuit then lets through the most current, which is how a radio tunes to one station.
- The same mathematics describes structural resonance. The Millennium Bridge wobble (BARC0006) happened because footfall was close to a natural frequency.

### Q&A: implicit differentiation (A-level revision, extended)
- **When to use it:** y isn't given explicitly as y = f(x). Differentiate **both sides** with respect to x, treating y as a function of x: d/dx(y²) = 2y·y′ by the chain rule.
- **Example:** y² + x² = 25 (a circle) gives 2x + 2y y′ = 0, so **y′ = −x/y**.
  - Check geometrically: the radius has gradient y/x, and the tangent is perpendicular to it, gradient −x/y ✓.
- **Second derivative:** differentiate y′ = −x/y with the quotient rule.
  - y″ = −(y·1 − x·y′)/y² = −(y + x²/y)/y² = −(y² + x²)/y³ = **−25/y³**
- 🔵 **Inverse trig:** for y = sin⁻¹x, sin y = x with −π/2 ≤ y ≤ π/2.
  - Differentiate implicitly: cos y·y′ = 1, so y′ = 1/cos y.
  - cos y = +√(1 − sin²y) (positive on that interval) = √(1 − x²), so **d/dx sin⁻¹x = 1/√(1 − x²)**.
  - **Homework:** prove d/dx cos⁻¹x = −1/√(1−x²) and d/dx tan⁻¹x = 1/(1+x²) the same way. They're needed for complex numbers (Week 7).

### Q&A: partial derivatives and 2D optimisation 🟠
- **Visual:** for f(x, y) = 4 − x² − 2y² (a dome), f_x = −2x is the slope in the x-direction. On a **table** of values, such as the heat index I(T, H), a partial derivative is a difference along one row or column divided by the step.
- **Exercise 1:** f = sin⁻¹(y/x). Use the chain rule with u = y/x.
  - f_x = (1/√(1 − y²/x²))·(−y/x²)
  - f_y = (1/√(1 − y²/x²))·(1/x)
- **Stationary points in 2D:** both partial derivatives are zero (the surface is flat in every direction).
- **Classifying them:** you need the second partials f_xx, f_yy and the **mixed** partial f_xy. Form **D = f_xx f_yy − (f_xy)²**:
  - D > 0 and f_xx > 0: **minimum** (a bowl)
  - D > 0 and f_xx < 0: **maximum** (a dome)
  - D < 0: **saddle point** (up one way, down another, like a Pringle)
  - D = 0: the test is inconclusive

> **Why D works:** near a stationary point, f ≈ f₀ + ½(f_xx h² + 2f_xy hk + f_yy k²) for small steps h and k (a 2D Taylor expansion). The bracket is a quadratic form. If D > 0 it keeps the same sign as f_xx in every direction (bowl or dome). If D < 0 it is positive in some directions and negative in others (saddle). It's the 2D version of "the sign of f″".

- **Exercise 2:** f = 9 − 2x + 4y − x² − 4y².
  - f_x = −2 − 2x = 0 gives x = −1; f_y = 4 − 8y = 0 gives y = ½.
  - f_xx = −2, f_yy = −8, f_xy = 0, so D = (−2)(−8) − 0 = 16 > 0 with f_xx < 0.
  - That's a **maximum** at (−1, ½): f = 9 + 2 + 2 − 1 − 1 = **11**.

### Q&A exam-style question: linear regression as optimisation
- **Setup:** fit a line ŷ = ax + b through n measured points (xᵢ, yᵢ). The **squared error** is E(a, b) = Σ(yᵢ − axᵢ − b)², a function of the **two unknowns** a and b. The best line minimises E.
- **Step 1: partial derivatives.** Use the chain rule on each squared term.
  - E_a = Σ2(yᵢ − axᵢ − b)(−xᵢ) = −2Σxᵢ(yᵢ − axᵢ − b)
  - E_b = −2Σ(yᵢ − axᵢ − b)
- **Step 2: set both to zero and rearrange** into the **normal equations**:
  - aΣxᵢ² + bΣxᵢ = Σxᵢyᵢ
  - aΣxᵢ + nb = Σyᵢ
- **Step 3: solve** (two linear equations):
  - **a = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²)**
  - **b = (Σy − aΣx)/n**, i.e. the line passes through (x̄, ȳ)
- **Step 4: classify.**
  - E_aa = 2Σxᵢ², E_bb = 2n, E_ab = 2Σxᵢ
  - D = 4[nΣxᵢ² − (Σxᵢ)²]
  - By the Cauchy–Schwarz inequality (equivalently, n² × the variance of x ≥ 0), D ≥ 0, and D > 0 unless all xᵢ are equal.
  - E_aa > 0, so the stationary point is **always a minimum**: least squares always has one best line.
- 🟢 This is where the regression line from A-level statistics comes from.

### ⚠️ Common mistakes and misconceptions
- Differentiating a **parameter** as if it were a variable, e.g. treating ρ as changing with h.
- Forgetting the **inner derivative** in the chain rule, e.g. d/dt cos(ω_d t) = −ω_d sin(ω_d t), not −sin(ω_d t).
- **"∂ and d are the same."** ∂ means other variables exist and are held fixed. Mixing them up hides what's held constant.
- In 2D optimisation, checking only f_xx and forgetting the **mixed term f_xy** in D.
- **D = 0 does not mean a saddle.** The test is inconclusive.
- **Sign errors with ζ:** the exponent is −ζωt. Damping makes the motion *decay*.

### Assumptions and limitations
- Hydrostatics: water is at rest, of constant density, with g constant.
- Ideal gas: no intermolecular forces; it fails at high pressure and low temperature.
- Suspension: linear spring and linear (viscous) damper. Real dampers are nonlinear.
- RLC: ideal components (no resistance in the wires or the inductor).
- Least squares: errors only in y, and every point equally reliable. One outlier can pull the line a lot.

### Connections
- **BARC0006 Structures:** hydrostatic load on retaining walls and basements; resonance of floors and footbridges.
- **BARC0001 Building Physics:** the heat loss Q = UAΔT has partial derivatives ∂Q/∂U = AΔT and so on, which show which design change matters most (sensitivity analysis).
- **Week 8 (second-order ODEs):** the suspension formula is the solution of m y″ + c y′ + k y = 0.
- **Computational design:** optimisation in Grasshopper (the Galapagos and Octopus solvers) searches for minima of an objective, like E(a, b), when there's no formula for the derivatives.

### Try it in MATLAB / Python
```matlab
x = [1 2 3 4 5]; y = [2.1 3.9 6.2 7.8 10.1];   % measured data
p = polyfit(x, y, 1)      % least-squares line: p(1) = slope a, p(2) = intercept b
n = numel(x);
a = (n*sum(x.*y) - sum(x)*sum(y)) / (n*sum(x.^2) - sum(x)^2)   % same slope by formula
b = (sum(y) - a*sum(x)) / n
```
- `polyfit(x, y, 1)` fits a degree-1 polynomial (a line) by least squares.
- `.*` and `.^` are **element-by-element** operations. Plain `*` would attempt matrix multiplication and fail for two row vectors. This is the most common MATLAB beginner error.
- `numel` counts the elements, and `sum` adds them up.
- Python: `numpy.polyfit(x, y, 1)` does the same.

## Flashcards
- Product rule :: (uv)′ = u′v + uv′.
- Quotient rule :: (u/v)′ = (u′v − uv′)/v².
- Chain rule :: dz/dx = (dz/du)(du/dx); don't forget the inner derivative.
- Triple product rule :: (uvw)′ = u′vw + uv′w + uvw′ (the product rule applied twice).
- Hydrostatic pressure gradient :: dP/dh = ρg ≈ 9800 Pa/m; about one atmosphere per 10 m of water.
- Why dams are thicker at the base :: Water pressure grows linearly with depth, so the load is largest at the bottom.
- Units of a derivative :: Units of output ÷ units of input.
- Damping ratio ζ :: ζ < 1 under-damped (oscillates), ζ = 1 critical (fastest with no overshoot), ζ > 1 over-damped.
- Damped frequency :: ω_d = ω√(1 − ζ²), slightly below the natural frequency.
- Partial derivative ∂f/∂x :: The slope of the surface in the x-direction with all other variables held fixed.
- Ideal gas partials :: ∂P/∂V = −nRT/V²; ∂P/∂T = nR/V.
- Multivariable chain rule (one path) :: ∂P/∂y = (∂P/∂V)(dV/dy).
- Impedance of series RLC :: z = √(R² + (ωL − 1/(ωC))²).
- Resonant frequency :: ω = 1/√(LC); impedance is minimal there and equals R.
- 2D discriminant :: D = f_xx f_yy − f_xy².
- Classifying 2D stationary points :: D > 0 with f_xx > 0 is a min; D > 0 with f_xx < 0 a max; D < 0 a saddle; D = 0 inconclusive.
- Why the discriminant works :: Near the point, f ≈ f₀ + ½(f_xx h² + 2f_xy hk + f_yy k²); D decides whether this quadratic keeps one sign.
- d/dx sin⁻¹x :: 1/√(1 − x²), from sin y = x and implicit differentiation.
- d/dx tan⁻¹x :: 1/(1 + x²).
- Least-squares normal equations :: aΣx² + bΣx = Σxy and aΣx + nb = Σy.
- MATLAB .* vs * :: .* multiplies element by element; * is matrix multiplication.

## Questions
- Differentiate y(t) = C₀e^(−ζωt)cos(ω√(1−ζ²)t), find C₀ if y(0) = 1, and explain the physical meaning of each factor. :: Product rule: u = C₀e^(−ζωt) with u′ = −ζωu, and v = cos(ω_d t) with v′ = −ω_d sin(ω_d t). dy/dt = −C₀e^(−ζωt)[ζω cos ω_d t + ω_d sin ω_d t]. y(0) = C₀ = 1. The exponential is the decaying envelope set by the damping; the cosine is the oscillation at the damped frequency ω_d = ω√(1−ζ²).
- Show that the impedance of a series RLC circuit is minimised at ω = 1/√(LC), and find the minimum. :: dz/dω = (ωL − 1/(ωC))(L + 1/(ω²C))/z. The second bracket is always positive, so dz/dω = 0 only when ωL = 1/(ωC), i.e. ω = 1/√(LC). There, z″ = (2L)²/R = 4L²/R > 0, so it is a minimum with z = R.
- Explain what ∂P/∂V means for P = nRT/V and interpret its sign. :: It is the rate of change of pressure with volume at constant temperature: −nRT/V². It is negative because compressing the gas raises the pressure, and the 1/V² shows the effect is stronger at small volumes.
- Find and classify the stationary point of f = 9 − 2x + 4y − x² − 4y². :: f_x = −2 − 2x = 0 gives x = −1; f_y = 4 − 8y = 0 gives y = ½. f_xx = −2, f_yy = −8, f_xy = 0, so D = 16 > 0 with f_xx < 0: a maximum at (−1, ½), f = 11.
- Derive the least-squares normal equations and show the solution is a minimum. :: E = Σ(yᵢ − axᵢ − b)². E_a = −2Σxᵢ(yᵢ − axᵢ − b) = 0 and E_b = −2Σ(yᵢ − axᵢ − b) = 0 give aΣx² + bΣx = Σxy and aΣx + nb = Σy. E_aa = 2Σx² > 0 and D = 4[nΣx² − (Σx)²] > 0 unless all xᵢ are equal, so it's a minimum.
- For x² + y² = 25, find dy/dx and d²y/dx², and check dy/dx geometrically. :: 2x + 2yy′ = 0 gives y′ = −x/y. y″ = −(y − xy′)/y² = −(x²+y²)/y³ = −25/y³. The radius has gradient y/x and the tangent is perpendicular to it, so its gradient is −x/y ✓.
- Calculate dP/dh in a reservoir and explain why it doesn't depend on h. :: P = P₀ + ρgh is linear in h, so dP/dh = ρg = 1000 × 9.8 = 9800 Pa/m everywhere. It would vary only if ρ or g varied with depth.

## Quiz
- What is dP/dh for P = P₀ + ρgh with ρ = 1000 kg/m³ and g = 9.8 m/s²? | *9800 Pa/m | 101,325 Pa/m | 9.8 Pa/m | It depends on h :: P is linear in h.
- What is ∂P/∂V for P = nRT/V? | *−nRT/V² | nR/V | nRT/V² | −nR/V :: Hold T constant and differentiate V⁻¹.
- What does the ∂ symbol signal? | *Other variables exist and are held constant | The function is discontinuous | A second derivative | An approximation :: That is the meaning of a partial derivative.
- At what frequency is the RLC impedance a minimum? | *ω = 1/√(LC) | ω = √(LC) | ω = R/L | ω = 1/(RC) :: That is where the reactances cancel.
- At a stationary point, f_xx = 2, f_yy = 3 and f_xy = 4. The point is: | *A saddle point | A minimum | A maximum | Inconclusive :: D = 6 − 16 = −10 < 0.
- If D = 0 at a stationary point, then: | *The test is inconclusive | It is a saddle | It is a minimum | It is a maximum :: A higher-order analysis is needed.
- What is d/dx sin⁻¹(x)? | *1/√(1 − x²) | −1/√(1 − x²) | 1/(1 + x²) | cos⁻¹(x) :: From cos y·y′ = 1.
- A suspension with ζ = 1 is: | *Critically damped, returning fastest without oscillating | Under-damped | Undamped | Unstable :: ζ = 1 is the boundary between oscillating and not.
- In MATLAB, what does x.*y do for two row vectors? | *Multiplies them element by element | Matrix multiplication | Dot product | Gives an error :: The dot means element-wise.
- The least-squares line always passes through: | *(x̄, ȳ) | The origin | The first data point | The largest data point :: From b = ȳ − a x̄.
