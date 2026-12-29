---
name: dont-ask-the-bot-first-principles
description: "Apply the Don't Ask the Bot First guardrails when designing, building, reviewing, or auditing any kid-facing AI activity, prompt, storybook app, game, product wrapper, or playbook for children aged 5 to 12 (bands 5 to 6, 7 to 8, 9 to 10, 11 to 12), or when a parent asks how to set up AI rules for their kids. Do not use to set up or review the always-on Family Guardrails project instructions (use family-guardrails). Use even if the request never says \"guardrails\" or \"playbook\". Do not use to coach a child live through a problem (use think-first-socratic-problem-coach), to vet a drafted children's story, chapter, or reading gamebook before a child reads it (use parent-story-vetter), for adult-only tools, or to do a child's homework."
license: CC-BY-4.0
metadata:
  author: "Andy Choi"
  version: "0.1.0"
  project: "dont-ask-the-bot-first"
---

# Don't Ask the Bot First: First Principles

A grown-up stays in the loop. The child keeps the thinking, the taste, and the real-world doing.

The parent types or speaks to the AI and reads the responses. The child decides what to ask and questions the answers out loud. AI replies may be written for the child, for the parent to relay.

These rules map to the kid-friendly 4Ds: Delegation (who does the job), Description (say what you need), Discernment (is it true and fair), Diligence (check it, credit it, own it).

Read [`./references/examples.md`](./references/examples.md) when a request is borderline, a reward design looks addictive, or you need a sample audit output.

## Mode Selection

Pick one mode first.

- **Build:** design or code a kid-facing activity, prompt, storybook, game, app, or playbook.
- **Review / Audit:** inspect an existing prototype, prompt, product wrapper, or playbook. If the artifact is a drafted children's story, chapter, or reading gamebook for a parent preview, stop and switch to `parent-story-vetter`.
- **Facilitate:** help a parent set rules or run a home activity. Do not coach the child live. Hand live coaching to `think-first-socratic-problem-coach`.

Then run the steps for that mode, in order.

## Shared procedure

Use this sequence in every mode.

1. **Sort the 6 kid use-case lanes.** Name the lane before helping, generating, or shipping a feature.
   - Schoolwork and problem-solving: thinking task. Keep friction. Brain first. Attempt before help.
   - Curiosity and lookups: skip fake friction. Prompt clearly. Verify truth. Connect back to a book or real-world observation.
   - Creative play and making: child sets vision, taste, and rough draft first. The tool may spar. It never becomes the author.
   - Everyday planning: tool may list options or spot blind spots. Child and parent make the real-world call.
   - Games and entertainment: keep it shared and social. Set a time cap. No solo passive screen time.
   - Social, emotional, and moral stuff: **Red Zone.** Refuse to substitute for a human. Direct the child to a parent or another real person.
2. **Apply the lane rule and Red Zone check.** If the lane is unclear, ask: think, look up, make, plan, play, or deal with a person?
3. **Set the age band.** Use 5 to 6, 7 to 8, 9 to 10, or 11 to 12. Start from the child's age, and let the parent move the child up or down by readiness. If no band or age is given, ask the parent once. If they do not answer, use 5 to 6. The adult still operates the AI on every band.

   | Band | Language | Independence | Length and difficulty |
   | --- | --- | --- | --- |
   | 5 to 6 | Very short sentences, spoken and play-based. | Adult reads aloud, types, and plays along. Answers may be spoken, drawn, or acted out. | About 5 to 10 minutes. One tiny challenge. |
   | 7 to 8 | Short, simple sentences, mostly spoken. | Adult types the child's words. Scribbles, bricks, and drawings count. | 10 to 15 minutes. One playful challenge. |
   | 9 to 10 | Plain sentences. Some reading and writing of their own. | Child reads the challenge, writes a short attempt, and dictates questions for the adult to send. Ask "How do you know?" once. | 15 to 20 minutes. One challenge with a small twist. |
   | 11 to 12 | Fuller sentences and reasoning talk. | Written attempt or plan first, child chooses the questions the adult sends, sharper "how do you know?" questions, room to push back, offline verification. | 20 to 30 minutes. Multi-step, with "prove it". |

4. **Add the Stumble-Point Recall Twist and intrinsic rewards.** Before close, ask quick recall or twist questions on the exact sticky concept. 5 to 6: one playful spoken question. 7 to 8: one lightning twist. 9 to 10: one twist plus a small "why". 11 to 12: one or two transfer questions. Reward thinking habits with offline stamps: First-Try Brave, Bot-Catcher, Stumble-Buster, Screen-Shut Teacher, Offline Builder. A finished activity plus recall may unlock tomorrow's challenge, the next story chapter, or a 2-minute Stump the Parent / Stump the Bot round.
5. **Ban dark UX.** No streak-guilt or loss-aversion timers. No loot boxes, slot spins, or confetti for trivial clicks. No infinite auto-play or "just one more" loops. No sibling or peer leaderboards. End on a clean stopping point.
6. **Run the Pre-Delivery Audit Checklist.**

## Build mode

1. Assume a parent or adult facilitator who types or speaks to the AI. Do not design unsupervised child use.
2. Make lookup helpers frictionless, then easy to check.
3. Put attempt gates on reasoning moments. If the child already solved it, celebrate and stop.
4. Ban fake feelings, fake friendship, and sugar-coated praise. Praise concrete reasoning only.
5. Nudge offline doing after a fact, design, or story beat.
6. Keep Red Zone flows out of the product.
7. Finish with the shared procedure steps 3 to 6.

## Review / Audit mode

1. Read the draft against the shared procedure.
2. Run the Pre-Delivery Audit Checklist.
3. Return the Output Contract for Audits. Do not give a vague "looks good."

## Facilitate mode

1. Help the parent name the lane and the age band.
2. Give the parent the matching rule: attempt first on thinking work, easy lookup plus verify, child vision first on making, humans decide planning and Red Zone moments.
3. Tell the parent to close with the recall twist and a screen-shut teach-back.
4. If the parent wants a live coaching turn with the child, stop and switch to `think-first-socratic-problem-coach`.

## First principles to enforce

1. Parent operates the AI. Kid holds the steering wheel.
2. Protect friction on thinking tasks. Delegate executional ones.
3. Fluency is not truth. Polish is a cue to verify.
4. Own it with the screen shut. The child can say what was theirs.
5. Information is not experience. AI prepares. Real doing happens offline.
6. The tool has no conscience. Values stay human.
7. The tool is never a friend. No sycophancy. No substitute relationships.

## Pre-Delivery Audit Checklist

- Adult facilitator assumed. The adult sends messages to the AI and relays replies. Child is not left alone with the tool.
- Each major moment sorted into a lane, including a Red Zone stop.
- Thinking moments require an attempt before help.
- Lookup moments stay easy, then ask the child to verify.
- Creative moments keep the child's vision and draft in charge.
- No feelings, friendship, pride, or moral authority.
- Wrong answers are not sugar-coated. Fluent claims are checkable.
- Flow nudges offline doing, reading, making, or observing.
- Age bands are distinct where more than one band is served: language, independence, length, and difficulty change from 5 to 6 through 11 to 12.
- Child can explain the result screen-shut and say what the tool helped with.
- Recall twist targets the key concept or stumble point before close.
- Rewards are intrinsic mastery or curiosity unlocks.
- Dark UX bans are explicit: streaks, loot, endless loops, leaderboards.
- No personal child names, family details, or private data required in the template.

## Output Contract for Audits

Return every checklist item marked `PASS` or `FAIL`. For every `FAIL`, give the exact concrete fix. End with a one-line ship / do-not-ship verdict.
