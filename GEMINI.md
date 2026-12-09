---
description: Persistent PWA workspace rules, quota-saving workflow, and pre-execution model recommendation protocol.
---

# Ganit3D SSC PWA — Persistent Agent Workflow & Quota Rules

## 1. Core Project & Communication Constraints
- Respond concisely in **Hindi** with clickable forward-slash `file:///` links.
- Never run `git push` unless explicitly instructed by the user.
- Keep `src/lib/progress-store.tsx` (`setState(loaded)`) untouched unless specifically asked to refactor progress storage.
- Work strictly **module-by-module / milestone-by-milestone** — wait for user review before moving to the next module or launching unrelated wide changes.

## 2. Pre-Execution Model Recommendation Workflow (Always Follow on New Major Tasks)
When the user proposes a **new substantial task** (e.g., backend/API/Auth/payment setup, building/refactoring a multi-file feature, full audit, or complex debugging):
1. Briefly state the **Recommended Model** for that task (so the user can switch models in Antigravity before burning heavy credits) and a 1-line **Plan / Estimated Effort**.
2. Wait for the user's go-ahead (`"Go ahead"`, `"आगे बढ़ो"`, `"शुरू करो"`, etc.) before executing heavy edits or subagents.
3. *(Skip this pause only for simple clarifications, trivial 1-file tweaks, or when the user has already picked a model and said "Go ahead".)*

### Model Selection Guide for This PWA
- **Light UI tweaks, copy/text edits, small bug fixes:** Recommend lighter thinking / mid-tier (`Gemini 4 Hydrogen Low/Medium`, or `Claude Sonnet 5.5` on Paid Pro).
- **Multi-file feature build, Next.js API routes, Auth/DB wiring, 3D stage edits:** Recommend balanced coding tier (`Gemini 4 Hydrogen High`, `Gemini 4 Neon`, or `Claude Sonnet 5.5`).
- **System architecture, full-chapter/app audits, complex multi-file debugging:** Recommend flagship (`Gemini 4 Carbon` or `Claude Opus 5.5` on Paid Pro; `Gemini 4 Hydrogen High` on Jio/standard).

## 3. Quota-Saving Execution Rules
1. **Batch Browser QA:** Do not trigger live browser subagents after every tiny edit. Batch 2–4 related fixes together and run one consolidated Desktop (`1280x800`) + Mobile (`390x844`) pass (`Model: "flash"` for `browser` subagents).
2. **Keep Context Lean (`/compact`):** Proactively remind the user to use `/compact` or open a fresh conversation when switching to a major new milestone or when a thread grows very long.
3. **Targeted Tool Calls:** Use targeted line reads (`StartLine`/`EndLine`) and single subagents instead of redundant file dumps or parallel duplicate loops.

## 4. Active Resume Checkpoint (Auto-Updated Across Email Switches)
- **Baseline Git Commit:** Algebra Part I (`Ch. 1–6`) Answer-Key verified 100% (`pp. 169–176`) + Geometry (`Ch. 1–7`) built (`52` modules total).
- **Algebra Answer-Key Verification Summary (`pp. 169–176` — Verified & Committed):**
  - **Ch. 1 (`Linear Equations`), Ch. 2 (`Quadratic Equations`), Ch. 3 (`Arithmetic Progression`), Ch. 4 (`Financial Planning`), Ch. 5 (`Probability`), Ch. 6 (`Statistics`):** Cross-checked 100% against official Marathi & English Answer Keys (`pp. 169–176`); `Ch. 6 Statistics` also passed KaTeX + Desktop/Mobile 3D QA.
- **NEXT STEP:** Receive **Geometry (Math Part II) Answer Key PDF** from user -> verify **Geometry Ch. 1–7** (`Similarity`, `Pythagoras`, `Circle`, `Constructions`, `Coordinate Geometry`, `Trigonometry`, `Mensuration`) chapter-by-chapter -> Finalize **Frontend KYC Legal Pages / Progress Sync / PYQs decision** -> Wire **Backend (Firebase Auth + Cloud Firestore 7-Day Trial Lock + Razorpay/Cashfree Webhook + Deploy)** for December launch.
