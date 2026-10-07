# Node Description Batch 2 of 7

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

- "commit:repo:github.com/codebyaxiom/InstraPlan@a105acf02fc88cf1e3bffb45e2156bddb98f1772": "a105acf fix(refiner): enhance single narrative refiner with offline NLP transfo…" | kind=Commit | source=git | neighbors=[9c1585c feat(schedule): add delete/add …, feat/instructor-accomplishment-report, a9b6c74 feat(ai): support live Gemini A…, aiReportGenerator.js, InstructorReportModal.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@a9b6c74070c66efa6ce1136a6d968aa7b5507b43": "a9b6c74 feat(ai): support live Gemini API key connection, dynamic model discove…" | kind=Commit | source=git | neighbors=[a105acf fix(refiner): enhance single na…, feat/instructor-accomplishment-report, c1aa4be fix(assistant): make all 4 rewr…, aiReportGenerator.js, InstructorReportModal.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@b86b13e3fe7b47eac5e99f62d1c3c6f0af3d0746": "b86b13e feat(report): add official Quirino State University (QSU) header letter…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, 2840715 style(report): align typography…, InstructorReportModal.jsx, ReportPrintDocument.jsx, e08807d fix(print): allow multi-item da…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@c1aa4bef9e578210af5edb11146e1c58ed4bf7ec": "c1aa4be fix(assistant): make all 4 rewrite styles selectable with individual lo…" | kind=Commit | source=git | neighbors=[a9b6c74 feat(ai): support live Gemini A…, feat/instructor-accomplishment-report, 4e015b9 fix(assistant): prevent race co…, aiReportGenerator.js, InstructorReportModal.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@ccd80b705f30b6501201765f06a7845998b414c6": "ccd80b7 fix(ai): resolve AI assistant rewrite freeze by using live narrative te…" | kind=Commit | source=git | neighbors=[ba58c27 feat(report): add drag-and-drop…, feat/instructor-accomplishment-report, f5bbf92 fix(ai): implement domain-aware…, aiReportGenerator.js, InstructorReportModal.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@f66f972d5c93ca05f49fa5e2c22ac6d3ffc71db6": "f66f972 fix(calendar): define datedTasksCount in CalendarPage" | kind=Commit | source=git | neighbors=[c1cd104 chore(rules): add workspace rul…, feat/instructor-accomplishment-report, main, 07cf21e docs(rules): enforce Human-in-t…, CalendarPage.jsx]
- "layout_header": "Header.jsx" | kind=code-symbol | source=src/components/layout/Header.jsx:L1 | neighbors=[2c8f399 feat(mobile): add responsive la…, 5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), useUpNext(), Header()]
- "layout_statusbar": "StatusBar.jsx" | kind=code-symbol | source=src/components/layout/StatusBar.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, bcb8c9d fix(status): display real-time …, useAppContext(), StatusBar(), getDatabaseStatus()]
- "lib_dateutils_formatduedate": "formatDueDate()" | kind=code-symbol | source=src/lib/dateUtils.js:L18 | neighbors=[dateUtils.js, CalendarPage.jsx, ProjectCard.jsx, TaskCard.jsx, TaskDetailPanel.jsx]
- "lib_philippineholidays_getmonthholidays": "getMonthHolidays()" | kind=code-symbol | source=src/lib/philippineHolidays.js:L45 | neighbors=[philippineHolidays.js, getEasterSunday(), getLastMondayOfAugust(), getPhilippineHoliday(), InstructorReportModal.jsx]
- "projects_projectcard": "ProjectCard.jsx" | kind=code-symbol | source=src/components/projects/ProjectCard.jsx:L1 | neighbors=[0c5e4b4 fix: clarify project filtering …, 5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), formatDueDate(), ProjectCard()]
- "roles_rolemanager": "RoleManager.jsx" | kind=code-symbol | source=src/components/roles/RoleManager.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), COLOR_PRESETS, ICON_OPTIONS, RoleManager()]
- "server_schema_tasks": "tasks" | kind=code-symbol | source=server/schema.sql:L34 | neighbors=[schema.sql, reminders, subtasks, projects, roles]
- "tasks_taskcard": "TaskCard.jsx" | kind=code-symbol | source=src/components/tasks/TaskCard.jsx:L1 | neighbors=[5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), formatDueDate(), formatDuration(), TaskCard()]
- "commit:repo:github.com/codebyaxiom/InstraPlan@07cf21eabd317d35cf464741097c04c8e4eee077": "07cf21e docs(rules): enforce Human-in-the-Loop Review Gate for staging preview …" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, main, 7704c54 docs: add Session Continuation …, f66f972 fix(calendar): define datedTask…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@0adf5d940d0462b0b7eda817b036fe1ded9c0928": "0adf5d9 fix(footer): raise footer position by 4mm and add solid bottom green pa…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, 1a9cf27 fix(footer): enforce true 0-mar…, ReportPrintDocument.jsx, fa0e2b4 feat(brand): clean and integrat…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@1a9cf2712e62fa0c1c362bf92fed1e71b918e54c": "1a9cf27 fix(footer): enforce true 0-margin full-bleed footer banner with raised…" | kind=Commit | source=git | neighbors=[0adf5d9 fix(footer): raise footer posit…, feat/instructor-accomplishment-report, 24630f4 fix(print): implement @page mar…, ReportPrintDocument.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@1c3727820ea0ed2770e33c405b5e3e9e39ec1c2b": "1c37278 fix(header): enlarge CITCS emblem size and align height proportionally …" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, 5f4f7fb fix(footer): enforce exact 22mm…, ReportPrintDocument.jsx, d4bb148 fix(print): enlarge CITCS seal,…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@24630f4a31963af5423b5edcbfbf8329ccd78181": "24630f4 fix(print): implement @page margin offsets with zero-margin fixed banne…" | kind=Commit | source=git | neighbors=[1a9cf27 fix(footer): enforce true 0-mar…, feat/instructor-accomplishment-report, e2e9e0a fix(print): implement Master Pr…, ReportPrintDocument.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@2840715251b46cfb5d5107821008bd125968a16e": "2840715 style(report): align typography and layout 100% with official QSU Bookm…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, a831ee1 fix(print): implement full-blee…, ReportPrintDocument.jsx, b86b13e feat(report): add official Quir…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@346c5b1c233e3f387abbed7aace75ff6d5491735": "346c5b1 fix(print): eliminate large page gaps by allowing natural row breaks an…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, ad4d354 fix(print): close table bottom …, ReportPrintDocument.jsx, 5f8b51c fix(print): isolate print docum…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@411691d47d46d39db594ef41fac9d3311d60a703": "411691d fix(print): fix CITCS logo size and resolve header/footer content overl…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, dc52621 fix(print): use W3C thead/tfoot…, ReportPrintDocument.jsx, a831ee1 fix(print): implement full-blee…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@5f4f7fbe54d9611c294cf5e6efafb6e69d136d2b": "5f4f7fb fix(footer): enforce exact 22mm height and strict container clipping to…" | kind=Commit | source=git | neighbors=[1c37278 fix(header): enlarge CITCS embl…, feat/instructor-accomplishment-report, fa0e2b4 feat(brand): clean and integrat…, ReportPrintDocument.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@5f8b51c8c60ed399c3adaca1c93c2ab2eab32d12": "5f8b51c fix(print): isolate print document completely to prevent dark UI modal …" | kind=Commit | source=git | neighbors=[4e015b9 fix(assistant): prevent race co…, feat/instructor-accomplishment-report, 346c5b1 fix(print): eliminate large pag…, ReportPrintDocument.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@7704c549eea8dab2be1164ce3f081af02c386cf6": "7704c54 docs: add Session Continuation Summary for new chat transition" | kind=Commit | source=git | neighbors=[07cf21e docs(rules): enforce Human-in-t…, feat/instructor-accomplishment-report, main, a1cac53 feat(reports): implement Instru…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@7e31100c2d3e5c15a8c0b9c24b8effc359e6a6be": "7e31100 docs: add Obsidian Second Brain production engineering & staging playbo…" | kind=Commit | source=git | neighbors=[107d716 fix(modal): set ConfirmModal z-…, feat/instructor-accomplishment-report, main, c1cd104 chore(rules): add workspace rul…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@81a2d7d00bfaccb2c91e243aaf182c87fb8dde59": "81a2d7d style(table): add repeating table tfoot to close bottom border with sol…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, 4556480 chore(graphify): generate AST k…, ReportPrintDocument.jsx, e2e9e0a fix(print): implement Master Pr…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@9043be3c29390f5fb60f2e7ff40a83a8b76cd6a1": "9043be3 fix(modal): portal Accomplishment Report modal directly to document.bod…" | kind=Commit | source=git | neighbors=[03598fc feat(ui): add Accomplishment Re…, feat/instructor-accomplishment-report, 5730909 feat(persistence): add month-by…, InstructorReportModal.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@9c1585c351f3f94f8fe1aeb37eaf396b0f12609a": "9c1585c feat(schedule): add delete/add class slot controls for half-day adjustm…" | kind=Commit | source=git | neighbors=[5730909 feat(persistence): add month-by…, feat/instructor-accomplishment-report, a105acf fix(refiner): enhance single na…, InstructorReportModal.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@a0b15e0e18058b80d5633595bc3114b9a5158aaf": "a0b15e0 fix(reports): group accomplishments by category to prevent duplicate he…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, bb92ba9 feat(reports): add Philippine h…, ReportPrintDocument.jsx, b729fa6 feat(schedule): add flexible wo…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@a831ee1de76a64dc155b9782027975ba79aa3e94": "a831ee1 fix(print): implement full-bleed 0-margin fixed repeating QSU header ba…" | kind=Commit | source=git | neighbors=[2840715 style(report): align typography…, feat/instructor-accomplishment-report, 411691d fix(print): fix CITCS logo size…, ReportPrintDocument.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@ad4d354b7e971ad93c1a9badfc64cefcb48773fa": "ad4d354 fix(print): close table bottom border cleanly at page breaks and keep d…" | kind=Commit | source=git | neighbors=[346c5b1 fix(print): eliminate large pag…, feat/instructor-accomplishment-report, e08807d fix(print): allow multi-item da…, ReportPrintDocument.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@ba58c27926a01e27b99dde302500ea4544aeb748": "ba58c27 feat(report): add drag-and-drop reordering, move to top, and dual add o…" | kind=Commit | source=git | neighbors=[b0c031a chore(graphify): enrich communi…, feat/instructor-accomplishment-report, ccd80b7 fix(ai): resolve AI assistant r…, InstructorReportModal.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@c1cd104afa1992d15bd8001532f2505555b76be5": "c1cd104 chore(rules): add workspace rule for Obsidian Second Brain integration" | kind=Commit | source=git | neighbors=[7e31100 docs: add Obsidian Second Brain…, feat/instructor-accomplishment-report, main, f66f972 fix(calendar): define datedTask…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@d4bb148a48ed32c21573b87601ac9a99e9f365ba": "d4bb148 fix(print): enlarge CITCS seal, enforce strict page-margin clearances t…" | kind=Commit | source=git | neighbors=[feat/instructor-accomplishment-report, 1c37278 fix(header): enlarge CITCS embl…, ReportPrintDocument.jsx, dc52621 fix(print): use W3C thead/tfoot…]
- "commit:repo:github.com/codebyaxiom/InstraPlan@dc526210a8279ba3918d29b5574ebbb45b801dad": "dc52621 fix(print): use W3C thead/tfoot table-header-group for bulletproof repe…" | kind=Commit | source=git | neighbors=[411691d fix(print): fix CITCS logo size…, feat/instructor-accomplishment-report, d4bb148 fix(print): enlarge CITCS seal,…, ReportPrintDocument.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@e08807d0ed4d1941dbe3b2d7cb2c2fdbce129a87": "e08807d fix(print): allow multi-item days to flow across pages seamlessly while…" | kind=Commit | source=git | neighbors=[ad4d354 fix(print): close table bottom …, feat/instructor-accomplishment-report, b86b13e feat(report): add official Quir…, ReportPrintDocument.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@e2e9e0a593d42ae12427768744a8086562efb49a": "e2e9e0a fix(print): implement Master Print Table with repeating thead (38mm) an…" | kind=Commit | source=git | neighbors=[24630f4 fix(print): implement @page mar…, feat/instructor-accomplishment-report, 81a2d7d style(table): add repeating tab…, ReportPrintDocument.jsx]
- "commit:repo:github.com/codebyaxiom/InstraPlan@f5bbf92080473acfaf425f7101a3b29938c82e88": "f5bbf92 fix(ai): implement domain-aware semantic rewrite engine preventing doub…" | kind=Commit | source=git | neighbors=[ccd80b7 fix(ai): resolve AI assistant r…, feat/instructor-accomplishment-report, b729fa6 feat(schedule): add flexible wo…, aiReportGenerator.js]
- "layout_sidebar": "Sidebar.jsx" | kind=code-symbol | source=src/components/layout/Sidebar.jsx:L1 | neighbors=[03598fc feat(ui): add Accomplishment Re…, 5e1dd3e feat(instraplan): v1.0 complete…, useAppContext(), Sidebar()]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\Projects\web_projects\InstraPlan\.graphify\description-instructions\batch-001.json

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
