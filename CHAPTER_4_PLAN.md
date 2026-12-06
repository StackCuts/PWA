# Chapter 4: Geometric Constructions (भौमितिक रचना — Pages 91–99) Build Plan

> **Textbook Source:** Maharashtra State Board Class 10 Mathematics Part II (Geometry), Chapter 4 (`Pages 91–99`, English & Marathi PDFs).
> **Theme Accent:** Amber / Indigo Compass Gold (`amber-700`, `border-amber-200`, `#b45309`)
> **Progress Tracking (`LIVE_MODULES_TOTAL = 24`):** `const-m1`, `const-m2`, `const-m3`, `const-m4` + `constructions-master` achievement badge.

---

## Chapter 4 Architecture (Hub + 4 Interactive Modules + Game)

- **Chapter Hub & Gamification (`/books/geometry/constructions/`)**:
  - `ConstructionsStoryIntro.tsx`: 3 animated SVG story cards (Architect Blueprint Scale Ratios `5:3` vs `5:7`, Tangent Construction `With vs Without Centre`, Exterior Tangent via Semicircle Diameter `OP`).
  - `ChapterGameArena` (`CH4_GAME_DECK`, Amber accent): 60s Sprint (`10` rapid MCQ cards on scale ratio parts, congruent-angle SSS steps, diameter/chord parallel tangents, `E–F–A` exterior distances) + 3 Formula/Rule Match Rounds.
  - One-Page Geometric Constructions Formula & Step Cheat Sheet (`Scale Ratio Parts`, `Tangent ⊥ Radius`, `Alternate Segment No-Centre`, `Semicircle Auxiliary Circle`).

### Module Breakdown (100% Textbook Coverage)

- [x] **Module 1: Similar Triangle Construction (`similar-triangles`, Pages 91–96)** — Route `/books/geometry/constructions/similar-triangles/`
  - **Concepts (4):** Basic Constructions Recall (p. 91), No Common Vertex (`calc sides first`, Ex. 1), Common Vertex Smaller `BA > BA'` (`5:3`, Ex. 2 + Bowtie `Fig. 4.6`), Common Vertex Larger `BA < BA'` (`5:7`, Ex. 3 + `11.6/3` note).
  - **Interactive 3D Stage:** `ConstructionTriangleStage.tsx` (Animated step slider across `no-common-vertex`, `common-smaller`, `common-larger`, `bowtie-alt`).
  - **Problems:** Solved Ex. 1–3 (`pp. 92–95`) + **ALL Practice Set 4.1 (`Q1–Q4`)** (`>= 2` steps each).
  - **Quiz:** 6 Official Board MCQs (`PS 4 Q1(3)` & Set 4.1 ratios).
  - **Marathi Audio:** `public/audio/constructions/m1-similar-triangles.mp3`.

- [x] **Module 2: Tangent at a Point on Circle (`tangent-on-circle`, Pages 96–99)** — Route `/books/geometry/constructions/tangent-on-circle/`
  - **Concepts:** Using Centre (`ray CP ⊥ l`), Without Using Centre (`∠MAN ≅ ∠BCD` by SSS `△MAN ≅ △RCD`), Diameter Endpoints (`∥ tangents`) vs Chord Endpoints (`intersecting tangents`).
  - **Problems:** Text Examples (`pp. 96–97`) + **Practice Set 4.2 (`Q1–Q5`)**.
  - **Quiz & Audio:** 6 MCQs + `m2-tangent-on-circle.mp3`.

- [x] **Module 3: Tangents from Exterior Point (`tangent-from-outside`, Pages 98–99)** — Route `/books/geometry/constructions/tangent-from-outside/`
  - **Concepts:** Midpoint `M` of `OP`, Auxiliary Circle `(M, OM)` intersecting `(O)` at `A, B`, Semicircle `90°` guarantee (`△OAP ≅ △OBP`), Interior Midpoint `M` insight (`4.2 Q6`) & Max 2 Tangents (`PS 4 Q1(2)`).
  - **Problems:** Text Method & Semicircle Proof (`p. 98`) + **Practice Set 4.2 (`Q6–Q7`)**.
  - **Quiz & Audio:** 6 MCQs (`[Official PS 4 Q1(2)]` + p. 98 / Set 4.2 Q6–Q7 checks) + `m3-tangent-from-outside.mp3`.

- [x] **Module 4: Complete Problem Set 4 (`problem-set-4`, Page 99)** — Route `/books/geometry/constructions/problem-set-4/`
  - **Interactive 3D Lab (`ConstructionPS4Stage.tsx`):** `Q4` Diameter = 6.4 (`M` on rim), `Q5` `100°` arc tangents (`80°` intersect), `Q6` `E–F–A` tangent from `7.5 cm`, `Q7–Q8` `4:7` / `5:6` expanded similar triangles.
  - **Problems:** **ALL Subjective Questions (`Q2–Q8`, 7 Qs)** + **Official MCQs (`Q1(1)–Q1(3)`)** + PS 4 Board Checks (`6 MCQs`).
  - **Marathi Audio:** `public/audio/constructions/m4-problem-set-4.mp3`.
