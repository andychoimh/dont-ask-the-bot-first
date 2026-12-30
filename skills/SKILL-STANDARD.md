# Skill Standard

Permanent quality bar for every public skill in this repo.

1. **Folder equals name.** The skill folder name must match frontmatter `name` exactly.
2. **Complete frontmatter.** Every `SKILL.md` includes `name`, `description`, `license: CC-BY-4.0`, and `metadata` with `author`, `version`, and `project`. Use SemVer for `version`, currently `"0.1.0"`.
3. **Pushy description plus negative triggers.** The description says what the skill does, when to use it, and when not to use it, including the sibling skill to use instead.
4. **Concise imperative body.** Keep `SKILL.md` under 500 lines. Write steps as commands. Put long examples in `references/`.
5. **Explicit workflow and gates.** Name the mode or workflow, the stop gates, and the output contract.
6. **Four age bands.** Where a skill adapts to age, use the bands 5 to 6, 7 to 8, 9 to 10, and 11 to 12, let the parent move a child up or down by readiness, and say which band applies when none is given. Evals cover the new bands.
7. **Good vs bad examples.** Each skill has `references/examples.md` with crisp Good vs Bad pairs.
8. **Evals.** Each skill has `evals/evals.md` with behaviour tests and trigger tests, including should-trigger and should-not-trigger queries.
9. **Operating rule.** Every skill assumes the parent types or speaks to the AI and reads the responses, while the child decides what to ask and questions the answers. AI replies may be child-friendly, with the parent relaying.
10. **Hygiene.** Zero em dashes. Zero child names. Zero workplace or internal-work mentions. Relative links must resolve.

If a skill fails any rule, fix it before merge.
