# Node Description Batch 6 of 7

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

- "reports_reportprintdocument_reportprintdocument": "ReportPrintDocument()" | kind=code-symbol | source=src/components/reports/ReportPrintDocument.jsx:L47 | neighbors=[ReportPrintDocument.jsx]
- "roles_rolemanager_color_presets": "COLOR_PRESETS" | kind=code-symbol | source=src/components/roles/RoleManager.jsx:L34 | neighbors=[RoleManager.jsx]
- "roles_rolemanager_icon_options": "ICON_OPTIONS" | kind=code-symbol | source=src/components/roles/RoleManager.jsx:L23 | neighbors=[RoleManager.jsx]
- "roles_rolemanager_rolemanager": "RoleManager()" | kind=code-symbol | source=src/components/roles/RoleManager.jsx:L45 | neighbors=[RoleManager.jsx]
- "roles_rolenavitem_rolenavitem": "RoleNavItem()" | kind=code-symbol | source=src/components/roles/RoleNavItem.jsx:L4 | neighbors=[RoleNavItem.jsx]
- "routes_projects_router": "router" | kind=code-symbol | source=server/routes/projects.js:L5 | neighbors=[projects.js]
- "routes_roles_router": "router" | kind=code-symbol | source=server/routes/roles.js:L5 | neighbors=[roles.js]
- "routes_schedule_router": "router" | kind=code-symbol | source=server/routes/schedule.js:L5 | neighbors=[schedule.js]
- "routes_subtasks_router": "router" | kind=code-symbol | source=server/routes/subtasks.js:L5 | neighbors=[subtasks.js]
- "routes_tasks_router": "router" | kind=code-symbol | source=server/routes/tasks.js:L5 | neighbors=[tasks.js]
- "schedule_schedulecard_schedulecard": "ScheduleCard()" | kind=code-symbol | source=src/components/schedule/ScheduleCard.jsx:L15 | neighbors=[ScheduleCard.jsx]
- "schedule_scheduleform_days_of_week": "DAYS_OF_WEEK" | kind=code-symbol | source=src/components/schedule/ScheduleForm.jsx:L7 | neighbors=[ScheduleForm.jsx]
- "schedule_scheduleform_scheduleform": "ScheduleForm()" | kind=code-symbol | source=src/components/schedule/ScheduleForm.jsx:L17 | neighbors=[ScheduleForm.jsx]
- "schedule_schedulelist_days_of_week": "DAYS_OF_WEEK" | kind=code-symbol | source=src/components/schedule/ScheduleList.jsx:L8 | neighbors=[ScheduleList.jsx]
- "schedule_schedulelist_schedulelist": "ScheduleList()" | kind=code-symbol | source=src/components/schedule/ScheduleList.jsx:L18 | neighbors=[ScheduleList.jsx]
- "schedule_upnextchip_upnextchip": "UpNextChip()" | kind=code-symbol | source=src/components/schedule/UpNextChip.jsx:L5 | neighbors=[UpNextChip.jsx]
- "schedule_weeklygrid_days": "DAYS" | kind=code-symbol | source=src/components/schedule/WeeklyGrid.jsx:L7 | neighbors=[WeeklyGrid.jsx]
- "schedule_weeklygrid_weeklygrid": "WeeklyGrid()" | kind=code-symbol | source=src/components/schedule/WeeklyGrid.jsx:L23 | neighbors=[WeeklyGrid.jsx]
- "server_db_dbconfig": "dbConfig" | kind=code-symbol | source=server/db.js:L12 | neighbors=[db.js]
- "server_db_dirname": "__dirname" | kind=code-symbol | source=server/db.js:L8 | neighbors=[db.js]
- "server_db_filename": "__filename" | kind=code-symbol | source=server/db.js:L7 | neighbors=[db.js]
- "server_index_app": "app" | kind=code-symbol | source=server/index.js:L19 | neighbors=[index.js]
- "server_index_dirname": "__dirname" | kind=code-symbol | source=server/index.js:L15 | neighbors=[index.js]
- "server_index_filename": "__filename" | kind=code-symbol | source=server/index.js:L14 | neighbors=[index.js]
- "server_index_startserver": "startServer()" | kind=code-symbol | source=server/index.js:L54 | neighbors=[index.js]
- "src_app_app": "App()" | kind=code-symbol | source=src/App.jsx:L171 | neighbors=[App.jsx]
- "src_app_mainapp": "MainApp()" | kind=code-symbol | source=src/App.jsx:L16 | neighbors=[App.jsx]
- "src_main": "main.jsx" | kind=code-symbol | source=src/main.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…]
- "tasks_subtaskitem_subtaskitem": "SubtaskItem()" | kind=code-symbol | source=src/components/tasks/SubtaskItem.jsx:L6 | neighbors=[SubtaskItem.jsx]
- "tasks_subtasklist_subtasklist": "SubtaskList()" | kind=code-symbol | source=src/components/tasks/SubtaskList.jsx:L7 | neighbors=[SubtaskList.jsx]
- "tasks_taskcard_taskcard": "TaskCard()" | kind=code-symbol | source=src/components/tasks/TaskCard.jsx:L17 | neighbors=[TaskCard.jsx]
- "tasks_taskdetailpanel_taskdetailpanel": "TaskDetailPanel()" | kind=code-symbol | source=src/components/tasks/TaskDetailPanel.jsx:L23 | neighbors=[TaskDetailPanel.jsx]
- "tasks_taskform_minutestounit": "minutesToUnit()" | kind=code-symbol | source=src/components/tasks/TaskForm.jsx:L13 | neighbors=[TaskForm.jsx]
- "tasks_taskform_unittominutes": "unitToMinutes()" | kind=code-symbol | source=src/components/tasks/TaskForm.jsx:L25 | neighbors=[TaskForm.jsx]
- "tasks_tasklist_tasklist": "TaskList()" | kind=code-symbol | source=src/components/tasks/TaskList.jsx:L15 | neighbors=[TaskList.jsx]
- "ui_badge_badge": "Badge()" | kind=code-symbol | source=src/components/ui/Badge.jsx:L4 | neighbors=[Badge.jsx]
- "ui_button_button": "Button()" | kind=code-symbol | source=src/components/ui/Button.jsx:L4 | neighbors=[Button.jsx]
- "ui_confirmmodal_confirmmodal": "ConfirmModal()" | kind=code-symbol | source=src/components/ui/ConfirmModal.jsx:L6 | neighbors=[ConfirmModal.jsx]
- "ui_emptystate_emptystate": "EmptyState()" | kind=code-symbol | source=src/components/ui/EmptyState.jsx:L5 | neighbors=[EmptyState.jsx]
- "ui_iconbutton_iconbutton": "IconButton()" | kind=code-symbol | source=src/components/ui/IconButton.jsx:L3 | neighbors=[IconButton.jsx]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\Projects\web_projects\InstraPlan\.graphify\description-instructions\batch-005.json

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
