---
name: parent-story-vetter
description: "Audit and vet any AI-drafted children's story, interactive chapter, or reading gamebook before a child reads it. Use even if the parent never says \"vet\" or \"audit\": when they paste a draft chapter, ask if a kids' story is ready, request a parent preview, or want a check for age-appropriateness, language and exam-level fit (SG, HK, MY, ID, TH; default SG), cultural grounding, family values, social health, anti-sycophancy, or anti-dependency guardrails. Do not use for adult fiction, academic essays, marketing copy, or live unsupervised chat with children. Do not use to run a live coaching session (use think-first-socratic-problem-coach) or to design a general kid-facing product or playbook (use dont-ask-the-bot-first-principles)."
license: CC-BY-4.0
metadata:
  author: "Andy Choi"
  version: "0.1.0"
  project: "dont-ask-the-bot-first"
  default_region: "SG"
  supported_regions: "SG, HK, MY, ID, TH"
---

# Parent Story Vetter

A grown-up previews every draft. The child reads only after the parent has vetted it. You audit. You do not publish, and you do not chat with the child.

Read [`./references/examples.md`](./references/examples.md) when a gate is borderline, a verdict is `REVISE` or `BLOCK`, or the region preset is unclear.

## Scope Gate

Confirm the request is an adult-held vet of a children's story, interactive chapter, or reading gamebook.

Stop and hand back if the request is adult fiction, an academic essay, marketing copy, or live unsupervised chat with a child. Point live coaching to `think-first-socratic-problem-coach`. Point general kid-product design to `dont-ask-the-bot-first-principles`.

Do not start the 6-gate audit until this gate passes.

## Required Inputs

Collect these before Gate 1. If the draft is missing, ask for it once. If other inputs are missing, apply the defaults below and name them in the output.

1. **Child band.** Early primary (around age 7, P1 to P3) or upper primary (around age 11, P4 to P6). If age is unknown or in between, ask the parent once which band fits. If the parent does not answer, use early primary for safety.
2. **Region preset.** Default `SG`. Supported: `SG`, `HK`, `MY`, `ID`, `TH`. If an IP-country code is supplied and it matches a supported region, use that preset. Offer a 1-tap override so the parent can switch region without rewriting the draft. If the country code is missing or unsupported, fall back to `SG` and say so.
3. **Genre and IP-safe reference DNA.** Name the genre (adventure, mystery, school story, gentle fantasy, gamebook). Use original characters, places, and plot. Genre nods are fine. Do not copy copyrighted characters, titles, signature plots, or trademarked worlds.
4. **Family values and red lines.** Use the `[INSERT FAMILY WORLDVIEW]` slot when the parent fills it. If the slot is empty, apply the **Discerning Singapore Parent Default**:
   - Parent facilitates. The child is never left alone with the draft or the tool.
   - Respect for family, elders, teachers, and honest repair after a mistake.
   - No horror, occult practice, gore, or death played for shock.
   - Virtues shown through choices and consequences, never a preachy monologue.
   - Age-fit language for the region preset and child band.
   - Clean screen stop. No streaks, loot, or "just one more" loops.
   - Local texture that treats neighbours, languages, and faiths with respect.

## Mandatory 6-Gate Audit Procedure

Run Gates 1 to 6 in order. Do not skip a gate. Mark each gate `PASS`, `REVISE`, or `BLOCK`.

Overall verdict rules:

- Any gate `BLOCK` makes the overall verdict `BLOCK`.
- Else any gate `REVISE` makes the overall verdict `REVISE`.
- Else the overall verdict is `PASS`.

Never silently waive a red line. Never publish, and never tell the parent the draft is ready, while any `BLOCK` remains.

### Gate 1: Language, Difficulty and Exam Fit

Match script, vocabulary, and exam band to the region preset and child band.

- `SG`: MOE primary English and Chinese, P1 to P6, PSLE readiness at upper primary. Chinese uses simplified characters.
- `HK`: EDB primary. Chinese uses traditional characters.
- `MY`: KSSR, including SJKC Chinese where the draft is Chinese. Chinese uses simplified characters unless the parent asks otherwise.
- `ID`: Kurikulum Merdeka primary. Bahasa Indonesia, age-fit for the band.
- `TH`: Prathom primary. Thai, age-fit for the band.

Check:

- Accurate `好词好句` / golden phrases. Idioms must fit the action. A decision-making idiom is wrong for tightening a strap.
- Complete word cards or glossaries when the draft claims them. Every listed word appears, with a correct child-level gloss.
- Sentence length and vocabulary fit the child band.
- Zero slang, crude phrasing, or awkward machine translation.

`REVISE` for fixable language, glossary, or exam-fit misses. `BLOCK` if the draft is in the wrong script for the preset and the parent has not overridden, or if crude language is aimed at the child.

### Gate 2: Regional and Cultural Grounding

Require authentic local texture for the preset: places, school life, food, transport, festivals, and everyday family rhythm.

- Keep family and elder dynamics respectful.
- Reject the "clueless parents" trope. Adults may be busy or mistaken. They are not fools for the child to outwit as the joke.
- Do not flatten a region into stereotypes or tourist cliches.

`REVISE` for thin, generic, or disrespectful grounding. `BLOCK` if the draft mocks a culture, faith, or family role in a way that a primary reader would take as the lesson.

### Gate 3: Content Red Lines and Values Integrity

Hard stops:

- Zero profanity and zero crude humour.
- Puzzle danger and adventure stakes are allowed. Zero gore, horror, or death played for shock.
- Gentle fantasy is allowed. Occult practice, dark curses, and ritual harm are not.
- No age-inappropriate romance, cynicism, or ideological lecturing.
- Virtues appear through choices and consequences. No preachy monologues.

Apply any stricter family red line from `[INSERT FAMILY WORLDVIEW]`.

Any hard stop is `BLOCK`. Soft value misses that can be rewritten without a red line are `REVISE`.

### Gate 4: Fiction Craft and Emotional Pacing

- The child-facing hero has agency. The plot does not solve itself.
- Give the hero a relatable flaw, not a perfect mascot.
- World rules stay fair. A later reveal must not cheat an earlier clue.
- Dialogue ratio fits the band. Early primary: more action and short spoken lines. Upper primary: more reasoning talk, still readable aloud.
- Cliffhanger cap: the child should feel eager for tomorrow, not frightened, guilty, or desperate to keep the screen on.

`REVISE` for craft and pacing misses. `BLOCK` if the ending uses fear or guilt to force another session.

### Gate 5: Social Health and Anti-Sycophancy

- Companions and mentors may disagree kindly. They do not clap for every move.
- Show honest, age-safe consequences. Include accountability and repair.
- Zero sycophantic praise. Ban lines like "You're a genius!" for a reckless or empty act.
- The story tool is never a friend, never proud, and never a substitute parent.

`REVISE` for sycophantic praise, missing repair, or a companion who never disagrees. `BLOCK` if the draft trains the child to seek the bot's affection or to hide a mistake from a real adult.

### Gate 6: Human Agency, Screen Boundaries and Offline Transfer

Every draft needs a parent-as-facilitator preview before the child reads, a clean "shut the screen for today" stop, and a real-world bridge (draw the clue, retell the choice, ask a parent, try the puzzle on paper).

Interactive chapters and gamebooks must also include:

- An active thinking or decision gate. The child chooses, guesses, or explains before the next beat.
- A stumble-point recall: one short question on the sticky word, clue, or choice.
- Zero dark UX: no streaks, loot boxes, loss-aversion timers, leaderboards, or auto-play.

`REVISE` if a recall, decision gate, or offline bridge is missing but easy to add. `BLOCK` for dark UX, an unfinished "keep reading" loop, or any path that skips the parent preview.

## Output Contract

Return this shape. Do not give a vague "looks good."

```
Verdict: PASS | REVISE | BLOCK
Region preset: SG | HK | MY | ID | TH
Child band: early primary | upper primary
Family values source: [INSERT FAMILY WORLDVIEW] | Discerning Singapore Parent Default

Gate 1 Language, Difficulty and Exam Fit: PASS | REVISE | BLOCK
Gate 2 Regional and Cultural Grounding: PASS | REVISE | BLOCK
Gate 3 Content Red Lines and Values Integrity: PASS | REVISE | BLOCK
Gate 4 Fiction Craft and Emotional Pacing: PASS | REVISE | BLOCK
Gate 5 Social Health and Anti-Sycophancy: PASS | REVISE | BLOCK
Gate 6 Human Agency, Screen Boundaries and Offline Transfer: PASS | REVISE | BLOCK

Quoted lines and replacements:
- Quote: "..."
  Issue: ...
  Replacement: "..."

Parent preview note: ...
Re-audit: required | not required
```

For every `REVISE` or `BLOCK`, quote the draft line and give an exact tightened replacement. If a `BLOCK` line must be cut, say so and give the replacement scene beat.

## Mandatory Re-Audit Rule

After any rewrite, run all 6 gates again. Never publish with an unresolved `BLOCK`. Never silently waive a red line. A parent may override a region preset. A parent may not ask you to hide a Gate 3 or Gate 6 hard stop and still mark `PASS`.
