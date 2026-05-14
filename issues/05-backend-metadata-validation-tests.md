# Add backend tests for proposal metadata validation

## Description

Add backend tests for proposal metadata creation and update validation.

## Expected Outcome

The API rejects invalid proposal metadata and returns useful validation errors.

## Files Likely to Be Changed

- `backend/package.json`
- `backend/src/routes/proposals.js`
- `backend/test/proposals.test.js`

## Acceptance Criteria

- Adds a backend test runner.
- Tests valid `POST /api/proposals` request.
- Tests invalid short title, summary, and body.
- Tests `PATCH /api/proposals/:id` for partial updates.
- Tests `404` for unknown proposal ID.

## Difficulty

medium

## Estimated Points

150
