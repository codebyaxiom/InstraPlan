# Node Description Batch 7 of 7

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

- "ui_modal_modal": "Modal()" | kind=code-symbol | source=src/components/ui/Modal.jsx:L5 | neighbors=[Modal.jsx]
- "ui_progressbar_progressbar": "ProgressBar()" | kind=code-symbol | source=src/components/ui/ProgressBar.jsx:L3 | neighbors=[ProgressBar.jsx]
- "ui_toastcontainer_toastcontainer": "ToastContainer()" | kind=code-symbol | source=src/components/ui/ToastContainer.jsx:L5 | neighbors=[ToastContainer.jsx]
- "ui_tooltip_tooltip": "Tooltip()" | kind=code-symbol | source=src/components/ui/Tooltip.jsx:L3 | neighbors=[Tooltip.jsx]

## Instructions

Write a single JSON object mapping each node id to a one-sentence description
to: D:\Projects\web_projects\InstraPlan\.graphify\description-instructions\batch-006.json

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
