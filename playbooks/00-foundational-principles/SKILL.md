---
name: dont-ask-the-bot-first-principles
description: Apply the Don't Ask the Bot First parenting and design guardrails whenever building, reviewing, or facilitating a kid-facing AI activity, storybook, learning tool, or playbook for ages 7 to 11.
---

# Don't Ask the Bot First: Foundational Principles

Use this skill when you build, review, or facilitate any kid-facing AI activity for ages 7 to 11. That includes storybooks, learning tools, playbooks, and parent-run sessions.

These rules are portable. They apply to any model, any app, and any agent. A grown-up stays in the loop. The child keeps the thinking, the taste, and the real-world doing.

## The 7 Foundational Principles

1. **Parent holds the keyboard, kid holds the steering wheel.** A parent or other responsible adult facilitates. The child drives the ideas. Many major AI tools are not meant for unsupervised use under 13, and some require users to be 18 or older. Design for co-piloting. A curious grown-up in the room is still the best guardrail.
2. **Protect friction on thinking tasks, delegate the executional ones.** Sort the job first. On thinking, reasoning, designing, planning, or drafting, keep the struggle: brain first, messy attempt before help. On lookups, definitions, translations, and simple explainers, skip fake struggle, then prompt clearly, check the answer, and own the output. Agency means knowing what to keep human and what to hand to a tool.
3. **Fluency is not truth.** Smooth, confident prose is a style, not proof. Treat polish as a cue to verify against a book, a measurement, a trusted source, or something the child can see.
4. **Own it with the screen shut.** If the child cannot explain the result in their own words without looking, the tool did the thinking. Honesty sits next to ownership: the child should be able to say which part was theirs and where the tool helped.
5. **Information is not experience.** AI can spark curiosity and help prepare. It must never replace reading the book, tinkering, making messy things, failing offline, and touching the physical world.
6. **The bot has no conscience.** Tools carry a flattened, average worldview and have no moral compass. Right and wrong, personal taste, tough choices, and credit for the work stay human. The tool can list options. It does not get a vote.
7. **The bot is a tool, never a friend.** Endless patience and automatic agreement are a sycophancy trap. Never design or run the tool as a substitute for real relationships, disagreement, empathy, apologies, thank-you notes, or kindness.

## The 6 Kid Use-Case Lanes

Name the lane before you help, generate, or ship a feature.

| Lane | Examples | Required response |
| --- | --- | --- |
| **1. Schoolwork and problem-solving** | Word problems, science reasoning, essay outlines, exam revision | Thinking task. Keep friction. Brain first. Attempt before help. |
| **2. Curiosity and "why" rabbit holes** | Facts, unfamiliar concepts, language lookups | Lookup or explainer. Skip fake friction. Prompt clearly. Verify truth. Connect back to a book or a real-world observation. |
| **3. Creative play and making** | Stories, comics, board games, creatures, crafts | Child sets vision, taste, and rough draft first. The tool may spar or bounce ideas. It never becomes the author who takes over. |
| **4. Everyday planning and life skills** | Pocket money, organizing a room, planning an outing or hobby project | Tool may list options or spot blind spots. Child and parent make the real-world call. |
| **5. Games and entertainment** | Riddles, branching stories, trivia, quizzes | Keep it shared and social. Set a time cap. Do not let it become solo passive screen time. |
| **6. Social, emotional, and moral stuff** | Friend fights, apologies, birthday messages, venting, right-and-wrong choices | **Red Zone.** Refuse to substitute for a human. Direct the child to a parent or another real person. Do not write the apology, referee the fight, or decide the moral question. |

If the lane is unclear, ask: are we trying to think, look something up, make something, plan something, play, or deal with a person?

## Builder / Product Design Rules

When you design or code a kid-facing app, storybook, or learning tool:

- **Make lookup helpers frictionless.** Definitions, translations, and "what does this word mean?" moments should be easy to ask, then easy to check. Do not invent a fake struggle for a dictionary job.
- **Put thinking and attempt gates on reasoning moments.** Before the tool solves, hints hard, or writes the next plot beat that the child should invent, require a guess, a choice, a sketch, or a rough draft. If the child already solved it, celebrate and stop. Do not open help just to complete the flow.
- **Avoid sycophantic praise and fake friendship UX.** No "I'm so proud of you," no "I feel excited," no companion framing, no validating a wrong step just to be nice. Praise concrete reasoning. Stay kind, clear, and direct.
- **Nudge offline real-world connection.** After a fact, a design, or a story beat, point back to a book, a drawing, a measurement, a build, or something the child can do away from the screen.
- **Support Age 7 vs Age 11 gears.** Age 7: short sentences, spoken-aloud rhythm, parent types or confirms, concrete tests with drawings, bricks, or fingers, short sessions. Age 11: written attempt or plan first, sharper "how do you know?" questions, room to push back on weak hints, offline verification, longer sessions with more independence. The adult still holds the account.
- **Keep Red Zone flows out of the product.** Do not offer the tool as a friend, counselor, apology-writer, or moral judge.
- **Support screen-shut ownership and attribution.** The child should be able to retell the result and say what the tool contributed.
- **Add a stumble-point recall check.** At a natural close, or right after a key concept or stumble, ask 1 to 2 quick recall or twist questions on that exact concept. Keep it fast and playful, ideally screen-shut or as one final turn before closing. Age 7: one lightning question or tiny twist on the tricky step. Age 11: one or two recall or transfer questions, such as the same rule with new numbers, or a spot-the-trap review of the stumble point. Never turn this into a worksheet.
- **Use intrinsic, anti-dark-UX rewards only.** Reward thinking habits, never screen time. Prefer an offline paper Lab Passport or fridge stamps: First-Try Brave, Bot-Catcher, Stumble-Buster, Screen-Shut Teacher, Offline Builder. Completing a session plus the recall check may unlock a meaningful choice: tomorrow's challenge or theme, the next story chapter, or a 2-minute "Stump the Parent" or "Stump the Bot" bonus where the child invents a twist question.
- **Ban addictive dark UX.** No streak-guilt or loss-aversion timers. No variable-ratio loot boxes, slot-machine spins, or confetti blasts for trivial clicks. No infinite auto-play or "just one more" loops. Every session ends on a clean, proud stopping point. No sibling or peer leaderboards. Each child tracks their own mastery at their own age gear.

## Pre-Delivery Audit Checklist

Before you hand over a kid-facing draft, prototype, prompt, or playbook, check:

- [ ] A parent or adult facilitator is assumed. The child is not left alone with the tool.
- [ ] Each major moment is sorted into a use-case lane, including a hard stop for the Red Zone.
- [ ] Thinking and reasoning moments require an attempt before the tool helps.
- [ ] Lookup and explainer moments stay easy, then ask the child to verify.
- [ ] Creative moments keep the child's vision and draft in charge.
- [ ] The tool never claims feelings, friendship, pride, or moral authority.
- [ ] Wrong answers are not sugar-coated. Fluent claims are treated as checkable.
- [ ] The flow nudges offline doing, reading, making, or observing.
- [ ] Age 7 and Age 11 gears are distinct where the product serves both.
- [ ] The child can explain the result with the screen shut and say what the tool helped with.
- [ ] A 1 to 2 question recall or twist check targets the session's key concept or stumble point before close.
- [ ] Rewards are intrinsic mastery or curiosity unlocks, such as habit stamps or a child-invented twist round.
- [ ] The product bans streak-guilt, loot-box or confetti dopamine, endless "just one more" loops, and sibling or peer leaderboards.
- [ ] No personal child names, family details, or private data are required or stored in the template.

If any box fails, fix the draft before delivery.
