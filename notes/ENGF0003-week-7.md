---
id: ENGF0003-week-7
course: ENGF0003
week: Week 7
title: Complex numbers: impedance, matrix form, oscillators, complex derivatives (Cauchy–Riemann) and potential flow
lecturer: Dr Mat de Andrade
sources: Week 7 - Complex Numbers.pptx
related: S_ENGF0003_QA_Week7.pptx; Formula_Sheet_2526.pdf
---
## Summary
- The lecture says all of today's content is assessed. Complex numbers are an engineering tool here, not pure maths. Five applications: (1) Complex impedance of an LCR circuit: its modulus and exponential form. (2) The matrix representation z = x + iy ↔ Z = [[x, −y], [y, x]]: complex add/multiply/divide become matrix add/multiply/inverse, and |z| = 1 gives a rotation matrix. (3) Harmonic oscillators: the pendulum θ'' + (g/l)θ = 0 has m = ±i√(g/l), so complex exponentials are oscillations. (4) Complex derivatives: f(z) = u + iv is differentiable only if the Cauchy–Riemann equations u_x = v_y and u_y = −v_x hold. Then f'(z) = u_x + iv_x. Worked example: ln z has derivative 1/z. (5) Potential flow: Φ(z) = −z² models a fire-hose jet hitting a wall. Velocity v = (u_x, u_y) = (−2x, 2y).
- The Q&A adds: Cartesian, exponential and general exponential forms; sin z via exponentials, π^i and i^i; functions as mappings w = u + jv, with u the potential and v the stream; CR-based derivatives (sin z → cos z); and the 25/26 exam question on mappings and Cauchy–Riemann.

## Key ideas
- z = x + iy (or j in electrical engineering). Re z = x, Im z = y. Conjugate z* = x − iy. Modulus |z| = √(x² + y²). Argument θ = tan⁻¹(y/x), taken in (−π, π].
- Euler: e^{iθ} = cos θ + i sin θ, so z = |z|e^{iθ}. Multiplying multiplies the moduli and adds the arguments; dividing divides and subtracts.
- Matrix form Z = [[x, −y], [y, x]]: det Z = |z|²; Zᵀ ↔ z*; Z⁻¹ ↔ 1/z; 1 ↔ I and j ↔ [[0, −1], [1, 0]], a 90° rotation.
- Multiplying by e^{iθ} rotates by θ. That is exactly the rotation matrix from Week 6.
- e^{(a+ib)t} = e^{at}(cos bt + i sin bt): the real part a sets growth or decay, and the imaginary part b sets the oscillation (angular frequency).
- Complex differentiability is much stronger than real differentiability. The limit must be the same from every direction in the plane, which forces the Cauchy–Riemann equations.
- In potential flow, the real part of the complex potential is the velocity potential. Its gradient is the velocity. Lines of constant v are streamlines.

## Notes
> **Before you start: what this lecture builds on**
> - 🔵 A-level Further Maths (Core Pure 1 and 2): complex numbers, Argand diagrams, modulus–argument form, de Moivre, e^{iθ} = cos θ + i sin θ, complex roots of quadratics. Most of the "number" side is revision, so the new part is what you **do** with it.
> - 🟢 A-level Maths: chain rule, quotient rule, derivative of tan⁻¹ (on the formula sheet: d/dx tan⁻¹x = 1/(1 + x²)), logs, trig identities.
> - 🔵 Further Maths: hyperbolic functions (cosh y = (e^y + e^{−y})/2, sinh y = (e^y − e^{−y})/2); matrices as transformations.
> - 🔁 Week 3 (partial derivatives and gradients): u_x means ∂u/∂x. Gradient vectors return here as velocity fields.
> - 🔁 Week 6 (matrices): the rotation matrix R(θ), det, inverse.
> - 🟠 New at university: complex **impedance**; the **matrix representation** of ℂ; using e^{mt} with complex m for oscillators (completed in Week 8); **complex functions as mappings** w = u + iv; **Cauchy–Riemann equations** and analytic functions; **complex potential** in fluid flow.

> **Notation used in this module (copy it in exams)**
> - The lecture uses **i** for √−1 in the maths sections and **j** in the circuit (impedance) section. The Q&A uses **j** throughout and says "in some conventions the imaginary unit is represented as i". Both are accepted. Electrical engineers use j because i is current.
> - Partial derivatives are subscripts: u_x = ∂u/∂x, v_y = ∂v/∂y.
> - Mapping: f(z) → ω (or w) = u(x, y) + j v(x, y).
> - Argument θ ∈ (−π, π] (principal branch), as the exam question states.

### The big picture
Anything that **oscillates** (AC circuits, vibrating floors, swaying towers, sound in an auditorium, waves) is easiest to analyse with complex exponentials. e^{iωt} packs an amplitude and a phase into one number, and differentiating it is just multiplying by iω. Complex **functions** also describe 2-D fields: steady flow of air around a building, water through a channel, heat flow. One analytic function gives both the potential lines and the streamlines at once. That is why this sits in a mathematical modelling module for engineers and architects.

---

### 0. Toolkit recap (Q&A slides 4–11)

**Cartesian form:** z = x + jy. On the Argand diagram, x is the horizontal coordinate and y the vertical one. Real numbers are the subset with y = 0. Complex numbers add and scale like 2-D vectors.

**Q&A exercise (slide 5), with derivations.** Let z = x + jy and z* = x − jy.
1. z + z* = (x + jy) + (x − jy) = **2x**. This is why Re z = (z + z*)/2.
2. z − z* = **j2y**. So Im z = (z − z*)/(2j).
3. zz* = (x + jy)(x − jy) = x² − j²y² = x² + y² = **|z|²**. It is real and never negative.
4. 1/z = z*/(zz*) = **z*/|z|²**. This is the "multiply top and bottom by the conjugate" trick, written compactly.
5. z₁/z₂ = z₁z₂*/(z₂z₂*) = **z₁z₂*/|z₂|²**.

*Numerical check:* z = 3 + 4j gives z + z* = 6, z − z* = 8j, zz* = 25 = 5², and 1/z = (3 − 4j)/25 = 0.12 − 0.16j.

**Exponential (polar) form (slide 8):** z = |z|e^{jθ} = |z|(cos θ + j sin θ).
- **Why is z* = |z|e^{−jθ}?** Conjugation reflects z in the real axis. The modulus stays the same and the angle changes sign. Algebraically, cos(−θ) = cos θ and sin(−θ) = −sin θ, so |z|e^{−jθ} = |z|(cos θ − j sin θ) = x − jy.
- Products: z₁z₂ = |z₁||z₂|e^{j(θ₁+θ₂)}. Quotients: z₁/z₂ = (|z₁|/|z₂|)e^{j(θ₁−θ₂)}. This is why polar form makes multiplying easy: it is just the index laws.

> ⚠️ **Misconception: θ = tan⁻¹(y/x) "always"**
> A calculator's tan⁻¹ returns angles in (−π/2, π/2) only. For z = −1 − j, tan⁻¹(1) = π/4, but the true argument is −3π/4. Always sketch the Argand diagram and add or subtract π when x < 0. (MATLAB's `angle(z)` and `atan2(y, x)` do this for you.)

**General exponential (slide 9).** For z = x + jy:
e^{jz} = e^{j(x + jy)} = e^{jx + j²y} = e^{−y}e^{jx} = e^{−y}(cos x + j sin x).
So e^{jz} is a complex number with modulus e^{−y} and argument x (mod 2π). Because e^{j2π} = 1, e^{j(z + 2π)} = e^{jz}: adding 2π makes "a full loop".

**Exercise (slide 10): sin z, π^i, i^i**
- **sin z with exponentials.** Write e^{jz} = cos z + j sin z and e^{−jz} = cos z − j sin z. Subtract and divide by 2j:
  **sin z = (e^{jz} − e^{−jz})/(2j)**. Adding instead gives **cos z = (e^{jz} + e^{−jz})/2**.
- **π^i.** Any a^b with a > 0 is defined as e^{b ln a}. So π^i = e^{i ln π} = cos(ln π) + i sin(ln π). ln π ≈ 1.1447, so **π^i ≈ 0.4132 + 0.9106i**. Its modulus is exactly 1: π^i lies on the unit circle at angle ln π rad.
- **i^i.** Write i in polar form: i = e^{iπ/2} (modulus 1, argument π/2). Then i^i = (e^{iπ/2})^i = e^{i²π/2} = **e^{−π/2} ≈ 0.2079**, which is a real number. (Other branches, i = e^{i(π/2 + 2πk)}, give e^{−π/2 − 2πk}. The principal branch, θ ∈ (−π, π], gives 0.2079.)

---

### 1. Complex impedance (lecture slides 4–6)
**Setup:** an inductor L, capacitor C and resistor R in series, driven at angular frequency ω (rad/s). The circuit's complex impedance is

  Z(ω) = R + ωLj − j/(ωC).

> **Why complex?** In AC, voltage and current are sinusoids at the same frequency but **out of phase**. A resistor keeps them in phase (real impedance R). An inductor makes voltage lead current by 90° (+jωL). A capacitor makes it lag by 90° (−j/(ωC), because 1/j = −j). One complex number carries both "how big" (modulus) and "how out of phase" (argument). The same idea applies to mechanical damped oscillators in Week 8.

**(a) Modulus.** Collect real and imaginary parts: Z(ω) = R + j(ωL − 1/(ωC)). So
  **|Z(ω)| = [R² + (ωL − 1/(ωC))²]^{1/2}**.
This "impedance" is the ratio of voltage amplitude to current amplitude.

**(b) Exponential form.** Z(ω) = |Z(ω)|e^{jθ} with
  **θ = tan⁻¹[(ωL − 1/(ωC))/R]**.
Here R > 0, so Z is always in the right half-plane, and the plain tan⁻¹ gives the correct quadrant.

*Physical meaning:* at ω₀ = 1/√(LC) the inductive and capacitive parts cancel. Then |Z| = R is at its minimum, θ = 0, and the current is largest. This is **resonance**, the same idea as forcing a structure at its natural frequency in Week 8.
*Worked numbers (my example, not from the slides):* R = 10 Ω, L = 0.1 H, C = 100 µF, ω = 100 rad/s. ωL = 10 and 1/(ωC) = 100, so Z = 10 − 90j, |Z| ≈ 90.6 Ω and θ ≈ −83.7° (capacitive). Resonance is at ω₀ = 1/√(10⁻⁵) ≈ 316 rad/s.

---

### 2. Matrix representation (lecture slides 7–11; Q&A slides 6–7)
**The map:** z = x + iy ↔ Z = [[x, −y], [y, x]]. In words: Re z down the diagonal, −Im z top right, Im z bottom left.

**Why does this work?** Multiplying by z = x + iy sends a point (a, b) = a + ib to (xa − yb) + i(ya + xb). That is a linear map of (a, b), and its matrix is exactly [[x, −y], [y, x]]. The matrix **is** "multiply by z", seen as a transformation of the plane (🔵 Further Maths: matrices as linear transformations).

**2.a Addition.** z₁ + z₂ = (x₁ + x₂) + i(y₁ + y₂). Z₁ + Z₂ = [[x₁ + x₂, −(y₁ + y₂)], [y₁ + y₂, x₁ + x₂]]. That is the same pattern, so z₁ + z₂ ↔ Z₁ + Z₂ ✓.

**2.b Multiplication.**
- Complex: z₁z₂ = (x₁x₂ − y₁y₂) + i(x₁y₂ + x₂y₁).
- Matrix: Z₁Z₂ = [[x₁x₂ − y₁y₂, −(x₁y₂ + x₂y₁)], [x₁y₂ + x₂y₁, x₁x₂ − y₁y₂]]. The same pattern ✓.
- Bonus: Z₁Z₂ = Z₂Z₁, because complex multiplication commutes. Most matrices don't commute, but these do.

**2.c Division.** z₁/z₂ = [(x₁x₂ + y₁y₂) + i(x₂y₁ − x₁y₂)]/(x₂² + y₂²).
Pre-multiply by Z₂⁻¹ = (1/det Z₂)[[x₂, y₂], [−y₂, x₂]] with det Z₂ = x₂² + y₂²:
  Z₂⁻¹Z₁ = 1/(x₂² + y₂²) · [[x₁x₂ + y₁y₂, −(x₂y₁ − x₁y₂)], [x₂y₁ − x₁y₂, x₁x₂ + y₁y₂]] ✓ (checked symbolically).

**Q&A: what the matrix operations mean (slides 6–7)**
| Matrix operation | Result | Complex meaning |
|---|---|---|
| det Z | x² + y² | the modulus squared, also the area scale factor of "multiply by z" |
| Zᵀ | [[x, y], [−y, x]] | z*, the conjugate |
| Z⁻¹ | Zᵀ/(x² + y²) | z*/(x² + y²) = 1/z |
| 1 | I = [[1, 0], [0, 1]] | the identity: multiplying by 1 changes nothing |
| j | J = [[0, −1], [1, 0]] | a 90° anticlockwise rotation |

So every complex number is **Re(z)·I + Im(z)·J**. Check: J² = [[−1, 0], [0, −1]] = −I. "j² = −1" just means "two quarter-turns make a half-turn".

**2.d Rotation matrix.** If |z| = 1, then z = cos θ + i sin θ, so Z = [[cos θ, −sin θ], [sin θ, cos θ]]. This is **R(θ) from Week 6** 🔁. Multiplying by e^{iθ} is rotating by θ. Multiplying by a general z = |z|e^{iθ} is rotating by θ and scaling by |z|.

---

### 3. Harmonic oscillators (lecture slides 12–15)
**Model:** a simple pendulum of length l, gravity g and angle θ from the vertical. For small angles (sin θ ≈ θ):
  d²θ/dt² + (g/l)θ = 0.

**(a) Try θ(t) = Ae^{mt}.** Then θ' = mAe^{mt} and θ'' = m²Ae^{mt}. Substitute:
  m²Ae^{mt} + (g/l)Ae^{mt} = 0, so Ae^{mt}(m² + g/l) = 0.
e^{mt} is never 0, and we want A ≠ 0 (A = 0 is the trivial solution: the pendulum hangs still). So m² + g/l = 0, giving m² = −g/l and **m = ±i√(g/l)**.

> **Why e^{mt}?** Differentiating e^{mt} only multiplies it by m. A linear ODE with constant coefficients therefore becomes an **algebraic** equation in m, the characteristic equation. This is the key idea of Week 8.

**(b) Interpretation.** θ(t) = Ae^{±i√(g/l) t} = A(cos(√(g/l) t) ± i sin(√(g/l) t)). By Euler, the solution goes round the unit circle: it **oscillates**. **|m| = √(g/l) is the angular frequency**, in rad/s. Period T = 2π/|m| = 2π√(l/g). For l = 1 m and g = 9.81 m/s², ω ≈ 3.13 rad/s and T ≈ 2.01 s.
- Real-world angles are real numbers. Next week shows how to combine the ± solutions into a real answer: θ = K₁cos ωt + K₂sin ωt.
- The slide's summary: "the modulus of the complex number is the amplitude of the wave". With Ae^{iωt}, |A| is the amplitude.

> ⚠️ **Two small slide issues (lecture slide 15)**
> 1. The cosine is printed as cos(√(g/l)) with no t. It should be **cos(√(g/l)·t)**, matching the sine.
> 2. "The argument is the frequency of the wave" is loose wording. The argument of Ae^{iωt} is the **phase angle** ωt + arg A. It **grows at the rate ω**, so the *rate of change* of the argument is the angular frequency. In an exam, say "the argument gives the phase, and its rate of change is the angular frequency".

---

### 4. Complex functions as mappings (Q&A slides 12–14)
- A complex function takes z and returns another complex number. **Real-valued** examples: f(z) = |z| and f(z) = z + z* (= 2x). **Complex-valued** examples: z, z², 1/z.
- **Mapping:** substitute z = x + jy and split the result into real and imaginary parts, w = u(x, y) + j v(x, y). Each point (x, y) in the z-plane is sent to the point (u, v) in the w-plane.
- *Example:* e^z = e^{x + jy} = e^x e^{jy} = e^x cos y + j e^x sin y. So u = e^x cos y and v = e^x sin y.
- The course calls **u the potential** and **v the stream** of w. (Q&A slide 14 shows streamlines and isopotential lines crossing at right angles in channels, at corners, around a cylinder and around a plate.)

**Recipe for mapping exam questions**
1. Substitute z = x + iy everywhere.
2. Evaluate any modulus: |a + ib| = √(a² + b²) is **real**. It just divides through.
3. Clear complex denominators by multiplying by the conjugate.
4. Expand exponentials with e^{a+ib} = e^a(cos b + i sin b).
5. Group the result as (real) + i(real).

**Q&A worked example: sin z → u and v (slide 22).**
e^{jz} = e^{−y}(cos x + j sin x), e^{−jz} = e^{y}(cos x − j sin x), and 1/(2j) = −j/2. Then
ω = −(j/2)[cos x(e^{−y} − e^{y}) + j sin x(e^{−y} + e^{y})] = sin x·(e^{y} + e^{−y})/2 + j cos x·(e^{y} − e^{−y})/2, so
**sin z = sin x cosh y + j cos x sinh y**.
On the real axis (y = 0): cosh 0 = 1 and sinh 0 = 0, so you get back sin x ✓.

---

### 5. Complex derivatives and the Cauchy–Riemann equations (lecture slides 16–22; Q&A slides 20–23)
**Idea:** f'(z) = lim_{Δz→0} [f(z + Δz) − f(z)]/Δz. In 1-D, Δx can only approach 0 from the left or the right. In the complex plane, Δz can approach 0 from **any direction**, and the limit must be the same for every direction.
- **Along the real direction** (Δz = Δx): f' = u_x + i v_x.
- **Along the imaginary direction** (Δz = iΔy): f' = (u_y + i v_y)/i = v_y − i u_y.
- Setting these equal (real parts, then imaginary parts) gives the **Cauchy–Riemann (CR) equations**:
  **u_x = v_y and u_y = −v_x**.
- If CR holds (and the partials are continuous), f is differentiable (**analytic**), and
  **f'(z) = u_x + i v_x** (= v_y − i u_y).

> ⚠️ **Slide typo (Q&A slide 22):** it writes df/dz = u_x + jv_x = v_y − ju_**x**. The last term should be **−j u_y**. Use the CR equations to check: v_x = −u_y, so u_x + jv_x = v_y − ju_y.

**Quick example (Q&A slide 21): f(z) = z².** u = x² − y² and v = 2xy. u_x = 2x = v_y ✓. u_y = −2y = −v_x ✓. f' = u_x + iv_x = 2x + 2iy = 2z ✓.
**Counter-example:** f(z) = z* = x − iy. u_x = 1 but v_y = −1, so it is **not** differentiable anywhere, even though it looks simple. Anything involving z* or |z| is usually not analytic.

**Worked example from the lecture: f(z) = ln z, so f'(z) = 1/z (slides 16–22)**
1. **Mapping.** z = √(x² + y²)·e^{i tan⁻¹(y/x)}, so ln z = ln√(x² + y²) + i tan⁻¹(y/x).
   u(x, y) = ln√(x² + y²) = ½ln(x² + y²) and v(x, y) = tan⁻¹(y/x).
2. **u partials (chain rule):** u_x = ½ · 2x/(x² + y²) = x/(x² + y²). u_y = y/(x² + y²).
3. **v_x (chain rule with s = y/x, y held constant):** ds/dx = −y/x². Then v_x = −(y/x²) · 1/(1 + y²/x²) = **−y/(x² + y²)**.
4. **v_y:** v_y = (1/x) · 1/(1 + (y/x)²) = x/(x² + y²).
5. **Check CR:** u_x = x/(x² + y²) = v_y ✓. u_y = y/(x² + y²) = −v_x ✓. So ln z is differentiable (for z ≠ 0).
6. **Assemble:** f'(z) = u_x + iv_x = (x − iy)/(x² + y²) = z*/(zz*) = **1/z** ✓.
*Numerical sanity check:* ln(1 + i) = ln√2 + iπ/4 ≈ 0.3466 + 0.7854i, which matches u and v above.

**Q&A example: d/dz sin z = cos z via CR (slide 23).** u = sin x cosh y and v = cos x sinh y.
u_x = cos x cosh y and v_y = cos x cosh y ✓. u_y = sin x sinh y and v_x = −sin x sinh y, so u_y = −v_x ✓.
f'(z) = cos x cosh y − j sin x sinh y. That equals cos z, which you can check by mapping cos z = (e^{jz} + e^{−jz})/2 the same way.

> ⚠️ **Slide error (Q&A slide 20):** the list of "standard derivatives" says d/dz cos z = sin z. It should be **d/dz cos z = −sin z**, exactly as for real functions. (From the exponentials: d/dz[(e^{jz} + e^{−jz})/2] = (je^{jz} − je^{−jz})/2 = −sin z.) The other entries are right: d/dz zⁿ = nzⁿ⁻¹, d/dz sin z = cos z, d/dz ln z = 1/z.

---

### 6. Potential flow (lecture slides 23–27)
**Problem:** a fire-hose jet travels along the x-axis and hits a wall along the y-axis. For x ≥ 0 the flow is modelled by the complex potential **Φ(z) = −z²**.

**(a) Real and imaginary parts.** With z = x + iy:
Φ = −(x + iy)² = −(x² + i²y² + 2ixy) = −(x² − y² + 2ixy) = (y² − x²) − i2xy.
So **u(x, y) = y² − x²** and **v(x, y) = −2xy**.

**(b) Velocity field v(x, y) = (u_x, u_y).** u_x = −2x and u_y = 2y, so **v = (−2x, 2y)**.
*Physical reading:*
- At a point on the jet axis (y = 0, x > 0) the velocity is (−2x, 0): water moves toward the wall and slows down as x → 0.
- At the origin the velocity is zero. This is a **stagnation point**, where the jet hits the wall.
- Near the wall (x → 0) the velocity is (0, 2y): water is deflected up (and down, for y < 0) along the wall, faster the further it gets from the impact point.
- The streamlines v = −2xy = constant are hyperbolas xy = constant. That is "flow into a right-angle corner" (Q&A slide 14).
- The MATLAB quiver plot on slide 26 shows exactly this.

> **Why the gradient?** u is a velocity **potential**: the velocity is ∇u, so fluid flows across lines of constant u. This works because the flow is assumed **ideal**: incompressible, inviscid and irrotational. Under those assumptions, the real and imaginary parts of any analytic function satisfy Laplace's equation (u_xx + u_yy = 0, which follows from CR). So the analytic function automatically gives a physically valid flow. Real water has viscosity and turbulence, so this is a model, not reality.

**Other velocity fields (slide 27; derive them yourself):**
| f(z) | u (potential) | velocity (u_x, u_y) | Flow |
|---|---|---|---|
| z | x | (1, 0) | uniform flow in +x |
| iz | −y | (0, −1) | uniform flow along the y-axis |
| ln z | ln√(x² + y²) | (x, y)/(x² + y²) | **source** at the origin (radial outward, speed ∝ 1/r) |
| ln(1/z) = −ln z | −ln√(x² + y²) | −(x, y)/(x² + y²) | **sink** at the origin |

> ⚠️ **Check against the slides:** slide 27 labels f(z) = iz as "constant flow in +y". With the course's definition v = (u_x, u_y), u = Re(iz) = −y gives velocity (0, −1), which is flow in **−y**. Using the stream function instead gives +y. The plot looks like vertical lines either way. If an exam asks, state which definition you use and compute it.

---

### 7. 25/26 exam question on complex numbers (Q&A slides 15–19, 26), with the official solutions
"Consider z = x + iy, with x and y real and i = √−1. If needed, use the principal branch θ ∈ (−π, π]."

**(a) [8 marks] Write as mappings w = u(x, y) + iv(x, y):**

**i. f₁(z) = −3/(z|z − 3i|)**
1. |z − 3i| = |x + i(y − 3)| = √(x² + (y − 3)²). This is **real**.
2. w₁ = −3/[(x + iy)√(x² + (y − 3)²)].
3. Multiply by the conjugate: w₁ = −3(x − iy)/[(x² + y²)√(x² + (y − 3)²)].
4. **u₁ = −3x/[(x² + y²)√(x² + (y − 3)²)]** and **v₁ = +3y/[(x² + y²)√(x² + (y − 3)²)]**.

**ii. f₂(z) = e^{2z}/|z² − 2|**
1. Numerator: e^{2(x + iy)} = e^{2x}(cos 2y + i sin 2y).
2. z² − 2 = (x² − y² − 2) + 2xyi, so |z² − 2| = √((x² − y² − 2)² + (2xy)²). This is real.
3. **u₂ = e^{2x}cos 2y/√((x² − y² − 2)² + (2xy)²)** and **v₂ = e^{2x}sin 2y/√((x² − y² − 2)² + (2xy)²)**.

**(b) [12 marks] f₃(z) = ln(1/(z − 2 + i)),** given mapping w₃ = −½ln[(x − 2)² + (y + 1)²] − i tan⁻¹((y + 1)/(x − 2)). Hint: ∂/∂x tan⁻¹(y/x) = −y/(x² + y²) and ∂/∂y tan⁻¹(y/x) = x/(x² + y²).
The official solution slide was worked live. My solution, checked symbolically:
- Let X = x − 2 and Y = y + 1. Then u = −½ln(X² + Y²) and v = −tan⁻¹(Y/X). Since ∂X/∂x = ∂Y/∂y = 1, the hint applies directly with X and Y in place of x and y.
- **i. [8] CR:**
  - u_x = −X/(X² + Y²) and u_y = −Y/(X² + Y²).
  - v_x = −(−Y/(X² + Y²)) = Y/(X² + Y²) and v_y = −X/(X² + Y²).
  - So u_x = v_y ✓ and u_y = −Y/(X² + Y²) = −v_x ✓.
- **ii. [4] Derivative:** f₃' = u_x + iv_x = (−X + iY)/(X² + Y²) = −(X − iY)/(X² + Y²) = −1/(X + iY).
  So **f₃'(z) = −1/(z − 2 + i)**.
  Check: ln(1/(z − 2 + i)) = −ln(z − 2 + i), so its derivative is −1/(z − 2 + i) ✓.

> **Exam technique**
> - Write the CR equations out before using them.
> - Show every partial derivative, with the chain rule step for tan⁻¹.
> - Finish by turning u_x + iv_x back into z. Use (X − iY)/(X² + Y²) = 1/(X + iY), the same trick as the ln z example.
> - Marks are for the method lines, not just the answer.

---

### 8. Connections
- **Week 6 → Week 7:** rotation matrices are multiplication by e^{iθ}. det Z = |z|² is the area scale factor.
- **Week 7 → Week 8:** complex roots m = φ ± jω give e^{φt}(K₁cos ωt + K₂sin ωt): damped vibration of floors, footbridges and towers.
- **Architecture and building physics:** potential flow gives a first estimate of wind around buildings (stagnation on the windward face, speed-up at corners). Wind tunnels and CFD refine it. Complex exponentials also model sound waves and room acoustics.
- **Computation (MATLAB):** `z = 3+4i; abs(z), angle(z), conj(z), real(z), imag(z), exp(1i*pi)`. For a velocity field:
  ```matlab
  [x,y] = meshgrid(0:0.1:1, 0:0.1:1);  % grid of points in the first quadrant
  u_x = -2*x;  u_y = 2*y;              % gradient of u = y^2 - x^2
  quiver(x, y, u_x, u_y)               % draw an arrow (u_x,u_y) at each (x,y)
  axis equal; xlabel('x'); ylabel('y')
  ```
  Line by line:
  1. `meshgrid` builds matrices of x and y coordinates.
  2. The second line computes the velocity components at every grid point. They are element-wise, so no loop is needed.
  3. `quiver` draws the arrows, reproducing slide 26.
  4. `axis equal` keeps the angles true.

## Flashcards
- Modulus and argument of z = x + jy :: |z| = √(x² + y²); θ = tan⁻¹(y/x), adjusted for quadrant, θ ∈ (−π, π].
- z + z*, z − z*, zz* :: 2x; j2y; |z|² = x² + y².
- 1/z in terms of the conjugate :: 1/z = z*/|z|².
- Euler's formula :: e^{jθ} = cos θ + j sin θ; z = |z|e^{jθ}.
- Conjugate in exponential form :: z* = |z|e^{−jθ}: a reflection in the real axis negates the angle.
- Product and quotient in polar form :: Multiply/divide the moduli; add/subtract the arguments.
- e^{jz} for z = x + jy :: e^{−y}(cos x + j sin x): modulus e^{−y}, argument x.
- sin z and cos z as exponentials :: sin z = (e^{jz} − e^{−jz})/(2j); cos z = (e^{jz} + e^{−jz})/2.
- π^i :: e^{i ln π} = cos(ln π) + i sin(ln π) ≈ 0.4132 + 0.9106i (modulus 1).
- i^i :: (e^{iπ/2})^i = e^{−π/2} ≈ 0.2079, a real number (principal branch).
- LCR impedance Z(ω) :: R + j(ωL − 1/(ωC)).
- |Z(ω)| and phase θ :: [R² + (ωL − 1/(ωC))²]^{1/2}; θ = tan⁻¹[(ωL − 1/(ωC))/R].
- Electrical resonance :: ω₀ = 1/√(LC): reactances cancel, |Z| = R is a minimum, θ = 0.
- Matrix form of z = x + iy :: Z = [[x, −y], [y, x]].
- det Z, Zᵀ, Z⁻¹ :: |z|²; ↔ z*; Zᵀ/|z|² ↔ 1/z.
- Matrix form of 1 and j :: I and J = [[0, −1], [1, 0]] (a 90° rotation); J² = −I.
- Matrix form when |z| = 1 :: The rotation matrix [[cos θ, −sin θ], [sin θ, cos θ]].
- Pendulum ODE and roots :: θ'' + (g/l)θ = 0; try Ae^{mt}: m = ±i√(g/l).
- Meaning of imaginary m :: Pure oscillation with angular frequency |m| = √(g/l); period 2π√(l/g).
- Why reject A = 0 :: It is the trivial solution (the pendulum at rest); we want non-trivial motion, so m² + g/l = 0.
- Mapping of f(z) :: Substitute z = x + iy and write w = u(x, y) + iv(x, y); u = potential, v = stream.
- e^z as a mapping :: u = e^x cos y, v = e^x sin y.
- sin z as a mapping :: sin x cosh y + j cos x sinh y.
- Cauchy–Riemann equations :: u_x = v_y and u_y = −v_x.
- Derivative once CR holds :: f'(z) = u_x + iv_x = v_y − iu_y.
- Why CR exists :: The limit defining f'(z) must be the same whether Δz → 0 along the real or the imaginary direction.
- ln z mapping :: u = ln√(x² + y²), v = tan⁻¹(y/x); f' = (x − iy)/(x² + y²) = 1/z.
- d/dx tan⁻¹(y/x) and d/dy tan⁻¹(y/x) :: −y/(x² + y²) and x/(x² + y²).
- d/dz cos z :: −sin z (Q&A slide 20 wrongly prints +sin z).
- Is z* analytic? :: No: u_x = 1 but v_y = −1, so CR fails everywhere.
- Fire-hose potential Φ = −z² :: u = y² − x², v = −2xy; velocity (u_x, u_y) = (−2x, 2y); stagnation point at the origin.
- Potential flow assumptions :: Ideal fluid: incompressible, inviscid, irrotational, steady and 2-D.
- Velocity fields of z, ln z, ln(1/z) :: Uniform +x flow; a source at the origin; a sink at the origin.
- |z − 3i| for z = x + iy :: √(x² + (y − 3)²), a real number.
- Derivative of ln(1/(z − 2 + i)) :: −1/(z − 2 + i).

## Questions
- Show that the matrix map z ↔ [[x, −y], [y, x]] respects multiplication, and explain geometrically why. :: Z₁Z₂ = [[x₁x₂ − y₁y₂, −(x₁y₂ + x₂y₁)], [x₁y₂ + x₂y₁, x₁x₂ − y₁y₂]], which is the matrix of z₁z₂ = (x₁x₂ − y₁y₂) + i(x₁y₂ + x₂y₁). Geometrically, multiplying by z = x + iy maps (a, b) to (xa − yb, ya + xb). That is a linear map with exactly the matrix Z: "multiply by z" is "rotate by arg z and scale by |z|".
- Find |Z(ω)| and arg Z(ω) for the series LCR circuit, and evaluate them for R = 10 Ω, L = 0.1 H, C = 100 µF and ω = 100 rad/s. :: Z = R + j(ωL − 1/(ωC)); |Z| = √(R² + (ωL − 1/(ωC))²); θ = tan⁻¹((ωL − 1/(ωC))/R). The numbers give Z = 10 − 90j, so |Z| ≈ 90.6 Ω and θ ≈ −83.7° (capacitive). Resonance is at ω₀ = 316 rad/s.
- Solve θ'' + (g/l)θ = 0 by trying θ = Ae^{mt}, and interpret m. :: m² + g/l = 0, so m = ±i√(g/l). By Euler, e^{±iωt} = cos ωt ± i sin ωt with ω = √(g/l): oscillation with angular frequency ω and period 2π√(l/g) (≈ 2.01 s for l = 1 m).
- Use Cauchy–Riemann to show that ln z is differentiable with derivative 1/z. :: u = ½ln(x² + y²) and v = tan⁻¹(y/x). u_x = x/r², u_y = y/r², v_x = −y/r², v_y = x/r² (r² = x² + y²). So u_x = v_y and u_y = −v_x. f' = u_x + iv_x = (x − iy)/r² = z*/(zz*) = 1/z.
- Show that sin z = sin x cosh y + j cos x sinh y, and use CR to show its derivative is cos z. :: Use sin z = (e^{jz} − e^{−jz})/(2j) with e^{±jz} = e^{∓y}(cos x ± j sin x). Then u_x = cos x cosh y = v_y and u_y = sin x sinh y = −v_x. f' = cos x cosh y − j sin x sinh y = cos z.
- For Φ(z) = −z², find u, v and the velocity field, and describe the flow. :: u = y² − x² and v = −2xy, so velocity (−2x, 2y). The jet decelerates toward the wall along the x-axis, stagnates at the origin and is deflected along the wall with speed growing in |y|. Streamlines are hyperbolas xy = const.
- (25/26 exam a-i) Write f₁(z) = −3/(z|z − 3i|) as u + iv. :: |z − 3i| = √(x² + (y − 3)²). Multiply by the conjugate: u₁ = −3x/[(x² + y²)√(x² + (y − 3)²)] and v₁ = 3y/[(x² + y²)√(x² + (y − 3)²)].
- (25/26 exam a-ii) Write f₂(z) = e^{2z}/|z² − 2| as u + iv. :: e^{2z} = e^{2x}(cos 2y + i sin 2y) and |z² − 2| = √((x² − y² − 2)² + (2xy)²). u₂ = e^{2x}cos 2y/√(…) and v₂ = e^{2x}sin 2y/√(…).
- (25/26 exam b) Show that f₃ = ln(1/(z − 2 + i)) satisfies CR, and find f₃'(z). :: With X = x − 2 and Y = y + 1: u_x = −X/(X² + Y²) = v_y and u_y = −Y/(X² + Y²) = −v_x. f₃' = u_x + iv_x = −(X − iY)/(X² + Y²) = −1/(z − 2 + i).
- Calculate π^i and i^i, and explain why i^i is real. :: π^i = e^{i ln π} ≈ 0.4132 + 0.9106i. For i^i, write i = e^{iπ/2}; then i^i = e^{i·iπ/2} = e^{−π/2} ≈ 0.2079. The i·i = −1 turns the exponent real.

## Quiz
- What is |z|² for z = x + jy? | *zz* | z² | 2x | z + z* :: zz* = x² + y² is real and non-negative; z² is generally complex.
- In matrix form, which matrix represents j? | *[[0, −1], [1, 0]] | [[1, 0], [0, −1]] | [[0, 1], [1, 0]] | [[−1, 0], [0, −1]] :: J rotates by 90°; J² = −I matches j² = −1.
- If |z| = 1, the matrix representation of z is… | *a rotation matrix | a reflection matrix | the identity | singular :: z = cos θ + i sin θ gives [[cos θ, −sin θ], [sin θ, cos θ]].
- The pendulum θ'' + (g/l)θ = 0 has characteristic roots… | *m = ±i√(g/l) | m = ±√(g/l) | m = −g/l | m = 0 :: m² = −g/l is negative, so the roots are imaginary, which means oscillation.
- The Cauchy–Riemann equations are… | *u_x = v_y and u_y = −v_x | u_x = v_x and u_y = v_y | u_x = −v_y and u_y = v_x | u_x + v_y = 0 :: They come from equating the derivative along the real and imaginary directions.
- Once CR holds, f'(z) equals… | *u_x + iv_x | u_x + iu_y | v_x + iu_x | u_y + iv_y :: Differentiate along the real direction: f' = ∂f/∂x = u_x + iv_x.
- d/dz cos z = | *−sin z | sin z | cos z | −cos z :: As for real functions; Q&A slide 20 has a sign typo.
- i^i equals approximately… | *0.208 | −1 | i | 4.81 :: i^i = e^{i·iπ/2} = e^{−π/2} ≈ 0.2079 (principal branch).
- For Φ = −z², the velocity (u_x, u_y) is… | *(−2x, 2y) | (2x, −2y) | (−2y, −2x) | (−2x, −2y) :: u = Re Φ = y² − x², so ∇u = (−2x, 2y).
- The velocity field of f(z) = ln z is… | *a source at the origin | a sink at the origin | uniform flow in +x | a vortex :: u = ln r, so ∇u = (x, y)/r², pointing radially outward.
- Which of these is NOT analytic anywhere? | *f(z) = z* | f(z) = z² | f(z) = e^z | f(z) = sin z :: For z*, u_x = 1 ≠ v_y = −1.
- At electrical resonance in a series LCR circuit… | *ωL = 1/(ωC) and |Z| = R | |Z| is maximum | θ = 90° | the current is zero :: The reactances cancel, so the impedance is purely resistive and smallest.
