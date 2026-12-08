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
- An ODE is an equation for an unknown *function* of a single variable. Its order is the highest derivative in it.
- First-order techniques covered: separation of variables (put initial conditions straight into the limits), partial fractions (for the logistic equation), and integrating factors for y′ + P(x)y = Q(x).
- Four models are all conservation laws: bioreactor growth, logistic growth with carrying capacity, RC discharge, and lake pollution.
- Two solution families: pure exponential growth or decay (X₀e^((b−d)t), (V/R)e^(−t/RC)), and solutions that approach a steady state (X → K, y → cᵢV).
- The Q&A adds exact ODEs, order reduction and the SEDIS fake-news model (the 25/26 Project), solved for its steady state.

## Key ideas
- Separable: dy/dx = f(x)g(y), so ∫dy/g(y) = ∫f(x)dx.
- Initial condition in the limits: ∫_{X₀}^{X(t)} dX/X = ∫₀ᵗ(b − d)dt.
- Logistic equation dX/dt = rX(1 − X/K) gives X(t) = K / (1 + (K/X₀ − 1)e^(−rt)). X = K is a stable equilibrium.
- Integrating factor I = e^(∫P dx) turns the left side into d/dx(Iy), so y = (1/I)(∫IQ dx + C).
- Conservation law: d(quantity)/dt = input rate − output rate.
- A unique solution needs as many initial conditions as the order of the ODE.

## Notes
### Overview (all assessed)
The lecture covers:
- ODEs in science and engineering
- separation of variables
- initial conditions and integration limits
- integration by partial fractions
- integrating factors

### What is an ODE? (Q&A review)
- **Differential vs algebraic equations:**
  - An algebraic equation is solved for a *value*, e.g. x³ + x = 0 or ln x = 2 − 3x.
  - A differential equation is solved for a *function*, e.g. dy/dx = y or d²x/dt² = −x.
- **Ordinary** means the unknown depends on **one** independent variable, so there are no partial derivatives.
  - Examples: dC/dt = −kC, and m x″ + c x′ + kx = 0.
  - A **PDE**, such as ∂²u/∂x² + ∂²u/∂y² = 0, is covered in MMA2.
- **Order** is the highest derivative: dC/dt = −kC is first order (this week); m x″ + c x′ + kx = 0 is second order (Week 8).
- **Why they matter:** they are the foundation of engineering modelling and the source of many standard formulas, e.g.:
  - Newton's law of cooling
  - exponential decay
  - capacitor charge and discharge
  - first-order reactions
  - motion
  - population growth
  - reactor design
- **General vs unique solutions:**
  - dy/dx = 2x has the general solution y = x² + C.
  - The initial condition y(0) = 1 gives the unique solution y = x² + 1.
- **Separable form:** dy/dx = f(x)g(y), so ∫dy/g(y) = ∫f(x)dx. Examples:
  - dy/dx = x²/y² gives y³ = x³ + C, i.e. y = (x³ + y₀³)^(1/3) with y(0) = y₀.
  - dx/dt = eᵗ/(x(1+x²)) gives x²/2 + x⁴/4 = eᵗ + C, with C = x₀²/2 + x₀⁴/4 − 1.
- **Definite-integral form:** for ds/dt = v, ∫_{s₀}^{s(t)} ds = ∫₀ᵗ v dt gives s = vt + s₀. The initial condition goes into the limits.
- **Order reduction:** for y″ + 2y′ = 0, let z = y′:
  - z′ + 2z = 0 gives z = Ce^(−2t)
  - integrating again gives y = C₁ + C₂e^(−2t)
  - Two constants, so a second-order ODE needs two initial conditions.

### 1. Bioreactor: exponential growth
- **Model:** dX/dt = (b − d)X, where X is biomass, b the birth rate and d the death rate (per unit time).
  - ⚠️ The slide prints "dX/dt = b − dX", but its working uses (b − d)X, which is the intended model.
- **Separate and put the initial condition in the limits:**
  - ∫_{X₀}^{X(t)} dX/X = ∫₀ᵗ(b − d)dt
  - ln(X/X₀) = (b − d)t
  - **X(t) = X₀e^((b−d)t)**
- **Why it's unrealistic:**
  - The birth and death rates are constant: they don't depend on population size or on the organisms' age.
  - It ignores metabolic waste.
  - It only models the *average* biomass, but organisms cluster.
  - It ignores the limited size of the petri dish.

### 2. Carrying capacity: the logistic equation
- **Model:** dX/dt = rX(1 − X/K), where r = b − d is the growth constant and K the carrying capacity.
- **(a) Equilibria:** dX/dt = 0 at X = 0 (trivial) and **X = K**.
- **Sign analysis:**
  - If X < K, dX/dt > 0, so X grows toward K.
  - If X > K, dX/dt < 0, so X shrinks toward K.
  - So K is a **stable equilibrium**: the largest population the environment can sustain.
- **(b) Solve.** Separate to get ∫dX/(X(1 − X/K)) = ∫r dt.
- **Partial fractions:** 1/(X(1 − X/K)) = A/X + B/(1 − X/K).
  - Multiplying out: 1 = A(1 − X/K) + BX = A + X(B − A/K).
  - So A = 1 and B = 1/K, giving 1/X + 1/(K − X).
- **Integrate:**
  - ln(X/X₀) − ln((K − X)/(K − X₀)) = rt
  - so [X/(K−X)]·[(K−X₀)/X₀] = e^(rt)
- **Rearrange:**
  - X = (KX₀/(K−X₀))e^(rt) − X·(X₀/(K−X₀))e^(rt)
  - X(t) = KX₀e^(rt)/(K − X₀ + X₀e^(rt))
  - so **X(t) = K / (1 + (K/X₀ − 1)e^(−rt))**
- **Check:** at t = 0, X = X₀; as t → ∞, X → K. The curve is S-shaped.

### 3. RC circuit discharge
- **Model:** R di/dt + i/C = 0, with initial current i(0⁺) = V/R (the capacitor starts charged to V).
- **Separation:**
  - di/i = −dt/(RC)
  - ln(i/i₀) = −t/(RC)
  - **i(t) = (V/R)e^(−t/RC)**
- **Integrating factor:** write di/dt + i/(RC) = 0 and multiply by p(t).
  - For the left side to equal d(pi)/dt, you need dp/dt = p/(RC), so **p = e^(t/RC)**.
  - Then d/dt(e^(t/RC) i) = 0, so e^(t/RC)i = C₀ and i = C₀e^(−t/RC) = (V/R)e^(−t/RC).
  - Same answer as separation.
- **Decay:** lim(t→∞) of (V/R)e^(−t/RC) = 0.
  - di/dt = −i/(RC) also shrinks as i shrinks, so the charge carriers "move slower and slower".
  - RC is the **time constant**.

### 4. Lake pollution: mixing problem with an integrating factor
- A lake has volume V (m³), with inflow rᵢ and outflow rₒ (m³/h). The incoming pollutant concentration is cᵢ (kg/m³), and y (kg) is the mass of pollutant in the lake.
- **Mass balance:** dy/dt = input − output.
  - Input = rᵢcᵢ, in kg/h.
  - Output = rₒ × (concentration in the lake) = rₒ·y/V.
  - ⚠️ The slide writes c_L = rₒy/V. The concentration is c_L = y/V, and the *output rate* is rₒy/V.
- **Constant volume** (rᵢ = rₒ): dy/dt + (rᵢ/V)y = rᵢcᵢ.
- **Integrating factor** I = e^(rᵢt/V):
  - d/dt(y e^(rᵢt/V)) = rᵢcᵢe^(rᵢt/V)
  - y e^(rᵢt/V) = cᵢV e^(rᵢt/V) + A
  - y = cᵢV + Ae^(−rᵢt/V)
- **Initial condition** y(0) = 0 gives A = −cᵢV, so **y(t) = cᵢV(1 − e^(−rᵢt/V))**.
- In the long run, y → cᵢV: the lake ends up with the same concentration as the incoming water.

### 5. Summary: everything is a conservation law (biomass, mass, charge)
- **Exponential growth or decay** (problems 1 and 3): the prefactor is the initial condition (X₀, V/R), and the sign of the exponent decides growth or decay.
- **Approach to steady state** (problems 2 and 4): a decaying exponential vanishes as t → ∞.
  - X → K for any non-zero start.
  - y → cᵢV when the lake starts clean.
- **General model:** d(quantity)/dt = input rate − output rate.
- The RC equation seems to have no input term. That's because it was adapted from conservation of **charge**, dq/dt = i: dq/dt = V/R − q/(RC).

### Q&A: exact ODEs
- An ODE is **exact** if it can be written as d/dx[f(x)y] = g(x). Then f(x)y = ∫g dx, so y = (1/f)∫g dx.
- **Expanded form:** f y′ + f′ y = g, which is the product rule. Example:
  - x³y′ + 3x²y = x means (x³y)′ = x
  - so y = (1/x³)(x²/2 + C) = 1/(2x) + C/x³
- **Exercises:**
  - (3x²y)′ = 5e^(2x) gives y = ((5/2)e^(2x) + C)/(3x²).
  - ln x·y′ + y/x = 1 is (y ln x)′ = 1, so y = (x + C)/ln x.
  - sin 2x·y′ + 2cos 2x·y = 2e^(2x) is (y sin 2x)′ = 2e^(2x), so y = (e^(2x) + C)/sin 2x.

### Q&A: integrating factors (formula method)
- Write the ODE as **y′ + P(x)y = Q(x)**. Then I(x) = **e^(∫P dx)** and (Iy)′ = IQ, so y = (1/I)[∫IQ dx + C].
- **Example:** x³y′ + 4x²y = x isn't exact, but multiplying by x gives x⁴y′ + 4x³y = x², which is (x⁴y)′ = x². So y = 1/(3x) + C/x⁴.
- **Exercises:**
  - x²y′ + xy = 1 becomes y′ + y/x = 1/x². I = x, so (xy)′ = 1/x and **y = (ln|x| + C)/x**.
  - y′ + 2y = 2eˣ: I = e^(2x), so (ye^(2x))′ = 2e^(3x) and **y = (2/3)eˣ + Ce^(−2x)**.
  - 2x′ + x/3 = t becomes x′ + x/6 = t/2. I = e^(t/6), and integrating by parts gives **x = 3t − 18 + Ce^(−t/6)**.

### Q&A project-style question: the SEDIS fake-news model (Project 25/26)
- **Context:** over half of US adults get news from platforms like Facebook and X, and 88% of UK 16–24-year-olds get news from social media (Ofcom). Example of fake news: the AI-generated image of Pope Francis in a puffer jacket.
- **States:** susceptible s, exposed e, doubter d and infected i, normalised so s + e + d + i = 1 (the number of people is conserved).
- **Equations:**
  - s′ = μ₁e + μ₂d + μ₃i − αs
  - e′ = αs − (β₁ + β₂ + μ₁)e
  - d′ = β₁e − (γ + μ₂)d
  - i′ = β₂e + γd − μ₃i
- **Rates (per unit time):**
  - α: S→E
  - β₁: E→D
  - β₂: E→I
  - μ₁: E→S
  - μ₂: D→S
  - μ₃: I→S
  - γ: D→I
- It works like the Week 1 lakes: a network of reservoirs with flows between them.
- **Steady state:** set all derivatives to 0 and write everything in terms of e:
  - s = ((β₁ + β₂ + μ₁)/α)e
  - d = (β₁/(γ + μ₂))e
  - i = ((γβ₁/(γ + μ₂) + β₂)/μ₃)e
  - Check: these also satisfy the s′ = 0 equation.
- **Conservation** fixes e = 1 / [ (μ₁+β₁+β₂)/α + 1 + β₁/(γ+μ₂) + (γβ₁/(γ+μ₂) + β₂)/μ₃ ].
- **Interpretation:** a non-trivial steady state depends only on the rates. In a closed network with constant rates, fake news **keeps circulating and never dies out**.
- Next: reading week, then Week 6, Matrices (determinant, inverse, linear systems, eigenvalues).

## Flashcards
- ODE :: An equation whose unknown is a function of one independent variable, involving its derivatives.
- Order of an ODE :: The highest derivative that appears in it.
- Separable ODE :: dy/dx = f(x)g(y), solved by ∫dy/g(y) = ∫f(x)dx.
- Bioreactor solution :: X(t) = X₀e^((b−d)t).
- Logistic equation :: dX/dt = rX(1 − X/K); X(t) = K/(1 + (K/X₀ − 1)e^(−rt)).
- Carrying capacity K :: The stable equilibrium of the logistic model: X rises to K if below it and falls to K if above.
- Partial fractions for 1/(X(1−X/K)) :: 1/X + 1/(K − X).
- RC discharge current :: i(t) = (V/R)e^(−t/RC); RC is the time constant.
- Integrating factor :: For y′ + Py = Q, I = e^(∫P dx), and (Iy)′ = IQ.
- Lake pollutant mass :: y(t) = cᵢV(1 − e^(−rᵢt/V)), tending to cᵢV.
- Conservation law ODE :: d(quantity)/dt = input rate − output rate.
- Exact ODE :: f y′ + f′ y = g, i.e. (f y)′ = g.
- Initial conditions needed :: As many as the order of the ODE.
- Order reduction :: For an ODE in y″ and y′ only, put z = y′ to get a first-order ODE.
- SEDIS steady state :: All states are proportional to e, which is fixed by s + e + d + i = 1; fake news never vanishes.

## Questions
- Solve dX/dt = rX(1 − X/K) with X(0) = X₀ and explain the long-term behaviour. :: Separate, and use partial fractions 1/X + 1/(K−X): ln[X(K−X₀)/(X₀(K−X))] = rt, so X = K/(1 + (K/X₀ − 1)e^(−rt)). As t → ∞, e^(−rt) → 0 and X → K. K is stable because dX/dt > 0 below K and < 0 above it.
- Solve the RC discharge equation by integrating factor and by separation. :: Separation: di/i = −dt/RC, so i = i₀e^(−t/RC) = (V/R)e^(−t/RC). Integrating factor: p = e^(t/RC) makes (pi)′ = 0, so pi = C₀ and i = C₀e^(−t/RC), with C₀ = V/R. Both agree.
- Set up and solve the lake pollution model for constant volume with y(0) = 0. :: dy/dt = rᵢcᵢ − rᵢy/V. With I = e^(rᵢt/V): y = cᵢV + Ae^(−rᵢt/V). y(0) = 0 gives A = −cᵢV, so y = cᵢV(1 − e^(−rᵢt/V)).
- Solve y′ + 2y = 2eˣ. :: I = e^(2x), so (ye^(2x))′ = 2e^(3x) and ye^(2x) = (2/3)e^(3x) + C. So y = (2/3)eˣ + Ce^(−2x).
- List three reasons the simple bioreactor model dX/dt = (b−d)X is unrealistic. :: Rates are constant regardless of population size and age; it ignores metabolic waste and the limited space and nutrients in the dish; it models only average biomass, while organisms cluster. So the growth is unbounded, which is impossible.

## Quiz
- What are the equilibria of dX/dt = rX(1 − X/K)? | *X = 0 and X = K | X = K only | X = r and X = K | None :: Set rX(1 − X/K) = 0.
- What is the integrating factor for y′ + (rᵢ/V)y = rᵢcᵢ? | *e^(rᵢt/V) | e^(−rᵢt/V) | rᵢ/V | e^(rᵢcᵢt) :: I = e^(∫P dt) with P = rᵢ/V.
- The current in a discharging RC circuit is: | *(V/R)e^(−t/RC) | (V/R)(1 − e^(−t/RC)) | VRe^(−t/C) | V/R :: It decays from V/R with time constant RC.
- What is the order of m x″ + c x′ + kx = 0? | *Second | First | Third | Zero :: The highest derivative is x″.
- As t → ∞, how much pollutant is in the lake (starting clean)? | *cᵢV | 0 | rᵢcᵢ | Infinite :: The exponential term vanishes.
- What is the partial-fraction form of 1/(X(1 − X/K))? | *1/X + 1/(K − X) | 1/X − 1/(K − X) | K/X | 1/(K − X) :: A = 1, B = 1/K.
- How many initial conditions does a second-order ODE need for a unique solution? | *Two | One | Three | None :: As many as its order.
- What is the general solution of y″ + 2y′ = 0? | *y = C₁ + C₂e^(−2t) | y = Ce^(2t) | y = C₁e^(−2t) | y = C₁t + C₂ :: Reduce the order with z = y′.
