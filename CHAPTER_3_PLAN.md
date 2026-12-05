# Chapter 3: Circle (वर्तुळ — Pages 47–90) Build Plan

> **Textbook Source:** Maharashtra State Board Class 10 Mathematics Part II (Geometry), Chapter 3 (`Pages 47–90`, English & Marathi PDFs).
> **Theme Accent:** Sky / Ocean Blue (`sky-700`, `border-sky-200`, `#0284c7`)
> **Progress Tracking (`LIVE_MODULES_TOTAL = 20`):** `circle-m1`, `circle-m2`, `circle-m3`, `circle-m4` + `circle-master` achievement badge.

---

## Chapter 3 Architecture (Hub + 4 Interactive Modules + Game)

- **Chapter Hub & Gamification (`/books/geometry/circle/`)**:
  - `CircleStoryIntro.tsx`: 3 animated SVG story cards (Wheel Water-Splash Tangents, Touching Circles `R+r` / `|R−r|`, Inscribed Angle `2θ : θ` & Chords `AE·EB`).
  - `ChapterGameArena` (`CH3_GAME_DECK`, Sky accent): 60s Sprint (`12` rapid MCQ cards across Sets 3.1–3.5 & PS 3) + 3 Formula Match Rounds.
  - One-Page Formula & Theorem Cheat Sheet (`Tangent 90°`, `DP = DQ`, `R ± r`, `Inscribed ½ arc`, `Cyclic 180°`, `AE·EB = CE·ED = ET²`).

### Module Breakdown (100% Textbook Coverage)

- [x] **Module 1: Tangents & Touching Circles (`tangents-touching`, Pages 47–58)** — Route `/books/geometry/circle/tangents-touching/`
  - **Concepts (5):** 1/2/3 Point Circles (p. 49), Secant vs Tangent Theorem (`⊥ radius`) & Converse (pp. 50–52), Tangent Segment Theorem (`DP = DQ` + complete 4-blank activity), Externally Touching (`d = R+r`, 3 common tangents), Internally Touching (`d = |R−r|`, 1 common tangent).
  - **Interactive 3D Stage:** `CircleTangentStage.tsx` (`tangent-90`, `tangent-segments` with live `OD` & `r` sliders, `external-touch` + `Q5★` direct common tangent `CD` overlay, `internal-touch` with coincident `R=r` guard).
  - **Problems:** Recall Activities I, II & III (pp. 47–48) + Solved Ex. 1–2 (pp. 53–54) + **ALL Practice Set 3.1 (Q1–Q4)** + **ALL Practice Set 3.2 (Q1–Q5★)** (all 2+ steps so zero auto-solve spoiler).
  - **Quiz:** 6 Official Board MCQs (`Problem Set 3` & Set 3.1/3.2).
  - **Marathi Audio:** `public/audio/circle/m1-tangents-touching.mp3`.

- [x] **Module 2: Arcs, Inscribed Angles & Cyclic Quadrilaterals (`arcs-inscribed`, Pages 59–74)** — Route `/books/geometry/circle/arcs-inscribed/`
  - **Concepts:** Minor/Major Arcs, Central Angle, Congruence & Sum of Arcs, Congruent Chords/Arcs, Inscribed Angle Theorem (`½ arc`) & Corollaries (`Same arc`, `Semicircle = 90°`), Cyclic Quadrilateral Theorem (`180°`), Exterior Angle Corollary, Converse & 4 Concyclic Points, Intersecting Chords Angle (`½(arc₁ ± arc₂)`).
  - **Interactive 3D Stage:** `CircleInscribedStage.tsx` (Central `2θ` vs Inscribed `θ`, Semicircle `90°`, Cyclic Quad `∠A+∠C=180°`, Internal/External chord angles).
  - **Problems:** Solved Ex. 1–2 (pp. 62–63) & Solved Ex. 1–3 (pp. 70–72) + **ALL Practice Set 3.3 (Q1–Q3)** + **ALL Practice Set 3.4 (Q1–Q8)**.
  - **Quiz:** 6 Official Board MCQs.
  - **Marathi Audio:** `public/audio/circle/m2-arcs-inscribed.mp3`.

- [ ] **Module 3: Tangent-Secant Angle & Chord Segments (`tangent-secant-chords`, Pages 74–82)** — Route `/books/geometry/circle/tangent-secant-chords/`
  - **Concepts:** Theorem of Angle Between Tangent & Secant (`½ intercepted arc` & Alternate Segment Form) + Converse, Internal Division of Chords (`AE·EB = CE·ED`), External Division of Chords, Tangent-Secant Segments Theorem (`EA·EB = ET²`).
  - **Interactive 3D Stage:** `CircleChordsStage.tsx` (Alternate Segment Angle, Internal Chords, External Chords, Tangent-Secant `ET²`).
  - **Problems:** Solved Ex. 1–4 (pp. 80–81) + **ALL Practice Set 3.5 (Q1–Q5)**.
  - **Quiz:** 6 Official Board MCQs.
  - **Marathi Audio:** `public/audio/circle/m3-tangent-secant-chords.mp3`.

- [ ] **Module 4: Complete Problem Set 3 (`problem-set-3`, Pages 83–90)** — Route `/books/geometry/circle/problem-set-3/`
  - **Concepts:** HOTS Proof Patterns (Rhombus/Parallelogram circumscribing circle `Q5`, Touching Circles `MS:SR` `Q6`, Common Tangent Cyclic `Q22★–Q24★`, Orthocentre = Incentre `Q25★`).
  - **Interactive 3D Stage:** `CircleSet3Stage.tsx` (`Q6`, `Q9`, `Q22★–Q24★`, `Q25★`).
  - **Problems:** **ALL 24 Subjective Questions (`Q2–Q25★`)** categorized across clean filters (`Q2–Q12★`, `Q13–Q19`, `Q20–Q25★ HOTS`).
  - **Quiz:** **ALL 10 Official Problem Set 3 MCQs (`Q1(1)–Q1(10)`)**.
  - **Marathi Audio:** `public/audio/circle/m4-problem-set-3.mp3`.
