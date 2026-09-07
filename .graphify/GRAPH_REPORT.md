# Graph Report - .  (2026-09-07)

## Corpus Check
- label mode - file stats not available

## Summary
- 244 nodes · 473 edges · 11 communities detected
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output
- Edge kinds: MODIFIES: 134 · contains: 130 · imports: 83 · ON_BRANCH: 61 · PARENT_OF: 48 · references: 11 · calls: 6


## Graph Freshness
- Built from Git commit: `0c5e4b4`
- Compare this hash to `git rev-parse HEAD` before trusting freshness-sensitive graph output.
## God Nodes (most connected - your core abstractions)
1. `useAppContext()` - 24 edges
2. `ACTIONS` - 7 edges
3. `getPool()` - 6 edges
4. `formatTimeSlot()` - 6 edges
5. `tasks` - 5 edges
6. `formatDueDate()` - 5 edges
7. `getMonthHolidays()` - 5 edges
8. `roles` - 4 edges
9. `public.roles` - 4 edges
10. `public.tasks` - 4 edges

## Surprising Connections (you probably didn't know these)
- `03598fc feat(ui): add Accomplishment Report button directly to Sidebar navigation` --ON_BRANCH--> `feat/instructor-accomplishment-report`  [EXTRACTED]
  git → git  _Bridges community 3 → community 2_
- `03598fc feat(ui): add Accomplishment Report button directly to Sidebar navigation` --PARENT_OF--> `9043be3 fix(modal): portal Accomplishment Report modal directly to document.body with fixed inset and high z-index`  [EXTRACTED]
  git → git  _Bridges community 3 → community 1_
- `07cf21e docs(rules): enforce Human-in-the-Loop Review Gate for staging preview before production merge` --ON_BRANCH--> `feat/instructor-accomplishment-report`  [EXTRACTED]
  git → git  _Bridges community 0 → community 2_
- `4e015b9 fix(assistant): prevent race conditions, keep assistant open for instant style switching, and add Revert Original button` --ON_BRANCH--> `feat/instructor-accomplishment-report`  [EXTRACTED]
  git → git  _Bridges community 1 → community 2_
- `7704c54 docs: add Session Continuation Summary for new chat transition` --PARENT_OF--> `a1cac53 feat(reports): implement Instructor Monthly Accomplishment Report generator with AI synthesis and print layout`  [EXTRACTED]
  git → git  _Bridges community 0 → community 1_

## Communities

### Community 0 - "Main Releases & Core Architecture"
Cohesion: 0.07
Nodes (15): main, 07cf21e docs(rules): enforce Human-in-the-Loop Review Gate for staging preview before production merge, 107d716 fix(modal): set ConfirmModal z-index to 9999 and mount at root level so it renders on top of RoleManager, 2c8f399 feat(mobile): add responsive layout, mobile bottom navigation bar, and slide-in drawer, 40b7262 feat(deploy): add supabase cloud client, universal api adapter, and github pages auto-deploy workflow, 5e1dd3e feat(instraplan): v1.0 complete multi-role academic planning hub with mysql, calendar, timetable, and toast feedback, 7704c54 docs: add Session Continuation Summary for new chat transition, 7e31100 docs: add Obsidian Second Brain production engineering & staging playbook (+7 more)

### Community 1 - "AI Accomplishment Report & Holidays"
Cohesion: 0.11
Nodes (28): 4e015b9 fix(assistant): prevent race conditions, keep assistant open for instant style switching, and add Revert Original button, 5730909 feat(persistence): add month-by-month auto-saving, fix AI Rewrite trigger, dark tone dropdown, and active role restore, 870b5e7 feat(reports): add Grammarly-style AI Writing Assistant with tone modes and per-row rewrite, 9043be3 fix(modal): portal Accomplishment Report modal directly to document.body with fixed inset and high z-index, 9c1585c feat(schedule): add delete/add class slot controls for half-day adjustments and enhance AI popup, a105acf fix(refiner): enhance single narrative refiner with offline NLP transformer and robust state sync, a1cac53 feat(reports): implement Instructor Monthly Accomplishment Report generator with AI synthesis and print layout, a9b6c74 feat(ai): support live Gemini API key connection, dynamic model discovery, and expanded grammar rules (+20 more)

### Community 2 - "Official Print Engine & Letterhead"
Cohesion: 0.15
Nodes (28): feat/instructor-accomplishment-report, 0adf5d9 fix(footer): raise footer position by 4mm and add solid bottom green padding to prevent edge clipping, 0c5e4b4 fix: clarify project filtering and hero task counts; add inline project selector in task detail, 1a9cf27 fix(footer): enforce true 0-margin full-bleed footer banner with raised contact text inside green bar, 1c37278 fix(header): enlarge CITCS emblem size and align height proportionally with QSU flame seal, 24630f4 fix(print): implement @page margin offsets with zero-margin fixed banners for complete multi-page clearance, 2840715 style(report): align typography and layout 100% with official QSU Bookman Old Style DOCX standard, 346c5b1 fix(print): eliminate large page gaps by allowing natural row breaks and compacting academic table padding (+20 more)

### Community 3 - "App Shell, Navigation & Forms"
Cohesion: 0.07
Nodes (7): 03598fc feat(ui): add Accomplishment Report button directly to Sidebar navigation, AppProvider(), useAppContext(), DAY_TABS, COLOR_PRESETS, ICON_OPTIONS, DAYS_OF_WEEK

### Community 4 - "Date Utilities, Schedule & Timetable"
Cohesion: 0.10
Nodes (9): DAY_ORDER, useUpNext(), formatDueDate(), formatDuration(), formatTimeSlot(), getCurrentDayOfWeek(), timeToMinutes(), DAYS_OF_WEEK (+1 more)

### Community 5 - "Express Backend REST API Routes"
Cohesion: 0.10
Nodes (14): router, router, router, router, router, dbConfig, __dirname, __filename (+6 more)

### Community 6 - "Global State Management & Reducers"
Cohesion: 0.13
Nodes (10): ACTIONS, AppContext, initialState, initialUIState, projectsReducer(), rolesReducer(), scheduleReducer(), subtasksReducer() (+2 more)

### Community 7 - "Task Management, Priority & Memos"
Cohesion: 0.14
Nodes (5): extractMemoReference(), isOfficialMemoTask(), PRIORITY_CONFIG, sortTasks(), suggestPriorityFromDueDate()

### Community 8 - "Universal API Client & Status Sync"
Cohesion: 0.17
Nodes (6): api, DEFAULT_ROLES, DEFAULT_SCHEDULE, DEFAULT_TASKS, getDatabaseStatus(), LS_KEYS

### Community 9 - "MySQL Relational Database Schema"
Cohesion: 0.57
Nodes (6): projects, reminders, roles, schedule, subtasks, tasks

### Community 10 - "Supabase Cloud PostgreSQL Schema"
Cohesion: 0.67
Nodes (5): public.projects, public.roles, public.schedule, public.subtasks, public.tasks

## Knowledge Gaps
- **27 isolated node(s):** `__filename`, `__dirname`, `dbConfig`, `__filename`, `__dirname` (+22 more)
  These have ≤1 connection - possible missing edges or undocumented components.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAppContext()` connect `App Shell, Navigation & Forms` to `Global State Management & Reducers`, `Date Utilities, Schedule & Timetable`, `Main Releases & Core Architecture`, `Universal API Client & Status Sync`, `AI Accomplishment Report & Holidays`, `Task Management, Priority & Memos`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Why does `isOfficialMemoTask()` connect `Task Management, Priority & Memos` to `AI Accomplishment Report & Holidays`?**
  _High betweenness centrality (0.004) - this node is a cross-community bridge._
- **What connects `__filename`, `__dirname`, `dbConfig` to the rest of the system?**
  _27 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Main Releases & Core Architecture` be split into smaller, more focused modules?**
  _Cohesion score 0.06871035940803383 - nodes in this community are weakly interconnected._
- **Should `AI Accomplishment Report & Holidays` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Should `App Shell, Navigation & Forms` be split into smaller, more focused modules?**
  _Cohesion score 0.07407407407407407 - nodes in this community are weakly interconnected._
- **Should `Date Utilities, Schedule & Timetable` be split into smaller, more focused modules?**
  _Cohesion score 0.10276679841897234 - nodes in this community are weakly interconnected._