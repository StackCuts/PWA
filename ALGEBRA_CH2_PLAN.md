# Algebra Chapter 2 — Quadratic Equations (वर्गसमीकरणे)
**Pages:** `30–54` (SSC Class 10 Mathematics Part I — Chapter 2)  
**Route Prefix:** `/books/algebra/quadratic-equations/`  
**Algebra UI Accent:** Royal Blue / Indigo (`blue-700` & `indigo-600`, matching `curriculum.ts` Part I card)

---

## Architecture & Algebra-First 3D Visualization Plan

Chapter 2 explores **degree-2 equations (`ax² + bx + c = 0`), roots as X-axis crossings (`p(x) = 0`), completing-the-square geometry, parabolic curves & discriminant (`Δ = b² − 4ac`), Vieta root sum/product (`α + β, αβ`), and real-world quadratic models**:

### Hub & Learning Architecture (`/books/algebra/quadratic-equations/`)
1. **QuadraticStoryIntro (`src/components/chapters/QuadraticStoryIntro.tsx`):** 3-slide visual guide — Rectangular Plot (`x(x+10)=200` Parabola & Area) → Roots via Factorisation / Formula (`Δ > 0, = 0, < 0`) → Vieta Relations (`α+β = -b/a, αβ = c/a`) & Word Models.
2. **M1–M4 Interactive Modules (`alg2-m1`..`alg2-m4` in `progress-store.tsx`):** Consistent `M1`–`M4` navigation pills (`AlgebraCh2Pills`), Marathi Audio Guides (`public/audio/algebra/ch2-*.mp3`), `ModuleProgressBar`, 3-Tab Drawer (`Concepts`, `Practice Sets`, `Board Quiz`).
3. **Challenge Arena (`ALG_CH2_GAME_DECK`, `"indigo"` accent):** 12 Sprint questions + 3×4 Match pairs covering standard form `ax² + bx + c = 0`, discriminant `Δ`, `α + β`, `αβ`, and framing quadratics.
4. **One-Page Quadratic Cheat Sheet (`#formulas`):** Quick comparison of Factorisation vs Completing the Square vs Quadratic Formula, plus `Δ` Nature-of-Roots and Vieta formulas.

---

### Module Breakdown (4 Modules — Complete Pages 30–54)

- [x] **Module 1: Quadratic Form, Roots & Practice Set 2.1 (`standard-roots`, Pages 30–34)**
  - **Route:** `/books/algebra/quadratic-equations/standard-roots/`
  - **Concepts (4):** Linear vs Quadratic Polynomials (p.30 Activity), Standard Form `ax² + bx + c = 0 (a ≠ 0)` (p.31), Checking Roots `p(r) = 0` (p.32–33), Polynomial Factor Recall `(x−5)(x+1)` & Solving `k` (p.33–34).
  - **3D Visualizer (`QuadIntroStage.tsx`):**
    - `plot-area`: Sanket's 200 m² rectangular plot `(x)(x+10) = 200 ⇒ x² + 10x − 200 = 0` extruded 3D garden + side blocks!
    - `degree-check`: Live 3D Quadratic Validator testing degree-2, integer powers, and `a ≠ 0` (`3x²−5x+3=0 ✓`, `y²+1/y=2 ✗`, `m³−5m²+4=0 ✗`, `x+1/x=-2 ✓`).
    - `root-probe`: Live 3D parabola `y = x² + 5x − 6` with slider probing `x = -6` (hits `y = 0` root!) vs `x = 2` (`y = 8 ≠ 0`).
    - `coeff-align`: Standard form alignment bridge (`2y = 10 − y² ⇒ 1y² + 2y − 10 = 0` giving `a=1, b=2, c=-10`).
  - **Problems & Quizzes:** p.30–31 Activities, p.31–33 Solved Ex & Activity (`k=3`), **ALL Practice Set 2.1 (`Q1`–`Q6`)** + p.34 Factor Recall + 6 MCQs (incl. `PS 2 Q1(1),(2),(8)`).
  - **Audio:** `public/audio/algebra/ch2-m1-standard-roots.mp3`.

- [x] **Module 2: Factorisation & Completing the Square (`factorisation-square`, Pages 34–39)**
  - **Route:** `/books/algebra/quadratic-equations/factorisation-square/`
  - **Concepts (4):** Splitting Middle Term `ac = p × q, p + q = b`, Special Factor Forms (`x² = 3`, `3y² = 15y`, Surds `√2`, `√3`), Completing the Square Geometry `x² + bx + (b/2)²`, General Dividing-by-`a` Step (`5x² − 4x − 3 = 0`).
  - **3D Visualizer (`QuadSquareStage.tsx`):** 3D Completing-the-Square tile assembler showing `(x)²` block + two `x × (b/2)` strips + missing corner square `(b/2)² = 25` locking into place to complete `(x + 5)²`, plus parabola X-intercept factor pairs!
  - **Problems & Quizzes:** p.35–39 Ex (1)–(5), **ALL Practice Set 2.2 (`Q1(1)–(12★)`)**, Ex (1)–(2) p.38–39, **ALL Practice Set 2.3 (`Q1`–`Q6`)** + 6 MCQs.
  - **Audio:** `public/audio/algebra/ch2-m2-factor-square.mp3`.

- [x] **Module 3: Quadratic Formula, Discriminant & Roots-Coeff Relation (`formula-discriminant`, Pages 39–50)**
  - **Route:** `/books/algebra/quadratic-equations/formula-discriminant/`
  - **Concepts (4):** Quadratic Formula Derivation `(-b ± √(b²−4ac))/(2a)`, Parabola Intersection (`y = x²` vs `y = 2x + 3`, p.42), Discriminant `Δ = b² − 4ac` Nature (`>0`, `=0`, `<0`), Vieta `α+β = -b/a, αβ = c/a` & Framing Equation `x² − (α+β)x + αβ = 0`.
  - **3D Visualizer (`QuadFormulaStage.tsx`):** Live 3D Discriminant Slider changing `Δ` continuously (`>0` two real roots crossing X-axis, `=0` tangent double root touching X-axis, `<0` floating parabola above X-axis with no real roots), plus p.42 `y = x²` & `y = 2x + 3` dual-intersection lab!
  - **Problems & Quizzes:** p.40–46 Solved Ex & Activities, **ALL Practice Set 2.4 (`Q1`–`Q3`)**, **ALL Practice Set 2.5 (`Q1`–`Q7★`)** + 6 MCQs (incl. `PS 2 Q1(3),(4),(5),(6),(7)`).
  - **Audio:** `public/audio/algebra/ch2-m3-formula-vieta.mp3`.

- [ ] **Module 4: Quadratic Word Applications & Problem Set 2 (`applications-ps2`, Pages 50–54)**
  - **Route:** `/books/algebra/quadratic-equations/applications-ps2/`
  - **UI & Mobile Rule (CRITICAL):** Always-open contextual range sliders directly below the 4 3D mode pills (matching M1–M3); use 1-equation-per-row `\begin{gathered}` KaTeX wrapping + `text-xs sm:text-sm` for zero mobile internal overflow.
  - **Concepts (4):** Geometry & Pythagoras Models (`Kandachal x, x+7, x+8` & Trapezium p.52), Relative Speed / Train Time Reduction (`360/x − 360/(x+5) = 48/60`), Shared Work & Rate (`1/x + 1/(x+6) = 1/4` & Dual Taps `PS 2 Q15★`), Rejecting Negative Roots & `PS 2` Star Mastery.
  - **3D Visualizer (`QuadAppsStage.tsx`):** Relatable interactive 3D sliders across all 4 modes:
    1. `kandachal` (Breadth `x = 2..8`, target `x = 5` ⇒ `5, 12, 13` Pythagoras right triangle)
    2. `train-speed` (Speed `v = 25..60 km/h`, target `v = 45` where `360/v − 360/(v+5) = 0.8 h / 48 min`)
    3. `trapezium` (`ABCD` p.52–53 Activity, `x = 3..9` vs `Area = 33 cm²` hitting `x = 7`)
    4. `dual-taps` (`PS 2 Q15★` & `Set 2.6 Q6`, smaller tap fill time slider `t = 4..12 h`, combined fill tank level vs `1 hr / 2 hr`)
  - **Problems & Quizzes:** p.50–51 Kandachal & Train Ex., **ALL Practice Set 2.6 (`Q1`–`Q10★`)**, **Complete Problem Set 2 (`Q1`–`Q15★`)** + 6 MCQs, `ch2-m4-apps-ps2.mp3`, unlock M4 link on M3 page & update `BookChaptersView.tsx` to `"4 Modules + Game"`.
  - **Audio:** `public/audio/algebra/ch2-m4-apps-ps2.mp3`.
