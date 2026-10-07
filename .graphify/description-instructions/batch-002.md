# Node Description Batch 3 of 7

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

- "lib_dateutils_timetominutes": "timeToMinutes()" | kind=code-symbol | source=src/lib/dateUtils.js:L81 | neighbors=[useUpNext.js, dateUtils.js, ScheduleList.jsx, WeeklyGrid.jsx]
- "lib_philippineholidays_getphilippineholiday": "getPhilippineHoliday()" | kind=code-symbol | source=src/lib/philippineHolidays.js:L149 | neighbors=[aiReportGenerator.js, philippineHolidays.js, getMonthHolidays(), InstructorReportModal.jsx]
- "lib_priorityutils": "priorityUtils.js" | kind=code-symbol | source=src/lib/priorityUtils.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, PRIORITY_CONFIG, sortTasks(), suggestPriorityFromDueDate()]
- "pages_schedulepage": "SchedulePage.jsx" | kind=code-symbol | source=src/pages/SchedulePage.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), DAY_TABS, SchedulePage()]
- "reducers_tasksreducer": "tasksReducer.js" | kind=code-symbol | source=src/context/reducers/tasksReducer.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, ACTIONS, subtasksReducer(), tasksReducer()]
- "schedule_schedulecard": "ScheduleCard.jsx" | kind=code-symbol | source=src/components/schedule/ScheduleCard.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), formatTimeSlot(), ScheduleCard()]
- "schedule_scheduleform": "ScheduleForm.jsx" | kind=code-symbol | source=src/components/schedule/ScheduleForm.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), DAYS_OF_WEEK, ScheduleForm()]
- "schedule_schedulelist": "ScheduleList.jsx" | kind=code-symbol | source=src/components/schedule/ScheduleList.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, timeToMinutes(), DAYS_OF_WEEK, ScheduleList()]
- "server_schema_roles": "roles" | kind=code-symbol | source=server/schema.sql:L9 | neighbors=[schema.sql, projects, schedule, tasks]
- "server_supabase_schema_public_roles": "public.roles" | kind=code-symbol | source=server/supabase_schema.sql:L7 | neighbors=[supabase_schema.sql, public.projects, public.schedule, public.tasks]
- "server_supabase_schema_public_tasks": "public.tasks" | kind=code-symbol | source=server/supabase_schema.sql:L31 | neighbors=[supabase_schema.sql, public.subtasks, public.projects, public.roles]
- "tasks_tasklist": "TaskList.jsx" | kind=code-symbol | source=src/components/tasks/TaskList.jsx:L1 | neighbors=[0c5e4b4 fix: clarify project filtering …, 5e1dd3e feat(instraplan): v1.0 complete…, sortTasks(), TaskList()]
- "commit:repo:github.com/codebyaxiom/InstraPlan@45564809e398919522b0094a1e52024532cb0b51": "4556480 chore(graphify): generate AST knowledge graph and studio visual mapping…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, b0c031a chore(graphify): enrich communi…, 81a2d7d style(table): add repeating tab…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@abf0cb9cab138fa3af91d1fee7bcb7d3744fb5f7": "abf0cb9 initial commit: InstraPlan setup" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, main, 5e1dd3e feat(instraplan): v1.0 complete…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@b0c031a87e57ab15cc46adeefed21816bd873455": "b0c031a chore(graphify): enrich community labels with semantic domain names acr…" | kind=Commit | source=git | neighbors=[4556480 chore(graphify): generate AST k…, feat/instructor-accomplishment-report, ba58c27 feat(report): add drag-and-drop…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@fa0e2b44898f9820943dc7a77ea0f54964123e1e": "fa0e2b4 feat(brand): clean and integrate user-provided official QSU header and …" | kind=Commit | source=git | neighbors=[5f4f7fb fix(footer): enforce exact 22mm…, feat/instructor-accomplishment-report, 0adf5d9 fix(footer): raise footer posit…]
- "hooks_useappcontext": "useAppContext.js" | kind=code-symbol | source=src/hooks/useAppContext.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, AppContext, useAppContext()]
- "hooks_useupnext_useupnext": "useUpNext()" | kind=code-symbol | source=src/hooks/useUpNext.js:L7 | neighbors=[useUpNext.js, Header.jsx, UpNextChip.jsx]
- "layout_mobilenavbar": "MobileNavBar.jsx" | kind=code-symbol | source=src/components/layout/MobileNavBar.jsx:L1 | neighbors=[2c8f399 feat(mobile): add responsive la…, useAppContext(), MobileNavBar()]
- "lib_aireportgenerator_extractmemoreference": "extractMemoReference()" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L148 | neighbors=[aiReportGenerator.js, TaskDetailPanel.jsx, TaskForm.jsx]
- "lib_aireportgenerator_isofficialmemotask": "isOfficialMemoTask()" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L110 | neighbors=[aiReportGenerator.js, TaskDetailPanel.jsx, TaskForm.jsx]
- "lib_aireportgenerator_refinesinglenarrative": "refineSingleNarrative()" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L674 | neighbors=[aiReportGenerator.js, smartOfflineGrammarPolish(), InstructorReportModal.jsx]
- "lib_aireportgenerator_synthesizereportwithai": "synthesizeReportWithAI()" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L795 | neighbors=[aiReportGenerator.js, enhanceReportOffline(), InstructorReportModal.jsx]
- "lib_supabase": "supabase.js" | kind=code-symbol | source=src/lib/supabase.js:L1 | neighbors=[40b7262 feat(deploy): add supabase clou…, cdb1904 feat(vite): expose Vercel Supab…, isSupabaseConfigured]
- "projects_projectform": "ProjectForm.jsx" | kind=code-symbol | source=src/components/projects/ProjectForm.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), ProjectForm()]
- "reducers_projectsreducer": "projectsReducer.js" | kind=code-symbol | source=src/context/reducers/projectsReducer.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, ACTIONS, projectsReducer()]
- "reducers_rolesreducer": "rolesReducer.js" | kind=code-symbol | source=src/context/reducers/rolesReducer.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, ACTIONS, rolesReducer()]
- "reducers_schedulereducer": "scheduleReducer.js" | kind=code-symbol | source=src/context/reducers/scheduleReducer.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, ACTIONS, scheduleReducer()]
- "reducers_uireducer": "uiReducer.js" | kind=code-symbol | source=src/context/reducers/uiReducer.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, ACTIONS, uiReducer()]
- "routes_projects": "projects.js" | kind=code-symbol | source=server/routes/projects.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, router, getPool()]
- "routes_roles": "roles.js" | kind=code-symbol | source=server/routes/roles.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, router, getPool()]
- "routes_schedule": "schedule.js" | kind=code-symbol | source=server/routes/schedule.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, router, getPool()]
- "routes_subtasks": "subtasks.js" | kind=code-symbol | source=server/routes/subtasks.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, router, getPool()]
- "routes_tasks": "tasks.js" | kind=code-symbol | source=server/routes/tasks.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, router, getPool()]
- "schedule_upnextchip": "UpNextChip.jsx" | kind=code-symbol | source=src/components/schedule/UpNextChip.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useUpNext(), UpNextChip()]
- "server_db_initdatabase": "initDatabase()" | kind=code-symbol | source=server/db.js:L26 | neighbors=[db.js, seedDefaultData(), index.js]
- "server_schema_projects": "projects" | kind=code-symbol | source=server/schema.sql:L20 | neighbors=[schema.sql, roles, tasks]
- "server_supabase_schema_public_projects": "public.projects" | kind=code-symbol | source=server/supabase_schema.sql:L18 | neighbors=[supabase_schema.sql, public.roles, public.tasks]
- "tasks_subtaskitem": "SubtaskItem.jsx" | kind=code-symbol | source=src/components/tasks/SubtaskItem.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), SubtaskItem()]
- "tasks_subtasklist": "SubtaskList.jsx" | kind=code-symbol | source=src/components/tasks/SubtaskList.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), SubtaskList()]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\Projects\web_projects\InstraPlan\.graphify\description-instructions\batch-002.json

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
