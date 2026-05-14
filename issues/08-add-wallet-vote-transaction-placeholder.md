# Add wallet vote transaction service placeholder

## Description

Create a frontend service module that defines the shape of future wallet vote transactions without requiring full wallet integration yet.

## Expected Outcome

Frontend contributors have a clear place to wire actual contract calls later.

## Files Likely to Be Changed

- `frontend/src/services/voting.js`
- `frontend/src/pages/ProposalDetails.jsx`
- `frontend/src/main.jsx`

## Acceptance Criteria

- Adds a `castVote` service function with proposal ID and vote choice parameters.
- Proposal details page calls the service through a single handler.
- Service returns a predictable demo result for now.
- Errors are surfaced in the UI.

## Difficulty

medium

## Estimated Points

150
