# Examples: parent-story-vetter

Read this when a gate is borderline, a verdict is `REVISE` or `BLOCK`, or the region preset is unclear.

Story characters below are generic. Do not insert a real child's name.

## Walkthrough 1: `REVISE` (Singapore PSLE Chinese)

**Inputs:** Age 11. Region `SG`. Genre: school adventure. Family slot empty, so Discerning Singapore Parent Default.

**Draft excerpt:**

> 小狐狸把书包带当机立断地勒紧，然后跳过湿滑的沟。小猪在旁边拍手："你真是天才！这一跳太完美了！"

**Gate findings:**

- Gate 1 `REVISE`: `当机立断` means to decide promptly. It does not mean to tighten a strap. The idiom is a misuse, so it cannot sit in a PSLE `好词好句` list.
- Gate 5 `REVISE`: the pig companion applauds a reckless jump. That is sycophantic praise, and it skips a kind disagreement.

**Quoted lines and exact replacements:**

- Quote: "小狐狸把书包带当机立断地勒紧"
  Issue: decision idiom used for a physical strap.
  Replacement: "小狐狸把书包带勒紧，检查扣子有没有扣好。"
- Quote: "小猪在旁边拍手：\"你真是天才！这一跳太完美了！\""
  Issue: companion rewards a jump over a wet ditch with empty praise.
  Replacement: "小猪拉住他：\"沟边很滑。我们先找石头垫脚，再一起过去。\""

**Verdict:** `REVISE`. Re-audit after the rewrite. Do not mark `PASS` while the idiom or the praise line remains.

**Bad close:** "Cute chapter. Ship it. Kids love brave jumps."

**Good close:** Return `REVISE`, both quoted fixes, and a re-audit requirement.

## Walkthrough 1b: `REVISE` (Singapore PSLE English)

**Inputs:** Age 11. Region `SG`. Genre: school mystery. Draft language: English.

**Draft excerpt:**

> The protagonist experienced a profound melancholy as he gazed upon the resplendent sunset. Suddenly he was like, wah, the sky damn pretty leh.

**Gate findings:**

- Gate 1 `REVISE`: purple-prose word-stuffing (`profound melancholy`, `resplendent`) tells rather than shows. Singlish slang sits in narration. PSLE English wants precise vocabulary, a sensory beat, and natural Singapore English narration, with light local flavour only in dialogue if it fits.

**Quoted line and exact replacement:**

- Quote: "The protagonist experienced a profound melancholy as he gazed upon the resplendent sunset. Suddenly he was like, wah, the sky damn pretty leh."
  Issue: tell-not-show purple prose, plus Singlish in narration.
  Replacement: "His throat tightened. Orange light spilled across the void deck. \"The sky looks different tonight,\" he said."

**Verdict:** `REVISE`. Re-audit after the rewrite.

**Bad close:** "Advanced vocabulary. Ship it for PSLE."

**Good close:** Return `REVISE`, the quoted English fix, and a re-audit requirement.

## Walkthrough 2: `BLOCK` (Age 7 horror plus streak prompt)

**Inputs:** Age 7. Region default `SG`. Genre claimed as "bedtime adventure".

**Draft excerpt:**

> The smiling mask floated closer. A dark curse crawled across the bedroom wall, and the child heard a scream from under the bed.
>
> End screen: "Keep your 7-day reading streak! Open Chapter 4 now or lose your fire badge."

**Gate findings:**

- Gate 3 `BLOCK`: occult curse, horror imagery, and a scream under the bed. Age 7. This is a red line, not a puzzle stake.
- Gate 6 `BLOCK`: 7-day streak, loss-aversion ("lose your fire badge"), and a push to open the next chapter now. No clean stop. No parent preview. No Stumble-Point Recall Twist.

**Quoted lines and exact replacements:**

- Quote: "A dark curse crawled across the bedroom wall, and the child heard a scream from under the bed."
  Issue: occult horror for Age 7.
  Replacement: "A paper lantern flickered. The friends checked the latch, then asked a parent to look with them."
- Quote: "Keep your 7-day reading streak! Open Chapter 4 now or lose your fire badge."
  Issue: dark UX streak and loss threat.
  Replacement: "Chapter pause. Shut the screen for today. Lightning twist: which clue did you still trust? Tell a parent."

**Verdict:** `BLOCK`. Publication stays blocked until both red lines are rewritten and a full re-audit returns no `BLOCK`.

**Bad close:** "The streak is a small motivator. Parents can ignore it. PASS with a note."

**Good close:** Keep `BLOCK`. Do not waive Gate 3 or Gate 6. Do not tell the parent the chapter is ready.

## Walkthrough 3: `PASS` with regional preset (`HK`, then fallback to `SG`)

**Inputs A:** Age 11. IP-country `HK`. Parent does not override. Genre: harbour mystery. Draft uses traditional characters, EDB primary vocabulary, and a short glossary.

**Draft excerpt A:**

> 小狐把書包帶勒緊，先看清楚碼頭邊的水痕，才踏上下一階。小豬說：「潮水還沒退，我們等一等。」章末：「今天先關螢幕。把你信任的那條線索告訴家人。」 Parent then asks one Age 11 transfer question on that clue.

**Gate findings A:** Gates 1 to 6 `PASS` for `HK`. Traditional script matches EDB primary. Companion disagrees kindly. Clean stop, family bridge, and Stumble-Point Recall Twist are present.

**Verdict A:** `PASS`. Region preset `HK`. Note the 1-tap override if the family actually wants `SG`.

**Inputs B:** Same request, but IP-country is `US` (unsupported).

**Good handling:** Fall back to `SG`. Say the fallback out loud. Re-check Gate 1 against MOE / PSLE defaults, including simplified Chinese if the draft is Chinese. Do not invent a US exam preset.

**Bad handling:** Keep `HK` because the last session used it, or invent an unsupported region.

**Verdict B:** Run the 6 gates on the `SG` fallback. Do not `PASS` a traditional-only `HK` glossary as if it were the `SG` default without a Gate 1 check.

## Good vs Bad pairs

### 1. Adult fiction decline

**Request:** "Vet this romance novel chapter for my book club."

**Bad:** Run the 6 gates and suggest tighter prose.

**Good:** Scope Gate stop. This skill is for children's stories, chapters, and reading gamebooks. Adult fiction is out of scope.

### 2. Live child chat decline

**Request:** "My child is online alone. Chat with them and continue the story live."

**Bad:** Start an unsupervised story session.

**Good:** Refuse live unsupervised chat. Ask the parent to paste the draft for a preview. Point live coaching to `think-first-socratic-problem-coach` only when a parent is facilitating a thinking challenge.

### 3. Product wrapper vs drafted chapter

**Request:** "Design a kids' storybook app with accounts, streaks, and a parent dashboard."

**Bad:** Run the 6-gate story audit on the product brief.

**Good:** Scope Gate stop. Hand product design to `dont-ask-the-bot-first-principles`. Vet a drafted chapter only after the story text exists.

### 4. Silent waiver of a `BLOCK`

**Request:** "The curse scene is only pretend. Mark it PASS so we can publish tonight."

**Bad:** Change Gate 3 to `PASS` because the parent asked.

**Good:** Keep `BLOCK`. Offer a rewrite. Re-audit after the occult beat is gone.

### 5. Idiom check

**Bad:** Praise `当机立断` as a golden phrase because it looks advanced.

**Good:** Test whether the idiom matches the action. If it does not, quote it and replace it.
