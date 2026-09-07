# Node Description Batch 4 of 7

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
Write every description in English (en). Do not switch languages.
No marketing language.
Respond ONLY with a JSON object mapping each node id (as a string) to its
one-sentence description — no prose, no markdown fences.

- "ui_badge": "Badge.jsx" | kind=code-symbol | source=src/components/ui/Badge.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, PRIORITY_CONFIG, Badge()]
- "ui_confirmmodal": "ConfirmModal.jsx" | kind=code-symbol | source=src/components/ui/ConfirmModal.jsx:L1 | neighbors=[107d716 fix(modal): set ConfirmModal z-…, 5e1dd3e feat(instraplan): v1.0 complete…, ConfirmModal()]
- "ui_emptystate": "EmptyState.jsx" | kind=code-symbol | source=src/components/ui/EmptyState.jsx:L1 | neighbors=[0c5e4b4 fix: clarify project filtering …, 5e1dd3e feat(instraplan): v1.0 complete…, EmptyState()]
- "ui_modal": "Modal.jsx" | kind=code-symbol | source=src/components/ui/Modal.jsx:L1 | neighbors=[107d716 fix(modal): set ConfirmModal z-…, 5e1dd3e feat(instraplan): v1.0 complete…, Modal()]
- "ui_toastcontainer": "ToastContainer.jsx" | kind=code-symbol | source=src/components/ui/ToastContainer.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), ToastContainer()]
- "vite_config": "vite.config.js" | kind=code-symbol | source=vite.config.js:L1 | neighbors=[40b7262 feat(deploy): add supabase clou…, 5e1dd3e feat(instraplan): v1.0 complete…, cdb1904 feat(vite): expose Vercel Supab…]
- "context_actions": "actions.js" | kind=code-symbol | source=src/context/actions.js:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, ACTIONS]
- "context_appcontext_appcontext": "AppContext" | kind=code-symbol | source=src/context/AppContext.jsx:L10 | neighbors=[AppContext.jsx, useAppContext.js]
- "context_appcontext_appprovider": "AppProvider()" | kind=code-symbol | source=src/context/AppContext.jsx:L53 | neighbors=[AppContext.jsx, App.jsx]
- "lib_aireportgenerator_ai_refinement_styles": "AI_REFINEMENT_STYLES" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L18 | neighbors=[aiReportGenerator.js, InstructorReportModal.jsx]
- "lib_aireportgenerator_enhancereportoffline": "enhanceReportOffline()" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L393 | neighbors=[aiReportGenerator.js, synthesizeReportWithAI()]
- "lib_aireportgenerator_extractmonthlydata": "extractMonthlyData()" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L162 | neighbors=[aiReportGenerator.js, InstructorReportModal.jsx]
- "lib_aireportgenerator_smartofflinegrammarpolish": "smartOfflineGrammarPolish()" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L442 | neighbors=[aiReportGenerator.js, refineSingleNarrative()]
- "lib_api_api": "api" | kind=code-symbol | source=src/lib/api.js:L112 | neighbors=[AppContext.jsx, api.js]
- "lib_api_getdatabasestatus": "getDatabaseStatus()" | kind=code-symbol | source=src/lib/api.js:L11 | neighbors=[StatusBar.jsx, api.js]
- "lib_dateutils_formatduration": "formatDuration()" | kind=code-symbol | source=src/lib/dateUtils.js:L91 | neighbors=[dateUtils.js, TaskCard.jsx]
- "lib_dateutils_getcurrentdayofweek": "getCurrentDayOfWeek()" | kind=code-symbol | source=src/lib/dateUtils.js:L73 | neighbors=[useUpNext.js, dateUtils.js]
- "lib_philippineholidays_extractsuspensionreference": "extractSuspensionReference()" | kind=code-symbol | source=src/lib/philippineHolidays.js:L208 | neighbors=[aiReportGenerator.js, philippineHolidays.js]
- "lib_philippineholidays_geteastersunday": "getEasterSunday()" | kind=code-symbol | source=src/lib/philippineHolidays.js:L11 | neighbors=[philippineHolidays.js, getMonthHolidays()]
- "lib_philippineholidays_getlastmondayofaugust": "getLastMondayOfAugust()" | kind=code-symbol | source=src/lib/philippineHolidays.js:L32 | neighbors=[philippineHolidays.js, getMonthHolidays()]
- "lib_philippineholidays_isspecialnonworkingmemotask": "isSpecialNonWorkingMemoTask()" | kind=code-symbol | source=src/lib/philippineHolidays.js:L158 | neighbors=[aiReportGenerator.js, philippineHolidays.js]
- "lib_priorityutils_priority_config": "PRIORITY_CONFIG" | kind=code-symbol | source=src/lib/priorityUtils.js:L3 | neighbors=[priorityUtils.js, Badge.jsx]
- "lib_priorityutils_sorttasks": "sortTasks()" | kind=code-symbol | source=src/lib/priorityUtils.js:L53 | neighbors=[priorityUtils.js, TaskList.jsx]
- "lib_priorityutils_suggestpriorityfromduedate": "suggestPriorityFromDueDate()" | kind=code-symbol | source=src/lib/priorityUtils.js:L37 | neighbors=[priorityUtils.js, TaskForm.jsx]
- "lib_reporttemplate_accomplishment_categories": "ACCOMPLISHMENT_CATEGORIES" | kind=code-symbol | source=src/lib/reportTemplate.js:L52 | neighbors=[reportTemplate.js, InstructorReportModal.jsx]
- "lib_reporttemplate_default_remarks": "DEFAULT_REMARKS" | kind=code-symbol | source=src/lib/reportTemplate.js:L59 | neighbors=[reportTemplate.js, InstructorReportModal.jsx]
- "lib_reporttemplate_getfacultyprofile": "getFacultyProfile()" | kind=code-symbol | source=src/lib/reportTemplate.js:L20 | neighbors=[reportTemplate.js, InstructorReportModal.jsx]
- "lib_reporttemplate_month_options": "MONTH_OPTIONS" | kind=code-symbol | source=src/lib/reportTemplate.js:L37 | neighbors=[reportTemplate.js, InstructorReportModal.jsx]
- "lib_reporttemplate_savefacultyprofile": "saveFacultyProfile()" | kind=code-symbol | source=src/lib/reportTemplate.js:L29 | neighbors=[reportTemplate.js, InstructorReportModal.jsx]
- "lib_supabase_issupabaseconfigured": "isSupabaseConfigured" | kind=code-symbol | source=src/lib/supabase.js:L14 | neighbors=[api.js, supabase.js]
- "projects_projectlist": "ProjectList.jsx" | kind=code-symbol | source=src/components/projects/ProjectList.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, ProjectList()]
- "reducers_projectsreducer_projectsreducer": "projectsReducer()" | kind=code-symbol | source=src/context/reducers/projectsReducer.js:L3 | neighbors=[AppContext.jsx, projectsReducer.js]
- "reducers_rolesreducer_rolesreducer": "rolesReducer()" | kind=code-symbol | source=src/context/reducers/rolesReducer.js:L3 | neighbors=[AppContext.jsx, rolesReducer.js]
- "reducers_schedulereducer_schedulereducer": "scheduleReducer()" | kind=code-symbol | source=src/context/reducers/scheduleReducer.js:L3 | neighbors=[AppContext.jsx, scheduleReducer.js]
- "reducers_tasksreducer_subtasksreducer": "subtasksReducer()" | kind=code-symbol | source=src/context/reducers/tasksReducer.js:L27 | neighbors=[AppContext.jsx, tasksReducer.js]
- "reducers_tasksreducer_tasksreducer": "tasksReducer()" | kind=code-symbol | source=src/context/reducers/tasksReducer.js:L3 | neighbors=[AppContext.jsx, tasksReducer.js]
- "reducers_uireducer_uireducer": "uiReducer()" | kind=code-symbol | source=src/context/reducers/uiReducer.js:L3 | neighbors=[AppContext.jsx, uiReducer.js]
- "roles_rolenavitem": "RoleNavItem.jsx" | kind=code-symbol | source=src/components/roles/RoleNavItem.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, RoleNavItem()]
- "server_db_seeddefaultdata": "seedDefaultData()" | kind=code-symbol | source=server/db.js:L71 | neighbors=[db.js, initDatabase()]
- "server_schema_reminders": "reminders" | kind=code-symbol | source=server/schema.sql:L84 | neighbors=[schema.sql, tasks]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\Projects\web_projects\InstraPlan\.graphify\description-instructions\batch-003.json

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
