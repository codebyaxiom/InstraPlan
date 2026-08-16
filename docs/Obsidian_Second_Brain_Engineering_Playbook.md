# 🧠 Software Engineering & Production Deployment Playbook
**Tags:** #software-engineering #devops #git #deployment #best-practices #code-review  
**Project Reference:** [[InstraPlan]]  
**Date:** 2026-08-16  

---

## 🎯 1. The 3-Tier Human-in-the-Loop Standard

In professional software engineering, **code NEVER goes directly into production without human review**. The developer (or AI) creates a Preview, and the Product Owner / Tech Lead (YOU) tests and approves it before anything touches live users.

```
┌────────────────────────────┐      ┌────────────────────────────┐      ┌────────────────────────────┐      ┌────────────────────────────┐
│ 1. Localhost (Development) │ ───► │ 2. Staging / Preview Link  │ ───► │ 3. User Review & Approval  │ ───► │ 4. Production (Live Users) │
│ Your Machine               │      │ Isolated Branch on Vercel  │      │ You test on Phone/PC       │      │ instra-plan.vercel.app     │
│ Fast edits & local build   │      │ Real cloud environment     │      │ "Looks great, merge it!"   │      │ Zero-downtime switchover   │
└────────────────────────────┘      └────────────────────────────┘      └────────────────────────────┘      └────────────────────────────┘
```

---

## 📖 2. Core Concepts & Vocabulary

### A. Feature Branching (`git checkout -b <branch-name>`)
* **Concept:** Never make experimental changes or test unstable fixes directly on `main`.
* **Standard:** Create a short-lived branch for every bugfix (`fix/calendar-crash`) or feature (`feat/syllabus-ai`).

### B. Staging Environment / Preview Deployments
* **Concept:** An exact replica of production hosted on a private cloud URL.
* **Mechanism:** When a branch is pushed, Vercel automatically generates an isolated preview URL (e.g. `instraplan-git-fix-calendar-codebyaxiom.vercel.app`).
* **Purpose:** Allows you to test responsive design on physical mobile devices and verify database interactions safely before affecting live users.

### C. Human-in-the-Loop Review Gate (MANDATORY)
* **Concept:** The agent/developer gives the **Preview URL** to you.
* **Action:** You open the preview on your device, test the fix/feature, and verify nothing broke.
* **Rule:** The agent **MUST STOP and wait** for your explicit approval (`"Approved"`, `"Merge it"`, or feedback) before touching `main`.

### D. Pull Requests (PR) & Merging
* **Concept:** "Mixing" the tested fix into production.
* **Mechanism:** Once approved, merge the branch into `main`.

### E. Zero-Downtime Deployment (Blue-Green)
* **Concept:** Instant switchover without users experiencing loading screens or 500 error pages.
* **Mechanism:** Vercel builds the new bundle in the background; once healthy, traffic is routed to the new version in milliseconds.

---

## 🛠️ 3. Step-by-Step Production Workflow (From Now On)

Whenever a bug is reported or a new feature is requested:

```bash
# 1. Ensure you have latest production code
git checkout main
git pull origin main

# 2. Create and switch to a dedicated branch
git checkout -b fix/issue-description

# 3. Write code, test locally on localhost:5173
# 4. Run automated build test
npm run build

# 5. Commit and push the branch to GitHub
git add .
git commit -m "fix(component): detailed description of fix"
git push origin fix/issue-description
```

```
6. Agent provides YOU with the live Vercel Preview URL.
7. YOU test on your phone/browser.
8. YOU give the green light ("Approved!").
9. Agent merges the branch into main.
10. Live production (instra-plan.vercel.app) updates automatically with 0 downtime!
```

---

## 🛡️ 4. Golden Rules of Production Engineering

1. **User is the Gatekeeper:** No automated or agent push directly to `main` without providing a preview link and getting user sign-off.
2. **Protect the `main` Branch:** Treat `main` as unbreakable. It represents what live users see right now.
3. **Never Run Destructive SQL on Production:** Test schema changes and migrations on a development/staging database before running them on production tables.
4. **Always Verify on Mobile Previews:** Because desktop DevTools don't emulate actual mobile touch events or keyboard popups, always open the Preview URL on a physical device.
5. **Use Dynamic Fallbacks:** When cloud services are unreachable or unconfigured, gracefully fall back to local storage or informative UI feedback rather than throwing blank white screens.
