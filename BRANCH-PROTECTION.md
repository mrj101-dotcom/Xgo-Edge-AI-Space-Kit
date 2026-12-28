# Branch Protection — Xgo Edge AI Space Kit

Recommended protection for the main branch, matching the ask-first /
pull-request-only / moelzy-merges rules in `CONTRIBUTING.md`.

## Rules for `main`

- Require a pull request before merging — no direct pushes.
- Require at least one approving review, from moelzy (see `CODEOWNERS`).
- Require review from Code Owners for every file.
- Dismiss stale approvals when new commits are pushed.
- Require status checks to pass before merging, including `node test.js`.
- Require branches to be up to date before merging.
- Block force pushes and branch deletion.
- Do not allow bypassing the above settings, including for administrators,
  except moelzy in a genuine emergency.
- moelzy performs every merge himself.

## Why

This keeps the published kit exactly what moelzy approved: offline, honest
about being a simulation, and fully tested.
