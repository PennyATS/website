# Agent instructions

These are the canonical development workflow rules for Codex, Claude Code, Cursor, Gemini, Antigravity, and GitHub Copilot in this repository. Read the [PennyATS roadmap](https://github.com/PennyATS/PennyATS/blob/main/ROADMAP.md) and the relevant application issues before planning website claims.

## Tracking and board

Create a detailed GitHub issue for every request about this repository before implementation when GitHub is available. Separate distinct requests. Record context, scope, acceptance criteria, and verification. Keep material decisions and the final outcome on the issue. If issue creation is temporarily unavailable, prepare it and create it when access returns.

Move the issue to In Progress on the PennyATS roadmap board before editing, and to Done only after its PR merges and it closes. If the board cannot be updated, comment "Starting work" and report the limitation. Leave a handoff comment and keep the issue In Progress when work stops unfinished.

## Preserve and isolate work

- Inspect branches, worktrees, uncommitted and untracked changes, unpushed commits, stashes, related PRs and CI, and existing instructions before editing. Do not discard, overwrite, reset, or stash another contributor's work without authorization.
- Use a dedicated branch or worktree per task. Inspect shared files before modifying them. Do not force-push or rewrite another agent's commits or silently take ownership of unfinished work.
- Never commit secrets, credentials, real candidate data, database dumps, or unrelated changes. Never push incomplete work directly to `main`.

## Incremental checkpoints and handoffs

- Commit and push coherent changes after each meaningful milestone or roughly 10–15 minutes of active implementation, whichever comes first. Checkpoint before expensive tests, lengthy refactors, or the next implementation phase.
- Run relevant lightweight verification and inspect staged changes before committing. Mark incomplete checkpoints clearly in commit messages and draft PRs. Open a draft PR early.
- At each checkpoint update the issue or PR with the branch, latest pushed SHA, completed and remaining acceptance criteria, tests and results, known failures and blockers, and recommended next action. Make each update sufficient for an unexpected handoff.

## Definition of done

Completion requires all acceptance criteria, passing required verification, committed and pushed changes, a merged PR, and accurate issue and board status. Reference broad parent issues without closing them when a PR covers only a slice.

## Commit attribution

When ChatGPT Codex materially contributes, keep the human contributor as primary author and append this trailer after a blank line:

`Co-authored-by: ChatGPT Codex <199175422+chatgpt-codex-connector[bot]@users.noreply.github.com>`

Do not rewrite existing commits solely to add the trailer.

## Public claims

Distinguish merged application behavior, open-PR work, planned work, and operator-provided controls. Cite the application issue, merged PR, code, or test evidence for material claims. Do not call the app certified, guaranteed secure, or production ready without supporting evidence. Preserve self-hosting, PostgreSQL portability, optional AI, and provider-neutral infrastructure.
