# Node Description Batch 5 of 7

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

- "server_schema_schedule": "schedule" | kind=code-symbol | source=server/schema.sql:L66 | neighbors=[schema.sql, roles]
- "server_schema_subtasks": "subtasks" | kind=code-symbol | source=server/schema.sql:L54 | neighbors=[schema.sql, tasks]
- "server_supabase_schema_public_schedule": "public.schedule" | kind=code-symbol | source=server/supabase_schema.sql:L57 | neighbors=[supabase_schema.sql, public.roles]
- "server_supabase_schema_public_subtasks": "public.subtasks" | kind=code-symbol | source=server/supabase_schema.sql:L47 | neighbors=[supabase_schema.sql, public.tasks]
- "ui_button": "Button.jsx" | kind=code-symbol | source=src/components/ui/Button.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, Button()]
- "ui_iconbutton": "IconButton.jsx" | kind=code-symbol | source=src/components/ui/IconButton.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, IconButton()]
- "ui_progressbar": "ProgressBar.jsx" | kind=code-symbol | source=src/components/ui/ProgressBar.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, ProgressBar()]
- "ui_tooltip": "Tooltip.jsx" | kind=code-symbol | source=src/components/ui/Tooltip.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, Tooltip()]
- "context_appcontext_initialstate": "initialState" | kind=code-symbol | source=src/context/AppContext.jsx:L44 | neighbors=[AppContext.jsx]
- "context_appcontext_initialuistate": "initialUIState" | kind=code-symbol | source=src/context/AppContext.jsx:L23 | neighbors=[AppContext.jsx]
- "context_appcontext_rootreducer": "rootReducer()" | kind=code-symbol | source=src/context/AppContext.jsx:L33 | neighbors=[AppContext.jsx]
- "context_appcontext_useappcontext": "useAppContext()" | kind=code-symbol | source=src/context/AppContext.jsx:L12 | neighbors=[AppContext.jsx]
- "hooks_useupnext_day_order": "DAY_ORDER" | kind=code-symbol | source=src/hooks/useUpNext.js:L5 | neighbors=[useUpNext.js]
- "layout_appshell_appshell": "AppShell()" | kind=code-symbol | source=src/components/layout/AppShell.jsx:L9 | neighbors=[AppShell.jsx]
- "layout_header_header": "Header()" | kind=code-symbol | source=src/components/layout/Header.jsx:L17 | neighbors=[Header.jsx]
- "layout_mobilenavbar_mobilenavbar": "MobileNavBar()" | kind=code-symbol | source=src/components/layout/MobileNavBar.jsx:L5 | neighbors=[MobileNavBar.jsx]
- "layout_sidebar_sidebar": "Sidebar()" | kind=code-symbol | source=src/components/layout/Sidebar.jsx:L16 | neighbors=[Sidebar.jsx]
- "layout_statusbar_statusbar": "StatusBar()" | kind=code-symbol | source=src/components/layout/StatusBar.jsx:L6 | neighbors=[StatusBar.jsx]
- "lib_aireportgenerator_day_names": "DAY_NAMES" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L16 | neighbors=[aiReportGenerator.js]
- "lib_aireportgenerator_formattimerange": "formatTimeRange()" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L85 | neighbors=[aiReportGenerator.js]
- "lib_aireportgenerator_parsecourseinfo": "parseCourseInfo()" | kind=code-symbol | source=src/lib/aiReportGenerator.js:L50 | neighbors=[aiReportGenerator.js]
- "lib_api_default_roles": "DEFAULT_ROLES" | kind=code-symbol | source=src/lib/api.js:L32 | neighbors=[api.js]
- "lib_api_default_schedule": "DEFAULT_SCHEDULE" | kind=code-symbol | source=src/lib/api.js:L39 | neighbors=[api.js]
- "lib_api_default_tasks": "DEFAULT_TASKS" | kind=code-symbol | source=src/lib/api.js:L57 | neighbors=[api.js]
- "lib_api_expressrequest": "expressRequest()" | kind=code-symbol | source=src/lib/api.js:L92 | neighbors=[api.js]
- "lib_api_getls": "getLS()" | kind=code-symbol | source=src/lib/api.js:L65 | neighbors=[api.js]
- "lib_api_ls_keys": "LS_KEYS" | kind=code-symbol | source=src/lib/api.js:L24 | neighbors=[api.js]
- "lib_api_setls": "setLS()" | kind=code-symbol | source=src/lib/api.js:L74 | neighbors=[api.js]
- "lib_reporttemplate_default_faculty_profile": "DEFAULT_FACULTY_PROFILE" | kind=code-symbol | source=src/lib/reportTemplate.js:L9 | neighbors=[reportTemplate.js]
- "pages_calendarpage_calendarpage": "CalendarPage()" | kind=code-symbol | source=src/pages/CalendarPage.jsx:L36 | neighbors=[CalendarPage.jsx]
- "pages_calendarpage_day_names": "DAY_NAMES" | kind=code-symbol | source=src/pages/CalendarPage.jsx:L33 | neighbors=[CalendarPage.jsx]
- "pages_rolepage_rolepage": "RolePage()" | kind=code-symbol | source=src/pages/RolePage.jsx:L20 | neighbors=[RolePage.jsx]
- "pages_schedulepage_day_tabs": "DAY_TABS" | kind=code-symbol | source=src/pages/SchedulePage.jsx:L9 | neighbors=[SchedulePage.jsx]
- "pages_schedulepage_schedulepage": "SchedulePage()" | kind=code-symbol | source=src/pages/SchedulePage.jsx:L20 | neighbors=[SchedulePage.jsx]
- "projects_projectcard_projectcard": "ProjectCard()" | kind=code-symbol | source=src/components/projects/ProjectCard.jsx:L16 | neighbors=[ProjectCard.jsx]
- "projects_projectform_projectform": "ProjectForm()" | kind=code-symbol | source=src/components/projects/ProjectForm.jsx:L7 | neighbors=[ProjectForm.jsx]
- "projects_projectlist_projectlist": "ProjectList()" | kind=code-symbol | source=src/components/projects/ProjectList.jsx:L7 | neighbors=[ProjectList.jsx]
- "reports_instructorreportmodal_instructorreportmodal": "InstructorReportModal()" | kind=code-symbol | source=src/components/reports/InstructorReportModal.jsx:L55 | neighbors=[InstructorReportModal.jsx]
- "reports_reportprintdocument_cleanbullettext": "cleanBulletText()" | kind=code-symbol | source=src/components/reports/ReportPrintDocument.jsx:L36 | neighbors=[ReportPrintDocument.jsx]
- "reports_reportprintdocument_groupaccomplishmentsbycategory": "groupAccomplishmentsByCategory()" | kind=code-symbol | source=src/components/reports/ReportPrintDocument.jsx:L8 | neighbors=[ReportPrintDocument.jsx]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\Projects\web_projects\InstraPlan\.graphify\description-instructions\batch-004.json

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
