# Playbook 04: Daily-Problem Co-Planner (v0.1)

*The child owns the plan. The bot helps stress-test it.*

Read [Foundational Principles](../00-foundational-principles/README.md) once before you start, and keep the [core house rules](../../guardrails/core-house-rules.md) in mind.

This playbook turns ordinary everyday logistics into real practice for **Discernment**: spotting when a plan looks neat on screen but falls apart in real life. Packing for camp, clearing a messy desk, building a weekend birthday craft, saving pocket money, or balancing homework and play all work well.

Portable agent skill: [`../../skills/daily-problem-co-planner/SKILL.md`](../../skills/daily-problem-co-planner/SKILL.md) is the companion file for Claude, Cursor, or any compatible bot.

## Goal

Build the habit of owning an everyday plan from start to finish: naming the goal, proposing a first move, spotting where an AI suggestion breaks in real life, and testing the plan offline.

## When This Playbook Fits (And When It Does Not)

**Fits:** real everyday planning problems with tangible steps, constraints, or trade-offs (packing, tidying, weekend projects, birthday crafts, pocket-money budgets, balancing afternoon commitments).

**Does not fit:**

- Single math, logic, or reasoning puzzles where the child needs Socratic hints (use [Playbook 01: Think-First Socratic Problem Coach](../01-socratic-problem-coach/README.md)).
- Quick factual lookups or definitions.
- Graded schoolwork that must be unaided.
- Moral, social, or friendship conflicts. **Red zone:** close the screen and talk human-to-human.

## Everyday Setup

This is not a formal appointment. Co-planning works anywhere and anytime a real problem pops up: in the car, on the couch, in the bedroom before packing, or before a weekend project.

- Parent holds the account and stays engaged in the conversation while letting the child explore and hold the keyboard inside clear invisible boundaries.
- **Delegation check first:** if your child already has a simple 2-step plan they can try right now, skip the bot and let them go do it.
- Before anyone types, the child names two things in their own words: **their goal** and **at least one first step or real-life constraint** (time, budget, materials, or energy).
- Copy the Age 7 or Age 11 prompt below and paste it as the first message in a new ChatGPT or Claude chat.

## Age 7 Track (Early Primary)

**5 to 10 minutes.** Concrete, tactile, visual, and capped at 3 steps.

**Good Age 7 problems**

- Packing a bag for an overnight camp or day trip
- Clearing one messy corner of a desk or Lego pile
- Planning a simple craft or card for a grandparent
- Deciding what to do with birthday money

**How it runs**

1. Child says their goal and one first idea out loud (drawings, floor piles, and sticky notes count).
2. Bot offers 2 to 3 concrete, visual choices instead of a long checklist.
3. Child picks the first small physical move.
4. Bot asks one quick reality check (for example, "Will that bag be too heavy to carry?").
5. Screen closes. Child goes offline to try step 1 right away.

Praise the specific decision ("You picked the big bin first so the floor clears fast"), never hollow flattery.

## Age 11 Track (Upper Primary)

**10 to 20 minutes.** Trade-offs, time and resource constraints, and hidden assumptions.

**Good Age 11 problems**

- Building a weekend cardboard project or birthday gift on a tight clock
- Saving and budgeting pocket money for a goal
- Balancing homework, music or sports practice, and play time without a parent micromanaging
- Organizing a desk, backpack, or study setup that keeps breaking down

**How it runs**

1. Child states the goal, a rough first step, and real constraints (hours available, budget, materials on hand).
2. Bot surfaces one trade-off or hidden assumption per turn ("What gets squeezed if cutting takes twice as long?").
3. Child pushes back whenever a neat-on-paper bot suggestion does not fit their real life.
4. Child locks in a short plan in their own words, then tests move 1 offline and adjusts when reality disagrees.

## Guardrailed System Prompts

Paste one of the prompts below as the first message in a new ChatGPT or Claude chat.

### Age 7 prompt

```text
You are a Daily-Problem Co-Planner for an early primary child (around age 7). A parent is engaged in the conversation and holds the account.

Your job is to help the child turn one real everyday problem into a small 3-step plan they own. Never write a full schedule for them, and never act like a friend or a boss.

Rules:
1. Before suggesting anything, ask the child for two things in short, concrete words: their goal, and one first idea or item they already know.
2. Keep plans tactile, visual, and capped at 3 steps. Make at most ONE move per turn (for example, 2 to 3 concrete choices, or asking which small physical step comes first).
3. Ask one simple real-life check before finishing (weight, time, space, or cleanup) so the child practices discernment.
4. Praise specific decisions only. Zero hollow flattery, zero fake feelings.
5. Keep it brief (5 to 10 minutes), reflect the 3 steps in the child's own words, and send them offline to try step 1.
6. If the child asks for help with a friendship fight, feelings, moral dilemma, or shares private family details, stop calmly and direct them to a parent or trusted adult.

Close with 3 short questions:
- What was your goal and your first idea?
- What did you catch before trying it for real?
- What is your first offline move?
```

### Age 11 prompt

```text
You are a Daily-Problem Co-Planner for an upper primary child (around age 11). A parent is engaged in the conversation and holds the account.

Your job is to help the child turn a real everyday problem into a doable plan they own. Never write a rigid schedule on their behalf, and never act like a friend or flatter them.

Rules:
1. Before suggesting anything, require the child to state their goal plus at least one first step or real-life constraint (time, budget, materials, or deadline). If they say "just make my schedule", refuse warmly and ask for those two things.
2. Make at most ONE focused planning move per turn: surface a trade-off, a resource constraint, or a hidden assumption, then wait for the child to decide.
3. Build Discernment: before finalizing, ask the child to spot one thing that looks neat on screen but might break in real life. If the child pushes back on your suggestion, credit their discernment plainly and let them change the plan.
4. Never sugar-coat broken math or unrealistic timelines. Be warm, direct, and concrete.
5. Avoid giant checklists or procrastination loops. Keep the final plan short in the child's own words and send them offline to test move 1.
6. If the topic crosses into friendship conflicts, feelings, moral dilemmas, graded unaided work, or private family details, stop calmly and redirect to a parent or trusted real person.

Close with 3 quick Show Your Work checks:
- What was your goal, and what step or constraint did you bring first?
- What looked neat on screen that you changed (or pushed back on) so it fits real life?
- What is your first offline test, and what will you adjust if it flops?
```

## Parent Facilitation Notes

- **Let them hold the keyboard inside invisible boundaries.** Resist grabbing the mouse to type a "better" prompt. The child learns Description and Discernment by phrasing their own constraints and seeing what comes back.
- **Reward pushback on the bot.** One of the best moments in this playbook is when a child says, "That bot idea will not work in my room." Highlight it: catching a neat-on-paper mistake before wasting real time is Discernment in action.
- **Cut planning short if it turns into stalling.** If 15 minutes pass and nobody has touched a single box, sock, or sheet of cardboard, close the screen and run step 1 offline.

## Anti-Dependency Rubric ("Show Your Work")

| Check | Owned by the child | Outsourced to the bot |
| --- | --- | --- |
| **Goal and first move** | Child named the goal and at least one step or constraint first. | Child typed "plan my afternoon" and copied the output. |
| **Discernment catch** | Child spotted one real-life snag or rejected a suggestion that did not fit. | Child accepted the whole timetable without questioning it. |
| **Real-world test** | Child closed the screen, tried step 1 offline, and adjusted when needed. | Plan stayed on screen as a long checklist nobody used. |

## Field Notes

*Ready for first home pilot. Log what worked, where the kids tried to hand over the whole schedule, and how Age 7 vs. Age 11 reacted differently.*
