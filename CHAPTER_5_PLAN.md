# Chapter 5 Master Plan: Co-ordinate Geometry (`निर्देशक भूमिती`)

**Textbook Scope:** Maharashtra SSC Class 10 Mathematics Part II — Geometry Chapter 5 (Pages 100–123, 24 Pages).
**Visual Accent:** Indigo / Violet (`#4338ca` / `bg-indigo-700`, `border-indigo-200`, `accent="indigo"`).
**Module Count:** 4 Modules (`coord-m1`..`coord-m4`) + Visual Story Intro + 60s Challenge Arena (`CH5_GAME_DECK`) + One-Page Formula Sheet (`#formulas`) + Badge `coordinate-master`.

---

## Module Architecture

- [x] **Hub & Day-1 Gamification (`/books/geometry/coordinate-geometry/`)**
  - Visual 3-slide Story Intro (`CoordinateStoryIntro.tsx`): Distance Pythagoras Grid, Section/Centroid Balance, Road Slope $\tan\theta$.
  - Interactive Challenge Arena (`CH5_GAME_DECK`, Indigo): 10 Sprint cards (60s timer + combo) + 3 Formula Match rounds (`Distance`, `Section/Centroid`, `Slope & PS 5`).
  - One-Page Formula Blueprint (`#formulas`): Distance, Section, Midpoint, Centroid, Slope $m = \tan\theta$.

- [x] **Module 1: Distance Formula & Collinearity (`distance-formula`, Pages 100–108)** — `/books/geometry/coordinate-geometry/distance-formula/`
  - **Concepts (4):** Axis/Parallel Distance (`Fig. 5.1–5.5`), Distance Formula & Origin (`Fig. 5.6–5.7`), Collinearity Sum Test (`Ex. 2–3`), Quadrilaterals & Equidistant Locus (`Ex. 4–8`).
  - **Interactive 3D Stage (`CoordDistanceStage.tsx`):** 4 modes (`right-triangle` with live interactive `x₁, y₁, x₂, y₂` sliders, `collinear-test` `Ex. 2`, `square-check` `Ex. 4`, `circumcentre` `Ex. 6`).
  - **Problems:** `p.102 Activity` + `Solved Ex. 1–8` + **ALL Practice Set 5.1 (`Q1(1–6)`, `Q2(1–4)`, `Q3–Q8`)**.
  - **Quiz (6):** Verbatim **`[Official PS 5 Q1(1)]`**, **`[Official PS 5 Q1(2)]`**, **`[Official PS 5 Q1(3)]`** + 3 Practice Set 5.1 checks.
  - **Marathi Audio:** `public/audio/coordinate/m1-distance-formula.mp3`.

- [x] **Module 2: Section, Midpoint & Centroid Formulas (`section-centroid`, Pages 108–116)** — `/books/geometry/coordinate-geometry/section-centroid/`
  - **Concepts (4):** Section Formula ($m:n$), Midpoint Formula, Centroid Formula ($2:1$ Median), Trisection & External Division (`p.115`).
  - **Interactive 3D Stage (`CoordSectionStage.tsx`):** Dynamic $m:n$ ratio divider, Midpoint, Trisection ($1:2$ & $2:1$), Centroid medians meeting at $G$.
  - **Problems:** `Solved Ex. 1–4` (`pp.110–114`) + **ALL Practice Set 5.2 (`Q1–Q12`)**.
  - **Audio:** `public/audio/coordinate/m2-section-centroid.mp3`.

- [x] **Module 3: Slope of a Line & Parallel Lines (`slope-of-line`, Pages 116–122)** — `/books/geometry/coordinate-geometry/slope-of-line/`
  - **Concepts (4):** Coordinate Slope $m = \frac{y_2-y_1}{x_2-x_1}$, Trigonometry $m = \tan\theta$ (Acute/Obtuse), Axes Slopes ($0$ vs Undefined), Parallel Lines & Collinearity (`Ex. 1–4`).
  - **Interactive 3D Stage (`CoordSlopeStage.tsx`):** Interactive $\theta$ angle & slope visualizer, Rise/Run triangle (`Fig. 5.23`), Parallel lines `l ∥ t`, Parallelogram `Ex. 4`.
  - **Problems:** `Activities I–II`, `Parallel Activity`, `Solved Ex. 1–4` (`pp.117–121`) + **ALL Practice Set 5.3 (`Q1–Q8`)**.
  - **Audio:** `public/audio/coordinate/m3-slope-of-line.mp3`.

- [ ] **Module 4: Complete Problem Set 5 (`problem-set-5`, Pages 122–123)** — `/books/geometry/coordinate-geometry/problem-set-5/`
  - **Concepts & Tricks (4):** Official `Q1(1–4)` MCQs, Axis Cut Ratios (`Q4`), Challenging `Q14★, Q18★, Q19★, Q21★`, Quadrilateral Diagnostics (`Q11, Q12, Q15, Q22`).
  - **Interactive 3D Stage (`CoordPS5Stage.tsx`):** `Q4` Y-axis cut, `Q19★` 5-part division, `Q21★` 3 candidate vertices $D$, `Q12` Rectangle.
  - **Problems:** Complete Problem Set 5 (`Q1(1–4)` & `Q2–Q22★`).
  - **Audio:** `public/audio/coordinate/m4-problem-set-5.mp3`.
