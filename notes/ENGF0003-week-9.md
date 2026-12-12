---
id: ENGF0003-week-9
course: ENGF0003
week: Week 9
title: Discrete probability distributions (random variables, PMF and CMF, expectation, variance, joint and marginal distributions, binomial)
lecturer: Dr Mat de Andrade
sources: Week 9 - Discrete Probability Distributions.pptx; ENGF0003_QA_Week9.pptx
related: Week 8 - Second Order ODEs.pptx; Formula_Sheet_2526.pdf
---
## Summary
- A **random variable (RV)** X assigns a real number to each outcome of an experiment. Its **range R_X** is the countable set of values it can take. Discrete means you can list them (for example, time counted in whole months).
- The **probability mass function (PMF)** f(x_i) = P(X = x_i) = p_i must satisfy 0 ≤ p_i ≤ 1 and Σp_i = 1. P(X ∈ A) = Σ_{x ∈ A} f(x). The **cumulative mass function (CMF)** F(x) = Σ_{x_i ≤ x} f(x_i) is a staircase rising to 1.
- **Expectation** E[X] = Σ x_i f(x_i) is the probability-weighted mean (the balance point). It is linear: E[aX + b] = aE[X] + b, and E[g(X)] = Σ g(x_i)f(x_i).
- **Variance** Var(X) = E[(X − E[X])²] = E[X²] − (E[X])², measured in units². Var(aX + b) = a²Var(X).
- Lecture examples: two dice give E[X] = 252/36 = 7. Project durations give E[X] = 17.9 months, E[X²] = 325.08 months², Var(X) = 4.67 months² and P(X ≥ 18) = 0.57.
- **Joint distribution** of independent X and Y: P(x, y) = P(x)P(y). Row and column sums give the **marginals**, which equal the original distributions. For Z = X + Y, add up the cells with the same sum: E[Z] = E[X] + E[Y] = 4.55 + 3.2 = 7.75 days, and P(Z ≤ 6) = 0.1675.
- **Binomial** P(X = k) = n!/(k!(n − k)!) p^k (1 − p)^{n−k}: the probability of k successes in n independent trials. Supplier example (95% in stock, 20 items): P(exactly 1 out of stock) = 0.3774 and P(up to 2 out of stock) = 0.9245.
- Slide errors flagged: lecture slide 27 writes P(X ≤ 3) for "up to 2" (it should be P(X ≤ 2)), and slides 26–27 say "1 failure" where there are 19 (or 20, 18) failures.

## Key ideas
- A random variable is a **function**: outcome → number. The randomness is in the experiment; X just labels the outcomes with numbers you can do maths on.
- A PMF is valid only if every probability is between 0 and 1 **and** they sum to exactly 1. Check both: a list can sum to 1 and still contain a negative value.
- To build a PMF from data, divide each count by the total (relative frequency). To build one from equally likely outcomes, count the outcomes for each value and divide by the total number of outcomes.
- E[X] is the centre of mass of the distribution: the same formula as a pivot balancing masses on a bar (Q&A slides 14–15).
- Use Var(X) = E[X²] − μ² for calculations. Use E[(X − μ)²] to understand it: the average squared distance from the mean.
- Independence means P(x, y) = P(x)P(y). For a sum Z = X + Y, combine the cells of the joint table with equal x + y. E[X + Y] = E[X] + E[Y] always holds; independence isn't even needed for that.
- Binomial conditions: a fixed n, two outcomes per trial, constant p, independent trials. "Success" is just a label: choosing "out of stock" or "in stock" as success gives the same answer.
- "Up to 2" means 0, 1 or 2. "At least 1" is easiest as 1 − P(0) (the complement rule).

## Notes
> **Before you start: what this week builds on**
> - 🟢 A-level Maths (Statistics): probability rules, tree diagrams, independence, **discrete random variables**, the **binomial distribution** B(n, p) and its formula with nCr. Most of this week is A-level revision with a new notation and engineering examples.
> - 🔵 A-level Further Maths (Further Statistics): E[X], Var(X) = E[X²] − μ², E[aX + b] = aE[X] + b and Var(aX + b) = a²Var(X). If you did Further Statistics, the Q&A identities will be familiar.
> - 🟢 Σ notation and simple series.
> - 🔁 Week 8 (and BARC0006 statics): the principle of moments Σm_i g(x_i − x₀) = 0. The Q&A uses it to show what expectation means.
> - 🟠 New at university: the **cumulative mass function** name and notation F(x); **joint and marginal distribution tables**; the distribution of a **sum** of two random variables; engineering framing (project durations, plant commissioning, supply reliability).

> **Notation (copy the course)**
> - Capital X is the random variable; lower-case x (or x_i) is a particular value. R_X is the range.
> - f(x_i) = P(X = x_i) = p_i is the PMF; the lecture also writes P(X = x) and P(k).
> - F(x) is the CMF (the "distribution function"). The Q&A writes f_A and F_A for the example PMF A.
> - E[X], μ_X (the mean) and Var(X). In the binomial, p is the probability of a success and 1 − p = q of a failure.
> - P(x, y) is the joint distribution; P_X and P_Y are the marginals (the slide writes P(3, y) for a row sum and P(x, 2) for a column sum).

### The big picture
Engineering is full of quantities you can't predict exactly: how long a project takes, how many components arrive faulty, how many days commissioning needs. Probability distributions let you put numbers on that uncertainty. Then you can plan with an expected value and judge the risk from the spread (the variance), or from a tail probability such as "what's the chance it takes 18 months or more?". In the ENGF0003 project, Task 2's errors and Task 3's boxplots are exactly this way of thinking applied to model outputs.

---

### 1. Random variables and range (lecture slides 4–5; Q&A slides 4–5)
**Definitions (Q&A slide 4):**
- **Random variable:** "a real-valued variable that assigns a real number to each outcome of an experiment."
- **Range R_X:** "the countable set of all possible values X can take."
- **Experiment:** a specific process involving X, which results in a range.

**Q&A examples:**
- Tossing a coin, X = the number of heads: R_X = {0, 1}.
- Tossing a coin twice, X = the total number of heads: R_X = {0, 1, 2}.

**Lecture problem 1 (Monopoly, two fair dice).**
- a) The random variable is "the total number of squares a player moves in one turn, defined by the sum of the scores on the upper faces of the two dice."
- b) **R_X = {2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12}**.

**Q&A exercise (slide 5): a fair die is rolled twice.** Define X and find R_X for each (my answers; no official solutions were posted):
1. X = the total number of sixes: **R_X = {0, 1, 2}**.
2. X = the sum of the two numbers: **R_X = {2, 3, …, 12}**.
3. X = the largest number in either roll: **R_X = {1, 2, 3, 4, 5, 6}**.

> ⚠️ **Misconception:** the range is the set of **values**, not the set of **outcomes**. Two dice have 36 outcomes but the sum has only 11 values. Several outcomes map to the same value, which is why the values are not equally likely.

---

### 2. Probability mass function (lecture slides 6–8, 12; Q&A slides 6–9)
**Definition (Q&A slide 6).** If X has range R_X = {x₁, x₂, …, x_n} and each x_i has probability p_i:
f(x_i) = P(X = x_i) = p_i.

Rules:
- For any x_i ∈ R_X, **0 ≤ p_i ≤ 1**.
- **Σp_i = 1** (something must happen).
- **P(X ∈ A) = Σ_{x ∈ A} f(x)**: add up the probabilities of the values in the event.

**Lecture problem 1c: PMF of the sum of two dice.** The slide's method:
1. Count the outcomes. There are **36 ordered pairs** (6 × 6). (1, 2) and (2, 1) are different outcomes.
2. Count how many pairs give each sum.
3. Divide each count by 36.

| X | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Number of outcomes | 1 | 2 | 3 | 4 | 5 | 6 | 5 | 4 | 3 | 2 | 1 |
| P(X = x) | 1/36 | 2/36 | 3/36 | 4/36 | 5/36 | 6/36 | 5/36 | 4/36 | 3/36 | 2/36 | 1/36 |

> **Why 7 is the most likely.** Six pairs give 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Only one pair gives 2 or 12. The counts rise by one to 7 and fall by one after it, so the PMF is a triangle peaked at 7.

**Lecture problem 2b: PMF from survey data.** Project completion times:
| Time (months) | Number of projects | Probability |
|---|---|---|
| 16 | 43 | 43/100 = 0.43 |
| 18 | 31 | 31/100 = 0.31 |
| 20 | 20 | 20/100 = 0.20 |
| 24 | 6 | 6/100 = 0.06 |
| Total | 100 | 1 |

So P(X = x) = 0.43 if x = 16; 0.31 if x = 18; 0.20 if x = 20; 0.06 if x = 24. Check: every value is in [0, 1] and they sum to 1.
- 2a) The random variable is "the time it takes in months to complete this specific type of project." It is **discrete because we are dividing time, which is continuous, into blocks of months.**

**Q&A exercise (slide 7): which are valid PMFs?** R_X = {0, 1, 2, 3}. My answers (no official solutions posted):
| x | f_A(x) | f_B(x) | f_C(x) | f_D(x) |
|---|---|---|---|---|
| 0 | 0.1 | 0.2 | 0.3 | 0.2 |
| 1 | 0.2 | 0.3 | −0.1 | 1.1 |
| 2 | 0.3 | 0.4 | 0.4 | 0.3 |
| 3 | 0.4 | 0.2 | 0.4 | −0.6 |
| Sum | 1.0 | 1.1 | 1.0 | 1.0 |
| Valid? | **Yes** | **No:** sums to 1.1 | **No:** −0.1 is negative | **No:** 1.1 > 1 and −0.6 < 0 |

f_C and f_D are the trap: they sum to 1, but a probability can't be negative or more than 1.

**Q&A exercise (slide 8)** with f_A (my answers):
- P(X > 1) = f(2) + f(3) = 0.3 + 0.4 = **0.7**
- P(X is odd) = f(1) + f(3) = 0.2 + 0.4 = **0.6**
- P(X ≤ 2) = 0.1 + 0.2 + 0.3 = **0.6** (or 1 − f(3) = 1 − 0.4)

**Q&A exercise (slide 9): sketch f_A.** Draw vertical lines (a "stick" or bar plot) at x = 0, 1, 2, 3 with heights 0.1, 0.2, 0.3, 0.4. Use sticks, not a joined-up curve: X can't take values between the integers.

---

### 3. Cumulative mass function (Q&A slides 10–11)
**Definition.** F(x) = Σ_{x_i ≤ x} f(x_i): add up all the probabilities up to and including x.

| x | PMF f_A(x) | CMF F_A(x) |
|---|---|---|
| 0 | 0.1 | 0.1 |
| 1 | 0.2 | 0.1 + 0.2 = 0.3 |
| 2 | 0.3 | 0.1 + 0.2 + 0.3 = 0.6 |
| 3 | 0.4 | 0.1 + 0.2 + 0.3 + 0.4 = 1 |

**Sketch of F_A (slide 11; my description).** A **staircase**:
- F = 0 for x < 0.
- It jumps to 0.1 at x = 0, 0.3 at x = 1, 0.6 at x = 2 and 1 at x = 3, and stays at 1 for x ≥ 3.
- Each jump height equals f(x) at that point. Draw a filled dot at the top of each step (F includes the point) and an open dot at the bottom.

> **Why it's useful.** P(X ≤ a) = F(a) directly, and P(a < X ≤ b) = F(b) − F(a). Tables for standard distributions are usually given as CMFs.

---

### 4. Expectation (lecture slides 9, 13, 20; Q&A slides 12–15)
**Definition (Q&A slide 12).** **E[X] = Σ x_i f(x_i) = x₁p₁ + x₂p₂ + … + x_np_n**.
- **Linear:** for a, b ∈ ℝ, **E[aX + b] = aE[X] + b**.
- **Function of X:** **E[g(X)] = Σ g(x_i)f(x_i)**. For example, E[X²] = Σ x_i² f(x_i).

> **Why linearity holds.** E[aX + b] = Σ(ax_i + b)p_i = aΣx_ip_i + bΣp_i = aE[X] + b(1). The Σp_i = 1 rule is what makes the constant come out unchanged.

**Lecture problem 1d (two dice).**
E[X] = (1/36)(2·1 + 3·2 + 4·3 + 5·4 + 6·5 + 7·6 + 8·5 + 9·4 + 10·3 + 11·2 + 12·1) = 252/36 = **7**.
- Shortcut (mine): the distribution is symmetric about 7, so the mean must be 7. Or use E[D₁ + D₂] = 3.5 + 3.5 = 7.

**Lecture problem 2c (project times).**
E[X] = 16 × 0.43 + 18 × 0.31 + 20 × 0.2 + 24 × 0.06 = 6.88 + 5.58 + 4.00 + 1.44 = **17.9 months** (= μ_X).
- Note that 17.9 is not one of the possible values. The expectation is a long-run average, not a value you'll necessarily see.

**Q&A exercise (slide 12 table): E[X] for f_A** (mine): 0(0.1) + 1(0.2) + 2(0.3) + 3(0.4) = **2.0**.

**Q&A exercise (slide 13).** S = (1, 1, 0, 2, 3, 1, 2, 4) are the values of X for eight equally likely outcomes. My answers:
- R_X = **{0, 1, 2, 3, 4}**.
- PMF: count each value and divide by 8. f(0) = 1/8, f(1) = 3/8, f(2) = 2/8, f(3) = 1/8, f(4) = 1/8 (sums to 1).
- E[X] = 0(1/8) + 1(3/8) + 2(2/8) + 3(1/8) + 4(1/8) = 14/8 = **1.75**. The average of S = (1 + 1 + 0 + 2 + 3 + 1 + 2 + 4)/8 = 14/8 = **1.75**.
- **Why are they equal?** E[X] = Σx_i(count_i/8) = (Σ x_i × count_i)/8, which is just the sum of all eight values divided by 8. When outcomes are equally likely, the PMF weights are the relative frequencies, so expectation = ordinary average.

**Q&A exercises (slides 14–15): expectation as balance point.** Masses on a light rigid bar:
| Position x (m) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Mass m (kg) | 1 | 2 | 3 | 3 | 1 |

- Principle of moments: Σm_ig(x_i − x₀) = 0, so **x₀ = Σm_ix_i/Σm_i** = (0 + 2 + 6 + 9 + 4)/10 = **2.1 m** (mine).
- As a random variable (slide 15): pick one kilogram at random; X = its position. R_X = {0, 1, 2, 3, 4} and f(x) = m/10, giving 0.1, 0.2, 0.3, 0.3, 0.1.
- E[X] = 0(0.1) + 1(0.2) + 2(0.3) + 3(0.3) + 4(0.1) = **2.1** = x₀.
- **Relationship:** E[X] **is** the centre of mass. The pivot balances where the probability-weighted positions balance. This is the same idea as centroids in BARC0006 statics 🔁.

---

### 5. Variance (lecture slide 14; Q&A slides 16–17)
**Definition (Q&A slide 17).** **Var(X) = E[(X − E[X])²] = E[X²] − (E[X])²**.

**Derivation of the shortcut** (this is Q&A slide 16 c; my working). Let μ = E[X]:
E[(X − μ)²] = E[X² − 2μX + μ²] = E[X²] − 2μE[X] + μ² = E[X²] − 2μ² + μ² = **E[X²] − μ²**.
(μ is a constant, so linearity lets it come outside E.)

**Q&A exercise (slide 16): simplify** (my answers, using linearity):
- a) E[X − E[X]] = E[X] − E[X] = **0**. On average, deviations from the mean cancel. That's why variance squares them.
- b) E[(X − c)²] = **E[X²] − 2cE[X] + c²**. (This is smallest when c = E[X]: the mean minimises the mean squared error.)
- c) E[(X − E[X])²] = **Var(X)** = E[X²] − (E[X])².
- d) E[(aX + b − E[aX + b])²] = E[(aX + b − aE[X] − b)²] = E[a²(X − E[X])²] = **a²Var(X)**. Adding a constant b shifts everything without changing the spread; scaling by a scales the spread by a, so the variance by a².

**Lecture problem 2c (project times).**
- E[X²] = 256 × 0.43 + 324 × 0.31 + 400 × 0.20 + 576 × 0.06 = 110.08 + 100.44 + 80 + 34.56 = **325.08 months²**.
- Var(X) = E[X²] − μ_X² = 325.08 − 17.9² = 325.08 − 320.41 = **4.67 months²**.
- Standard deviation (mine): σ = √4.67 ≈ **2.16 months**, back in the original units.

**Q&A slide 17 table: Var for f_A** (mine): E[X²] = 0 + 0.2 + 1.2 + 3.6 = 5.0, so Var = 5.0 − 2.0² = **1.0**.

> ⚠️ **Misconceptions about variance**
> - **E[X²] is not (E[X])².** 325.08 ≠ 320.41. The difference is the variance, which is never negative.
> - **Units:** variance is in units squared (months²). Quote σ if you want a spread in months.
> - **Don't round μ early.** With a mean such as 17.9 that's exact here, but with a rounded μ, E[X²] − μ² can lose most of its accuracy because it subtracts two big, nearly equal numbers.

---

### 6. Tail probabilities (lecture slide 15)
**Lecture problem 2d.** P(X ≥ 18) = P(X = 18) + P(X = 20) + P(X = 24) = 0.31 + 0.20 + 0.06 = **0.57**.
Or use the complement: P(X ≥ 18) = 1 − P(X = 16) = 1 − 0.43 = **0.57**.

> **Exam technique.** Use whichever side has fewer terms. "At least" and "or more" questions are usually quickest with 1 − P(the rest).

---

### 7. Joint and marginal distributions (lecture slides 16–23)
**Lecture problem 3.** A new plant must be installed (X days) and then commissioned (Y days). The two stages depend on different random factors and can be treated as **independent**.

| x (days) | 3 | 4 | 5 | 6 |
|---|---|---|---|---|
| P(X = x) | 0.20 | 0.25 | 0.35 | 0.20 |

| y (days) | 2 | 3 | 4 |
|---|---|---|---|
| P(Y = y) | 0.15 | 0.50 | 0.35 |

**a) Joint distribution (slides 17–18).** Because X and Y are independent, **P(x, y) = P(x)P(y)**. For example, P(3, 2) = 0.20 × 0.15 = 0.03.

| | y = 2 | y = 3 | y = 4 | Row sum P(x, ·) |
|---|---|---|---|---|
| x = 3 | 0.03 | 0.1 | 0.07 | 0.20 |
| x = 4 | 0.0375 | 0.125 | 0.0875 | 0.25 |
| x = 5 | 0.0525 | 0.175 | 0.1225 | 0.35 |
| x = 6 | 0.03 | 0.1 | 0.07 | 0.20 |
| Column sum P(·, y) | 0.15 | 0.5 | 0.35 | 1 |

**b) Marginal distributions (slide 19).** Sum along every row to get P_X and along every column to get P_Y. "Notice they coincide with the 'original' distributions for X and Y (independence)." The grand total is 1. The course **does not treat dependent variables**.

> **Why the row sums give P_X back.** Row x: Σ_y P(x)P(y) = P(x)Σ_y P(y) = P(x) × 1. For dependent variables the joint table isn't a simple product, but row and column sums still give the marginals.

**c) Verify E[X + Y] = E[X] + E[Y] (slides 20–22).**
- E[X] = 3 × 0.2 + 4 × 0.25 + 5 × 0.35 + 6 × 0.20 = **4.55 days**.
- E[Y] = 2 × 0.15 + 3 × 0.5 + 4 × 0.35 = **3.2 days**.
- E[X] + E[Y] = **7.75 days**.

Now find the distribution of **Z = X + Y** (slide 21): rewrite each cell as P(x + y), and **if two cells give the same sum, add their probabilities**.
| | y = 2 | y = 3 | y = 4 |
|---|---|---|---|
| x = 3 | z = 5: 0.03 | z = 6: 0.1 | z = 7: 0.07 |
| x = 4 | z = 6: 0.0375 | z = 7: 0.125 | z = 8: 0.0875 |
| x = 5 | z = 7: 0.0525 | z = 8: 0.175 | z = 9: 0.1225 |
| x = 6 | z = 8: 0.03 | z = 9: 0.1 | z = 10: 0.07 |

| z = x + y (days) | 5 | 6 | 7 | 8 | 9 | 10 | Total |
|---|---|---|---|---|---|---|---|
| Sum of cells | 0.03 | 0.1 + 0.0375 | 0.07 + 0.125 + 0.0525 | 0.0875 + 0.175 + 0.03 | 0.1225 + 0.1 | 0.07 | |
| P(Z = z) | 0.03 | 0.1375 | 0.2475 | 0.2925 | 0.2225 | 0.07 | 1 |

E[Z] = 5 × 0.03 + 6 × 0.1375 + 7 × 0.2475 + 8 × 0.2925 + 9 × 0.2225 + 10 × 0.07 = **7.75** = E[X] + E[Y]. ✓ (checked in Python)

**d) Six days or less (slide 23).** P(Z ≤ 6) = P(Z = 5) + P(Z = 6) = 0.03 + 0.1375 = **0.1675**.

**Extension (mine, not on the slides):** for independent X and Y, variances also add.
- Var(X) = 1.0475 and Var(Y) = 0.46, and Var(Z) computed from the Z table = 1.5075 = 1.0475 + 0.46. ✓
- Unlike E[X + Y] = E[X] + E[Y], this one **needs** independence.

> **Engineering meaning.** A project manager planning the plant should budget about 7.75 days on average, but there's only a 16.75% chance it's done in 6 days or less. Quoting the mean as a promise is risky. P(Z ≤ 8) = 0.7075, so 8 days is a more defensible commitment.

---

### 8. The binomial distribution (lecture slides 24–27)
**Formula (slide 25):** **P(k) = n!/(k!(n − k)!) p^k (1 − p)^{n−k}**.
"This formula calculates the probability of k 'successes' among n trials. Each 'success' has probability p and each 'failure' has probability 1 − p = q."

**Where it comes from (🟢 A-level; my derivation).**
- Any one particular sequence with k successes and n − k failures has probability p^k(1 − p)^{n−k} (independent trials multiply).
- The number of such sequences is the number of ways to choose which k of the n trials are successes: n!/(k!(n − k)!) = nCk.

**Conditions:** a fixed number of trials n; each trial is success or failure; p is the same every time; trials are independent.

**Lecture problem 4.** A supplier claims 95% of catalogue items are in stock at any time. An order has 20 different components.

**a) Exactly one item out of stock (slide 26).** Either definition of "success" works:
- Success = **in** stock (p = 0.95): we want 19 successes and 1 failure. P(19) = 20!/(19! 1!) × 0.95¹⁹ × 0.05¹ = **0.3774**.
- Success = **out** of stock (p = 0.05): we want 1 success and 19 failures. P(1) = 20!/(1! 19!) × 0.05¹ × 0.95¹⁹ = **0.3774**.
- 20!/(19! 1!) = 20, so P = 20 × 0.05 × 0.95¹⁹ = 20 × 0.05 × 0.37735 = 0.3774.

> ⚠️ **Slide error (slide 26).** The second bullet says "1 success with p = 0.05 and **1 failure** with 1 − p = 0.95". It should be **19 failures**: the exponent on 0.95 is 19, as the formula shows.

**b) Up to two items out of stock (slide 27).** Success = out of stock, p = 0.05:
- P(0) = 20!/(0! 20!) × 0.05⁰ × 0.95²⁰ = **0.3585** (note 0! = 1)
- P(1) = 20!/(1! 19!) × 0.05¹ × 0.95¹⁹ = **0.3774**
- P(2) = 20!/(2! 18!) × 0.05² × 0.95¹⁸ = 190 × 0.0025 × 0.95¹⁸ = **0.1887**
- **P(X ≤ 2) = 0.3585 + 0.3774 + 0.1887 = 0.9246** (on the slide). Unrounded, it is 0.92452, so **0.9245** to 4 d.p. (checked in Python). The slide's 0.9246 comes from adding rounded terms.

> ⚠️ **Slide errors (slide 27).**
> - It writes **P(X ≤ 3)** = P(0) + P(1) + P(2). "Up to 2" is **P(X ≤ 2)**. P(X ≤ 3) would add P(3) = 0.0596 and give 0.9841.
> - It repeats "1 success … and 1 failure" from slide 26. In fact P(0), P(1) and P(2) have 20, 19 and 18 failures.

**Interpretation (mine).**
- There's about a 7.5% chance an order of 20 items has 3 or more missing.
- The probability that **everything** is in stock is only 0.95²⁰ = 0.3585. Even a 95% claim means most orders have something missing.
- Mean number out of stock = np = 20 × 0.05 = **1**; variance = np(1 − p) = 0.95 (🟢 A-level results, not on the slides).

> ⚠️ **Misconceptions about the binomial**
> - **Forgetting nCk.** 0.05 × 0.95¹⁹ is the probability of one **particular** order of outcomes (for example, the first item missing). There are 20 positions the missing item could be in.
> - **"Up to", "at most", "fewer than":** "fewer than 2" is P(X ≤ 1), not P(X ≤ 2).
> - **Using the binomial without independence.** If one supplier's stock-outs are linked (for example, a single warehouse fire), the trials aren't independent and the binomial underestimates the risk.

---

### 9. Connections
- **Week 8 → Week 9 (🔁):** the guidance slide at the end of Week 8 sends you to the Week 9 core topics, "Introduction to Data Analysis". Expectation as a balance point uses the same moments idea as statics.
- **BARC0006 Structures 🔁:** the centre of mass of point masses x̄ = Σm_ix_i/Σm_i is exactly E[X] with f(x) = m/Σm. The second moment of area is the structural cousin of E[X²].
- **Engineering design:** load and resistance are random variables. Design codes choose characteristic values from tails of distributions (for example, the 5% fractile of concrete strength) rather than means: the same idea as P(X ≥ 18).
- **ENGF0003 project (no task solutions here):** Task 2 asks for absolute % errors and Task 3 for boxplots. A boxplot summarises a distribution with its median and quartiles, a robust cousin of mean and variance.
- **Computation (Python),** checking the binomial answer:
  ```python
  from math import comb                       # comb(n, k) = n!/(k!(n-k)!)
  p, n = 0.05, 20                             # P(out of stock), number of items
  P = [comb(n, k) * p**k * (1-p)**(n-k) for k in range(3)]  # P(0), P(1), P(2)
  print(P, sum(P))                            # [0.3585, 0.3774, 0.1887] 0.9245
  ```
  Line by line:
  1. `comb` gives the binomial coefficient, so you don't have to compute 20! by hand.
  2. Set the success probability (out of stock) and the number of trials.
  3. A list comprehension evaluates the binomial formula for k = 0, 1 and 2.
  4. Print each probability and their sum, P(X ≤ 2).
- **Computation (MATLAB):** `binopdf(0:2, 20, 0.05)` gives the same three values and `binocdf(2, 20, 0.05)` gives 0.9245. `mean` and `var` (with weights) work on PMFs too.

## Flashcards
- Random variable :: A real-valued variable that assigns a real number to each outcome of an experiment.
- Range R_X :: The countable set of all possible values X can take.
- PMF :: f(x_i) = P(X = x_i) = p_i, the probability distribution of a discrete RV.
- Two conditions for a valid PMF :: 0 ≤ p_i ≤ 1 for every value, and Σp_i = 1.
- P(X ∈ A) :: Σ_{x ∈ A} f(x): add up the probabilities of the values in A.
- CMF :: F(x) = Σ_{x_i ≤ x} f(x_i): a staircase rising from 0 to 1.
- Expectation :: E[X] = Σ x_i f(x_i).
- Linearity of expectation :: E[aX + b] = aE[X] + b.
- Expectation of a function :: E[g(X)] = Σ g(x_i) f(x_i).
- Variance :: Var(X) = E[(X − E[X])²] = E[X²] − (E[X])².
- Var(aX + b) :: a²Var(X).
- E[X − E[X]] :: 0.
- E[(X − c)²] :: E[X²] − 2cE[X] + c².
- Range of the sum of two dice :: {2, 3, …, 12}.
- P(sum of two dice = 7) :: 6/36 = 1/6.
- E[sum of two dice] :: 252/36 = 7.
- Project times: E[X] :: 17.9 months.
- Project times: E[X²] and Var(X) :: 325.08 months² and 4.67 months².
- Project times: P(X ≥ 18) :: 0.57 = 1 − 0.43.
- Joint distribution of independent X and Y :: P(x, y) = P(x)P(y).
- Marginal distribution :: The row (or column) sums of the joint table.
- Distribution of Z = X + Y from a joint table :: Add the probabilities of all cells with the same x + y.
- E[X + Y] :: E[X] + E[Y] (always).
- Plant example: E[X], E[Y], E[Z] :: 4.55, 3.2 and 7.75 days.
- Plant example: P(Z ≤ 6) :: 0.03 + 0.1375 = 0.1675.
- Binomial formula :: P(k) = n!/(k!(n − k)!) p^k (1 − p)^{n−k}.
- Binomial conditions :: Fixed n, two outcomes, constant p, independent trials.
- P(exactly 1 of 20 out of stock), p = 0.05 :: 20 × 0.05 × 0.95¹⁹ = 0.3774.
- P(up to 2 of 20 out of stock) :: P(0) + P(1) + P(2) = 0.3585 + 0.3774 + 0.1887 ≈ 0.9245.
- 0! :: 1.
- Expectation and the balance point :: E[X] equals the pivot position x₀ = Σm_ix_i/Σm_i.
- Why the average of equally likely values equals E[X] :: The PMF weights are the relative frequencies, so Σx f(x) is the ordinary mean.

## Questions
- (Lecture 1) Two fair dice: find the PMF of the sum X and E[X]. :: 36 ordered pairs. Counts 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 for X = 2 … 12, so P = count/36. E[X] = 252/36 = 7.
- (Lecture 2) Projects took 16, 18, 20 and 24 months with counts 43, 31, 20 and 6. Find the PMF, E[X], Var(X) and P(X ≥ 18). :: PMF 0.43, 0.31, 0.20, 0.06. E[X] = 17.9 months. E[X²] = 325.08, so Var = 325.08 − 17.9² = 4.67 months². P(X ≥ 18) = 1 − 0.43 = 0.57.
- (Lecture 3) X (installation) has P = 0.20, 0.25, 0.35, 0.20 for 3–6 days and Y (commissioning) has P = 0.15, 0.50, 0.35 for 2–4 days, independent. Find E[X + Y] two ways and P(X + Y ≤ 6). :: E[X] = 4.55 and E[Y] = 3.2, so 7.75. From the Z table (0.03, 0.1375, 0.2475, 0.2925, 0.2225, 0.07 for z = 5 … 10), E[Z] = 7.75. P(Z ≤ 6) = 0.03 + 0.1375 = 0.1675.
- (Lecture 4) 95% of items are in stock. For 20 items, find P(exactly 1 out of stock) and P(up to 2 out of stock). :: Binomial, n = 20, p = 0.05. P(1) = 20 × 0.05 × 0.95¹⁹ = 0.3774. P(X ≤ 2) = 0.3585 + 0.3774 + 0.1887 = 0.9245.
- (Q&A slide 7) Which of f_A = (0.1, 0.2, 0.3, 0.4), f_B = (0.2, 0.3, 0.4, 0.2), f_C = (0.3, −0.1, 0.4, 0.4) and f_D = (0.2, 1.1, 0.3, −0.6) are valid PMFs? :: Only f_A. f_B sums to 1.1; f_C has a negative value; f_D has values above 1 and below 0 even though it sums to 1.
- (Q&A slide 8) For f_A on {0, 1, 2, 3}, find P(X > 1), P(X odd) and P(X ≤ 2). :: 0.7, 0.6 and 0.6.
- (Q&A slide 13) S = (1, 1, 0, 2, 3, 1, 2, 4) are equally likely. Find R_X, the PMF and E[X], and explain why E[X] equals the average of S. :: R_X = {0, 1, 2, 3, 4}; PMF 1/8, 3/8, 2/8, 1/8, 1/8; E[X] = 14/8 = 1.75 = mean of S, because equally likely outcomes make the PMF weights relative frequencies.
- (Q&A slides 14–15) Masses 1, 2, 3, 3, 1 kg sit at x = 0, 1, 2, 3, 4 m. Find the balance point and relate it to E[X]. :: x₀ = Σmx/Σm = 21/10 = 2.1 m. With f(x) = m/10, E[X] = 2.1: the expectation is the centre of mass.
- (Q&A slide 16) Simplify E[X − E[X]], E[(X − E[X])²] and E[(aX + b − E[aX + b])²]. :: 0; Var(X) = E[X²] − (E[X])²; a²Var(X).
- Derive Var(X) = E[X²] − (E[X])² from the definition. :: Let μ = E[X]. E[(X − μ)²] = E[X²] − 2μE[X] + μ² = E[X²] − μ², by linearity with μ constant.

## Quiz
- The range of "the largest number in two rolls of a die" is… | *{1, 2, 3, 4, 5, 6} | {2, …, 12} | {0, 1, 2} | {1, …, 36} :: The maximum can be anything from 1 (both 1s) to 6.
- Which list is a valid PMF? | *0.1, 0.2, 0.3, 0.4 | 0.2, 0.3, 0.4, 0.2 | 0.3, −0.1, 0.4, 0.4 | 0.2, 1.1, 0.3, −0.6 :: Only the first has every value in [0, 1] and a sum of exactly 1.
- E[2X + 3] when E[X] = 5 is… | *13 | 10 | 16 | 5 :: E[aX + b] = aE[X] + b = 2(5) + 3.
- Var(2X + 3) when Var(X) = 4 is… | *16 | 8 | 11 | 19 :: Var(aX + b) = a²Var(X); the +3 doesn't change the spread.
- For the project-time data, Var(X) is… | *4.67 months² | 17.9 months² | 325.08 months² | 2.16 months² :: E[X²] − μ² = 325.08 − 320.41. 2.16 is the standard deviation.
- For independent X and Y, P(X = x, Y = y) equals… | *P(x)P(y) | P(x) + P(y) | P(x)/P(y) | P(x + y) :: Independence means the joint probability is the product.
- The marginal distribution of X is found by… | *summing the joint table along each row (over y) | multiplying the rows | taking the diagonal | dividing by the grand total :: Row x: Σ_y P(x, y) = P(x).
- In the plant example, P(X + Y ≤ 6) is… | *0.1675 | 0.03 | 0.1375 | 0.7075 :: P(Z = 5) + P(Z = 6) = 0.03 + 0.1375.
- With n = 20 and p = 0.05, P(X = 1) is… | *0.3774 | 0.05 | 0.0189 | 0.3585 :: 20 × 0.05 × 0.95¹⁹. Forgetting the factor 20 gives 0.0189.
- "Up to 2 items out of stock" means… | *P(X ≤ 2) | P(X ≤ 3) | P(X < 2) | P(X = 2) :: 0, 1 or 2 items. Slide 27 mislabels it as P(X ≤ 3).
- The expectation of a PMF is physically like… | *the centre of mass (balance point) | the total mass | the moment of inertia | the largest value :: E[X] = Σx f(x), the same as x₀ = Σmx/Σm.
- E[X + Y] = E[X] + E[Y] holds… | *always | only for independent variables | only for binomial variables | only if Var(X) = Var(Y) :: Linearity of expectation needs no independence; adding variances does.
