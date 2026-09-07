# Node Description Batch 1 of 7

Graphify is running in assistant/skill mode (no API key). You are the host
assistant (Claude Code / Codex / Gemini CLI). Read the prompt below and write
your JSON answer to the answer file.

## Prompt

You are documenting nodes in a knowledge graph.
For each entry below, write ONE concise factual plain-language sentence
describing what it is or does. Use only the provided context.
For a code symbol (kind=code-symbol — a function, class, or constant),
describe what the function/symbol does based on its name, source location
and neighbors — e.g. "Resolves the configured ontology profile from graphify.yaml.".
For an entity node (any other kind — e.g. a person, place, event, object),
describe what the entity is and its role, grounded in its type, its
relations (neighbors) and the provided citations/evidence — e.g.
"Lady Carfax, a wealthy heiress who disappears en route to Lausanne.".
Ground entity descriptions in the citations/evidence when present; do not
speculate beyond the context, so a node with no supporting context may be
left out of the reply.
Write every description in English (en). Do not switch languages.
No marketing language.
Respond ONLY with a JSON object mapping each node id (as a string) to its
one-sentence description — no prose, no markdown fences.

- "commit:repo:github.com/codebyaxiom/InstraPlan@5e1dd3eef478ec3398da0eff3c47bd434e1fb3ad": "5e1dd3e feat(instraplan): v1.0 complete multi-role academic planning hub with m…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, main, 40b7262 feat(deploy): add supabase clou…, actions.js, AppContext.jsx, useAppContext.js]
- "branch:repo:github.com/codebyaxiom/InstraPlan#feat/instructor-accomplishment-report": "feat/instructor-accomplishment-report" | kind=Branch | source=git | neighbors=[03598fc feat(ui): add Accomplishment Re…, 07cf21e docs(rules): enforce Human-in-t…, 0adf5d9 fix(footer): raise footer posit…, 0c5e4b4 fix: clarify project filtering …, 107d716 fix(modal): set ConfirmModal z-…, 1a9cf27 fix(footer): enforce true 0-mar…]
- "reports_instructorreportmodal": "InstructorReportModal.jsx" | kind=code-symbol | source=src/components/reports/InstructorReportModal.jsx:L1 | neighbors=[4e015b9 fix(assistant): prevent race co…, 5730909 feat(persistence): add month-by…, 870b5e7 feat(reports): add Grammarly-st…, 9043be3 fix(modal): portal Accomplishme…, 9c1585c feat(schedule): add delete/add …, a105acf fix(refiner): enhance single na…]
- "hooks_useappcontext_useappcontext": "useAppContext()" | kind=code-symbol | source=src/hooks/useAppContext.js:L4 | neighbors=[useAppContext.js, useUpNext.js, AppShell.jsx, Header.jsx, MobileNavBar.jsx, Sidebar.jsx]
- "lib_aireportgenerator": "aiReportGenerator.js" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L1 | neighbors=[4e015b9 fix(assistant): prevent race co…, 870b5e7 feat(reports): add Grammarly-st…, a105acf fix(refiner): enhance single na…, a1cac53 feat(reports): implement Instru…, a9b6c74 feat(ai): support live Gemini A…, b729fa6 feat(schedule): add flexible wo…]
- "reports_reportprintdocument": "ReportPrintDocument.jsx" | kind=code-symbol | source=src/components/reports/ReportPrintDocument.jsx:L1 | neighbors=[0adf5d9 fix(footer): raise footer posit…, 1a9cf27 fix(footer): enforce true 0-mar…, 1c37278 fix(header): enlarge CITCS embl…, 24630f4 fix(print): implement @page mar…, 2840715 style(report): align typography…, 346c5b1 fix(print): eliminate large pag…]
- "context_appcontext": "AppContext.jsx" | kind=code-symbol | source=src/context/AppContext.jsx:L1 | neighbors=[5730909 feat(persistence): add month-by…, 5e1dd3e feat(instraplan): v1.0 complete…, ACTIONS, AppContext, AppProvider(), initialState]
- "lib_api": "api.js" | kind=code-symbol | source=src/lib/api.js:L1 | neighbors=[40b7262 feat(deploy): add supabase clou…, 5e1dd3e feat(instraplan): v1.0 complete…, a1cac53 feat(reports): implement Instru…, bcb8c9d fix(status): display real-time …, api, DEFAULT_ROLES]
- "branch:repo:github.com/codebyaxiom/InstraPlan#main": "main" | kind=Branch | source=git | neighbors=[07cf21e docs(rules): enforce Human-in-t…, 107d716 fix(modal): set ConfirmModal z-…, 2c8f399 feat(mobile): add responsive la…, 40b7262 feat(deploy): add supabase clou…, 5e1dd3e feat(instraplan): v1.0 complete…, 7704c54 docs: add Session Continuation …]
- "commit:repo:github.com/codebyaxiom/InstraPlan@a1cac5371e9f10ea7f7173c487fa528b209e139c": "a1cac53 feat(reports): implement Instructor Monthly Accomplishment Report gener…" | kind=Commit | source=git | neighbors=[7704c54 docs: add Session Continuation …, feat/instructor-accomplishment-report, 870b5e7 feat(reports): add Grammarly-st…, aiReportGenerator.js, api.js, reportTemplate.js]
- "commit:repo:github.com/codebyaxiom/InstraPlan@2c8f399502a576b8f11b9eab08178999099e3208": "2c8f399 feat(mobile): add responsive layout, mobile bottom navigation bar, and …" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, main, bcb8c9d fix(status): display real-time …, AppShell.jsx, Header.jsx, MobileNavBar.jsx]
- "tasks_taskdetailpanel": "TaskDetailPanel.jsx" | kind=code-symbol | source=src/components/tasks/TaskDetailPanel.jsx:L1 | neighbors=[0c5e4b4 fix: clarify project filtering …, 5e1dd3e feat(instraplan): v1.0 complete…, b729fa6 feat(schedule): add flexible wo…, useAppContext(), extractMemoReference(), isOfficialMemoTask()]
- "commit:repo:github.com/codebyaxiom/InstraPlan@107d716751d69668e3c7302cb038dd58ff913e04": "107d716 fix(modal): set ConfirmModal z-index to 9999 and mount at root level so…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, main, 7e31100 docs: add Obsidian Second Brain…, AppShell.jsx, App.jsx, ConfirmModal.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@40b7262801ba25ec2dd63abf80669261a72fec71": "40b7262 feat(deploy): add supabase cloud client, universal api adapter, and git…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, main, 2c8f399 feat(mobile): add responsive la…, api.js, supabase.js, supabase_schema.sql]
- "commit:repo:github.com/codebyaxiom/InstraPlan@b729fa628dfd6a62058b6ffde2a021364033d8a0": "b729fa6 feat(schedule): add flexible workday filtering, weekend memo authorizat…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, a0b15e0 fix(reports): group accomplishm…, aiReportGenerator.js, InstructorReportModal.jsx, ReportPrintDocument.jsx, TaskDetailPanel.jsx]
- "lib_reporttemplate": "reportTemplate.js" | kind=code-symbol | source=src/lib/reportTemplate.js:L1 | neighbors=[870b5e7 feat(reports): add Grammarly-st…, a1cac53 feat(reports): implement Instru…, ACCOMPLISHMENT_CATEGORIES, DEFAULT_FACULTY_PROFILE, DEFAULT_REMARKS, getFacultyProfile()]
- "pages_calendarpage": "CalendarPage.jsx" | kind=code-symbol | source=src/pages/CalendarPage.jsx:L1 | neighbors=[2c8f399 feat(mobile): add responsive la…, 5e1dd3e feat(instraplan): v1.0 complete…, f66f972 fix(calendar): define datedTask…, useAppContext(), formatDueDate(), formatTimeSlot()]
- "src_app": "App.jsx" | kind=code-symbol | source=src/App.jsx:L1 | neighbors=[03598fc feat(ui): add Accomplishment Re…, 107d716 fix(modal): set ConfirmModal z-…, 5e1dd3e feat(instraplan): v1.0 complete…, a1cac53 feat(reports): implement Instru…, AppProvider(), useAppContext()]
- "tasks_taskform": "TaskForm.jsx" | kind=code-symbol | source=src/components/tasks/TaskForm.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, b729fa6 feat(schedule): add flexible wo…, useAppContext(), extractMemoReference(), isOfficialMemoTask(), suggestPriorityFromDueDate()]
- "commit:repo:github.com/codebyaxiom/InstraPlan@0c5e4b44d6135b7c38ea2a241495b3e3938b80cc": "0c5e4b4 fix: clarify project filtering and hero task counts; add inline project…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, RolePage.jsx, ProjectCard.jsx, TaskDetailPanel.jsx, TaskList.jsx, EmptyState.jsx]
- "context_actions_actions": "ACTIONS" | kind=code-symbol | source=src/context/actions.js:L5 | neighbors=[actions.js, AppContext.jsx, projectsReducer.js, rolesReducer.js, scheduleReducer.js, tasksReducer.js]
- "hooks_useupnext": "useUpNext.js" | kind=code-symbol | source=src/hooks/useUpNext.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), DAY_ORDER, useUpNext(), formatTimeSlot(), getCurrentDayOfWeek()]
- "lib_philippineholidays": "philippineHolidays.js" | kind=code-symbol | source=src/lib/philippineHolidays.js:L1 | neighbors=[bb92ba9 feat(reports): add Philippine h…, extractSuspensionReference(), getEasterSunday(), getLastMondayOfAugust(), getMonthHolidays(), getPhilippineHoliday()]
- "server_db": "db.js" | kind=code-symbol | source=server/db.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, dbConfig, __dirname, __filename, getPool(), initDatabase()]
- "server_schema": "schema.sql" | kind=code-symbol | source=server/schema.sql:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, projects, reminders, roles, schedule, subtasks]
- "commit:repo:github.com/codebyaxiom/InstraPlan@03598fccf89274e19a35d32358126d36be79ef69": "03598fc feat(ui): add Accomplishment Report button directly to Sidebar navigati…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, 9043be3 fix(modal): portal Accomplishme…, AppShell.jsx, Sidebar.jsx, App.jsx, 870b5e7 feat(reports): add Grammarly-st…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@870b5e75474364f9571f98d75c6b4f0c461f8aeb": "870b5e7 feat(reports): add Grammarly-style AI Writing Assistant with tone modes…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, 03598fc feat(ui): add Accomplishment Re…, aiReportGenerator.js, reportTemplate.js, InstructorReportModal.jsx, a1cac53 feat(reports): implement Instru…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@bb92ba929afb2d382bf186f37dd09254f6049427": "bb92ba9 feat(reports): add Philippine holiday and suspension memo handling with…" | kind=Commit | source=git | neighbors=[a0b15e0 fix(reports): group accomplishm…, feat/instructor-accomplishment-report, 0c5e4b4 fix: clarify project filtering …, aiReportGenerator.js, philippineHolidays.js, InstructorReportModal.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@bcb8c9d87f1c480272d5a03f95e1c63a377420f1": "bcb8c9d fix(status): display real-time dynamic database sync status (Supabase/M…" | kind=Commit | source=git | neighbors=[2c8f399 feat(mobile): add responsive la…, feat/instructor-accomplishment-report, main, cdb1904 feat(vite): expose Vercel Supab…, StatusBar.jsx, api.js]
- "commit:repo:github.com/codebyaxiom/InstraPlan@cdb1904d64972ea1559d1ad2bf5524cf3379ffdd": "cdb1904 feat(vite): expose Vercel Supabase integration env variables in build d…" | kind=Commit | source=git | neighbors=[bcb8c9d fix(status): display real-time …, feat/instructor-accomplishment-report, main, 107d716 fix(modal): set ConfirmModal z-…, supabase.js, vite.config.js]
- "layout_appshell": "AppShell.jsx" | kind=code-symbol | source=src/components/layout/AppShell.jsx:L1 | neighbors=[03598fc feat(ui): add Accomplishment Re…, 107d716 fix(modal): set ConfirmModal z-…, 2c8f399 feat(mobile): add responsive la…, 5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), AppShell()]
- "lib_dateutils": "dateUtils.js" | kind=code-symbol | source=src/lib/dateUtils.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, formatDueDate(), formatDuration(), formatTimeSlot(), getCurrentDayOfWeek(), timeToMinutes()]
- "lib_dateutils_formattimeslot": "formatTimeSlot()" | kind=code-symbol | source=src/lib/dateUtils.js:L59 | neighbors=[useUpNext.js, dateUtils.js, CalendarPage.jsx, ScheduleCard.jsx, WeeklyGrid.jsx, TaskDetailPanel.jsx]
- "pages_rolepage": "RolePage.jsx" | kind=code-symbol | source=src/pages/RolePage.jsx:L1 | neighbors=[0c5e4b4 fix: clarify project filtering …, 2c8f399 feat(mobile): add responsive la…, 5e1dd3e feat(instraplan): v1.0 complete…, a1cac53 feat(reports): implement Instru…, useAppContext(), RolePage()]
- "schedule_weeklygrid": "WeeklyGrid.jsx" | kind=code-symbol | source=src/components/schedule/WeeklyGrid.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), formatTimeSlot(), timeToMinutes(), DAYS, WeeklyGrid()]
- "server_db_getpool": "getPool()" | kind=code-symbol | source=server/db.js:L150 | neighbors=[projects.js, roles.js, schedule.js, subtasks.js, tasks.js, db.js]
- "server_index": "index.js" | kind=code-symbol | source=server/index.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, initDatabase(), app, __dirname, __filename, startServer()]
- "server_supabase_schema": "supabase_schema.sql" | kind=code-symbol | source=server/supabase_schema.sql:L1 | neighbors=[40b7262 feat(deploy): add supabase clou…, public.projects, public.roles, public.schedule, public.subtasks, public.tasks]
- "commit:repo:github.com/codebyaxiom/InstraPlan@4e015b9e4f7b3d3102f4bd342b6a13cd66851509": "4e015b9 fix(assistant): prevent race conditions, keep assistant open for instan…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, 5f8b51c fix(print): isolate print docum…, aiReportGenerator.js, InstructorReportModal.jsx, c1aa4be fix(assistant): make all 4 rewr…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@5730909ae8725c78248d18274e84f6a7eaae1331": "5730909 feat(persistence): add month-by-month auto-saving, fix AI Rewrite trigg…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, 9c1585c feat(schedule): add delete/add …, AppContext.jsx, InstructorReportModal.jsx, 9043be3 fix(modal): portal Accomplishme…]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\Projects\web_projects\InstraPlan\.graphify\description-instructions\batch-000.json

Keep each description factual and concise (one sentence). No markdown, no prose
outside the JSON object. It is acceptable to omit a node if context is
insufficient — but include every node you can ground confidently.

Example answer format:
```json
{
  "node_id_1": "Resolves the configured ontology profile from graphify.yaml.",
  "node_id_2": "Colonel James Barclay, an antagonist in The Crooked Man."
}
```
