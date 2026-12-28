# Playbooks

Each playbook is one activity you can run at home in a single sitting, usually 20 to 40 minutes. Every playbook builds on the [core house rules](../guardrails/core-house-rules.md).

Playbooks 00 and 01 also ship companion skill files, [`../skills/dont-ask-the-bot-first-principles/SKILL.md`](../skills/dont-ask-the-bot-first-principles/SKILL.md) and [`../skills/think-first-socratic-problem-coach/SKILL.md`](../skills/think-first-socratic-problem-coach/SKILL.md), for Claude, Cursor, or any bot building or running kid-facing activities. Parent preview of a drafted children's story, interactive chapter, or reading gamebook uses [`../skills/parent-story-vetter/SKILL.md`](../skills/parent-story-vetter/SKILL.md).

The reusable layout for an interactive reading book, including the optional parent progress summary, is in [`interactive-reading-book-design.md`](interactive-reading-book-design.md).

## Standard layout

Every playbook follows the same structure so parents always know where to look:

| Section | What it contains |
| --- | --- |
| **Goal** | The one discernment skill this activity builds, in one sentence. |
| **Age 7 track** | Early primary version: shorter, more playful, more parent-led, often spoken aloud. |
| **Age 11 track** | Upper primary version: more independence, more challenge, more "prove it". |
| **Guardrailed system prompt** | A copy-paste prompt for ChatGPT or Claude that keeps the bot in coach mode (asks questions, doesn't just hand over answers). |
| **Parent facilitation script** | What to say, when to step in, and what to watch for. Remember: the parent runs the AI. |
| **Anti-dependency rubric** | A simple checklist to see whether the child did the thinking or outsourced it. |
| **Field notes** | What happened when we tested it at home, including what flopped and what we changed. |

## Planned v0.1 playbooks

| Folder | Playbook | What it is |
| --- | --- | --- |
| [`00-foundational-principles`](00-foundational-principles/README.md) | **Foundational Principles** | Standalone v0.1 parenting foundation: the why, before you run a first session. |
| [`01-socratic-problem-coach`](01-socratic-problem-coach/README.md) | **Think-First Socratic Problem Coach** | The bot helps with a problem by asking questions instead of giving answers. The child thinks first, then gets nudged. |
| `02-spot-the-ai-mistake` | **Spot-the-AI-Mistake Fact-Check Game** | The bot gives answers with hidden mistakes. Kids earn points for catching them and showing how they checked. |
| `03-cyoa-discernment-gamebook` | **Choose-Your-Own-Adventure Discernment Gamebook** | A branching story, co-built with AI, where choices turn on when to trust, question, or ignore the bot. |
| [`04-daily-problem-co-planner`](04-daily-problem-co-planner/README.md) | **Daily-Problem Co-Planner** | Kids use AI to plan a real everyday problem (a project, a trip, a chore system) while keeping the decisions theirs. |

*Planned order: read 00 first, then pilot 01 and 02, then add 03 and 04.*
