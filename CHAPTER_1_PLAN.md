# Chapter 1 Plan: Similarity (समरूपता — Pages 1–29)

> **Class 10 Maharashtra SSC Maths Part II — Chapter 1: Similarity (`समरूपता`)**
> Pattern: **Story Intro + 4 Interactive 3D Modules + Marathi/Semi-English Audio (`edge-tts`) + Guided Step-by-Step Solver + Chapter-Wise Gamification (`ChapterGameArena`) + One-Page Formula Sheet (`#formulas`)**.

## 4-Module Breakdown
* **Module 1 (`/books/geometry/similarity/areas-ratio/`)** — `[x]` Ratio of Areas of Two Triangles (`b₁h₁ / b₂h₂`, Equal Height, Equal Base, Page 3 Activities, Ex. 1–4, **Practice Set 1.1 Q1–Q5**) + `m1-areas-ratio.mp3`
* **Module 2 (`/books/geometry/similarity/bpt-bisector/`)** — `[x]` Basic Proportionality Theorem (BPT) & Converse, Angle Bisector Theorem, 3 Parallel Lines Property (`Pages 7–15`, Ex. 1–2, 2 Activities, **Practice Set 1.2 Q1–Q11★**) + `m2-bpt-bisector.mp3`
* **Module 3 (`/books/geometry/similarity/tests/`)** — `[ ]` Tests of Similarity (`AAA / AA`, `SAS`, `SSS`, Congruence vs Correspondence, `Pages 16–22`, Ex. 1–5, **Practice Set 1.3 Q1–Q9**) + `m3-tests.mp3`
* **Module 4 (`/books/geometry/similarity/similar-areas-set1/`)** — `[ ]` Areas of Similar Triangles Theorem (`s₁² / s₂²`), Ex. 1–3, **Practice Set 1.4 Q1–Q7**, **Complete Problem Set 1 (Q1 MCQs 1–5 & Q2–Q13★)** (`Pages 23–29`) + `m4-similar-areas.mp3`

## Hub, Gamification & Integration
* `[x]` Hub `/books/geometry/similarity/` (`SimilarityStoryIntro` + 4 Modules + `ChapterGameArena` `#challenge` + Formula Cheat Sheet `#formulas`)
* `[x]` Fixed 3D Camera Target (`target=[0,0.68..0.72,0]`, `z=4.05..4.15`) + `Expand ⤢` toggle on M1 & M2 3D Stages
* `[ ]` *(Pending User Choice)* Optional Mobile Compact UI Improvements (collapsible Sliders, Reason tags, `M1–M4` switcher) before building Module 3
* `[x]` Update `curriculum.ts`, `BookChaptersView.tsx`, `home/page.tsx`, `practice/page.tsx`, `profile/page.tsx`, `progress-store.tsx` (`sim-m1..m4`, `sim-master` badge)
* `[ ]` Full `npm run build` + `390x844` mobile verification across all 4 modules
