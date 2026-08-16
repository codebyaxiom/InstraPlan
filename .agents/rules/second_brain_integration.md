# 🧠 Second Brain Integration & Engineering Rules

## 1. Core Philosophy
- **Obsidian Second Brain** is the central, single source of truth for all architectural decisions, blueprints, playbooks, and learnings.
- Every architectural choice, debugging pattern, and UI standard must be documented and formatted for seamless sync into the Obsidian Second Brain.

## 2. Production & Development Protocol
1. **Never Debug Directly on Production:**
   - Always follow the 3-Tier standard: `Localhost` ➔ `Preview / Staging Branch` ➔ `Production (main)`.
   - Protect the `main` branch with Pull Requests (PR).
2. **UI & UX Quality Standard:**
   - Premium glassmorphism design with responsive mobile support (thumb navigation, overlay drawers, touch-friendly modals).
   - Non-intrusive feedback: Always use Toast notifications and themed Confirm Modals instead of browser-native `alert()` or `window.confirm()`.
3. **Database Architecture:**
   - Multi-environment fallback: Supabase Cloud (Live) ➔ Local MySQL (Dev) ➔ Browser LocalStorage (Offline).
   - Zero data loss: Provide migration scripts when moving between databases.
4. **Knowledge Compounding:**
   - Document any new reusable components, API patterns, or DevOps workflows into `docs/` and Obsidian-ready markdown files.
