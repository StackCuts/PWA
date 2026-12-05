# Chapter 7 Plan: Mensuration (महत्त्वमापन — Pages 140–163)

> **Purpose:** Resume-ready master plan & progress tracker for **Class 10 Maharashtra SSC Maths Part II — Chapter 7: Mensuration (`महत्त्वमापन`)**, derived from the official English & Marathi textbook PDFs (Pages 140–163).  
> **Strategy:** Same 4-Module interactive pattern as Chapter 6 (`Trigonometry`) — **Split-Screen 3D Visual Stage + Real Marathi/Semi-English Audio (`edge-tts`) + 3-Tab Drawer (`Concepts` | `Guided Exercise Solver` | `Board Quiz`)**.

---

## Architecture & Routes (`c:\PWA`)

* **Chapter 7 Hub:** `/books/geometry/mensuration/` (`src/app/books/geometry/mensuration/page.tsx`)
  * Compact Story Intro (How 3D volume, water displacement, frustum glasses & pizza sectors surround daily life — matching Chapter 6 Story Intro aesthetic, no auto-play clutter)
  * 4 Bite-Sized Modules list (`M1`–`M4`) + One-Page Mensuration Formula Cheat Sheet (`#formulas`)
  * *(Note: Existing public `/demo/` & `/learn/demo/` Cone sample stays intact so Landing Page CTA keeps working without breaking existing links; `curriculum.ts` Chapter 07 links to `/books/geometry/mensuration/` once M1 ships.)*

---

## Detailed 4-Module Syllabus Mapping

### Module 1: 3D Solids Recap, Combined Solids & Recasting (Pages 140–146)
* **Status:** `[x] Complete & Verified (3D Solids + Practice 7.1 + m1-solids.mp3)`
* **Route:** `/books/geometry/mensuration/solids/`
* **Data File:** `src/data/chapters/mensuration.ts`
* **3D Visual Stage:** `src/components/three/mensuration/MensurationSolidsStage.tsx` (+ Loader)
  * Interactive 6-Shape Switcher (**Cuboid, Cube, Cylinder, Cone, Sphere, Hemisphere**) + Combined Solids Preview (**Cylinder + Cone Tent**, **Sphere-in-Cylinder Fig. 7.3**)
  * Live Radius `r` / Side `l` / Height `h` sliders recalculating Slant Height $l = \sqrt{r^2+h^2}$, CSA/LSA, TSA, and Volume in real time (with `CanvasTexture` dimension labels)
* **Concepts (4 Steps):**
  1. `Let's Recall` (Pages 140–141): All 6 solid shapes + Recalls Ex. 1 (`Oil Can = 12 L`) & Ex. 2 (`Joker's Cap cloth = 550 cm²`)
  2. `Let's Think` (Fig. 7.3 Sphere-in-Cylinder ratios `1:1`, `1:1`, `3:2`) & `Activity` (Beaker + Ball Water Displacement deriving $V_{\text{sphere}} = \frac{4}{3}\pi r^3$, Page 142)
  3. Recasting & Melting Principle (`Volume before melting = n × Volume after`, Solved Ex. 1 Water Tank `86240 L / 1232 persons` & Solved Ex. 2 Sphere → 60 Cylinders)
  4. Combined Solids Surface Area Rule (*Hidden bases subtract / don't get painted!*, Solved Ex. 3 Circus Tent Canvas = `4525.71 m²`, Air = `38016 m³`)
* **Guided Solver Tab (`Practice 7.1 + Ex.`):**
  * **Solved Ex. 1–3** (Pages 143–144)
  * **All 12 Questions of Practice Set 7.1 (`सरावसंच 7.1`, Pages 145–146):** Cone vol, Sphere vol, Cylinder TSA, Sphere CSA, Cuboid→Cone recast (`r=21`), Jugs into Pot (`6`), Cylinder+Cone height (`9 cm`), 3-part Toy TSA (`704 cm²`), Tablet wrapper (`20` tablets), Hemisphere+Cone toy (`3.14`), Beach ball `42 cm`, Water displaced by `2 cm` sphere (`14 cm` glass).
* **Quiz Tab:** 6 SSC Board MCQs (including Problem Set 7 Q1(4), (5), (6), (7), (8) & `1 m³ = 1000 L` conversion).
* **Audio:** `public/audio/mensuration/m1-solids.mp3` (`edge-tts --voice mr-IN-AarohiNeural --rate="+4%"`)

---

### Module 2: Frustum of a Cone (`शंकूछेद`, Pages 146–149)
* **Status:** `[x] Complete & Verified (3D Cut-Cone Frustum + Practice 7.2 + m2-frustum.mp3)`
* **Route:** `/books/geometry/mensuration/frustum/`
* **Data File:** `src/data/chapters/mensuration-frustum.ts`
* **3D Visual Stage:** `src/components/three/mensuration/MensurationFrustumStage.tsx` (+ Loader)
  * **Cut-Cone Interactive Animation:** Toggle **`Slice Cone` (`शंकू कापा`)** — shows the top small cone sliding upward off the base frustum (`r₁`, `r₂`, `h`, slanted edge `l` triangle highlight)!
  * Live sliders for Top Radius `r₂`, Bottom Radius `r₁`, Height `h` computing $l = \sqrt{h^2 + (r_1 - r_2)^2}$, CSA, TSA, Volume ($\text{cm}^3$), and Litre capacity ($\div 1000$).
* **Concepts (4 Steps):**
  1. What is a Frustum? (Cutting a cone parallel to base — Glass & Bucket Fig. 7.16–7.20)
  2. Frustum Slant Height Pythagoras Proof ($l = \sqrt{h^2 + (r_1 - r_2)^2}$)
  3. Surface Area Formulas (CSA $=\pi l(r_1 + r_2)$, TSA $=\pi l(r_1 + r_2) + \pi r_1^2 + \pi r_2^2$)
  4. Volume & Litre Capacity ($V = \frac{1}{3}\pi h(r_1^2 + r_2^2 + r_1 r_2)$, $1\text{ L} = 1000\text{ cm}^3$)
* **Guided Solver Tab (`Practice 7.2 + Ex.`):**
  * **Solved Ex. 1** (`r₁=15, r₂=12, h=28 -> 16.104 L`) & **Solved Ex. 2** (`r₁=14, r₂=8, h=8 -> l=10, CSA=690.8, TSA=1507.2, V=3114.88`)
  * **All 3 Questions of Practice Set 7.2 (`सरावसंच 7.2`, Pages 148–149):** Bucket (`14, 7, 30 -> 10.78 L`), Frustum (`14, 6, 6 -> l=10`), and Q3 **Circumference Activity** (`132 cm & 88 cm -> r₁=21, r₂=14, h=24 -> l=25 -> CSA=2750 cm²`)!
* **Quiz Tab:** 6 MCQs covering Frustum formulas, slant height triplets, and capacity conversions.
* **Audio:** `public/audio/mensuration/m2-frustum.mp3`

---

### Module 3: Sector of a Circle & Length of an Arc (Pages 149–156)
* **Status:** `[x] Complete & Verified (3D Sector & Arc Disc + Practice 7.3 + m3-sector-arc.mp3)`
* **Route:** `/books/geometry/mensuration/sector-arc/`
* **Data File:** `src/data/chapters/mensuration-sector.ts`
* **3D Visual Stage:** `src/components/three/mensuration/MensurationSectorStage.tsx` (+ Loader)
  * **Interactive 3D Sector / Arc Disc:** Adjust central angle $\theta$ (`15°–330°`, presets `30° | 60° | 90° | 180°`) & radius $r$ to watch the **Minor Sector** pop slightly forward from the **Major Sector** while glowing edge marks **Arc Length $l$** and **Perimeter $l + 2r$**!
* **Concepts (4 Steps):**
  1. Arc & Sector Definitions (`Minor` vs `Major` Sector Fig. 7.24–7.25)
  2. Area of Sector Formula Derivation ($A = \frac{\theta}{360} \times \pi r^2$, Fig. 7.26 fraction grid)
  3. Length of Arc & Sector Perimeter ($l = \frac{\theta}{360} \times 2\pi r$, Perimeter $= l + 2r$)
  4. Shortcut Relation ($A = \frac{l \cdot r}{2}$ & $\frac{A}{\pi r^2} = \frac{l}{2\pi r} = \frac{\theta}{360}$, Solved Ex. 1–3 highlights)
* **Guided Solver Tab (`Practice 7.3 + Ex.`):**
  * **Solved Ex. 1–3** (`150°, 21 cm`, Tangent Triangle minus Sector `12.30 cm²`, Square `7 cm` Activity `10.5 cm²`)
  * **All 13 Questions of Practice Set 7.3 (`सरावसंच 7.3`, Pages 154–155)** including `Q12` Rectangle $x, y, z$ and `Q13` Equilateral $\triangle LMN$ with 3 sectors!
* **Quiz Tab:** 6 MCQs (including Problem Set 7 Q1(1), (2), (3)).
* **Audio:** `public/audio/mensuration/m3-sector-arc.mp3`

---

### Module 4: Segment of a Circle & Problem Set 7 (Pages 156–163)
* **Status:** `[x] Complete & Verified (3D Segment Slicer + Practice 7.4 + Problem Set 7 Q1–Q12 + m4-segments.mp3)`
* **Route:** `/books/geometry/mensuration/segments-set7/`
* **Data File:** `src/data/chapters/mensuration-segments.ts`
* **3D Visual Stage:** `src/components/three/mensuration/MensurationSegmentStage.tsx` (+ Loader)
  * **Visual `Segment = Sector − Triangle` Slicer:** Separates the Triangle ($\frac{1}{2}r^2\sin\theta$) from the Sector ($\frac{\theta}{360}\pi r^2$) to highlight the **Shaded Minor Segment** + **Major Segment (`Circle − Minor`)** + **Inscribed Hexagon** toggle!
* **Concepts (4 Steps):**
  1. Minor, Major & Semicircular Segment (Fig. 7.37–7.38)
  2. Area of Segment Formula Derivation ($A = r^2[\frac{\pi\theta}{360} - \frac{\sin\theta}{2}]$ for $\theta \le 90^\circ$, Fig. 7.39)
  3. Major Segment & Inscribed Polygons (Ex. 2 `90°, 10 cm` & Ex. 3 Hexagon `14 cm -> 106.792 cm²`)
  4. Problem Set 7 Board Strategy (`Hollow Tube Q3★`, `Hollow Sphere Q6`, `Circle Activities Q11–Q12`)
* **Guided Solver Tab (`Practice 7.4 + Set 7`):**
  * Filter 1: **Solved Ex. 1–3 + Practice Set 7.4 (Q1–Q5, Pages 159–160)**
  * Filter 2: **Problem Set 7 (`संकीर्ण 7`, Q2–Q12, Pages 161–163)** — including `Q3★` Hollow Tube balls, `Q4` Coins, `Q5` Roller, `Q6` Hollow Sphere mass, `Q7` Sand Cone, `Q8` Sphere→Wire, `Q10` Shaded Segment, `Q11` Square in Sector Activity (`314 cm²`), `Q12` Touching Circles Chord Division Activity (`R=25, r=20.5`)!
* **Quiz Tab:** 8 MCQs (All 8 MCQs of `Problem Set 7 Q1 (1)–(8)` from Pages 160–161!).
* **Audio:** `public/audio/mensuration/m4-segments.mp3`

---

## Global Chapter 7 Checklist (Finish Patch)
* `[x]` Chapter 7 Hub `/books/geometry/mensuration/` + Story Intro
* `[x]` Module 1 (`/solids`) + `m1-solids.mp3`
* `[x]` Module 2 (`/frustum`) + `m2-frustum.mp3`
* `[x]` Module 3 (`/sector-arc`) + `m3-sector-arc.mp3`
* `[x]` Module 4 (`/segments-set7`) + `m4-segments.mp3`
* `[x]` Update `curriculum.ts`, `BookChaptersView.tsx`, `practice/page.tsx`, `home/page.tsx` with Chapter 7 Mensuration live links
* `[x]` Full `npm run build` + `390x844` mobile Chromium verification across all 4 modules
