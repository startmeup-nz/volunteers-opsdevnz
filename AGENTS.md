# AGENTS.md — volunteers-opsdevnz

**Audience:** Contributors and AI assistants working on the volunteer landing
page and onboarding docs.

## IMPORTANT: No Autonomous Commits

AI assistants must NOT commit changes to this repository. Always stage changes
and describe what was done, then wait for human review and confirmation before
committing.

**Why:** All commits must be signed by a human using an SSH or GPG key.
The key should be associated with an email address that identifies a human
contributor. This establishes accountability for every change and protects
the project's supply chain. An AI may draft the code, but a human must
review the final change, sign the commit, and take responsibility for
what ships.

**AI-authored code is welcome.** Draft, refactor, suggest, review — all of that
is encouraged. The human's role is to review the final change, sign the commit,
and take responsibility for what ships.

## Repo Scope

The volunteer landing page for [OpsDev.nz](https://opsdev.nz), served at
volunteers.opsdev.nz via GitHub Pages, plus the contributor onboarding
documentation. Static site — no backend, no secrets, no infrastructure
credentials belong here.

## Development Server

**AI assistants should NOT start long-running dev servers** (e.g. `npm run dev`,
`astro dev`). The human developer controls when and where a dev server runs —
it binds a port and stays running, which is a human-level decision.

AI assistants MAY run one-shot build commands (e.g. `npm run build`) to verify
the site builds without errors.

## Finding Current Work

This is a GitHub repository. To understand what work is in progress or planned:

1. **Check open issues:** `gh issue list` or visit the Issues tab
2. **Check open PRs:** `gh pr list` or visit the Pull Requests tab

Work items are tracked via GitHub issues and pull requests, not in this file.

## Related

- [OpsDev.nz Collective](https://opsdev.nz) — Parent project
- [opsdev.nz work item #11](https://gitlab.com/smunz/opsdev.nz/-/work_items/11) —
  background for this workstream
