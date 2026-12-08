---
id: ENGF0003-week-5
course: ENGF0003
week: Week 5
title: Introduction to ODEs: separation of variables, partial fractions, integrating factors
lecturer: Dr Mat de Andrade
sources: Week 5 - Introduction to ODEs.pptx
related: S_ENGF0003_QA_Week5.pptx; Formula_Sheet_2526.pdf
---
## Summary
- An ODE is an equation whose unknown is a **function** of one variable. Its order is its highest derivative.
- First-order methods: separation of variables (with the initial condition put into the limits), partial fractions (for the logistic equation), and integrating factors for y′ + P(x)y = Q(x).
- Four models, all conservation laws: bioreactor growth, logistic growth with a carrying capacity, RC circuit discharge, and lake pollution.
- Two families of solution: pure exponential growth or decay, or an approach to a steady state (X → K, y → cᵢV).
- The Q&A adds exact ODEs, order reduction and the SEDIS fake-news model (Project 25/26), solved for its steady state.

## Key ideas
- Separable: dy/dx = f(x)g(y), so ∫dy/g(y) = ∫f(x)dx.
- Initial conditions can go straight into the limits: ∫_{X₀}^{X(t)} dX/X = ∫₀ᵗ r dt.
- Logistic: dX/dt = rX(1 − X/K), with solution X = K/(1 + (K/X₀ − 1)e^(−rt)). K is a stable equilibrium.
- Integrating factor I = e^(∫P dx) turns the left-hand side into d/dx(Iy).
- Conservation law: d(quantity)/dt = rate in − rate out.
- A unique solution needs as many initial conditions as the ODE's order.

## Notes
> **Before you start: what this lecture builds on**
> - 🟢 A-level Maths: separable differential equations; exponential growth and decay; partial fractions; ln and e as inverses; integrating 1/x and eᵏˣ.
> - 🔵 A-level Further Maths: first-order linear ODEs solved with an integrating factor; second-order ODEs (Week 8); the idea of a general vs particular solution.
> - 🔁 Week 1 (conservation, ΔV/Δt = in − out), Week 4 (integrating both sides).
> - 🟠 New at university: **stability of equilibria** (sign or phase-line analysis); **mixing problems**; **systems** of coupled ODEs and their steady states; exact ODEs as a named method; numerical solution with MATLAB `ode45`.

### The big picture
Most physical laws describe **how things change**, not what they are: heat flow, population growth, pollution, charge on a capacitor, a building cooling overnight. Writing "rate of change = in − out" gives an ODE. Solving it predicts the future state. ODEs are, in Mat's words, *"the most important topic in calculus… the foundation of mathematical modelling in engineering"*.

### What is an ODE? (Q&A review)
- **Algebraic equation:** the unknown is a **number**, e.g. x³ + x = 0 or ln x = 2 − 3x.
- **Differential equation:** the unknown is a **function**, e.g. dy/dx = y (answer: y = Ceˣ), or d²x/dt² = −x (answer: x = A cos t + B sin t).
- **"Ordinary":** the unknown depends on **one** independent variable, so there are no partial derivatives.
  - dC/dt = −kC and m x″ + c x′ + kx = 0 are ODEs.
  - ∂²u/∂x² + ∂²u/∂y² = 0 is a **PDE** (MMA2).
- **Order** = the highest derivative:
  - dC/dt = −kC is first order (this week).
  - m x″ + c x′ + kx = 0 is second order (Week 8).
- **Where they come from:** Newton's law of cooling, radioactive decay, capacitor charge and discharge, first-order chemical reactions, motion, population growth, reactor design.
- **General vs unique solution:**
  - dy/dx = 2x has the *general* solution y = x² + C, a whole family of curves.
  - One known point picks a single curve: y(0) = 1 gives y = x² + 1. That point is an **initial condition**.
- **Initial conditions in the limits** (it saves finding C):
  - For ds/dt = v: ∫_{s₀}^{s(t)} ds = ∫₀ᵗ v dt, giving s − s₀ = vt.
  - The lower limits match (t = 0 ↔ s = s₀) and the upper limits match (t ↔ s(t)).

### Separation of variables
- **Form:** dy/dx = f(x)g(y). The right-hand side splits into an x-part times a y-part.
- **Method:** dy/g(y) = f(x)dx, then integrate both sides: ∫dy/g(y) = ∫f(x)dx + C.

> **Why it is allowed:** "dy/dx" isn't a fraction, but the step is justified by the chain rule. If G′(y) = 1/g(y), then d/dx[G(y)] = G′(y)·y′ = y′/g(y) = f(x). Integrating with respect to x gives G(y) = ∫f dx + C. Splitting the dy and dx is shorthand for this.

- **Examples:**
  - dy/dx = x²/y²: ∫y²dy = ∫x²dx, so y³ = x³ + C. With y(0) = y₀, **y = (x³ + y₀³)^(1/3)**.
  - dx/dt = eᵗ/(x(1 + x²)): ∫(x + x³)dx = ∫eᵗdt, so **x²/2 + x⁴/4 = eᵗ + C** with C = x₀²/2 + x₀⁴/4 − 1. This is left implicit, which is fine.

### 1. Bioreactor: exponential growth
- **Model:** microorganisms in a dish with constant food. Biomass X changes as dX/dt = (b − d)X, with b the birth rate and d the death rate (per unit time).
  - ⚠️ The slide prints "dX/dt = b − dX", but its own working separates (b − d)X. Use **dX/dt = (b − d)X**.
- **Solve with the initial condition in the limits:**
  - ∫_{X₀}^{X(t)} dX/X = ∫₀ᵗ(b − d)dt
  - [ln X] from X₀ to X(t) = (b − d)t, i.e. ln(X(t)/X₀) = (b − d)t
  - **X(t) = X₀e^((b−d)t)**
- **Meaning:** if b > d the population grows exponentially; if b < d it dies out; if b = d it stays constant.
- **(b) Why it's unrealistic** (always criticise your model):
  - The rates are constant and don't depend on how crowded the dish is.
  - They ignore the organisms' age.
  - Metabolic waste builds up and isn't modelled.
  - X is an *average*; real organisms cluster.
  - **The dish has limited space.** Exponential growth can't continue forever, which leads to the logistic model.

### 2. Carrying capacity: the logistic equation
- **Model:** dX/dt = rX(1 − X/K), with r = b − d the growth constant and K the **carrying capacity**.
- **Reading it:**
  - When X is small, (1 − X/K) ≈ 1, so dX/dt ≈ rX: exponential growth.
  - As X → K, the bracket → 0 and growth stops.
  - The factor (1 − X/K) is a "crowding" brake.
- **(a) Equilibria** are where dX/dt = 0: rX(1 − X/K) = 0, so **X = 0** (trivial: no organisms) or **X = K**.
- 🟠 **Stability (sign analysis):**
  - If 0 < X < K, both X and (1 − X/K) are positive, so dX/dt > 0 and X rises towards K.
  - If X > K, the bracket is negative, so dX/dt < 0 and X falls towards K.
  - So solutions move *towards* K from either side: K is a **stable equilibrium**, the largest population the environment can sustain.
  - X = 0 is unstable: any small population grows away from it.
- **(b) Solving it.** Separate: ∫_{X₀}^{X} dX/(X(1 − X/K)) = ∫₀ᵗ r dt.
- **Partial fractions** (🟢 A-level). Write 1/(X(1 − X/K)) = A/X + B/(1 − X/K).
  - Multiply by X(1 − X/K): 1 = A(1 − X/K) + BX = A + X(B − A/K).
  - Compare coefficients. Constant: **A = 1**. X-term: B − A/K = 0, so **B = 1/K**.
  - So the integrand is 1/X + (1/K)/(1 − X/K) = **1/X + 1/(K − X)**.
- **Integrate each part:**
  - ∫_{X₀}^{X} dX/X = ln(X/X₀)
  - ∫_{X₀}^{X} dX/(K − X) = −ln((K − X)/(K − X₀)). Note the minus sign: d/dX[ln(K − X)] = −1/(K − X).
- **Combine:** ln[(X/X₀)·(K − X₀)/(K − X)] = rt, so (X/(K − X))·((K − X₀)/X₀) = e^(rt).
- **Make X the subject:**
  1. X/(K − X) = (X₀/(K − X₀))e^(rt). Call the right-hand side M.
  2. X = M(K − X), so X(1 + M) = MK and X = MK/(1 + M).
  3. Multiply top and bottom by (K − X₀): X = KX₀e^(rt)/(K − X₀ + X₀e^(rt)).
  4. Multiply top and bottom by e^(−rt): X = KX₀/(X₀ + (K − X₀)e^(−rt)).
  5. Divide top and bottom by X₀: **X(t) = K / (1 + (K/X₀ − 1)e^(−rt))**.
- **Checks:**
  - t = 0: X = K/(1 + K/X₀ − 1) = X₀ ✓
  - t → ∞: e^(−rt) → 0, so X → K ✓
  - The graph is an S-shaped (sigmoid) curve, steepest at X = K/2.

### 3. RC circuit discharge
- 🟠 **Physics in brief:**
  - A capacitor C stores charge q; its voltage is q/C.
  - Connected across a resistor R, it pushes a current i = dq/dt through it, and the current falls as the charge drains away.
  - Kirchhoff's voltage law gives **R di/dt + i/C = 0**, starting from i(0⁺) = V/R (the capacitor was charged to V).
- **Separation of variables:**
  - di/dt = −i/(RC), so ∫_{i₀}^{i}di/i = −∫₀ᵗdt/(RC)
  - ln(i/i₀) = −t/(RC)
  - **i(t) = (V/R)e^(−t/RC)**
- **Integrating factor** (the same answer by another route):
  - Write di/dt + (1/RC)i = 0 and multiply by p(t). We want p·di/dt + (p/RC)i to equal d/dt(pi) = p·di/dt + (dp/dt)i.
  - That requires **dp/dt = p/(RC)**, so p = e^(t/RC).
  - Then d/dt(e^(t/RC)i) = 0, so e^(t/RC)i = C₀ and i = C₀e^(−t/RC). With i(0) = V/R, C₀ = V/R ✓.
- **(b) Decay:** lim(t→∞) (V/R)e^(−t/RC) = (V/R)·0 = **0**.
  - Also di/dt = −i/RC: as the current shrinks, so does its rate of change. That's why the charge carriers in the animation slow down gradually and never stop abruptly.
- **Time constant τ = RC:** after one τ the current is e⁻¹ ≈ 37% of its start; after 5τ it is under 1%.

### 4. Lake pollution: a mixing problem
- **Setup:**
  - A lake of volume V (m³) has inflow rᵢ and outflow rₒ (m³/h).
  - The incoming water carries pollutant at concentration cᵢ (kg/m³).
  - y(t) is the **mass** of pollutant in the lake (kg).
- **Mass balance:** dy/dt = (rate in) − (rate out).
  - **Rate in** = rᵢcᵢ (m³/h × kg/m³ = kg/h).
  - **Rate out** = rₒ × (concentration in the lake). Assuming the lake is **well mixed**, the concentration is y/V, so the rate out is **rₒy/V**.
  - ⚠️ The slide writes "c_L = rₒy/V". The concentration is c_L = y/V; rₒy/V is the *outflow rate* of pollutant.
- **Constant volume** (rᵢ = rₒ): dy/dt = rᵢcᵢ − rᵢy/V, i.e. **dy/dt + (rᵢ/V)y = rᵢcᵢ**. This is linear first-order, of the form y′ + Py = Q.
- **Integrating factor I = e^(∫(rᵢ/V)dt) = e^(rᵢt/V).** Multiplying through makes the left side an exact derivative (by the product rule):
  - d/dt[y e^(rᵢt/V)] = rᵢcᵢe^(rᵢt/V)
- **Integrate:** y e^(rᵢt/V) = rᵢcᵢ·(V/rᵢ)e^(rᵢt/V) + A = cᵢV e^(rᵢt/V) + A, so y = cᵢV + Ae^(−rᵢt/V).
- **Initial condition** y(0) = 0 (a clean lake) gives 0 = cᵢV + A, so A = −cᵢV:
  - **y(t) = cᵢV(1 − e^(−rᵢt/V))**
- **Meaning:** pollution builds up and levels off at **cᵢV**: the whole lake ends up at the incoming concentration cᵢ. The time scale is V/rᵢ, the time to "flush" one lake-volume through.

### 5. Summary: everything is a conservation law (biomass, mass, charge)
- **Exponential growth or decay** (problems 1 and 3): X₀e^((b−d)t) and (V/R)e^(−t/RC).
  - The prefactor is the initial condition.
  - The **sign of the exponent** decides growth vs decay.
- **Approach to a steady state** (problems 2 and 4): a decaying exponential dies away, and the system settles to a time-independent value: X → K (for any X₀ ≠ 0) and y → cᵢV.
- **General model:** d(quantity)/dt = input rate − output rate.
- The RC equation looks like it has no input, because it was rewritten in terms of i. In terms of charge, **dq/dt = V/R − q/(RC)**, which fits the template.

### Q&A: order reduction
- y″ + 2y′ = 0 has no y term, so put **z = y′**. That gives z′ + 2z = 0, so z = Ce^(−2t).
- Then y′ = Ce^(−2t) integrates to **y = C₁ + C₂e^(−2t)**: two constants for a second-order ODE.
- **Rule:** you need as many initial conditions as the order to pin down a unique solution.

### Q&A: exact ODEs
- **Exact form:** d/dx[f(x)y] = g(x). Integrate once: f(x)y = ∫g dx + C, so y = (1/f)(∫g dx + C).
- **Spotting it:** by the product rule, d/dx[f y] = f y′ + f′ y. So if the coefficient of y is the **derivative** of the coefficient of y′, the ODE is exact.
- **Example:** x³y′ + 3x²y = x. Since (x³)′ = 3x², this is (x³y)′ = x, so x³y = x²/2 + C and **y = 1/(2x) + C/x³**.
- **Exercises:**
  - (3x²y)′ = 5e^(2x) gives 3x²y = (5/2)e^(2x) + C, so **y = (5e^(2x)/2 + C)/(3x²)**.
  - ln x·y′ + y/x = 1: (ln x)′ = 1/x ✓, so (y ln x)′ = 1 and **y = (x + C)/ln x**.
  - sin 2x·y′ + 2cos 2x·y = 2e^(2x): (sin 2x)′ = 2cos 2x ✓, so (y sin 2x)′ = 2e^(2x) and **y = (e^(2x) + C)/sin 2x**.

### Q&A: integrating factors (the formula)
- **Steps:**
  1. Put the ODE in **standard form y′ + P(x)y = Q(x)**. Divide by the coefficient of y′ first!
  2. **I(x) = e^(∫P dx)**. No constant is needed here.
  3. Then (Iy)′ = IQ, so **y = (1/I)[∫IQ dx + C]**.

> **Why it works:** we want a function I so that I y′ + I P y is exactly (Iy)′ = I y′ + I′ y. That needs I′ = IP, a separable ODE for I: ∫dI/I = ∫P dx, so I = e^(∫P dx). The integrating factor turns any linear first-order ODE into an exact one.

- **Example:** x³y′ + 4x²y = x isn't exact ((x³)′ ≠ 4x²).
  - Standard form: y′ + (4/x)y = 1/x², so I = e^(4 ln x) = x⁴.
  - Then (x⁴y)′ = x², so x⁴y = x³/3 + C and **y = 1/(3x) + C/x⁴**.
  - Equivalently, "multiply by x" turns it into x⁴y′ + 4x³y = x², which is exact.
- **Exercises:**
  - x²y′ + xy = 1 becomes y′ + y/x = 1/x². I = e^(ln x) = x, so (xy)′ = 1/x and **y = (ln|x| + C)/x**.
  - y′ + 2y = 2eˣ: I = e^(2x), so (ye^(2x))′ = 2e^(3x), ye^(2x) = (2/3)e^(3x) + C and **y = (2/3)eˣ + Ce^(−2x)**.
  - 2x′ + x/3 = t becomes x′ + x/6 = t/2. I = e^(t/6), so (xe^(t/6))′ = (t/2)e^(t/6).
    - Integrate by parts: ∫(t/2)e^(t/6)dt = 3te^(t/6) − 18e^(t/6).
    - So **x = 3t − 18 + Ce^(−t/6)**.

### Q&A project-style question: the SEDIS fake-news model (Project 25/26)
- **Context:** over half of US adults get news from platforms like Facebook and X, and 88% of UK 16–24-year-olds get news from social media (Ofcom). AI-generated fakes spread easily; the slide's example is Pope Francis in a puffer jacket.
- **States** (fractions of the population, s + e + d + i = 1, because the total is conserved):
  - susceptible s
  - exposed e
  - doubter d
  - infected i (believes and spreads the story)
  - ⚠️ The slide labels "exposed (I)"; it should be E.
- 🟠 **A system of four coupled ODEs:**
  - s′ = μ₁e + μ₂d + μ₃i − αs
  - e′ = αs − (β₁ + β₂ + μ₁)e
  - d′ = β₁e − (γ + μ₂)d
  - i′ = β₂e + γd − μ₃i
- **Rates** (1/time):
  - α: S→E
  - β₁: E→D
  - β₂: E→I
  - μ₁: E→S
  - μ₂: D→S
  - μ₃: I→S
  - γ: D→I
- It's the Week 1 lakes again: four "reservoirs" with flows between them. Each rate leaves one equation with a − sign and enters another with a +.
- **Task:** find the non-trivial steady state, where all four derivatives are zero at once.
  1. Set all derivatives to 0 (equations R1–R4).
  2. Express everything in terms of e:
     - From R2: **s = ((β₁ + β₂ + μ₁)/α)e**
     - From R3: **d = (β₁/(γ + μ₂))e**
     - From R4: μ₃i = γd + β₂e, so **i = ((γβ₁/(γ + μ₂) + β₂)/μ₃)e**
  3. Check: substituting d and i into R1 gives the same s as R2 ✓. One equation is always redundant, because the total is conserved.
  4. Use s + e + d + i = 1:
     - **e = 1 / [(μ₁ + β₁ + β₂)/α + 1 + β₁/(γ + μ₂) + (γβ₁/(γ + μ₂) + β₂)/μ₃]**
- **Interpretation:** the steady state depends **only on the rates**, not on how the story started. In a closed network with constant rates, **fake news never dies out**; it settles into a permanent circulating level.
- Next: reading week, then Week 6, Matrices. That's how you'd solve the steady-state equations above as a linear system.

### ⚠️ Common mistakes and misconceptions
- **Not putting the ODE in standard form** before finding the integrating factor. For x²y′ + xy = 1, P is 1/x, not x.
- **Adding +C in the integrating factor.** It cancels; leave it out.
- **The sign in ∫dX/(K − X)**: it is −ln|K − X|.
- **"Equilibrium means nothing is happening."** In the lake at steady state, pollutant still flows in and out; the inflow and outflow just balance.
- **Mismatched limits:** pair t = 0 with the *initial* value, never with the final one.
- **Confusing concentration (kg/m³) with mass (kg)** in mixing problems.

### Assumptions and limitations
- Bioreactor: constant rates and unlimited resources, so growth is unbounded, which is unrealistic.
- Logistic: one fixed K, no time delays and no randomness.
- RC: ideal components; the current is treated as continuous.
- Lake: a **well-mixed** lake (instantly uniform), constant flows and concentration, and a pollutant that doesn't decay or settle.
- SEDIS: a closed population, constant rates, everyone equally connected (no network structure).

### Connections
- **Week 1:** the Great Lakes model is the discrete version of these ODEs.
- **Week 6 (matrices):** the steady states of linear systems of ODEs are linear systems, Ax = b.
- **Week 8:** second-order ODEs (vibrations) build on these methods.
- **BARC0001 Building Physics:** a room cooling overnight follows dT/dt = −(UA/(mc))(T − T_out), the same form as RC discharge. A building's **thermal mass** acts like a capacitor and its **insulation** like a resistor; the time constant RC becomes mc/(UA). Ventilation that removes indoor CO₂ is the lake pollution problem with air instead of water.

### Try it in MATLAB: solving the logistic ODE numerically
```matlab
r = 0.5; K = 100; X0 = 5;
f = @(t, X) r*X.*(1 - X/K);          % right-hand side dX/dt = f(t, X)
[t, X] = ode45(f, [0 20], X0);       % numerical solution from t = 0 to 20
exact = K ./ (1 + (K/X0 - 1)*exp(-r*t));
plot(t, X, 'o', t, exact, '-'); legend('ode45', 'exact');
```
- `ode45` needs the ODE written as dX/dt = f(t, X). It must take **both** t and X as inputs, even if t isn't used.
- `[0 20]` is the time interval and `X0` the initial condition.
- It returns the time points `t` it chose and the solution values `X` at them.
- Plotting circles (numerical) against a line (exact) checks the analytic solution, a habit to keep for the Project.
- Python: `scipy.integrate.solve_ivp(lambda t, X: r*X*(1-X/K), [0, 20], [X0])`.

## Flashcards
- ODE :: An equation whose unknown is a function of one variable, involving its derivatives.
- Order of an ODE :: The highest derivative that appears.
- ODE vs PDE :: An ODE's unknown depends on one variable; a PDE's on several (partial derivatives).
- General vs unique solution :: General contains arbitrary constants; initial conditions fix them to give the unique solution.
- Separable ODE :: dy/dx = f(x)g(y), solved by ∫dy/g(y) = ∫f(x)dx.
- Why separating variables is valid :: It is the chain rule: d/dx[G(y)] = G′(y)y′.
- Bioreactor solution :: X(t) = X₀e^((b−d)t).
- Logistic equation :: dX/dt = rX(1 − X/K).
- Logistic solution :: X(t) = K/(1 + (K/X₀ − 1)e^(−rt)), S-shaped, tending to K.
- Stability of K :: Below K, dX/dt > 0; above K, dX/dt < 0. Both move towards K, so it is stable.
- Partial fractions for 1/(X(1−X/K)) :: 1/X + 1/(K − X).
- RC discharge current :: i(t) = (V/R)e^(−t/RC).
- Time constant RC :: After RC the current is 37% of its start; after 5RC it is under 1%.
- Integrating factor :: For y′ + Py = Q: I = e^(∫P dx), then (Iy)′ = IQ.
- Why the integrating factor works :: We need I′ = IP so that Iy′ + IPy = (Iy)′, giving I = e^(∫P dx).
- Standard form first :: Divide by the coefficient of y′ before reading off P(x).
- Exact ODE :: f y′ + f′ y = g, i.e. (fy)′ = g; check that the coefficient of y is the derivative of the coefficient of y′.
- Lake pollutant mass :: y(t) = cᵢV(1 − e^(−rᵢt/V)) → cᵢV.
- Well-mixed assumption :: The concentration is uniform, so the outflow concentration is y/V.
- Conservation-law ODE :: d(quantity)/dt = rate in − rate out.
- Initial conditions needed :: As many as the order of the ODE.
- SEDIS steady state :: Everything is proportional to e, fixed by s + e + d + i = 1; fake news never vanishes.
- MATLAB ode45 :: [t, y] = ode45(@(t,y) f(t,y), [t0 tf], y0).

## Questions
- Solve dX/dt = rX(1 − X/K) with X(0) = X₀ and explain the long-term behaviour and stability. :: Separate; partial fractions give 1/X + 1/(K−X). Integrating: ln[X(K−X₀)/(X₀(K−X))] = rt, so X = K/(1 + (K/X₀ − 1)e^(−rt)). As t → ∞, X → K. K is stable because dX/dt > 0 below it and < 0 above it; X = 0 is unstable.
- Derive the integrating factor for y′ + P(x)y = Q(x). :: We want I with Iy′ + IPy = (Iy)′ = Iy′ + I′y, so I′ = IP. Then dI/I = P dx, ln I = ∫P dx and I = e^(∫P dx). Then (Iy)′ = IQ and y = (1/I)(∫IQ dx + C).
- Solve the RC discharge equation by both methods and find the time for the current to halve. :: Separation: di/i = −dt/RC, so i = (V/R)e^(−t/RC). Integrating factor: e^(t/RC) gives (e^(t/RC)i)′ = 0, the same result. Halving: e^(−t/RC) = ½, so t = RC ln 2.
- Set up and solve the lake pollution model for constant volume with y(0) = 0, and interpret the result. :: dy/dt = rᵢcᵢ − rᵢy/V. With I = e^(rᵢt/V): y = cᵢV + Ae^(−rᵢt/V), and y(0) = 0 gives A = −cᵢV. So y = cᵢV(1 − e^(−rᵢt/V)). The lake approaches the incoming concentration, with time scale V/rᵢ.
- Solve x²y′ + xy = 1. :: Standard form: y′ + y/x = 1/x². I = e^(ln x) = x, so (xy)′ = 1/x, xy = ln|x| + C and y = (ln|x| + C)/x.
- List reasons the simple bioreactor model is unrealistic and say how the logistic model fixes one. :: Constant rates regardless of crowding or age; no waste; average biomass only; no space limit, so growth is unbounded. The logistic factor (1 − X/K) reduces growth as X approaches the carrying capacity, capping the population at K.
- Find the steady state of the SEDIS model in terms of e and explain what it means. :: s = ((β₁+β₂+μ₁)/α)e, d = (β₁/(γ+μ₂))e, i = ((γβ₁/(γ+μ₂) + β₂)/μ₃)e, with e fixed by s+e+d+i = 1. It depends only on the rates, so fake news settles to a permanent non-zero level rather than dying out.

## Quiz
- What are the equilibria of dX/dt = rX(1 − X/K)? | *X = 0 and X = K | X = K only | X = r and X = K | None :: Set rX(1 − X/K) = 0.
- In the logistic model, X = K is: | *Stable | Unstable | Neither | Only reached if X₀ = K :: Solutions approach K from both sides.
- What is the integrating factor for y′ + (rᵢ/V)y = rᵢcᵢ? | *e^(rᵢt/V) | e^(−rᵢt/V) | rᵢ/V | e^(rᵢcᵢt) :: I = e^(∫P dt).
- For x²y′ + xy = 1, what is P(x) in standard form? | *1/x | x | x² | 1/x² :: Divide through by x² first.
- The current in a discharging RC circuit is: | *(V/R)e^(−t/RC) | (V/R)(1 − e^(−t/RC)) | VRe^(−t/C) | V/R :: It decays from V/R.
- What is the order of m x″ + c x′ + kx = 0? | *Second | First | Third | Zero :: The highest derivative is x″.
- As t → ∞, the pollutant mass in the lake (starting clean) tends to: | *cᵢV | 0 | rᵢcᵢ | Infinity :: The exponential term vanishes.
- At steady state in the lake: | *Inflow and outflow of pollutant balance | No water flows | The concentration is zero | The pollutant decays :: Steady means unchanging, not stopped.
- What is the general solution of y″ + 2y′ = 0? | *y = C₁ + C₂e^(−2t) | y = Ce^(2t) | y = C₁e^(−2t) | y = C₁t + C₂ :: Reduce the order with z = y′.
- x³y′ + 3x²y = x is: | *Exact, since (x³)′ = 3x² | Not linear | Separable only | Second order :: It is (x³y)′ = x.
