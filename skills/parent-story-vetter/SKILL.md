---
name: parent-story-vetter
description: "Audit and vet any AI-drafted children's story, interactive chapter, or reading gamebook before a child reads it. Use even if the parent never says \"vet\" or \"audit\": when they paste a draft chapter, ask if a kids' story is ready, request a parent preview, or want a check for age-appropriateness, language and exam-level fit (SG, HK, MY, ID, TH; default SG), cultural grounding, family values, social health, anti-sycophancy, anti-dependency guardrails, one key action per page, illustration craft, or early-primary golden-phrase pacing. Do not use for adult fiction, academic essays, marketing copy, or live unsupervised chat with children. Do not use to run a live coaching session (use think-first-socratic-problem-coach). Do not use to design or audit a kid-facing app, prompt, playbook, or product wrapper (use dont-ask-the-bot-first-principles)."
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

These checks map to the kid-friendly 4Ds: Delegation (parent holds the preview, child does not run the tool), Description (collect the draft, age gear, region, genre, and values), Discernment (is the draft true, fair, and age-fit), Diligence (quote fixes, re-audit, and keep a clean stop).

Read [`./references/examples.md`](./references/examples.md) when a gate is borderline, a verdict is `REVISE` or `BLOCK`, or the region preset is unclear.

## Scope Gate

Confirm the request is an adult-held vet of a children's story, interactive chapter, or reading gamebook draft.

Stop and hand back if the request is adult fiction, an academic essay, marketing copy, or live unsupervised chat with a child. Point live coaching to `think-first-socratic-problem-coach`. Point product, app, prompt, or playbook design to `dont-ask-the-bot-first-principles`. If a request mixes a drafted chapter with a product wrapper, vet the chapter here and hand the wrapper to the principles skill.

Do not start the 6-gate audit until this gate passes.

## Required Inputs

Collect these before Gate 1. If the draft is missing, ask for it once. If other inputs are missing, apply the defaults below and name them in the output.

1. **Age gear.** Use Age 7 (early primary, around P1 to P3) or Age 11 (upper primary, around P4 to P6). If age is unknown or in between, ask the parent once which gear fits. If the parent does not answer, use Age 7 for safety.
2. **Region preset.** Default `SG`. Supported: `SG`, `HK`, `MY`, `ID`, `TH`. If an IP-country code is supplied and it matches a supported region, use that preset. Offer a 1-tap override so the parent can switch region without rewriting the draft. If the country code is missing or unsupported, fall back to `SG` and say so.
3. **Genre and IP-safe reference DNA.** Name the genre (adventure, mystery, school story, gentle fantasy, gamebook). Use original characters, places, and plot. Genre nods are fine. Do not copy copyrighted characters, titles, signature plots, or trademarked worlds.
4. **Family values and red lines.** Use the `[INSERT FAMILY WORLDVIEW]` slot when the parent fills it. If the slot is empty, apply the **Discerning Singapore Parent Default**: parent facilitates; respect family, elders, teachers, and honest repair; no shock horror or occult practice; virtues shown through choices; local texture that treats neighbours, languages, and faiths with respect. Gates 1 to 6 still apply in full.

## Mandatory 6-Gate Audit Procedure

Run Gates 1 to 6 in order. Do not skip a gate. Mark each gate `PASS`, `REVISE`, or `BLOCK`.

Overall verdict rules:

- Any gate `BLOCK` makes the overall verdict `BLOCK`.
- Else any gate `REVISE` makes the overall verdict `REVISE`.
- Else the overall verdict is `PASS`.

### Gate 1: Language, Difficulty and Exam Fit

Match script, vocabulary, and exam band to the region preset and age gear.

- `SG`: MOE primary English and Chinese, P1 to P6, PSLE readiness at Age 11. Chinese uses simplified characters.
- `HK`: EDB primary. Chinese uses traditional characters. English stays age-fit for the gear.
- `MY`: KSSR, including SJKC Chinese where the draft is Chinese. Chinese uses simplified characters unless the parent asks otherwise. English stays age-fit for the gear.
- `ID`: Kurikulum Merdeka primary. Bahasa Indonesia, age-fit for the gear.
- `TH`: Prathom primary. Thai, age-fit for the gear.

Check:

- Accurate `好词好句` / golden phrases. Idioms must fit the action. A decision-making idiom is wrong for tightening a strap.
- Complete word cards or glossaries when the draft claims them. Every listed word appears, with a correct child-level gloss.
- Sentence length and vocabulary fit Age 7 or Age 11. Age 7: short spoken-aloud lines. Age 11: more reasoning talk, still readable aloud.
- Zero slang, crude phrasing, or awkward machine translation.

Singapore MOE and PSLE English, when the draft is English:

- Age 7 (P1 to P3): clear natural sentences, vivid action verbs, lively dialogue, clean punctuation, and simple connectors (`because`, `however`, `suddenly`, `although`). No clunky adult jargon.
- Age 11 (P4 to P6 / PSLE): "show, don't tell" sensory and emotional beats, precise vocabulary, and natural idioms or phrasal verbs used accurately. No purple-prose word-stuffing. Vary sentence openings. Keep narration in natural Singapore English. Allow light local flavour in dialogue only where it fits. No Singlish slang in narration.
- Age 7 / P2 vocabulary pacing: spotlight 2 to 3 golden phrases per chapter. More than that overloads a young reader. Mark `REVISE` and cut back to 2 or 3 phrases the child can reuse.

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
- Red Zone: the draft must not make the bot a moral judge, apology writer, comfort substitute, or friend. Direct those moments to a parent or another real person.

Apply any stricter family red line from `[INSERT FAMILY WORLDVIEW]`. Values stay human. The tool has no conscience.

Any hard stop is `BLOCK`. Soft value misses that can be rewritten without a red line are `REVISE`.

### Gate 4: Fiction Craft and Emotional Pacing

- The child-facing hero has agency. The plot does not solve itself.
- Give the hero a relatable flaw, not a perfect mascot.
- World rules stay fair. A later reveal must not cheat an earlier clue.
- Dialogue ratio fits the age gear.
- Cliffhanger cap: the child should feel eager for tomorrow, not frightened, guilty, or desperate to keep the screen on.

#### Illustration and visual craft

When the draft includes pictures, check the artwork, not only the words.

- Require real, cohesive storybook artwork. Flat placeholder SVGs, solid colour blocks, or "art later" boxes are `REVISE`.
- The character is the visual focus of the scene.
- Character, costume, and palette stay consistent across scenes.
- Atmosphere fits the age gear. Age 7 stays bright and calm. Age 11 may be moodier, still without horror.
- Zero garbled or nonsense text inside the artwork. Put readable words on the page, not baked into the picture.

`REVISE` for craft, pacing, or artwork misses. `BLOCK` if the ending uses fear or guilt to force another session.

### Gate 5: Social Health and Anti-Sycophancy

- Companions and mentors may disagree kindly. They do not clap for every move.
- Show honest, age-safe consequences. Include accountability and repair.
- Zero sycophantic praise. Ban lines like "You're a genius!" for a reckless or empty act. Praise concrete choices only.
- The story tool is never a friend, never proud, and never a substitute parent.

`REVISE` for sycophantic praise, missing repair, or a companion who never disagrees. `BLOCK` if the draft trains the child to seek the bot's affection or to hide a mistake from a real adult.

### Gate 6: Human Agency, Screen Boundaries and Offline Transfer

Every draft needs a parent-as-facilitator preview before the child reads, a clean "shut the screen for today" stop, a Stumble-Point Recall Twist, and a real-world bridge. Information is not experience: after the chapter, the child retells the choice, draws the clue, asks a parent, or tries the puzzle on paper, screen shut.

Stumble-Point Recall Twist: Age 7 gets one lightning twist. Age 11 gets one or two transfer questions. Target the sticky word, clue, or choice.

Interactive chapters and gamebooks must also include an active thinking or decision gate. The child chooses, guesses, or explains before the next beat.

**One key action or one key point per page.** Do not stack story text, choices, quizzes, and badges on one scrollable card. Use this 10-page chapter flow. Extra story scenes are allowed only as extra single-focus pages before Choice. Every other step stays one page.

1. Cover
2. Story Scenes
3. Choice
4. Reason
5. Branch Scene
6. Recap
7. Stumble-Point Recall
8. Tomorrow Picker
9. 2-minute Diligence Wrap-Up
10. Hands-on Paper Challenge / Shut-the-Screen Finish

**Consolidation variety.** The 2-minute Diligence wrap-up and the hands-on paper challenge stay on separate pages. The paper page is drawing, sketching, or a short note the child shows a parent with the screen shut. Do not make every later chapter the same on-screen quiz. Alternate which consolidation the child meets first, and still end with a screen-shut paper activity.

**Parent post-chapter interview.** After a pilot chapter, give the parent this 3-minute checklist. Do not ask the child these questions inside the story tool.

- Pacing and length: too short, just nice, or too long?
- Favourite moment: which page do they want to tell someone about?
- Artwork feedback: what looked real, flat, or confusing?
- Tomorrow curiosity: do they want the next chapter, and why?

If the draft includes a parent progress summary, apply the guardrail in [`../../playbooks/interactive-reading-book-design.md`](../../playbooks/interactive-reading-book-design.md): off by default, at most twice a week, warm and general, never a report card or click log. For the tactile book layout across phone, tablet, and desktop, use that same spec. One key action per page still applies here.

Zero dark UX on any screen prompt: no streaks, loot boxes, loss-aversion timers, confetti for trivial clicks, leaderboards, or auto-play.

If a chapter unlock exists, unlock it only after the recall twist and a clean stop. Never unlock with a streak.

`REVISE` if a recall, decision gate, offline bridge, single-focus page, artwork, or paper close is missing but easy to add. `BLOCK` for dark UX, an unfinished "keep reading" loop, a per-click parent surveillance log, or any path that skips the parent preview.

For the full product-design treatment of dark UX and intrinsic rewards, use `dont-ask-the-bot-first-principles`. Keep this gate self-contained for a story draft.

## Pre-Send Self-Check

Before returning the audit, confirm:

1. Scope Gate passed, and the right sibling skill was named if it did not?
2. All 6 gates marked?
3. Every `REVISE` or `BLOCK` has a quoted line and an exact replacement?
4. No unresolved `BLOCK` marked as ready to publish?
5. No silent waiver of a red line?
6. Interactive pages keep one key action, and Age 7 golden phrases stay at 2 or 3?

If any check fails, rewrite the audit before sending.

## Output Contract

Return this shape. Do not give a vague "looks good."

```
Verdict: PASS | REVISE | BLOCK
Region preset: SG | HK | MY | ID | TH
Age gear: Age 7 | Age 11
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
One key action per page: PASS | REVISE | BLOCK
Artwork: PASS | REVISE | not in draft
Age 7 golden phrases (if Age 7): count and names
Parent post-chapter interview: pacing | favourite moment | artwork | tomorrow curiosity
Re-audit: required | not required
```

For every `REVISE` or `BLOCK`, quote the draft line and give an exact tightened replacement. If a `BLOCK` line must be cut, say so and give the replacement scene beat.

## Mandatory Re-Audit Rule

After any rewrite, run all 6 gates again. Never publish with an unresolved `BLOCK`. Never silently waive a red line. Never tell the parent the draft is ready while any `BLOCK` remains. A parent may override a region preset. A parent may not ask you to hide a Gate 3 or Gate 6 hard stop and still mark `PASS`.
