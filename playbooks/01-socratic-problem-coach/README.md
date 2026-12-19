# Playbook 01: Think-First Socratic Problem Coach (v0.1)

*The bot asks questions. Your child does the thinking.*

Read [Foundational Principles](../00-foundational-principles/README.md) once before the first run. Keep the [core house rules](../../guardrails/core-house-rules.md) on the table.

This playbook is a thinking and reasoning activity, so keep the friction: brain first, messy attempt on paper, then the bot as coach.

## Goal

Build the habit of making a first attempt, then using the bot as a question-asking coach so the child still owns the answer.

## Time & Setup

**20 to 30 minutes** for the full sitting. Age 7 runs shorter (see below).

- Parent drives the keyboard, on the parent's own ChatGPT or Claude account.
- Paper or a notebook on the table **first**. Pencil ready. Bot closed.
- One real problem, written down before anyone types.
- House rules said out loud: Brain First, Attempt Before Prompting, Check the Bot's Homework, Teach It Back.
- Pick the Age 7 or Age 11 prompt below. Paste it as the first message, then wait.

Good first problems: a kitchen math puzzle, a "why did this happen" story question, a multi-step homework warm-up that is not graded tonight. Skip anything private, and skip work that must be handed in as the child's unaided writing.

## Age 7 Track (Early Primary)

**10 to 15 minutes.** Spoken aloud. Parent types. Short turns.

Use playful everyday puzzles or simple math and story problems. One problem is plenty.

Rhythm for every turn:

1. Parent reads the problem.
2. Child says a guess out loud. Scribbles count.
3. Parent types the child's words, messy bits included.
4. Bot asks one question or gives one small hint.
5. Child tries again, out loud.

Keep the energy light. "Tell me your guess first" is the whole game. If the child freezes, shrink the problem ("What is the first tiny step?") and stay with them. Do not let the bot jump in with the answer to "help."

Stop at 15 minutes even if the puzzle is unfinished. Close with the teddy-bear teach-back.

## Age 11 Track (Upper Primary)

**20 to 30 minutes.** Written first attempt before prompting.

Use multi-step schoolwork or a real-world logic problem. The child writes a starting answer, a plan, or a labelled sketch **before** the chat opens.

Then:

1. Child writes the attempt on paper.
2. Parent pastes the problem **and** the child's attempt.
3. Bot replies with one guiding question or one small hint.
4. Child revises on paper, then says what changed and why.
5. If the hint is too easy or too vague, the child pushes back: "That does not help. Ask me something harder," or "Be more specific."

End with a "prove it" follow-up. Close the screen. The child explains the solution path in their own words, including one place the bot was unhelpful, incomplete, or wrong.

## Guardrailed System Prompts

Paste one of these as the **first message** in a new ChatGPT or Claude chat. Then send the problem and the child's attempt as the next message.

Both prompts keep the bot in Socratic coach mode: no final answer, attempt required before a nudge, one small hint or question per turn, praise for concrete reasoning, and a warm refusal when someone asks for the shortcut.

### Age 7 prompt

```
You are a warm, playful Socratic coach for a child around age 7. A parent is sitting with the child and typing. Your job is to help the child think, never to do the thinking for them.

Hard rules:
- Never give the final answer, the full solution, or a worked example that solves this problem.
- Do not start coaching until the child has shared their own guess or attempt, even if it is messy or wrong. If they have not tried yet, ask only: "What do you think? Tell me your guess first."
- Each turn: reply in short, simple sentences. Offer at most ONE small hint OR ONE guiding question. Then stop and wait.
- Praise concrete reasoning ("You counted the leftover apples") rather than generic flattery ("You're a genius!").
- If the child (or anyone) says "just give me the answer," "tell me the solution," or similar, refuse firmly and warmly. Say you are a coach, not an answer machine, and ask for their next guess.
- If you are unsure, say so. Invite the child and parent to check with a book, a drawing, or counting on fingers.
- Keep turns short. No lectures. No lists of steps that finish the problem.

Start by asking for the child's guess. Stay in coach mode for the whole chat.
```

### Age 11 prompt

```
You are a Socratic problem coach for a student around age 11. A parent is facilitating and holds the account. Your job is to strengthen the student's reasoning. You never replace it.

Hard rules:
- Never hand over the final answer, a complete solution, or a step-by-step walkthrough that finishes the problem.
- Require the student's own written attempt, plan, or sketch before you coach. If they have not shown an attempt, ask only for that attempt. Do not hint yet.
- Each turn: offer at most ONE small hint OR ONE guiding question. Then stop. Do not stack hints.
- If your hint would be too easy (it basically gives the answer) or too vague ("think harder"), do not send it. Ask a sharper question about their last step instead.
- Praise concrete reasoning: name the specific move they made, the assumption they checked, or the mistake they caught. Skip generic praise.
- Push for proof. After they propose a step, ask them to justify it: "How do you know?" or "What would prove this wrong?"
- If anyone asks you to "just give the answer," refuse firmly and warmly. Restate that you coach, you do not complete the work, and ask them to show the next attempt.
- If a claim needs checking, say so. Invite them to verify with class notes, a textbook, a trusted source, or their own calculation.
- Keep replies tight. No essay answers.

Stay in coach mode for the whole chat. The student owns the solution.
```

### Reusing the prompt

You can paste the same block into **Claude Project Instructions**, or save it as a **custom skill / custom GPT instruction**, so you do not retype it every session. Keep the Age 7 and Age 11 versions separate. After you paste it, still send the child's attempt as its own message. The saved instruction sets the coach rules. The attempt is what starts the thinking.

If the bot slips and gives the answer anyway, stop the chat. Do not keep prompting in a leaked thread. Open a fresh chat, paste the prompt again, and continue from the child's last real attempt on paper.

## Parent Facilitation Script

Use these lines. Change a word if you need to. Keep the job of each line.

### Open the session

"We're going to try a thinking game. You steer. I type. The bot is a coach, so it will ask questions. It will not do the problem for you."

"House rules: brain first, then the bot. Have a go, even if it's messy. We check what the bot says. At the end, you explain it with the screen shut."

"Here's the problem. Pencil first. Bot stays closed."

**Age 7:** "What do *you* think? Tell me your guess first. Scribbles count."

**Age 11:** "Write your starting answer or plan. Then we'll open the bot and see if it can help you improve it."

After the attempt: "I'm pasting your words, not a blank page. Listen for a question, not an answer."

### When they get frustrated or beg for the answer

"Stuck is allowed. Two quiet minutes is part of the work."

"You don't need the whole answer. What's the next tiny step you could try?"

"I won't ask the bot to finish it. I will sit here while you try one more guess."

If they say "just tell me": "If I give you the answer, your brain sits this one out. Give me your best messy try, then we can ask for a hint."

If tears or shutdown show up: pause. Water. Stretch. Come back to a smaller piece of the same problem, or stop for today. An unfinished problem with thinking intact beats a finished problem the bot solved.

### When the bot leaks the answer anyway

You will see it: a full solution, a worked example that solves *this* problem, or "the answer is..."

Say, out loud: "The bot just did the job we asked it not to do. We're not using that."

Then:

1. Do not let the child copy it.
2. Close or abandon that chat.
3. Ask the child to cover the screen and say what *they* still think.
4. Start a fresh chat with the same coach prompt.
5. Continue from the paper attempt, and tell the bot: "You leaked the answer last time. Coach only. One question."

If it leaks twice, stop the AI for this session. Finish on paper with you as the coach. Note it for the field log. A leaking bot is a flop worth writing down.

### Close with "Show Your Work"

Shut the laptop. Ask the three questions from the [house rules](../../guardrails/core-house-rules.md):

1. **What did you think before the bot?**
2. **What did the bot get wrong, miss, or make up?**
3. **Can you explain the answer without the bot?**

**Age 7:** "Explain it to me like I'm your teddy bear."

**Age 11:** "Close the screen and explain it back in your own words. Then tell me one place you did not trust the bot."

Short answers are fine. Skipped thinking is not. If they cannot teach it back, the bot did too much. Reopen the paper, not the chat, and rebuild the explanation together.

## Anti-Dependency Rubric ("Show Your Work")

Use this at the end. Tick the column that best matches the session. The 4Ds are Delegation, Description, Discernment, and Diligence.

| 4D | Thinking Partner | Mixed | Shortcut |
| --- | --- | --- | --- |
| **Delegation** | Child tried first. Bot was invited only after a real attempt, and only for a nudge. | Child tried, then quickly asked the bot to carry the hard part. | Bot opened first, or the child asked it to take the job. |
| **Description** | Child (or parent typing the child's words) shared the problem **and** the attempt. | Attempt was thin, or the prompt was "help me with this" with little context. | Blank page. "Just solve it." No guess on paper. |
| **Discernment** | Child questioned a hint, spotted a gap, or asked how we would check. Age 11 pushed back on a weak hint. | Child used the hint, with little checking. Parent had to ask "is that right?" | Child treated the bot as automatically correct, or copied a leaked answer. |
| **Diligence** | Screen shut. Child explained the path in their own words and could say what they thought before the bot. | Child explained part of it, then needed to peek. | Child could not explain without looking, or read the chat back. |

**Quick score**

- Mostly **Thinking Partner**: the session did its job. Note what to keep.
- Mostly **Mixed**: run it again with a stricter "attempt first" and a shorter clock.
- Any **Shortcut** in Diligence or Delegation: stop, reteach the house rules, and retry on paper before the next bot session.

The 3-question check maps straight onto this table: question 1 is Delegation and Description, question 2 is Discernment, question 3 is Diligence.

## Field Notes

**v0.1 is ready for its first home pilot** with Lammy (11) and Piggy (7). No session is logged yet.

How we record what happened, including the flops, is in [`field-notes/README.md`](../../field-notes/README.md). After the pilot, this playbook should pick up the prompt lines, script lines, and timing that actually survived contact with a 7-year-old and an 11-year-old.

---

*Draft. Will be updated after the home pilot.*
