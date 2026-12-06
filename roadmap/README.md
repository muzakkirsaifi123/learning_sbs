# learner_kiro

Cross-session memory for Kiro. One file per topic (e.g. `radar.md`), each split
into sections (test scenarios, component tests, decisions, open items).

## How to use

- Save: say one of the trigger phrases and Kiro appends the current context to the
  matching topic file (creating it if needed).
- Load: at the start of a new chat, say a load phrase or attach the topic file with
  `#File`, and Kiro picks up all prior context.

## Trigger phrases

**Save / update:**
- "save to learner"
- "update learner <topic>"
- "remember this"
- "log to learner"
- "checkpoint learner"

**Load / resume:**
- "load learner <topic>"
- "resume <topic>"

## Conventions

- One file per topic: `learner_kiro/<topic>.md` (kebab-case).
- Inside a file, use `##` sections per sub-area (e.g. `## Component: X`, `## Test Scenarios`, `## Decisions`, `## Open Items`).
- Keep entries curated and skimmable: summaries, decisions, and file references, not raw transcript.
- Each save appends a dated entry under the relevant section.
