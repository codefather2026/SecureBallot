# Wire frontend proposal list to backend API

## Description

Replace the frontend hardcoded proposal list with data fetched from the backend proposal API.

## Expected Outcome

The frontend reads proposals from `GET /api/proposals` and handles loading and error states.

## Files Likely to Be Changed

- `frontend/src/main.jsx`
- `frontend/src/pages/Dashboard.jsx`
- `frontend/src/pages/ProposalList.jsx`
- `frontend/.env.example`

## Acceptance Criteria

- Uses `VITE_API_BASE_URL` for API requests.
- Shows a loading state while proposals are fetched.
- Shows a useful error state if the backend is unavailable.
- Keeps the create proposal demo functional.

## Difficulty

medium

## Estimated Points

150
