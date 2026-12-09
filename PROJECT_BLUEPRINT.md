# Project Blueprint: Class 10th SSC 3D Maths Learning PWA

> **Document Purpose:** Single Source of Truth for product vision, UX principles, architecture, tech stack, business/payment flows, and phased roadmap.  
> **Working Name:** Ganit3D SSC *(Placeholder — easily configurable)*  
> **Workspace:** `c:\PWA`  
> **Last Updated:** 2026-12-03

---

## 1. Vision & Target Audience

* **Objective:** Build a lightweight, offline-capable, interactive **3D Maths Learning Progressive Web App (PWA)** specifically designed for **Maharashtra State Board (SSC) Class 10th** students.
* **Target Audience:** Rural and semi-urban students across Maharashtra.
* **Ground Reality & Constraints:**
  * Students frequently study in the evening using **parents' shared Android smartphones** (MVP starts with **1 phone = 1 account**).
  * Internet connectivity can be slow or intermittent—core learning content (3D visuals, explanations, audio, practice quizzes) must work **offline once cached**.
  * Storage space on shared phones is often limited—offline caching must be **on-demand per chapter**, not a massive upfront download.
  * While modern budget/mid-range Android devices often feature 6GB–8GB+ RAM (or higher marketed virtual RAM), mobile Chrome imposes per-tab WebGL memory limits and GPU throttling—so 3D visuals must look **premium and crisp** without heavy GPU bloat.

---

## 2. Native-Feel PWA & UX Architecture

The product must feel like a **true Android app** after installation, not a traditional multi-page website:

1. **Direct Browser Installation:** `manifest.webmanifest` + Serwist Service Worker with custom app icon, splash screen, and an in-app "Install App" prompt.
2. **Standalone Mode:** `display: "standalone"` so the Chrome URL bar disappears completely when launched from the home screen.
3. **App-First Entry (`start_url: "/home/"`):**
   * `/` is the **Public Landing Page** (for first-time visitors, WhatsApp referrals, SEO, and Payment Gateway KYC verification).
   * Once installed on the home screen, opening the app launches directly into `/home/` (the Student App Home).
4. **Native Navigation Pattern:**
   * **Top Sticky Bar:** Clean App logo (`Ganit3D`, `notranslate`) on the left + **Language Dropdown (`🌐 मराठी / Semi / EN` with `notranslate`)** + compact Trial/Pro icon or English **`Open App`** CTA on the right (Offline indicator shows only when offline to keep the header clutter-free).
   * **Bottom Tab Bar (Inside App — English-Only Single-Word Labels):** Clean 4-tab thumb-friendly navigation (**`Home` | `Books` | `Practice` | `Profile`**)—no mixed Marathi/English clutter and no website marketing footer inside the authenticated app shell.
5. **Touch & 3D Gesture Hygiene:**
   * Proper `touch-action` and `overscroll-behavior` rules on the 3D canvas so rotating 3D shapes with a finger never triggers accidental browser pull-to-refresh.
   * Responsive full-screen support for viewing on larger screens or classroom projectors.

---

## 3. Multilingual Support (Maharashtra SSC Specific)

1. **Three Language Modes (1-Tap Global Toggle):**
   * **Marathi (`mr`):** Pure Marathi explanations, labels, and audio.
   * **Semi-English (`semi`):** **Crucial for SSC students**—technical mathematical terms in English (*Frustum, Tangent, Hypotenuse, Sin θ*) paired with clear Marathi explanations.
   * **English (`en`):** Full English terminology and explanations.
2. **Devanagari Rendering Rule in 3D:**
   * Never use WebGL font-shaping libraries (e.g., `troika-three-text`) for Marathi text, as Devanagari conjuncts (जोड़ाक्षरे) and vowel marks can break.
   * Always render 3D annotations/labels via **HTML/SVG overlays** (`<Html>` / HUD layer) or browser-native Canvas 2D textures.

---

## 4. 3D Visualization Strategy (Premium Hybrid Quality)

Visuals must feel **modern, clean, and premium** (inspired by *Brilliant.org* / *Khan Academy*), never like a cheap wireframe prototype.

* **Hybrid 3D Model Approach:**
  1. **Procedural Geometry (Three.js / R3F):** Used for interactive mathematical shapes controlled by live sliders (Radius $r$, Height $h$, Slant Height $l$, Angle $\theta$, Secant/Tangent). Requires **0 KB** asset download and recalculates formulas in real time.
  2. **Draco-Compressed `.glb` Models (Real-World Context):** Lightweight (`~200–600 KB`) real-life objects (e.g., ice-cream cone, water tank, bucket/frustum, lighthouse, building, wheel) paired with a **`[ Real-Life ↔ Math Mode ]`** toggle so students connect abstract geometry to real objects.
* **Visual Polish & Mobile Performance Guardrails:**
  * Studio-style clean lighting, crisp PBR materials, glowing dimension/edge lines, subtle reference grids, and smooth camera resets.
  * `frameloop="demand"` (renders only when interacting/animating—saves battery & prevents overheating).
  * `dpr={[1, 1.5]}` cap on mobile.
  * Maximum **one active `<Canvas>` per screen** to prevent WebGL context loss on mobile Chrome.
  * Avoid heavy post-processing pipelines and expensive real-time shadow maps.

---

## 5. Finalized Tech Stack

| Layer | Technology | Notes |
| :--- | :--- | :--- |
| **Framework** | **Next.js (App Router) + TypeScript** | Static Export (`output: 'export'`) for fast offline-first MVP on Firebase Hosting; upgradable to Cloud Functions / App Hosting / SSR later. |
| **Styling & UI** | **Tailwind CSS + Shadcn UI** | Clean, light, high-contrast, thumb-friendly mobile components. |
| **PWA / Offline** | **Serwist (`@serwist/next`)** | App-shell caching + on-demand per-chapter offline asset caching. |
| **3D Engine** | **Three.js + React Three Fiber (R3F) + Drei** | Procedural math visuals + Draco-compressed `.glb` real-world models. |
| **Math Formatting** | **KaTeX** | Lightweight mathematical formula rendering. |
| **Auth & Database** | **Firebase Auth + Cloud Firestore** | Google Sign-In (`₹0` OTP cost) + Firestore with IndexedDB offline persistence. |
| **Backend / Webhooks** | **Firebase Cloud Functions** | Payment webhooks (Razorpay/Cashfree), secure subscription updates, AI Tutor proxy (Phase 2). |
| **Hosting** | **Firebase Hosting** | Fast global CDN, free SSL, custom domain support. |

---

## 6. Sitemap & Screen Structure

1. **`/` — Public Landing Page:**
   * Hero section with a **live interactive 3D preview** (works without login for instant "wow" factor).
   * One-tap language toggle, "Start 7-Day Free Trial" CTA, "Install App" button, annual pricing card, and parent trust section.
   * Footer links to KYC-required legal pages.
2. **`/login` & `/onboarding` — Auth & Quick Setup:**
   * 1-click **Google Sign-In**.
   * First-time 20-second onboarding: Student Name, District (e.g., Pune, Nashik, Satara), School Medium (`mr` / `semi` / `en`), and optional Ambassador Referral Code.
3. **`/home` — Stage-Aware Dynamic App Home (PWA `start_url`):**
   * Adapts automatically across **User Lifecycle Stages**:
     * **Stage 0 (Guest / Not Logged In):** 1-Tap Google Sign-In required before starting the 7-Day Free Trial (prevents browser-clear trial abuse; 1 public 3D demo remains open on `/` for trust).
     * **Stage 1A (Trial Active — Fresh Day 1):** No "Resume" button yet; shows Trial Active banner + **"Start Your First 3D Lesson →"** CTA + 3-step "How it Works" guide.
     * **Stage 1B (Trial Active — Studying):** Shows **"Continue Studying"** Resume card + remaining trial days strip.
     * **Stage 2 (Trial Expired):** Prominent **Unlock Full Course (₹900/yr, ₹800 with ₹100 coupon)** card + Ambassador coupon info + locked book indicators (1 free demo stays accessible).
     * **Stage 3 (Paid Pro Active):** Zero trial/payment banners; clean **Ganit3D Pro Active** badge, overall syllabus progress, Resume card, and 100% unlocked textbooks.
   * **Frontend-First Build Note:** Currently building & polishing the entire **Stage 0 (Guest / Not Logged In)** experience across all tabs first (`2027–28` academic year), with zero hardcoded dummy names or developer stage-switcher cards in the UI.
   * **Dedicated Public Demo (`/demo/`):** Separate from `/learn/demo/` so Landing Page visitors trying `"Full Lesson"` always return straight back to `/` via `< Back`.
   * **Install App Card Rule:** Visible on `/home` only while running inside a browser; automatically disappears once installed (`display: standalone`), while status remains accessible in `/profile`.
4. **`/books`, `/books/algebra`, `/books/geometry` — Textbook-First Curriculum Flow:**
   * `/books` displays two official-style Maharashtra SSC Textbook Cards: **Mathematics Part - I (Algebra)** (6 chapters) and **Mathematics Part - II (Geometry)** (7 chapters).
   * Tapping a textbook opens its dedicated Chapters List with custom geometric badges, completion %, **"Save Offline"** button, and lock/unlock status.
5. **`/learn/demo` (and `/chapters/[id]`) — 3D Chapter Workspace (Split-Screen Mobile Layout):**
   * **Top ~55% (3D Stage):** Interactive 3D Canvas + `[ Real-Life ↔ Math Mode ]` toggle + `[ Reset View ]` + compact **Audio Play/Pause Bar**.
   * **Bottom ~45% (3-Tab Drawer):**
     * **Tab 1 — समझें (Concepts):** Step-by-step explanations, audio sync, and formulas.
     * **Tab 2 — बदलकर देखें (Play / Sliders):** Interactive parameter sliders that morph the 3D model and update formula outputs live.
     * **Tab 3 — प्रैक्टिस (Practice / Quiz):** End-of-chapter 3D mini-challenges and board-pattern MCQs with visual solutions.
5. **`/practice` — Practice Hub (Bottom Tab):**
   * Quick access to chapter quizzes, mini-challenges, and revision formulas.
6. **`/profile` — Student Profile & Settings (Bottom Tab):**
   * Account info, Trial/Subscription validity, Offline downloaded chapters manager (clear/download), and language preference.
7. **`/upgrade` — Unlock & Referral Checkout:**
   * Coupon/Ambassador referral code input (live discount preview) + **"Pay via UPI / Card"** (Razorpay/Cashfree).
8. **Legal & KYC Pages (Required for Payment Gateway Approval):**
   * `/about` (About & Contact details)
   * `/pricing` (Transparent plan pricing)
   * `/privacy` (Privacy Policy)
   * `/terms` (Terms & Conditions)
   * `/refund` (Refund & Cancellation Policy)
9. **`/admin` & `/ambassador` (Admin & Partner Views — Phase 1):**
   * `/ambassador`: Shows referral code, total conversions, and auto-calculated commission earned / payout status.
   * `/admin`: Manual user activation fallback, coupon/referral code management, and ambassador payout tracking.

---

## 7. Business, Payments, Auth & Compliance Model

1. **Authentication:**
   * **Google Sign-In** via Firebase Auth (`₹0` SMS cost; Phone SMS OTP intentionally skipped).
   * **1 Phone = 1 Account** for MVP.
2. **7-Day Free Trial Lock:**
   * Strictly tracked in Firestore using **`serverTimestamp()`** (`trialStartedAt`, `trialEndsAt`)—never trusted to `localStorage` or device clock.
3. **Payment Gateway (Razorpay or Cashfree):**
   * **Parallel Track:** Gateway onboarding & KYC starts as soon as the Website Skeleton + Legal Pages are deployed live.
   * **Automated Checkout:** Student enters optional Ambassador Coupon Code -> backend creates discounted order -> student pays via UPI/GPay/PhonePe/Card -> Payment Gateway calls **Firebase Cloud Function Webhook** -> signature verified -> Firestore `subscription.status` automatically set to `'active'` in 1–2 seconds (zero manual UTR friction).
   * **Security:** Firestore Security Rules strictly block client-side writes to `subscription.status`, `plan`, or `trialEndsAt`.
4. **Compliance (India):**
   * **Udyam Registration (MSME):** Free online registration via `udyamregistration.gov.in` (Aadhaar + PAN + Bank Account) for smooth Sole Proprietorship gateway KYC.
   * **GST:** Not mandatory for digital/service businesses below the ₹20 Lakh annual turnover threshold (GSTIN is optional during Udyam registration).
5. **Pricing & Student Ambassador Referral System:**
   * **Annual Subscription Pricing:** **₹900 / academic year**.
   * **Ambassador Coupon Mechanics:** Using an Ambassador code gives the student an instant **₹100 discount** (student pays **₹800**) and credits **₹100 commission** to the Student Ambassador's Firestore ledger.
   * **Why NOT Automated Split Payouts (Razorpay Route / Cashfree Easy Split):** Requires every student ambassador to submit full PAN + Bank KYC and triggers strict marketplace compliance.
   * **Adopted Hybrid Model:**
     1. **100% Automated Discount & Commission Tracking:** Coupon code automatically discounts the student's checkout (`₹900 -> ₹800`) and credits `+₹100` to the ambassador's commission ledger in Firestore upon webhook confirmation.
     2. **Manual Payouts by Admin:** Founder transfers accumulated payouts via UPI periodically and marks them settled in `/admin`.
     3. **Manual Activation Fallback:** Admin can manually activate an account or issue pre-generated activation codes for offline/cash edge cases.

---

## 8. Phased Build Roadmap

### Phase 0: App Skeleton & KYC Foundation *(Current Immediate Next Step)*
* Initialize Next.js + TypeScript + Tailwind CSS + Shadcn UI + Serwist PWA configuration in `c:\PWA`.
* Build native-feel Mobile App Shell (Top Bar + Language Switcher + Bottom Nav + PWA Install Prompt).
* Build Landing Page (`/`) with **1 sample interactive 3D demo** (no full chapters yet).
* Build placeholder screens for `/login`, `/onboarding`, `/learn`, `/learn/demo` (3D stage + 3-tab drawer), `/practice`, `/profile`, `/upgrade`.
* Build complete Legal/KYC pages (`/about`, `/pricing`, `/privacy`, `/terms`, `/refund`).
* **Goal:** Preview live mobile-app UX in browser/device simulator + deploy skeleton to Firebase Hosting to begin Razorpay/Cashfree KYC.

### Phase 1: MVP (Core Launch & Student/Parent Validation)
* Build **2–3 high-impact chapters** (suggested: *Mensuration*, *Trigonometry*, *Circle* — pending final selection).
* Add compressed **Bite-sized Audio Explanations** (Opus/AAC `.m4a`/`.webm` @ 32–48 kbps mono, ~250–350 KB/min, optional timestamp-synced 3D highlights).
* Add chapter-wise offline caching, 3D concept mini-challenges, and board-pattern MCQs with KaTeX visual solutions.
* Connect live Firebase Auth, Firestore Trial Lock, Razorpay/Cashfree Webhook Auto-Unlock, Ambassador Ledger, and Admin Panel.
* **Goal:** Test with real Class 10th students and parents to validate engagement and willingness to pay.

### Phase 2: Post-Validation Expansion
* **Table-top AR Mode:** `<model-viewer>` / WebXR on ARCore-supported devices + universal **Camera Overlay Mode** (`getUserMedia` rear feed + transparent R3F `<Canvas>`) fallback for all Android phones.
* **AI Virtual Maths Tutor:** Controlled side-panel chatbot scoped strictly to Class 10th SSC Maths (`mr` / `semi` / `en`), KaTeX output, daily per-user rate limit, cloud-proxied API key, and offline Top-10 chapter FAQ fallback.
* **Gamification & District Leaderboard:** XP system + pre-aggregated Top-50 per district leaderboard document (updated via scheduled Cloud Function to minimize Firestore read costs).
* Optional Multi-Profile support if requested by parents for siblings.

---

## 9. Step-by-Step User Flow

1. **Discovery:** Student/parent opens shared WhatsApp or Google link -> lands on `/` -> interacts with live 3D demo & toggles `मराठी / Semi-Eng / EN`.
2. **Install (PWA):** Clicks "Install App" / "Add to Home Screen" -> icon appears on phone home screen.
3. **Standalone Launch & Login:** Opens app from home screen -> launches directly into standalone app mode -> signs in via 1-tap Google Sign-In -> completes 20-sec onboarding (Name, District, Medium, optional Referral Code).
4. **Offline Prep:** Sees dashboard (`/learn`), taps "Save Offline" on desired chapter(s).
5. **Interactive Learning:** Opens chapter -> rotates 3D model, toggles `[Real-Life ↔ Math]`, plays 30–60s audio, adjusts sliders to see live shape & formula updates.
6. **Practice:** Completes 3D mini-challenge & board-pattern MCQs in the Quiz tab.
7. **Trial & Upgrade:** After 7-day trial, opens `/upgrade`, applies ambassador coupon code for instant discount, pays via UPI/Razorpay/Cashfree -> webhook auto-unlocks full access in 1–2 seconds and credits ambassador commission.

---

## 10. Current Build Status & Resume Handover (Live Checkpoints)

> **Important Note for Session/Account Continuity:** Keep this section, `CHAPTER_7_PLAN.md`, and `CHAPTER_1_PLAN.md` updated after each milestone so work can resume seamlessly across email switches without losing context.

* **Stage 0 App Skeleton & Core Polish (`f87e39e`):** Complete and verified cleanly (`2027–28` academic year, `₹900/yr` or `₹800` with coupon, real Marathi sample audio on `/` + `/demo` + `/learn/demo`, persistent `ProgressProvider` + `ModuleProgressBar`).
* **Chapter-Wise Gamification Engine (`853f997` + audit fix `cd60e6a`):**
  * `ChapterGameArena.tsx`: Reusable **60s Speed Sprint** (Fisher-Yates shuffled cards & options, `2x/3x` Combo, Web Audio chimes, hints, Scorecard) + **Formula Match** (explicit derangement rounds, `+40 XP`).
  * `progress-store.tsx`: Tracks `streakCount`, `rank` (`Lv.1–4`), `chapterGameStats`, `badges`, `LIVE_MODULES_TOTAL = 16`. Synced across `Home`, `Books`, `Practice`, `Profile`, and Chapter Hubs (`#challenge`).
* **Geometry Chapter 6 — Trigonometry (`Pages 124–139`):** **100% Complete (`1f684e6`) + Gamified (`853f997`)** — Hub + M1–M4 + 4 Marathi `.mp3` clips + Sets 6.1, 6.2, Problem Set 6.
* **Geometry Chapter 7 — Mensuration (`Pages 140–163`):** **100% Complete (`8e53f33`) + Gamified (`853f997`)** — Hub + Cheat Sheet + M1–M4 + 4 Marathi `.mp3` clips + Sets 7.1–7.4 & Problem Set 7 (Q1 MCQs 1–8 + Q2–Q12).
* **Geometry Chapter 1 — Similarity (`Pages 1–29`):** **100% Complete + Gamified (`571f291` — `CHAPTER_1_PLAN.md`)** — Hub + `#challenge` (Emerald) + `#formulas` + M1–M4 + Sets 1.1–1.4 + Problem Set 1 (`Q1–Q13★`).
* **Geometry Chapter 2 — Pythagoras Theorem (`Pages 30–46`):** **100% Complete + Gamified (`20fb637` — `CHAPTER_2_PLAN.md`)**
  * Hub + Story Intro + Game Deck (`CH2_GAME_DECK`, Teal) + `#formulas`, **M1** (`triplets-special` + Set 2.1 `Q1,4,5,6,8,10★` + `m1-triplets-special.mp3`), **M2** (`geometric-mean` + Thales 3D + Set 2.1 `Q2,3,7,9★` + `m2-geometric-mean.mp3`), **M3** (`apollonius` + Set 2.2 `Q1–Q5★` + `m3-apollonius.mp3`), **M4** (`problem-set-2` + Complete Problem Set 2 `8 MCQs & Q2–Q18★` + `m4-problem-set-2.mp3`).
* **Geometry Chapter 3 — Circle (`Pages 47–90`, `CHAPTER_3_PLAN.md`):** **100% Complete (`e668ab4`) + Gamified**
  * Hub + Story Intro (`CircleStoryIntro`) + Game Deck (`CH3_GAME_DECK`, Sky) + `#formulas`, **M1–M4** (`tangents-touching`, `arcs-inscribed`, `tangent-secant-chords`, `problem-set-3`) + 4 Marathi `.mp3` clips + `circle-master` badge.
* **Geometry Chapter 4 — Geometric Constructions (`Pages 91–99`, `CHAPTER_4_PLAN.md`):** **100% Complete (`88692a8`) — Hub, Story Intro, Game Arena & M1–M4 LIVE**
* **Geometry Chapter 5 — Co-ordinate Geometry (`Pages 100–123`, `CHAPTER_5_PLAN.md`):** **COMPLETE (100% — Hub, Story Intro, Game Arena & Modules 1–4 LIVE)**
  * Hub (`/books/geometry/coordinate-geometry/`) + Story Intro (`CoordinateStoryIntro`) + Game Deck (`CH5_GAME_DECK`, Indigo) + `#formulas` Cheat Sheet + **M1** (`distance-formula`: Solved Ex. 1–8, p.102 Activity & Set 5.1 `Q1–Q8`, `CoordDistanceStage` interactive XY sliders + `m1-distance-formula.mp3`) + **M2** (`section-centroid`: Solved Ex. 1–4 pp. 110–114, Set 5.2 `Q1–Q12`, `CoordSectionStage` interactive `m:n` sliders + `m2-section-centroid.mp3`) + **M3** (`slope-of-line`: Act. I–II & Ex. 1–4 pp. 116–121, Set 5.3 `Q1–Q8`, `CoordSlopeStage` interactive `θ°` slider + `m3-slope-of-line.mp3`) + **M4** (`problem-set-5`: Official `Q1(1–4)` MCQs + `Q2–Q22★`, `CoordProblemSet5Stage` 3-case `Q21★` visualizer + `m4-problem-set-5.mp3`).
  * `progress-store.tsx` updated to `LIVE_MODULES_TOTAL = 28` (`coord-m1..coord-m4`) + `coordinate-master` badge.
  * **Complete Algebra Part I (`Ch. 1–6` Built, Latest Commit `62172ff`):**
  * All 6 Algebra chapters (`Linear Equations`, `Quadratic Equations`, `Arithmetic Progression`, `Financial Planning`, `Probability`, `Statistics` + 3D stages + Game Decks + Marathi audio) and all 7 Geometry chapters (`Similarity` through `Mensuration`) are built across **52 modules**.
  * **Algebra Part I Answer-Key Audit (`pp. 169–176`, Commit `fc6de3a`):** **100% Complete across Ch. 1–6** (`linear-applications.ts`, `quadratic-m3.ts`, `quadratic-m4.ts`, `arithmetic-m4.ts`, `financial-m2.ts`, `financial-m4.ts`, `statistics.ts`, `statistics-m4.ts`).
  * **Geometry Part II Answer-Key Audit (`pp. 164–168`):** **100% Complete across Ch. 1–7** (`similarity-areas.ts`, `pythagoras.ts`, `pythagoras-ps2.ts`, `circle-set3.ts`, `constructions*.ts`, `coordinate-ps5.ts`, `coordinate-game.ts`, `trigonometry-applications.ts`, `mensuration.ts`, `mensuration-frustum.ts`, `mensuration-sector.ts`, `mensuration-segments.ts`).
  * **Queued Next Milestones:** (1) Finalize KYC legal pages (`/about`, `/pricing`, `/privacy`, `/terms`, `/refund`), `progress-store.tsx` sync / optional PYQs card -> (2) Wire **Firebase Auth + Cloud Firestore 7-Day Trial Lock + Razorpay/Cashfree Webhook** & deploy for December launch.
* **Agreed Long-Term Build Order:** Complete Geometry Remaining Chapters (`Ch. 1 -> 2 -> 3 -> 4 -> 5`, each with Day-1 Gamification) -> Complete Algebra Part I (`Ch. 1 -> 6` + Gamification) -> Add 3rd Card on `/books/` (`SSC Board PYQs Paper Format`) -> Firebase Auth/Firestore & Razorpay/Cashfree Launch.
* **Deployment Reminder:** Sandbox terminal SSL blocks `git push`; commit locally on `main`, and user pushes via `git push origin main`.
