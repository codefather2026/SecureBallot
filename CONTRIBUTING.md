# Contributing to SecureBallot

Thanks for helping improve SecureBallot. This repository is designed for focused open-source contributions that can be completed in short sprint cycles.

## Ways to Contribute

- Improve smart contract tests and edge-case coverage.
- Add backend validation, tests, and API behavior.
- Improve frontend screens and wallet integration.
- Strengthen documentation and contributor setup.
- Review security assumptions and propose safer defaults.
- Pick up issue drafts from the `issues/` folder.

## Local Setup

```bash
npm install
cp smart-contract/.env.example smart-contract/.env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Run the smart contract tests:

```bash
npm test
```

Start the backend:

```bash
npm run dev -w backend
```

Start the frontend:

```bash
npm run dev -w frontend
```

## Contribution Workflow

1. Choose an issue from `issues/` or open a new proposal for discussion.
2. Keep your change focused on the issue acceptance criteria.
3. Add or update tests when behavior changes.
4. Update documentation when setup, commands, APIs, or architecture change.
5. Open a pull request with a short summary and testing notes.

## Pull Request Checklist

- The change has a clear purpose.
- Relevant tests were added or updated.
- `npm test` passes for contract changes.
- `npm run lint -w backend` passes for backend changes.
- `npm run build -w frontend` passes for frontend changes.
- Documentation was updated if behavior or setup changed.
- The PR description links to the issue it resolves.

## Code Style

- Prefer small, readable modules over broad abstractions.
- Keep smart contract logic explicit and well tested.
- Validate backend inputs at the route boundary.
- Keep frontend UI accessible, responsive, and understandable.
- Avoid unrelated refactors inside contribution PRs.

## Issue Difficulty and Points

- `trivial`: 100 points, usually documentation, small UI, or simple config.
- `medium`: 150 points, moderate feature or test work.
- `high`: 200 points, larger cross-layer changes or security-sensitive work.

## Maintainer Review Expectations

Maintainers should review for correctness, scope, tests, and contributor clarity. A smaller complete PR is preferred over a large incomplete PR.
