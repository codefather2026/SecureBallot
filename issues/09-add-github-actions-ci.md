# Add GitHub Actions CI for checks

## Description

Add a CI workflow that installs dependencies and runs contract tests plus backend/frontend checks.

## Expected Outcome

Pull requests automatically validate the most important project commands.

## Files Likely to Be Changed

- `.github/workflows/ci.yml`
- `README.md`

## Acceptance Criteria

- CI runs on pull requests and pushes to main.
- CI installs npm dependencies from the root.
- CI runs `npm test`.
- CI runs backend lint/check command.
- CI runs frontend build.
- README includes the CI badge or mentions the workflow.

## Difficulty

medium

## Estimated Points

150
