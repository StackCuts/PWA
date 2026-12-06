# Algebra Chapter 1 — Linear Equations in Two Variables (दोन चलांतील रेषीय समीकरणे)
**Pages:** `1–29` (SSC Class 10 Mathematics Part I — Chapter 1)  
**Route Prefix:** `/books/algebra/linear-equations/`  
**Algebra UI Accent:** Royal Blue / Indigo (`blue-700` & `indigo-600`, matching `curriculum.ts` Part I card)

---

## Architecture & Algebra-First 3D Visualization Plan

Unlike Geometry (wireframe triangles/circles), **Part I Algebra** centers on **equations, balance transformations, coordinate line intersections, determinant column swaps, and real-world modeling**:

### Hub & Learning Architecture (`/books/algebra/linear-equations/`)
1. **LinearEqStoryIntro (`src/components/chapters/LinearEqStoryIntro.tsx`):** 4-slide visual guide — Balance Scale Cancellation → Two-Line Graph Intersection → Determinant `ad − bc` Column Swap → Real-World Rate/Speed Equations.
2. **M1–M4 Interactive Modules (`alg1-m1`..`alg1-m4` in `progress-store.tsx`):** Consistent `M1`–`M4` left square badges, status badges (`Done ✓` / `In Progress` / `3D + Audio`), Marathi Audio Guides (`public/audio/algebra/`), `ModuleProgressBar`, 3-Tab Drawer (`Concepts`, `Sets & Ex`, `Board Quiz`).
3. **Challenge Arena (`CH1_ALG_GAME_DECK`, `"indigo"` accent):** 12 Sprint questions + 3×4 Match pairs covering standard form, coefficient sums, `D, Dx, Dy`, and Cramer values.
4. **Algebra Decision Cheat Sheet (`#formulas`):** Quick-pick method table (When to use Elimination, Swapped-Coeff Add/Subtract, Graphing, Cramer's Rule, Substitution).

---

### Module Breakdown (4 Modules — Complete Pages 1–29)

- [x] **Module 1: Elimination, Swapped Coefficients & Practice Set 1.1 (`elimination-basics`, Pages 1–5)**
  - **Route:** `/books/algebra/linear-equations/elimination-basics/`
  - **Concepts (4):** General Form `ax+by+c=0` & Degree-1 Rule (p.1 Table), Variable Elimination (Method I, p.2), Substitution Method (Method II, p.2), Swapped Coefficients `ax+by=p; bx+ay=q` Add+Subtract Trick (Ex. 3, p.3–4).
  - **3D Visualizer (`AlgEliminationStage.tsx`):**
    - `balance-cancel`: 3D Two-Pan Balance Beams showing Equation I & Equation II variable blocks (`x` cyan, `y` emerald/coral) where `×k` multiplier creates zero-pairs!
    - `swapped-trick`: Visualizes `15x+17y=21` & `17x+15y=11` merging into `(32x+32y=32 ⇒ x+y=1)` and subtracting into `(-2x+2y=10 ⇒ -x+y=5)`.
    - `substitution-flow`: Step-by-step substitution isolation `y = 2 − 3x`.
    - `linear-test`: Live 3D validity meter testing terms (`x²`, `xy`, `1/x`, `0x`) against degree-1 two-variable rules (p.1 Activity!).
  - **Problems & Quizzes:** p.1 Activity Table (all 7 equations), Solved Ex. 1–3 (`p.2–4`), **ALL Practice Set 1.1 (`Q1 Activity` + `Q2(1)–(8)`)** + 6 MCQs (incl. general form & `PS 1 Q1` prep).
  - **Audio:** `public/audio/algebra/m1-elimination.mp3`.

- [x] **Module 2: Graphical Method & Line Intersection Conditions (`graphical-method`, Pages 5–10)**
  - **Route:** `/books/algebra/linear-equations/graphical-method/`
  - **Concepts (4):** Ordered Pairs `(x, y)` & Why Plot 4 Points (p.5–6), Axes-Parallel Lines `y = b` & `x = a` (p.6), Graphical Solution `(x₀, y₀)` Intersection (p.7), Intersecting vs Coincident (`a₁/a₂ = b₁/b₂ = c₁/c₂`) vs Parallel (`a₁/a₂ = b₁/b₂ ≠ c₁/c₂`) Ratios (p.9–10).
  - **3D Visualizer (`AlgGraphStage.tsx`):** Interactive XY Coordinate Plane (`probeX` scanner `-1..5`), 4 ordered-pair spheres plotted smoothly along each line, glowing gold intersection `(2, 2)` marker, axes-parallel `90°` cross, coincident/parallel dual-board comparison, and 4-point outlier demo!
  - **Problems & Quizzes:** Ex. `2x−y=4`, Activity I–II (`p.8`), Coincident (`p.9`) & Parallel (`p.10`) explorations, **ALL Practice Set 1.2 (`Q1` + `Q2(1)–(6★)`)** + 6 MCQs (incl. `PS 1 Q1(1)` & `Q1(5)`).
  - **Audio:** `public/audio/algebra/m2-graphical.mp3`.

- [ ] **Module 3: Determinants & Cramer's Rule (`cramer-determinants`, Pages 10–16)**
  - **Route:** `/books/algebra/linear-equations/cramer-determinants/`
  - **Concepts (4):** `2×2` Determinant Definition & `ad − bc` (p.10), Gabriel Cramer's 3-Column Order `(a₁,a₂), (b₁,b₂), (c₁,c₂)` (p.11–13), Computing `D, Dx, Dy` & Column Swaps, When `D = 0` (Parallel / Coincident, p.16).
  - **3D Visualizer (`AlgCramerStage.tsx`):** 3D Matrix Columns Machine (`a`, `b`, `c` glowing pillars) showing `D` (omits `c`), `Dx` (swaps `c` into `a`), `Dy` (swaps `c` into `b`), plus interactive determinant sliders computing `ad − bc` live!
  - **Problems & Quizzes:** Determinant Ex. (1)–(3) (`p.10–11`), Cramer Ex. + Activities 1 & 2 (`p.14–15`), **ALL Practice Set 1.3 (`Q1`, `Q2(1–3)`, `Q3(1–6)`)** + 6 MCQs (incl. `PS 1 Q1(2)`, `Q1(3)`, `Q1(4)`).
  - **Audio:** `public/audio/algebra/m3-cramers-rule.mp3`.

- [ ] **Module 4: Reducible Equations, Word Problems & Problem Set 1 (`reducible-applications`, Pages 16–29)**
  - **Route:** `/books/algebra/linear-equations/reducible-applications/`
  - **Concepts (4):** Non-Linear → Linear Substitution `1/x = m, 1/y = n` (p.16–18), Age/Fraction/Perimeter/Watch Word-Model Setup (p.20–22), Upstream/Downstream Speed `(x ± y)` & Digits `10y + x` (p.23–26), Problem Set 1 Mastery Checks (`p.27–29`).
  - **3D Visualizer (`AlgApplicationsStage.tsx`):** Substitution Gate (`1/x → m`), Downstream/Upstream River Boat Simulation (`p.23 Ex. 3`), Rectangle Opposite-Sides Model (`Set 1.5 Q2`), Opposite vs Same-Direction Road Meet (`PS 1 Q7(6★)`).
  - **Problems & Quizzes:** p.16 Table Activity, p.17–19 Ex. 1–2 & Activity, **ALL Practice Set 1.4 (`Q1(1–4)`)**, Ex. 1–5 (`p.20–25`), **ALL Practice Set 1.5 (`Q1–Q6★`)**, **Complete Problem Set 1 (`Q1(1–5)` + `Q2–Q7(1–6★)`)** + 6 MCQs (all 5 Official MCQs `Q1(1–5)`!).
  - **Audio:** `public/audio/algebra/m4-applications-ps1.mp3`.
