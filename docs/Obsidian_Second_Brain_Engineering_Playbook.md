# 🧠 Software Engineering & Production Deployment Playbook
**Tags:** #software-engineering #devops #git #deployment #best-practices  
**Project Reference:** [[InstraPlan]]  
**Date:** 2026-08-16  

---

## 🎯 1. The 3-Tier Environment Standard

In professional software development, code transitions through three distinct environments to guarantee zero downtime and prevent bugs on live users.

```
┌────────────────────────────┐      ┌────────────────────────────┐      ┌────────────────────────────┐
│ 1. Localhost (Development) │ ───► │ 2. Staging / Preview       │ ───► │ 3. Production (Live)       │
│ Your Machine               │      │ Branch Deployment (Vercel) │      │ instra-plan.vercel.app     │
│ Fast edits & local test    │      │ Bug reproduction & QA test │      │ Real users & live database │
└────────────────────────────┘      └────────────────────────────┘      └────────────────────────────┘
```

---

## 📖 2. Core Concepts & Vocabulary

### A. Feature Branching (`git checkout -b <branch-name>`)
* **Concept:** You never make experimental changes or test unstable fixes directly on `main`.
* **Standard:** Create a short-lived branch for every bugfix (`fix/modal-zindex`) or feature (`feat/calendar-export`).

### B. Staging Environment / Preview Deployments
* **Concept:** An exact replica of production hosted on a private cloud URL.
* **Mechanism:** When you push a non-main branch, Vercel automatically generates an isolated preview URL (e.g. `instraplan-git-fix-modal.vercel.app`).
* **Purpose:** Allows you to test responsive design on physical mobile devices and verify database interactions safely before affecting live users.

### C. Pull Requests (PR) & Merging
* **Concept:** "Mixing" the tested fix into production.
* **Mechanism:** Open a PR on GitHub comparing your feature branch to `main`. After reviewing or confirming the preview link works, click **Merge**.

### D. Zero-Downtime Deployment (Blue-Green)
* **Concept:** Instant switchover without users experiencing loading screens or 500 error pages.
* **Mechanism:** The cloud builds the new bundle in the background; once healthy, traffic is routed to the new version in milliseconds.

---

## 🛠️ 3. Step-by-Step Production Bugfix Workflow

Whenever a bug is reported or a new feature is requested:

```bash
# 1. Ensure you have the latest production code
git checkout main
git pull origin main

# 2. Create and switch to a dedicated fix branch
git checkout -b fix/issue-description

# 3. Write code, test locally on localhost:5173

# 4. Commit and push the branch to GitHub
git add .
git commit -m "fix(component): detailed description of fix"
git push origin fix/issue-description
```

```
5. Open the automatic Vercel Preview URL generated in your GitHub PR.
6. Test on Phone / Browser to confirm the bug is resolved.
7. Merge the Pull Request on GitHub.
8. Vercel automatically promotes the code to Production (instra-plan.vercel.app).
```

---

## 🛡️ 4. Golden Rules of Production Engineering

1. **Protect the `main` Branch:** Treat `main` as unbreakable. It represents what live users see right now.
2. **Never Run Destructive SQL on Production:** Test schema changes and migrations on a development/staging database before running them on production tables.
3. **Always Verify on Mobile Previews:** Because desktop DevTools don't emulate actual mobile touch events or keyboard popups, always open the Preview URL on a physical device.
4. **Use Dynamic Fallbacks:** When cloud services are unreachable or unconfigured, gracefully fall back to local storage or informative UI feedback rather than throwing blank white screens.
