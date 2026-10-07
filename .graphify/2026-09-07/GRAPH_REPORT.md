# Graph Report - .  (2026-08-22)

## Corpus Check
- 79 files · ~86,210 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 224 nodes · 415 edges · 11 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: contains: 120 · MODIFIES: 116 · imports: 74 · ON_BRANCH: 52 · PARENT_OF: 39 · references: 11 · calls: 3


## Input Scope
- Requested: auto
- Resolved: committed (source: default-auto)
- Included files: 79 · Candidates: 85
- Excluded: 67 untracked · 15760 ignored · 0 sensitive · 0 missing committed
- Recommendation: Use --scope all or graphify.yaml inputs.corpus for a knowledge-base folder.

## Graph Freshness
- Built from Git commit: `81a2d7d`
- Compare this hash to `git rev-parse HEAD` before trusting freshness-sensitive graph output.
## God Nodes (most connected - your core abstractions)
1. `useAppContext()` - 24 edges
2. `ACTIONS` - 7 edges
3. `getPool()` - 6 edges
4. `formatTimeSlot()` - 6 edges
5. `tasks` - 5 edges
6. `formatDueDate()` - 5 edges
7. `roles` - 4 edges
8. `public.roles` - 4 edges
9. `public.tasks` - 4 edges
10. `timeToMinutes()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `03598fc feat(ui): add Accomplishment Report button directly to Sidebar navigation` --ON_BRANCH--> `feat/instructor-accomplishment-report`  [EXTRACTED]
  git → git  _Bridges community 3 → community 4_
- `03598fc feat(ui): add Accomplishment Report button directly to Sidebar navigation` --PARENT_OF--> `9043be3 fix(modal): portal Accomplishment Report modal directly to document.body with fixed inset and high z-index`  [EXTRACTED]
  git → git  _Bridges community 3 → community 1_
- `07cf21e docs(rules): enforce Human-in-the-Loop Review Gate for staging preview before production merge` --ON_BRANCH--> `feat/instructor-accomplishment-report`  [EXTRACTED]
  git → git  _Bridges community 5 → community 4_
- `40b7262 feat(deploy): add supabase cloud client, universal api adapter, and github pages auto-deploy workflow` --ON_BRANCH--> `feat/instructor-accomplishment-report`  [EXTRACTED]
  git → git  _Bridges community 0 → community 4_
- `40b7262 feat(deploy): add supabase cloud client, universal api adapter, and github pages auto-deploy workflow` --ON_BRANCH--> `main`  [EXTRACTED]
  git → git  _Bridges community 0 → community 5_

## Communities

### Community 0 - "Community 0"
Cohesion: 0.05
Nodes (11): 40b7262 feat(deploy): add supabase cloud client, universal api adapter, and github pages auto-deploy workflow, 5e1dd3e feat(instraplan): v1.0 complete multi-role academic planning hub with mysql, calendar, timetable, and toast feedback, PRIORITY_CONFIG, sortTasks(), suggestPriorityFromDueDate(), router, router, router (+3 more)

### Community 1 - "Community 1"
Cohesion: 0.13
Nodes (22): 4e015b9 fix(assistant): prevent race conditions, keep assistant open for instant style switching, and add Revert Original button, 5730909 feat(persistence): add month-by-month auto-saving, fix AI Rewrite trigger, dark tone dropdown, and active role restore, 870b5e7 feat(reports): add Grammarly-style AI Writing Assistant with tone modes and per-row rewrite, 9043be3 fix(modal): portal Accomplishment Report modal directly to document.body with fixed inset and high z-index, 9c1585c feat(schedule): add delete/add class slot controls for half-day adjustments and enhance AI popup, a105acf fix(refiner): enhance single narrative refiner with offline NLP transformer and robust state sync, a1cac53 feat(reports): implement Instructor Monthly Accomplishment Report generator with AI synthesis and print layout, a9b6c74 feat(ai): support live Gemini API key connection, dynamic model discovery, and expanded grammar rules (+14 more)

### Community 2 - "Community 2"
Cohesion: 0.09
Nodes (9): DAY_ORDER, useUpNext(), formatDueDate(), formatDuration(), formatTimeSlot(), getCurrentDayOfWeek(), timeToMinutes(), DAYS_OF_WEEK (+1 more)

### Community 3 - "Community 3"
Cohesion: 0.08
Nodes (7): 03598fc feat(ui): add Accomplishment Report button directly to Sidebar navigation, AppProvider(), useAppContext(), DAY_TABS, COLOR_PRESETS, ICON_OPTIONS, DAYS_OF_WEEK

### Community 4 - "Community 4"
Cohesion: 0.25
Nodes (19): feat/instructor-accomplishment-report, 0adf5d9 fix(footer): raise footer position by 4mm and add solid bottom green padding to prevent edge clipping, 1a9cf27 fix(footer): enforce true 0-margin full-bleed footer banner with raised contact text inside green bar, 1c37278 fix(header): enlarge CITCS emblem size and align height proportionally with QSU flame seal, 24630f4 fix(print): implement @page margin offsets with zero-margin fixed banners for complete multi-page clearance, 2840715 style(report): align typography and layout 100% with official QSU Bookman Old Style DOCX standard, 346c5b1 fix(print): eliminate large page gaps by allowing natural row breaks and compacting academic table padding, 411691d fix(print): fix CITCS logo size and resolve header/footer content overlap across all pages (+11 more)

### Community 5 - "Community 5"
Cohesion: 0.15
Nodes (12): main, 07cf21e docs(rules): enforce Human-in-the-Loop Review Gate for staging preview before production merge, 107d716 fix(modal): set ConfirmModal z-index to 9999 and mount at root level so it renders on top of RoleManager, 2c8f399 feat(mobile): add responsive layout, mobile bottom navigation bar, and slide-in drawer, 7704c54 docs: add Session Continuation Summary for new chat transition, 7e31100 docs: add Obsidian Second Brain production engineering & staging playbook, abf0cb9 initial commit: InstraPlan setup, bcb8c9d fix(status): display real-time dynamic database sync status (Supabase/MySQL/LocalStorage) (+4 more)

### Community 6 - "Community 6"
Cohesion: 0.13
Nodes (10): ACTIONS, AppContext, initialState, initialUIState, projectsReducer(), rolesReducer(), scheduleReducer(), subtasksReducer() (+2 more)

### Community 7 - "Community 7"
Cohesion: 0.14
Nodes (7): api, DEFAULT_ROLES, DEFAULT_SCHEDULE, DEFAULT_TASKS, getDatabaseStatus(), LS_KEYS, isSupabaseConfigured

### Community 8 - "Community 8"
Cohesion: 0.20
Nodes (8): dbConfig, __dirname, __filename, initDatabase(), seedDefaultData(), app, __dirname, __filename

### Community 9 - "Community 9"
Cohesion: 0.57
Nodes (6): projects, reminders, roles, schedule, subtasks, tasks

### Community 10 - "Community 10"
Cohesion: 0.67
Nodes (5): public.projects, public.roles, public.schedule, public.subtasks, public.tasks

## Knowledge Gaps
- **27 isolated node(s):** `__filename`, `__dirname`, `dbConfig`, `__filename`, `__dirname` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAppContext()` connect `Community 3` to `Community 6`, `Community 2`, `Community 5`, `Community 7`, `Community 1`, `Community 0`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **What connects `__filename`, `__dirname`, `dbConfig` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.05391120507399577 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.1349206349206349 - nodes in this community are weakly interconnected._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.08831908831908832 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Should `Community 6` be split into smaller, more focused modules?**
  _Cohesion score 0.13157894736842105 - nodes in this community are weakly interconnected._