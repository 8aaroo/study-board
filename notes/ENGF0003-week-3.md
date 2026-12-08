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
- A derivative is a rate of change. Its units are (units of the output) ÷ (units of the input), e.g. dP/dh in Pa/m.
- The product rule (uv)′ = u′v + uv′, the quotient rule and the chain rule dz/dω = (dz/du)(du/dω) handle the engineering formulas: damped vibration, ideal gases and RLC impedance.
- A partial derivative treats every other variable as a constant: ∂P/∂V holds T fixed. The multivariable chain rule links ∂P/∂y = (∂P/∂V)(dV/dy).
- Optimisation: set the derivative to zero, then classify with the second derivative (1D) or the discriminant D = f_xx f_yy − f_xy² (2D).
- The Q&A adds implicit differentiation, derivatives of inverse trig functions, and least-squares linear regression as an optimisation problem.

## Key ideas
- Constants (parameters) differentiate to zero; the dependent variable is like y and the independent variable like x.
- Hydrostatic pressure P = P₀ + ρgh gives dP/dh = ρg ≈ 9800 Pa/m: pressure rises by about 9.8 kPa per metre of water depth.
- A damped oscillation y = C₀e^(−ζωt)cos(ω√(1−ζ²)t) needs the product rule plus the chain rule.
- Ideal gas: ∂P/∂V = −nRT/V² and ∂P/∂T = nR/V.
- RLC impedance z = √(R² + (ωL − 1/(ωC))²) is smallest (z = R) at resonance, ω = 1/√(LC).
- Second-derivative test: f″ > 0 is a minimum, f″ < 0 a maximum. In 2D, D > 0 with f_xx > 0 is a minimum, D > 0 with f_xx < 0 a maximum, and D < 0 a saddle.

## Notes
### Overview (all assessed)
The lecture covers:
- derivatives in engineering
- the product and quotient rules
- the chain rule
- partial derivatives
- optimisation

Formula-sheet rules you need:
- Product rule: (uv)′ = u′v + uv′
- Quotient rule: (u/v)′ = (u′v − uv′)/v²
- Chain rule: dz/dx = (dz/du)(du/dx)
- For a triple product f = uvw: f′ = u′vw + uv′w + uvw′

### 1. Hydrostatic pressure in a dam
- The pressure at depth h (measured down from the water surface) is **P(h) = P₀ + ρgh**, where:
  - P₀ is atmospheric pressure, in Pa
  - ρ is the density of water, in kg/m³
  - g is gravitational acceleration, in m/s²
- **Schematic:** the dam wall holds back water, with h = 0 at the surface and h increasing downward. Soil is on the other side.
- P₀, ρ and g are **parameters (constants)**. P is the **dependent** variable (like y) and h is the **independent** variable (like x).
- So **dP/dh = 0 + ρg = ρg**.
- With ρ = 1000 kg/m³, g = 9.8 m/s² and P₀ = 101,325 Pa: dP/dh = **9800 Pa/m** at every depth, including h = 5 m.
- The derivative is constant because P is linear in h. Its units are Pa/m: pressure rises about 9800 Pa for every metre of depth. That's why dams are thicker at the base.

### 2. Shock absorbers (product rule plus chain rule)
- The vertical displacement of a motorcycle's front suspension is:
  - **y(t) = C₀ e^(−ζωt) cos(ω√(1−ζ²) t)**
  - ζ is the damping ratio, ω the natural frequency and C₀ the amplitude.
- **(a)** Let u = C₀e^(−ζωt) and v = cos(ω√(1−ζ²)t). ζ, ω and C₀ are constants, so:
  - u′ = −C₀ζω e^(−ζωt)
  - v′ = −ω√(1−ζ²) sin(ω√(1−ζ²)t), by the chain rule
- Then:
  - **dy/dt = −C₀ζω e^(−ζωt) cos(ω√(1−ζ²)t) − C₀ω√(1−ζ²) e^(−ζωt) sin(ω√(1−ζ²)t)**
- **(b)** y(0) = 1 gives C₀e⁰cos 0 = C₀ = 1, so **C₀ = 1**. (The slide calls this C₁; it is the amplitude C₀.)
- Physically, the exponential decays the motion and the cosine makes it oscillate. This is an **under-damped** system (ζ < 1).

### 3. Ideal gas in a piston (partial derivatives)
- **P(V, T) = nRT/V**, where:
  - V is the volume, in m³
  - T is the temperature, in K
  - n is the amount of gas, in mol
  - R is the gas constant, in J mol⁻¹ K⁻¹
- **(a)** P depends on two variables. For each partial, hold the other one constant:
  - ∂P/∂V (T constant) = nRT·(−1/V²) = **−nRT/V²**
  - ∂P/∂T (V constant) = **nR/V**
- **(b)** For a cylinder, V(y) = Ay, where A is the piston area. So P(y, T) = nRT/(Ay), and **∂P/∂y = −(nRT/A)(1/y²)**.
- **(c) Chain-rule check:** ∂P/∂V = −nRT/(A²y²) and dV/dy = A, so (∂P/∂V)(dV/dy) = −nRT/(Ay²). ✓ This matches (b).
- Interpretation: compressing the gas (smaller V) raises its pressure, and the effect is stronger at small volumes because of the 1/V² term.

### 4. RLC electrical circuit (chain rule and optimisation)
- **Impedance:** z(ω) = [R² + (ωL − 1/(ωC))²]^(1/2), where R, L, C > 0 and the frequency ω > 0.
- **(a) Chain rule.** Let u = R² + (ωL − 1/(ωC))², so z = u^(1/2):
  - du/dω = 2(ωL − 1/(ωC))(L + 1/(ω²C))
  - dz/du = ½u^(−1/2)
  - **dz/dω = (ωL − 1/(ωC))(L + 1/(ω²C)) / √(R² + (ωL − 1/(ωC))²)**
- **(b) Critical point.** L + 1/(ω²C) is always positive, so it has no real roots. The only positive solution is:
  - ωL − 1/(ωC) = 0, so ω² = 1/(LC) and **ω = 1/√(LC)**, the **resonant frequency**
- **(c) Classify it.** Write z′ = u·v·w with:
  - u = (ωL − 1/(ωC)), so u′ = L + 1/(ω²C)
  - v = (L + 1/(ω²C)), so v′ = −2/(ω³C)
  - w = (R² + (ωL − 1/(ωC))²)^(−1/2), whose derivative comes from the chain rule
- Use (uvw)′ = u′vw + uv′w + uvw′. At resonance u = 0, so the last two terms vanish:
  - z″ = (L + 1/(ω²C))²/R = (L + L)²/R = **4L²/R > 0**
  - That makes it a **minimum**, where z = R.
- ⚠️ The slide's final line is garbled. The working above, (2L)²/R = 4L²/R, is the correct evaluation.
- Physically, at resonance the inductive and capacitive reactances cancel, so the circuit's impedance is just its resistance.

### Q&A: implicit differentiation
- Use this when y isn't given explicitly as y(x): differentiate both sides with respect to x, treating y as a function of x.
- **Example:** y² + x² = 25 gives 2x + 2y y′ = 0, so **dy/dx = −x/y**.
- **Exercise:** the second derivative is y″ = −(y − x y′)/y² = −(y + x²/y)/y² = −(x² + y²)/y³ = **−25/y³**.
- **Inverse trig:** y = sin⁻¹x means sin y = x, with −π/2 ≤ y ≤ π/2.
  - Differentiating: cos y · y′ = 1, so y′ = 1/cos y.
  - cos y = √(1 − sin²y), so **d/dx sin⁻¹x = 1/√(1 − x²)**.
  - Homework: prove the others the same way:
    - d/dx cos⁻¹x = −1/√(1−x²)
    - d/dx tan⁻¹x = 1/(1+x²)
  - These are needed for complex numbers later.

### Q&A: partial derivatives and 2D optimisation
- **Visual meaning:** for f(x,y) = 4 − x² − 2y², f_x is the slope of the surface in the x-direction with y held fixed. On a table of values, such as the heat index I(T, H), a partial derivative is the rate of change along one row or column.
- **Exercise 1:** f = sin⁻¹(y/x):
  - f_x = −y/(x²√(1 − y²/x²))
  - f_y = 1/(x√(1 − y²/x²))
- **Exercise 2:** f = 9 − 2x + 4y − x² − 4y².
  - f_x = −2 − 2x = 0 gives x = −1; f_y = 4 − 8y = 0 gives y = ½.
  - f_xx = −2, f_yy = −8, f_xy = 0, so D = 16 > 0 with f_xx < 0.
  - That's a **maximum** at (−1, ½), where f = 11.
- **Classification (second-derivative test):**
  - D = f_xx f_yy − (f_xy)²
  - D > 0 and f_xx > 0: minimum
  - D > 0 and f_xx < 0: maximum
  - D < 0: saddle point
  - D = 0: the test is inconclusive

### Q&A exam-style question: linear regression as optimisation
- **Setup:** fit y = ax + b to n measurements (xᵢ, yᵢ). The squared error is E(a, b) = Σ(yᵢ − axᵢ − b)².
- **First derivatives:**
  - E_a = −2Σxᵢ(yᵢ − axᵢ − b) = 0
  - E_b = −2Σ(yᵢ − axᵢ − b) = 0
- These give the **normal equations**:
  - aΣxᵢ² + bΣxᵢ = Σxᵢyᵢ
  - aΣxᵢ + nb = Σyᵢ
- **Solution:**
  - a = (nΣxy − ΣxΣy)/(nΣx² − (Σx)²)
  - b = (Σy − aΣx)/n
- **Second derivatives:**
  - E_aa = 2Σxᵢ², E_bb = 2n, E_ab = 2Σxᵢ
  - D = 4[nΣxᵢ² − (Σxᵢ)²]
- **Why it's always a minimum:** D ≥ 0 by the Cauchy–Schwarz inequality, and it is strictly positive unless all the xᵢ are equal. E_aa > 0 as well, so the stationary point is **always a minimum**.

## Flashcards
- Product rule :: (uv)′ = u′v + uv′.
- Quotient rule :: (u/v)′ = (u′v − uv′)/v².
- Chain rule :: dz/dx = (dz/du)·(du/dx).
- Triple product rule :: (uvw)′ = u′vw + uv′w + uvw′.
- Hydrostatic pressure gradient :: dP/dh = ρg ≈ 1000 × 9.8 = 9800 Pa/m.
- Units of a derivative :: Units of the output ÷ units of the input (e.g. Pa/m).
- Partial derivative ∂f/∂x :: Differentiate with respect to x while holding all other variables constant.
- Ideal gas partials :: ∂P/∂V = −nRT/V²; ∂P/∂T = nR/V.
- Resonant frequency of an RLC circuit :: ω = 1/√(LC), where impedance is a minimum (z = R).
- Second-derivative test (1D) :: f′ = 0 and f″ > 0 is a minimum; f″ < 0 is a maximum.
- Discriminant (2D) :: D = f_xx f_yy − f_xy². D > 0 with f_xx > 0 is a min, D > 0 with f_xx < 0 a max, D < 0 a saddle.
- Implicit differentiation of x² + y² = 25 :: dy/dx = −x/y; d²y/dx² = −25/y³.
- d/dx sin⁻¹x :: 1/√(1 − x²).
- d/dx tan⁻¹x :: 1/(1 + x²).
- Least-squares normal equations :: aΣx² + bΣx = Σxy and aΣx + nb = Σy.

## Questions
- Differentiate y(t) = C₀e^(−ζωt)cos(ω√(1−ζ²)t) and find C₀ if y(0) = 1. :: Use the product rule with u = C₀e^(−ζωt), u′ = −ζωu, and v = cos(ω√(1−ζ²)t), v′ = −ω√(1−ζ²)sin(...). So dy/dt = −C₀e^(−ζωt)[ζω cos(...) + ω√(1−ζ²) sin(...)]. y(0) = C₀ = 1.
- Show that the impedance of an RLC circuit is minimised at ω = 1/√(LC). :: dz/dω = (ωL − 1/(ωC))(L + 1/(ω²C))/z. The second bracket is always positive, so dz/dω = 0 only where ωL = 1/(ωC), i.e. ω² = 1/(LC). There, z″ = (2L)²/R = 4L²/R > 0, a minimum with z = R.
- Find and classify the stationary point of f = 9 − 2x + 4y − x² − 4y². :: f_x = −2 − 2x = 0 gives x = −1; f_y = 4 − 8y = 0 gives y = ½. D = (−2)(−8) − 0 = 16 > 0 and f_xx < 0, so it's a maximum, f(−1, ½) = 11.
- Why is the least-squares stationary point always a minimum? :: E_aa = 2Σx² > 0 and D = 4[nΣx² − (Σx)²] > 0 (Cauchy–Schwarz, strictly positive unless all x are equal), so the test gives a minimum.
- Verify ∂P/∂y = (∂P/∂V)(dV/dy) for P = nRT/V with V = Ay. :: Directly, P = nRT/(Ay) gives ∂P/∂y = −nRT/(Ay²). Via the chain rule, ∂P/∂V = −nRT/(A²y²) and dV/dy = A, so the product is −nRT/(Ay²). ✓

## Quiz
- What is dP/dh for P = P₀ + ρgh with ρ = 1000 kg/m³ and g = 9.8 m/s²? | *9800 Pa/m | 101,325 Pa/m | 9.8 Pa/m | It depends on h :: P is linear in h, so the derivative is the constant ρg.
- What is ∂P/∂V for P = nRT/V? | *−nRT/V² | nR/V | nRT/V² | −nR/V :: Hold T constant and differentiate V⁻¹.
- At what frequency is the RLC impedance a minimum? | *ω = 1/√(LC) | ω = √(LC) | ω = R/L | ω = 1/(RC) :: That is where ωL = 1/(ωC).
- If D > 0 and f_xx < 0 at a stationary point, the point is a: | *Maximum | Minimum | Saddle point | Inconclusive :: Positive D with negative curvature means a maximum.
- What is d/dx sin⁻¹(x)? | *1/√(1 − x²) | −1/√(1 − x²) | 1/(1 + x²) | cos⁻¹(x) :: From cos y · y′ = 1.
- For x² + y² = 25, what is dy/dx? | *−x/y | x/y | −y/x | 2x + 2y :: Differentiate implicitly: 2x + 2yy′ = 0.
- What is the value of the RLC impedance at resonance? | *R | 0 | L/C | √(L/C) :: The reactance term ωL − 1/(ωC) vanishes.
- Where is the stationary point of f = 9 − 2x + 4y − x² − 4y²? | *(−1, ½) | (1, −½) | (0, 0) | (−2, 4) :: Solve f_x = 0 and f_y = 0.
