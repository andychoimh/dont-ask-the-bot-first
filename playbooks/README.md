# Playbooks

Each playbook is one activity you can run at home in a single sitting, usually 20 to 40 minutes. Every playbook builds on the [core house rules](../guardrails/core-house-rules.md).

Playbooks 00 and 01 also ship companion skill files, [`../skills/dont-ask-the-bot-first-principles/SKILL.md`](../skills/dont-ask-the-bot-first-principles/SKILL.md) and [`../skills/think-first-socratic-problem-coach/SKILL.md`](../skills/think-first-socratic-problem-coach/SKILL.md), for Claude, Cursor, or any bot building or running kid-facing activities. Parent preview of a drafted children's story, interactive chapter, or reading gamebook uses [`../skills/parent-story-vetter/SKILL.md`](../skills/parent-story-vetter/SKILL.md).

The reusable layout for an interactive reading book, including the optional parent progress summary, is in [`interactive-reading-book-design.md`](interactive-reading-book-design.md).

## Standard layout

Every playbook follows the same structure so parents always know where to look:

| Section | What it contains |
| --- | --- |
| **Goal** | The one discernment skill this activity builds, in one sentence. |
| **Age bands** | Four bands: 5 to 6, 7 to 8, 9 to 10, and 11 to 12. Each changes the language, independence, length, and difficulty. Start with the band that matches your child's age, then move up or down by readiness. See the table below. |
| **Guardrailed system prompt** | A copy-paste prompt for ChatGPT or Claude that keeps the bot in coach mode (asks questions, doesn't just hand over answers). |
| **Parent facilitation script** | What to say, when to step in, and what to watch for. Remember: the parent sends each message and relays the reply. The child decides what to ask. |
| **Anti-dependency rubric** | A simple checklist to see whether the child did the thinking or outsourced it. |
| **Field notes** | What happened when we tested it at home, including what flopped and what we changed. |

## The four age bands

| Band | Language | Independence | Length and difficulty |
| --- | --- | --- | --- |
| **5 to 6** | Spoken and play-based. Very short sentences. | Parent reads aloud, types, and plays along. Answers can be spoken, drawn, or acted out. | About 5 to 10 minutes. One tiny challenge. |
| **7 to 8** | Short, simple, mostly spoken. | Parent types the child's words. Scribbles count. | 10 to 15 minutes. One playful challenge. |
| **9 to 10** | Plain sentences. Some reading and writing of their own. | Child can read the challenge, write a short attempt, and dictate their questions. Parent sends them to the AI. | 15 to 20 minutes. One challenge with a small twist. |
| **11 to 12** | Fuller sentences and reasoning talk. | Child writes the attempt or plan first, chooses the questions for the parent to send, then explains and defends their ideas. | 20 to 30 minutes. Multi-step, with "prove it". |

Bands are a starting point. Move a child up if the band feels too easy, or down if it feels like a struggle. Home testing so far is with our own kids, aged 7 and 11, so the 5 to 6 and 9 to 10 bands are not tried at home yet.

## Always-on guardrails

[Family Guardrails](family-guardrails/README.md) turns the house rules, first principles, and 4Ds into instructions a parent loads once into a dedicated ChatGPT or Claude project, so everyday chats in that project follow them. The activity playbooks below sit on top of it.

## Planned v0.1 playbooks

| Folder | Playbook | What it is |
| --- | --- | --- |
| [`00-foundational-principles`](00-foundational-principles/README.md) | **First Principles** | Standalone v0.1 parenting foundation: the why, before you try it with your kids. |
| [`01-socratic-problem-coach`](01-socratic-problem-coach/README.md) | **Think-First Socratic Problem Coach** | The bot helps with a problem by asking questions instead of giving answers. The child thinks first, then gets nudged. |
| `02-spot-the-ai-mistake` | **Spot-the-AI-Mistake Fact-Check Game** | The bot gives answers with hidden mistakes. Kids earn points for catching them and showing how they checked. |
| `03-cyoa-discernment-gamebook` | **Choose-Your-Own-Adventure Discernment Gamebook** | A branching story, co-built with AI, where choices turn on when to trust, question, or ignore the bot. |
| [`04-daily-problem-co-planner`](04-daily-problem-co-planner/README.md) | **Daily-Problem Co-Planner** | Kids use AI to plan a real everyday problem (a project, a trip, a chore system) while keeping the decisions theirs. |

*Planned order: read 00 first, then pilot 01 and 02, then add 03 and 04.*
