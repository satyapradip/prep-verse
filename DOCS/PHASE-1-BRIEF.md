# Phase 1 brief · A shareable challenge with a fresh follow-up

Archived brief. See [verification](PHASE-1.md) and [the current prompt](NEXT-PROMPT.md).

~~~text
Work in D:\Prep-verse as the product engineer for Prep-verse. Build, test and document the next milestone end to end. A student should be able to open a challenge from a friend, answer three questions without signing up, get unstuck, and return after 24 hours to solve a genuinely new example.

Read DOCS/AGENTS.md, MEMORY.md, RULES.md, ACCEPTANCE.md, PRD.md, ARCHITECTURE.md and LAUNCH.md under DOCS. Inspect the actual code and run the baseline checks. Use the current workspace as the starting point. Preserve user edits, all eight student sections, the /designs/ archive and the original HTML demo. Keep Next.js static export, React, strict TypeScript, local assets, the combined visual system and free guest access. Ask only if a missing decision or permission blocks work.

1. Fix question identity before growing the bank.
Replace the student path's positional skill lookup, unchecked casts and two-variant arithmetic with validated, stable skill and item IDs, revisions and question roles. Keep a compatibility mapping for existing v1 attempt records. Preserve XP, history, selected target and pending reviews through reloads and migrations. Keep an untouched recovery copy until the new data validates. Never silently reset broken or newer data. Test repeated migration and failure recovery.

2. Make a delayed win meaningful.
Expand the five existing skills to at least four original, checked prompts each, including at least two distinct held-back follow-ups per skill. Use different contexts or reasoning steps, not just different numbers. Give each item a first-step hint, verified key, short explanation and plausible wrong choices. Add automated content checks and executable fixtures where appropriate. Track technical validation separately from independent editorial approval.

For a miss, hint or late answer, show a specific explanation and when to return. Preserve overlapping causes. Early practice, notes, share links and regular sets must not reveal the held-back items. At or after 24 hours, prioritise an unseen follow-up on the same skill. Only a timely, unaided first success on that new example counts as a fresh recovery. Track exposure independently of the 500-attempt history window, including an opened item abandoned before submission. Label repeats honestly when the pool runs out. Repeats may be practised but cannot count as fresh wins. Keep the existing XP cap and prevent duplicate awards.

3. Build one challenge people can send to a friend.
Create a stable static route such as /challenge/placement-01/ with one SQL, one aptitude and one DSA question in a fixed order. Use public practice items only. Link it from Today or Sprints. Give the recipient immediate guest access and an optional timer. Keep the shared round identical for everyone, separate from the personalised follow-up. Use the same grading and review engine. End with a spoiler-free three-square result, one useful next action and an optional Share or Copy challenge button. Sharing must be user-initiated. Default to the public challenge link only. Make adding a score explicit. Never include private history, identifiers, company choice or answers. Handle cancellation, unsupported sharing, blocked clipboard and local-only preview URLs. Do not send or post anything yourself.

4. Build one useful discovery page.
Pre-render /sql/count-after-left-join/ with a concise answer, original example table, verifiable worked explanation, common mistake, printable note and a link into practice. Keep it readable without JavaScript. Give the guide and challenge unique titles, descriptions and safe social previews. Keep local and preview builds noindex. For a future production build, enable indexing only for explicitly approved public pages with a configured public origin. Generate matching canonical URLs and sitemap entries. Keep the workspace, private results, unapproved pages and design archive noindex. Verify the exported HTML. Do not invent a domain, purchase services, provision AWS resources or deploy.

5. Verify learning and sharing.
Add tests for migration, content integrity, hint and timeout overlap, the 24-hour boundary, unused follow-up selection, exhausted pools, duplicate submissions and spoiler-free links. Run npm.cmd run check and the relevant Playwright checks in isolated profiles. Open the copied URL in a second clean profile and prove it starts the same round without the first student's data. Check narrow and wide layouts, keyboard navigation, reduced motion, reload, unavailable storage and the guide with JavaScript disabled. Inspect console errors and the static output. Fix failures in scope and explain any unresolved blockers. Never fabricate user numbers, reviews or test results.

Update DOCS with acceptance evidence and screenshots. Provide a short pilot script for two college groups covering starts, completions, voluntarily shared links, confirmed recipient starts and independent delayed solves. Define denominators and distinguish a copy action from a received invitation. Use voluntary observation or aggregate reporting, with no third-party trackers. Keep paid AI, accounts, arbitrary code execution, a framework rewrite and a broad curriculum expansion outside this milestone.

Finish with what changed, how to try it, actual checks and results, limits and the highest-value next step. Update DOCS/MEMORY.md and replace DOCS/NEXT-PROMPT.md with the next actionable brief based on the evidence. End your reply with a copy-ready next-step master prompt.
~~~
