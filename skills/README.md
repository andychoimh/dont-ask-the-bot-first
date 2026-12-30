# Skills

Installable Agent Skills for Don't Ask the Bot First. Each skill lives in a folder whose name matches the frontmatter `name`.

| Skill | Use it to |
| --- | --- |
| [`dont-ask-the-bot-first-principles`](dont-ask-the-bot-first-principles/SKILL.md) | Design, build, review, or audit kid-facing AI activities, prompts, storybook apps, games, product wrappers, and playbooks for ages 5 to 12, in four bands: 5 to 6, 7 to 8, 9 to 10, and 11 to 12. |
| [`think-first-socratic-problem-coach`](think-first-socratic-problem-coach/SKILL.md) | Coach a child through a thinking challenge live, with the parent relaying messages to and from the AI, at the band that fits the child. |
| [`parent-story-vetter`](parent-story-vetter/SKILL.md) | Audit and vet an AI-drafted children's story, interactive chapter, or reading gamebook before a child reads it. |
| [`daily-problem-co-planner`](daily-problem-co-planner/SKILL.md) | Co-plan a real everyday problem (packing, tidying, weekend projects, pocket-money budgets, balancing homework and play) with a child aged 5 to 12, with the parent operating the AI. |
| [`family-guardrails`](family-guardrails/SKILL.md) | Set up, review, or test the always-on Family Guardrails a parent loads into a dedicated ChatGPT or Claude project for everyday chats. |

## Install

Parents trying the Daily-Problem Co-Planner: start with [Playbook 04 setup](../playbooks/04-daily-problem-co-planner/README.md#set-it-up). Paste [the copy-paste prompt](../playbooks/04-daily-problem-co-planner/README.md#the-copy-paste-prompt), or follow the optional Claude skill upload steps there.

**Claude:** copy the skill folder into your Claude skills directory, or upload the folder as a custom skill. Keep `SKILL.md`, `references/`, and `evals/` together.

**Cursor:** copy the skill folder into `.cursor/skills/` in the project, or into your user skills directory.

**Any agent that supports `npx skills add`:**

```
npx skills add ./skills/dont-ask-the-bot-first-principles
npx skills add ./skills/think-first-socratic-problem-coach
npx skills add ./skills/parent-story-vetter
npx skills add ./skills/daily-problem-co-planner
npx skills add ./skills/family-guardrails
```

From a clone of this repo, run those commands at the repo root. After install, confirm the folder name still matches `name` in `SKILL.md`.

## Quality bar

New skills in this repo follow [`SKILL-STANDARD.md`](SKILL-STANDARD.md). Parent-facing playbooks stay in [`../playbooks/`](../playbooks/README.md). Skills are the portable agent versions.
