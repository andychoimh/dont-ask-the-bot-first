# Interactive Reading Book: Design Spec (v0.1)

*A tactile book, not a stack of web cards.*

Use this when a parent builds an interactive reading chapter for a child aged 5 to 12. Pick the age band that fits, and move up or down by readiness. The story text still gets a parent preview with [`../skills/parent-story-vetter/SKILL.md`](../skills/parent-story-vetter/SKILL.md) before a child reads it. This page is the reusable layout and the parent-summary guardrail.

A grown-up holds the account. The child holds the story. One page does one job. If the story sends anything to AI, such as a new question or a story twist, the parent sends it and reads the response with the child. A child can read a chapter the parent has already vetted.

## Age bands

The book layout stays the same for every band. What changes is who reads, how long the text is, and how the child answers.

| Band | Who reads | Text and choices | Answers and paper close |
| --- | --- | --- | --- |
| **5 to 6** | Parent reads aloud and taps. | Very short lines. Two simple choices, shown with pictures where possible. | Child points, says, or acts out the choice and the reason. Paper close is a drawing. |
| **7 to 8** | Child reads along, parent helps with tricky words. | Short spoken-aloud lines. Two or three choices. | Child says or writes a short reason. Paper close is a drawing or a few words. |
| **9 to 10** | Child reads mostly alone, parent nearby. | Short paragraphs. Choices can carry a small trade-off. | Child writes a reason in a sentence or two. Paper close is a sketch with a short note. |
| **11 to 12** | Child reads alone, parent previews first. | Longer passages with clues to weigh. Choices can hide a trap. | Child writes a reason and can defend it. Paper close is a short written note or sketch. |

Home testing so far is with our own kids, aged 7 and 11. The 5 to 6 and 9 to 10 bands have not been tried at home yet.

## Physical Book UX Contract

Build the chapter as a book the child can hold in the mind, on every screen size.

### Bookshelf home

- Open on a wooden bookshelf.
- Show hardcovers side by side, like books waiting on a shelf.
- Each book is one story or one chapter set. Do not turn the shelf into a dashboard of scores.

### Closed hardcover

- The cover is a closed hardcover, with a creased spine.
- Use an embossed gold frame around the cover.
- Frame the cover artwork inside that border.
- Cloth bookmark tabs mark chapters. Tabs name the chapter. They do not show streaks or points.

### Open spread: tablet and desktop

- Open as a two-page spread.
- Stack a few outer page edges so the book looks thick.
- Shade the centre gutter.
- Left page: framed artwork only.
- Right page: one action or one scene. Story text, a choice, a reason, a recap, a recall question, or a close. Never all of them at once.

### Mobile

- Show one held book page.
- Keep the same single action. Do not collapse the spread into a long scrolling card.

### Ribbons and word cards

- Ribbon bookmarks return to the shelf, toggle a reading hint (for example pinyin), and open a discreet parent panel.
- The parent panel is quiet. It is not a second story page and not a scoreboard.
- Word cards look like printed glossary slips. One slip, a few words, not a full worksheet on the story page.

### Page trail and motion

- Below the book, show a quiet single-row page trail. It marks place. It does not cheer, count a streak, or award a badge.
- Page flips must respect reduced motion. If the reader asks for less motion, change pages with a simple cut.

### One key action per page

The default chapter is 10 pages. Extra story scenes may be extra single-focus pages before the choice. Do not stack them onto another step.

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

The Diligence wrap-up is a short spoken or written check. The last page sends the child off the screen: draw, sketch, or write a short note, then show a parent. Alternate which consolidation a later chapter leads with. Still end with paper.

Artwork is real storybook art: one character focus, the same character across scenes, an age-fit mood, and no garbled text inside the picture. Flat placeholder shapes are not done.

## Optional Parent Progress Summary Guardrail

This summary is **off by default**. A parent opts in. A child never turns it on.

When it is on:

- Send it at most twice a week.
- Write warm, general observations: what the child liked reading, whether reading was regular, and top-line progress (chapters begun, chapters finished, paper closes done).
- Speak like a note from a co-reader, not a mark sheet.

Never:

- A report card, grade, or class rank.
- A leaderboard, sibling comparison, or streak count.
- A per-click surveillance log, a replay of every tap, or a daily score email.

If the family does not opt in, keep the parent panel to the live sitting only: the adult is in the room, and no summary is stored or sent.

## How this sits with the house rules

Brain first still applies on the choice and reason pages. The Stumble-Point Recall Twist still targets the sticky word, clue, or choice. Teach-it-back happens on paper, with the screen shut. The 4Ds still name the habits: Delegation, Description, Discernment, Diligence.

Dark UX stays banned: no streak guilt, no loot, no "just one more" loop, no leaderboard. Tomorrow's chapter is a picker, not a threat.
