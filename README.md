# Don't Ask the Bot First

*AI as a thinking partner, not a shortcut.*

A personal open-source project by Andy Choi: an AI and product dad testing real AI guardrails at home with two kids, aged 7 and 11.

This repo holds four things:

- **Family AI guardrails** you can copy, paste, and put on the fridge.
- **Playbooks for ages 5 to 12**, in four bands: 5 to 6, 7 to 8, 9 to 10, and 11 to 12. Same idea, different gears. Start with the band that matches your child's age, then move up or down by readiness.
- **Portable Agent Skills** for Claude, Cursor, or any bot building, coaching, or vetting kid-facing activities. Start at [`skills/README.md`](skills/README.md).
- **Honest field notes** on what actually worked and what flopped at home. Including the times the kids outsmarted the guardrail.

Most AI-for-parents advice is either a scary warning or a list of cute prompts. This is neither. It's a set of small routines that help kids use AI to think harder, not less. Some have been tried at home with my own kids, aged 7 and 11, and the rest are still drafts waiting for that test.

> Status: **v0.1 in progress.** Everything here is a draft until it survives a real evening with real kids.

> Home testing so far is with my own kids, aged 7 and 11. The 7 to 8 and 11 to 12 bands build on what we saw with them. The 5 to 6 and 9 to 10 bands are written from that experience but have not been tried at home yet.

## Start here as a parent (ChatGPT or Claude)

You do not need to install anything or know how to code.

1. Read the [core house rules](guardrails/core-house-rules.md) once. They take two minutes.
2. To make everyday chats follow those rules, set up the [Family Guardrails playbook](playbooks/family-guardrails/README.md) in a dedicated ChatGPT or Claude project.
3. Open [Playbook 01: Think-First Socratic Problem Coach](playbooks/01-socratic-problem-coach/README.md) and scroll to **Guardrailed System Prompts**.
4. Copy the prompt, fill in your child's age band at the top, and paste it as the first message in a new ChatGPT or Claude chat.
5. Your child tries the challenge on paper first. Then send the challenge and your child's attempt as the next message.
6. You send your child's questions to the AI and read the replies together. Your child decides what to ask next and questions the answers.
7. To co-plan packing, tidying, a weekend project, or pocket money, open [Playbook 04: Daily-Problem Co-Planner](playbooks/04-daily-problem-co-planner/README.md) and follow [Set it up](playbooks/04-daily-problem-co-planner/README.md#set-it-up).

One heads-up: the `skills/` folder is for AI-agent power users who set up Claude, Cursor, or another bot. As a parent, paste the playbook prompts, not a `SKILL.md` file. Those files point to companion files that a normal chat window cannot open. Parents who want to install the co-planner skill in Claude can follow the [Playbook 04 setup steps](playbooks/04-daily-problem-co-planner/README.md#set-it-up).

## Parent-as-facilitator

Every playbook follows one operating rule. **The parent owns the account and operates the AI: the parent types or speaks to the AI and reads the responses. The child does the thinking, decides what to ask, and questions the answers out loud.** The AI can reply in words that suit the child, and the parent relays those replies.

- [OpenAI's age guidance](https://help.openai.com/en/articles/8313401-chatgpt-usage-policies): ChatGPT is not meant for children under 13, and for under-13s in education an adult should conduct the interaction.
- [Claude's age guidance](https://support.claude.com/en/articles/15171100-age-assurance-on-claude): Claude requires users to be 18 or older.

This split lets the child lead the conversation. The best guardrail in the house is a curious grown-up in the room.

## The kid-friendly 4Ds

We borrow the four skills from [Anthropic's AI Fluency framework](https://academy.claude.com/courses/ai-fluency-framework-foundations/the-4d-framework) and translate them into kid language:

| 4D | Kid version | The question to ask |
| --- | --- | --- |
| **Delegation** | Should the bot help with this at all? | "Is this a job for my brain, the bot, or both?" |
| **Description** | Can I explain what I want clearly? | "Did I tell the bot what I actually need?" |
| **Discernment** | Is the bot's answer any good? | "Is this true, useful, and fair?" |
| **Diligence** | Am I using it responsibly? | "Did I check it, credit it, and keep my own thinking?" |

Details and the wording for each age band are in [`guardrails/core-house-rules.md`](guardrails/core-house-rules.md).

## What's inside

```
.
├── README.md
├── LICENSE
├── .gitignore
├── .github/
│   └── workflows/
│       ├── hygiene.yml                          # Checks every push and pull request for dashes, private notes, and leaked tokens
│       └── hygiene-check.mjs                    # The check script the hygiene workflow runs
├── guardrails/
│   └── core-house-rules.md                      # The 1-page house rules, kid-friendly 4Ds, "Show Your Work" check
├── playbooks/
│   ├── README.md                                # Standard playbook layout and the planned v0.1 playbooks
│   ├── 00-foundational-principles/
│   │   └── README.md                            # The why behind the house rules: seven first principles
│   ├── 01-socratic-problem-coach/
│   │   └── README.md                            # Think-First Socratic Problem Coach, with the copy-paste prompts
│   ├── 04-daily-problem-co-planner/
│   │   └── README.md                            # Daily-Problem Co-Planner, with copy-paste prompts and Show Your Work check
│   ├── family-guardrails/
│   │   └── README.md                            # Always-on guardrails for a dedicated ChatGPT or Claude project
│   └── interactive-reading-book-design.md       # Tactile book layout and parent-summary guardrail
├── skills/
│   ├── README.md                                # Portable Agent Skills and how to install them
│   ├── SKILL-STANDARD.md                        # Quality bar every skill must meet
│   ├── dont-ask-the-bot-first-principles/
│   │   ├── SKILL.md
│   │   ├── references/examples.md
│   │   └── evals/evals.md
│   ├── think-first-socratic-problem-coach/
│   │   ├── SKILL.md
│   │   ├── references/examples.md
│   │   └── evals/evals.md
│   ├── parent-story-vetter/
│   │   ├── SKILL.md
│   │   ├── references/examples.md
│   │   └── evals/evals.md
│   ├── daily-problem-co-planner/
│   │   ├── SKILL.md
│   │   ├── references/examples.md
│   │   └── evals/evals.md
│   └── family-guardrails/
│       ├── SKILL.md
│       ├── references/examples.md
│       └── evals/evals.md
└── field-notes/
    ├── README.md                                # How we log home pilots
    ├── 20261219 Field Note Template.md          # Blank template for a pilot log
    └── 2026-12-21 Interactive Reading Book Pilot 1.md  # First reading pilot, anonymized
```

- **`guardrails/`**: the core house rules and checks that every playbook builds on. Start here.
- **`playbooks/`**: one folder per activity, each with four age bands (5 to 6, 7 to 8, 9 to 10, 11 to 12), a copy-paste prompt, a parent script, a rubric, and field notes. The tactile interactive reading book spec is [`playbooks/interactive-reading-book-design.md`](playbooks/interactive-reading-book-design.md).
- **`skills/`**: installable Agent Skills for Claude, Cursor, or any compatible bot. See [`skills/README.md`](skills/README.md).
- **`field-notes/`**: dated logs from testing at home, including the flops.

## License

Everything here is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE). Parents and educators are free to use, adapt, and remix it, as long as you credit Andy Choi.

If you try a playbook with your own kids, we'd love to hear how it went, especially if it flopped.
