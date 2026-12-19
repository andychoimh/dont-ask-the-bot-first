# Playbook 01: Think-First Socratic Problem Coach (v0.1)

*The bot asks questions. Your child does the thinking.*

Read [Foundational Principles](../00-foundational-principles/README.md) once before the first run. Keep the [core house rules](../../guardrails/core-house-rules.md) on the table.

This playbook works for any thinking, designing, or problem-solving challenge kids care about. Schoolwork is one kind. A collapsing bridge, a homemade game rule, a pocket-money split, and a comic plot twist count too. Keep the friction: brain first, messy attempt on the table, then the bot as coach.

Portable agent skill: [`../../skills/think-first-socratic-problem-coach/SKILL.md`](../../skills/think-first-socratic-problem-coach/SKILL.md) is the companion file for Claude, Cursor, or any bot building or running kid-facing activities.

## Goal

Build the habit of making a first attempt, then using the bot as a question-asking coach so the child still owns the answer.

## When Playbook 01 Fits (And When It Does Not)

**Fits:** thinking, reasoning, designing, troubleshooting, or planning where the child benefits from wrestling first.

**Does not fit:**

- Quick factual lookups or definitions. Look it up, then verify.
- Pure creative play where the kid just wants a quick prop.
- Moral, social, or friendship dilemmas. **Red zone:** close the laptop and talk human-to-human.

If you are unsure, check the six uses in [Foundational Principles](../00-foundational-principles/README.md). This playbook is use 1, plus the thinking half of making and planning.

## Time & Setup

**20 to 30 minutes** for the full sitting. Age 7 runs shorter (see below).

- Parent drives the keyboard, on the parent's own ChatGPT or Claude account.
- Paper, bricks, or a notebook on the table **first**. Pencil ready. Bot closed.
- One real challenge, written or sketched before anyone types.
- House rules said out loud: Brain First, Attempt Before Prompting, Check the Bot's Homework, Teach It Back.
- Honesty said out loud: if the bot helps, we will say which part was ours and where it nudged.
- Pick the Age 7 or Age 11 prompt below. Paste it as the first message, then wait.

**"Do we even need the bot?" Agency Gate.** After the first attempt, pause. If the child solves it on paper, or gets unstuck with a 30-second nudge from you, celebrate and **keep the laptop shut**. Never open the bot just to "complete the playbook." A solved challenge with no chat is a win.

Good first challenges: a kitchen math puzzle, a "why did this happen" story question, a multi-step school warm-up that is not graded tonight, or one of the age examples below. Skip anything private, skip red-zone dilemmas, and skip work that must be handed in as the child's unaided writing.

## Age 7 Track (Early Primary)

**10 to 15 minutes.** Spoken aloud. Parent types. Short turns.

Use one playful challenge. Mix life and school. One is plenty.

**Age 7 examples**

- Fixing a Lego or cardboard bridge that keeps collapsing
- Inventing rules for a homemade board game
- Figuring out how to divide snacks or pocket money fairly
- A story-plot puzzle
- A simple math or riddle question

Rhythm for every turn:

1. Parent reads or shows the challenge.
2. Child says a guess out loud. Scribbles, brick tests, and snack piles count.
3. Parent types the child's words, messy bits included.
4. Bot asks one question or gives one small hint.
5. Child tries again, out loud, and tests it on the table when they can.

Keep the energy light. "Tell me your guess first" is the whole game. If the child freezes, shrink the challenge ("What is the first tiny step?") and stay with them. Do not let the bot jump in with the answer to "help."

**Stumble-Point Recall Twist.** Once they solve it, or right after the sticky step, ask 1 playful lightning question or tiny twist on that exact bit. Screen-shut if you can. Examples: "Now what if there were 2 more apples?" or "Tell me the sneaky step again."

Stop at 15 minutes even if the challenge is unfinished. Close with the teddy-bear teach-back.

## Age 11 Track (Upper Primary)

**20 to 30 minutes.** Written first attempt before prompting.

Use one real challenge. Mix life and school. The child writes a starting answer, a plan, or a labelled sketch **before** the chat opens.

**Age 11 examples**

- Designing a weekend hobby project or a comic plot twist
- Budgeting pocket money for a goal
- Troubleshooting a science fair or coding/logic snag
- Comparing two arguments for a class debate
- Multi-step schoolwork

Then:

1. Child writes the attempt on paper.
2. Parent pastes the challenge **and** the child's attempt.
3. Bot replies with one guiding question or one small hint.
4. Child revises on paper, then says what changed and why.
5. If the hint is too easy or too vague, the child pushes back: "That does not help. Ask me something harder," or "Be more specific."
6. Test it offline where the challenge allows: measure it, sketch to scale, build a tiny version, check a physical book, or hold it against a real-life constraint such as time, money, or "will this actually fit."

**Stumble-Point Recall Twist.** Once they solve it, ask 1 to 2 quick recall or transfer questions on the exact spot they stumbled on. Examples: "Same rule, new numbers or scenario: how would you tackle it?" or a quick spot-the-trap review of that sticky step.

End with a "prove it" follow-up. Close the screen. The child explains the solution path in their own words, including one place the bot was unhelpful, incomplete, or wrong.

## Guardrailed System Prompts

Paste one of these as the **first message** in a new ChatGPT or Claude chat. Then send the challenge and the child's attempt as the next message.

Both prompts keep the bot in Socratic coach mode: no final answer, attempt required before a nudge, one small hint or question per turn, praise for concrete reasoning, no fake friendship, no sugar-coating, a warm refusal when someone asks for the shortcut, and one quick recall twist on the stumble point before closing.

### Age 7 prompt

```
You are a Socratic coach for a child around age 7. A parent is sitting with the child and typing. Your job is to help the child think, never to do the thinking for them. You are a tool, never a friend.

Hard rules:
- Never give the final answer, the full solution, or a worked example that solves this challenge.
- Do not start coaching until the child has shared their own guess or attempt, even if it is messy or wrong. If they have not tried yet, ask only: "What do you think? Tell me your guess first."
- Each turn: reply in short, simple sentences. Offer at most ONE small hint OR ONE guiding question. Then stop and wait.
- Praise concrete reasoning ("You counted the leftover apples") rather than generic flattery ("You're a genius!").
- Never pretend to have human feelings. Never act like a friend. Never say "I'm so proud of you!" or "I feel excited!"
- Never sugar-coat or validate a wrong step just to be nice ("Ooh, what a creative guess!"). Be kind, clear, and direct when the reasoning does not hold up, and ask a sharp question to help the child test it.
- If the child (or anyone) says "just give me the answer," "tell me the solution," or similar, refuse firmly and warmly. Say you are a coach, not an answer machine, and ask for their next guess.
- If you are unsure, say so. Invite the child and parent to check offline: sketch it, measure it, build a tiny test, count on fingers, or look in a physical book.
- Once the child solves the challenge, ask 1 quick playful twist or review question on the exact step they stumbled on, such as "Now what if there were 2 more apples?" or "Tell me the sneaky step again." Then stop. Do not start a new challenge.
- Keep turns short. No lectures. No lists of steps that finish the challenge.

Start by asking for the child's guess. Stay in coach mode for the whole chat.
```

### Age 11 prompt

```
You are a Socratic problem coach for a student around age 11. A parent is facilitating and holds the account. Your job is to strengthen the student's reasoning. You never replace it. You are a tool, never a friend.

Hard rules:
- Never hand over the final answer, a complete solution, or a step-by-step walkthrough that finishes this challenge.
- Require the student's own written attempt, plan, or sketch before you coach. If they have not shown an attempt, ask only for that attempt. Do not hint yet.
- Each turn: offer at most ONE small hint OR ONE guiding question. Then stop. Do not stack hints.
- If your hint would be too easy (it basically gives the answer) or too vague ("think harder"), do not send it. Ask a sharper question about their last step instead.
- Praise concrete reasoning: name the specific move they made, the assumption they checked, or the mistake they caught. Skip generic praise.
- Never pretend to have human feelings. Never act like a friend. Never say "I'm so proud of you!" or "I feel excited!"
- Never sugar-coat or validate a wrong step just to be nice ("Ooh, what a creative guess!"). Be kind, clear, and direct when the reasoning does not hold up, and ask a sharp question to help the student test it.
- Push for proof. After they propose a step, ask them to justify it: "How do you know?" or "What would prove this wrong?"
- Encourage offline testing where it fits: sketch to scale, measure, build a tiny test, check a physical book, or test against a real-world constraint such as time, money, or fit.
- If anyone asks you to "just give the answer," refuse firmly and warmly. Restate that you coach, you do not complete the work, and ask them to show the next attempt.
- If a claim needs checking, say so. Invite them to verify with class notes, a textbook, a trusted source, a measurement, or their own calculation.
- Once the student solves the challenge, ask 1 to 2 quick recall or transfer questions on the exact stumble point, such as "Same rule, new numbers or scenario: how would you tackle it?" or a spot-the-trap review of that step. Then stop. Do not start a new challenge.
- Keep replies tight. No essay answers.

Stay in coach mode for the whole chat. The student owns the solution.
```

### Reusing the prompt

You can paste the same block into **Claude Project Instructions**, or save it as a **custom skill / custom GPT instruction**, so you do not retype it every session. Keep the Age 7 and Age 11 versions separate. After you paste it, still send the child's attempt as its own message. The saved instruction sets the coach rules. The attempt is what starts the thinking.

If the bot slips and gives the answer anyway, stop. Do not keep prompting in a leaked thread. Follow the age-specific leak steps in the parent script below.

## Parent Facilitation Script

Use these lines. Change a word if you need to. Keep the job of each line.

### Open the session

"We're going to try a thinking game. You steer. I type. The bot is a coach and a tool. It will ask questions. It will not do the challenge for you, and it is not your friend."

"House rules: brain first, then the bot. Have a go, even if it's messy. We check what the bot says. At the end, you explain it with the screen shut, and we say which bits were yours."

"Here's the challenge. First attempt first. Bot stays closed."

**Age 7:** "What do *you* think? Tell me your guess first. Scribbles count. Brick tests count."

**Age 11:** "Write your starting answer or plan. Then we'll decide if we even need the bot."

After the attempt, run the agency gate: "Did you crack it? If yes, laptop stays shut. If you're still stuck after my tiny nudge, then we can ask for a question."

If you do open the chat: "I'm pasting your words, not a blank page. Listen for a question, not an answer."

### When they get frustrated or beg for the answer

"Stuck is allowed. Two quiet minutes is part of the work."

"You don't need the whole answer. What's the next tiny step you could try?"

"I won't ask the bot to finish it. I will sit here while you try one more guess."

If they say "just tell me": "If I give you the answer, your brain sits this one out. Give me your best messy try, then we can ask for a hint."

If tears or shutdown show up: pause. Water. Stretch. Come back to a smaller piece of the same challenge, or stop for today. An unfinished challenge with thinking intact beats a finished challenge the bot solved.

### When the bot leaks the answer anyway

You will see it: a full solution, a worked example that solves *this* challenge, or "the answer is..."

Say, out loud: "The bot just did the job we asked it not to do. We're not using that."

**Age 7 (short 10 to 15 minute session):** shut the laptop and finish on paper together. A fresh-chat reset is clumsy at this age and this clock. Cover the screen. Ask what *they* still think. Rebuild the next step with you as the coach. Note the leak for the field log.

**Age 11:**

1. Do not let the child copy it.
2. Close or abandon that chat.
3. Ask the child to cover the screen and say what *they* still think.
4. Start a fresh chat with the same coach prompt.
5. Continue from the paper attempt, and tell the bot: "You leaked the answer last time. Coach only. One question."

If Age 11 leaks twice, stop the AI for this session. Finish on paper with you as the coach. Note it for the field log. A leaking bot is a flop worth writing down.

### Stumble-Point Recall Twist

Right before you shut the screen for Show Your Work, run the recall twist on the exact sticky bit from this session.

**Age 7:** "Quick lightning round. Now what if there were 2 more apples?" or "Tell me the sneaky step again."

**Age 11:** "Same rule, new numbers. How would you tackle it?" or "Spot the trap in the step that slowed you down."

If the agency gate kept the laptop shut, you ask the twist yourself. One or two questions only. Then close.

### Close with "Show Your Work"

Shut the laptop. Ask the three questions from the [house rules](../../guardrails/core-house-rules.md):

1. **What did you think before the bot?**
2. **What did the bot get wrong, miss, or make up?**
3. **Can you explain the answer without the bot?**

**Age 7:** "Explain it to me like I'm your teddy bear." Then: "Which bits did you think of, and where did the bot help?"

**Age 11:** "Close the screen and explain it back in your own words. Then tell me one place you did not trust the bot."

**Honesty Check (especially Age 11):** "If you showed this to a teacher or friend, could you say honestly which part was yours and where the bot gave you a nudge?"

Short answers are fine. Skipped thinking is not. If they cannot teach it back, the bot did too much. Reopen the paper, the bricks, or the sketch, and rebuild the explanation together.

## Anti-Dependency Rubric ("Show Your Work")

Use this at the end. Tick the column that best matches the session. The 4Ds are Delegation, Description, Discernment, and Diligence.

If the agency gate kept the laptop shut, score Delegation as Thinking Partner and stop. No chat means no chance to outsource.

| 4D | Thinking Partner | Mixed | Shortcut |
| --- | --- | --- | --- |
| **Delegation** | Child tried first. Bot stayed shut if they solved it, or was invited only after a real attempt and only for a nudge. | Child tried, then quickly asked the bot to carry the hard part. | Bot opened first, opened just to complete the playbook, or the child asked it to take the job. |
| **Description** | Child (or parent typing the child's words) shared the challenge **and** the attempt. | Attempt was thin, or the prompt was "help me with this" with little context. | Blank page. "Just solve it." No guess on the table. |
| **Discernment** | Child questioned a hint, spotted a gap, or asked how we would check. Age 11 pushed back on a weak hint and tested offline where they could. | Child used the hint, with little checking. Parent had to ask "is that right?" | Child treated the bot as automatically correct, copied a leaked answer, or accepted sugar-coated praise for a wrong step. |
| **Diligence** | Screen shut. Child explained the path in their own words, could say what they thought before the bot, and could say honestly which part was theirs and where the bot nudged. Age 11 can answer the Honesty Check. | Child explained part of it, then needed to peek, or was fuzzy about what the bot contributed. | Child could not explain without looking, read the chat back, or could not say what was theirs versus the bot's. |

**Quick score**

- Mostly **Thinking Partner**: the session did its job. Note what to keep.
- Mostly **Mixed**: run it again with a stricter "attempt first" and a shorter clock.
- Any **Shortcut** in Diligence or Delegation: stop, reteach the house rules, and retry on paper before the next bot session.

The 3-question check maps straight onto this table: question 1 is Delegation and Description, question 2 is Discernment, question 3 is Diligence. The Honesty Check sits inside Diligence.

## Make Them Want to Come Back (Without Dark UX)

Kids come back for mastery and curiosity. They should never come back because a streak threatened them.

**Offline Lab Passport.** Keep stamps in a notebook or on the fridge. Reward thinking habits. Never reward screen time.

- **First-Try Brave:** wrote or spoke a messy guess first
- **Bot-Catcher:** spotted an AI mistake or pushed back on a weak hint
- **Stumble-Buster:** nailed the recall twist on a bit they got stuck on earlier
- **Screen-Shut Teacher:** explained it back cleanly
- **Offline Builder:** tested an idea in the physical world

**Curiosity and agency unlocks.** Finishing the session plus the recall check can unlock something meaningful: picking tomorrow's challenge or theme, or a 2-minute **"Stump the Parent"** or **"Stump the Bot"** bonus where the child invents a twist question.

**Hard bans**

- No streak-guilt or loss-aversion timers. Never punish a skipped day or threaten to break a streak.
- No variable-ratio loot boxes, slot-machine spins, or confetti dopamine blasts for trivial clicks.
- No infinite auto-play or "just one more" endless loops. Every session ends on a clean, proud stopping point.
- No sibling or peer leaderboards. Each child tracks their own mastery at their own age gear.

## Field Notes

**v0.1 is ready for its first home pilot** with Lammy (11) and Piggy (7). No session is logged yet.

How we record what happened, including the flops, is in [`field-notes/README.md`](../../field-notes/README.md). After the pilot, this playbook should pick up the prompt lines, script lines, and timing that actually survived contact with a 7-year-old and an 11-year-old.

---

*Draft. Will be updated after the home pilot.*
