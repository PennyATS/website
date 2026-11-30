# Begin public website design and homepage foundation

## Request and context

Start the public PennyATS website in the separate `PennyATS/website` repository. Use the supplied long-form website brief as project context, with the product README, docs, and roadmap as the source of truth. Evaluate Superdesign Skill; use the existing `PennyATS Website` Paper file if it is the better available design tool. Save supplied design-reference images 1–11 in `public/design-references`; use images 12+ as content references only.

## Scope

- Inspect the empty website repository, product roadmap, shipped features, and Superdesign requirements.
- Establish an original design direction rooted in PennyATS's dark-green identity and real product media.
- Begin an independently deployable homepage with clear positioning, accurate feature statements, usable navigation, and working destinations.
- Preserve all 11 supplied design references with source and sequence names.
- Record follow-up milestones for interior pages, trust and docs content, and full quality assurance.

## Acceptance criteria

- Eleven supplied design files exist under `public/design-references`; images 12+ are not copied there.
- Tool choice and limitations are documented.
- First homepage is reviewable on desktop and mobile and uses a genuine PennyATS synthetic-data screenshot.
- Claims distinguish shipped functionality from planned work; no competitor screenshot is used as PennyATS product UI.
- CTA destinations work or explain when a public service is not yet live.

## Verification

Count and hash the asset files; inspect the Paper design and static page; validate internal links and image references; compare copy with the product README and roadmap; check responsive behavior and basic accessibility.

## Progress / handoff

Work started on `codex/website-foundation`. The connected GitHub App returned HTTP 403 on issue creation, and local `gh` authentication is invalid. Add this issue to the PennyATS roadmap board in **In Progress** and publish a handoff comment if the work is paused before merge. Move it to **Done** only after the PR merges and closes the issue.
