# 🧠 Second Brain Integration & Engineering Rules

## 1. Core Philosophy
- **Obsidian Second Brain** is the central, single source of truth for all architectural decisions, blueprints, playbooks, and learnings.
- Every architectural choice, debugging pattern, and UI standard must be documented and formatted for seamless sync into the Obsidian Second Brain.

## 2. Production & Git Deployment Protocol (3-Tier Human-in-the-Loop Standard)
1. **Never Merge Directly to `main` without User Approval:**
   - **Step 1: Local Development & Build Verification:**
     - Code and test locally on `localhost:5173`.
     - Run `npm run build` to guarantee 0 compile/type/runtime errors.
   - **Step 2: Staging & Preview Deployment:**
     - Push code to a dedicated `fix/*` or `feat/*` branch on GitHub.
     - Vercel automatically generates an isolated **Preview URL**.
   - **Step 3: User Acceptance Review Gate (MANDATORY):**
     - Present the **Preview URL link** and a summary of changes directly to the **USER**.
     - STOP and wait for the USER to test the preview on their phone/browser and give explicit approval.
   - **Step 4: Production Promotion:**
     - Only after the user confirms approval, merge the branch into `main` for zero-downtime deployment to `instra-plan.vercel.app`.

## 3. UI & UX Quality Standard
- Premium glassmorphism design with responsive mobile support (thumb navigation, overlay drawers, touch-friendly modals).
- Non-intrusive feedback: Always use Toast notifications and themed Confirm Modals instead of browser-native `alert()` or `window.confirm()`.

## 4. Database Architecture
- Multi-environment fallback: Supabase Cloud (Live) ➔ Local MySQL (Dev) ➔ Browser LocalStorage (Offline).
- Zero data loss: Provide non-destructive migration scripts when moving between databases.

## 5. Knowledge Compounding
- Document any new reusable components, API patterns, or DevOps workflows into `docs/` and Obsidian-ready markdown files.
