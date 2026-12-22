# Don't Ask the Bot First

*AI as a thinking partner, not a shortcut.*

A personal open-source project by Andy Choi: an AI and product dad testing real AI guardrails at home with two kids, aged 7 and 11.

This repo holds four things:

- **Family AI guardrails** you can copy, paste, and put on the fridge.
- **Dual-age playbooks** with two tracks: early primary (around age 7) and upper primary (around age 11). Same idea, very different kids.
- **Portable Agent Skills** for Claude, Cursor, or any bot building, coaching, or vetting kid-facing activities. Start at [`skills/README.md`](skills/README.md).
- **Honest field notes** on what actually worked and what flopped at home. Including the times the kids outsmarted the guardrail.

Most AI-for-parents advice is either a scary warning or a list of cute prompts. This is neither. It's a set of small, tested routines that help kids use AI to think harder, not less.

> Status: **v0.1 in progress.** Everything here is a draft until it survives a real evening with real kids.

## Parent-as-facilitator

Every playbook assumes **a parent runs the AI on their own account, sitting next to their child.**

- OpenAI says ChatGPT is not meant for children under 13, and that for under-13s in education an adult should conduct the interaction.
- Claude requires users to be 18 or older.

So the kid drives the thinking. The parent drives the keyboard (or at least holds the login). That's a feature, not a bug: the best guardrail in the house is a curious grown-up in the room.

## The kid-friendly 4Ds

We borrow the four skills from [Anthropic's AI Fluency framework](https://academy.claude.com/courses/ai-fluency-framework-foundations/the-4d-framework) and translate them into kid language:

| 4D | Kid version | The question to ask |
| --- | --- | --- |
| **Delegation** | Should the bot help with this at all? | "Is this a job for my brain, the bot, or both?" |
| **Description** | Can I explain what I want clearly? | "Did I tell the bot what I actually need?" |
| **Discernment** | Is the bot's answer any good? | "Is this true, useful, and fair?" |
| **Diligence** | Am I using it responsibly? | "Did I check it, credit it, and keep my own thinking?" |

Details and the age-7 vs. age-11 versions are in [`guardrails/core-house-rules.md`](guardrails/core-house-rules.md).

## What's inside

```
.
├── README.md
├── LICENSE
├── .gitignore
├── guardrails/
│   └── core-house-rules.md     # The 1-page house rules, kid-friendly 4Ds, "Show Your Work" check
├── playbooks/
│   ├── README.md               # Standard playbook layout and the planned v0.1 playbooks
│   └── interactive-reading-book-design.md  # Tactile book layout and parent-summary guardrail
├── skills/
│   └── README.md               # Portable Agent Skills and the skill quality bar
└── field-notes/
    └── README.md               # How we log home pilot sessions
```

- **`guardrails/`**: the core house rules and checks that every playbook builds on. Start here.
- **`playbooks/`**: one folder per activity, each with an Age 7 track, an Age 11 track, a copy-paste prompt, a parent script, a rubric, and field notes. The tactile interactive reading book spec is [`playbooks/interactive-reading-book-design.md`](playbooks/interactive-reading-book-design.md).
- **`skills/`**: installable Agent Skills for Claude, Cursor, or any compatible bot. See [`skills/README.md`](skills/README.md).
- **`field-notes/`**: dated logs from testing at home, including the flops.

## License

Everything here is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE). Parents and educators are free to use, adapt, and remix it, as long as you credit Andy Choi.

If you try a playbook with your own kids, we'd love to hear how it went, especially if it flopped.
