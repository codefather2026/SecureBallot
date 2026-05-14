# Add contract ABI export for backend and frontend

## Description

Add a script that copies the compiled SecureBallot ABI into a shared location for backend and frontend integration.

## Expected Outcome

Application code does not need to hand-maintain contract ABI fragments.

## Files Likely to Be Changed

- `smart-contract/package.json`
- `smart-contract/scripts/export-abi.js`
- `backend/src/services/contractSync.js`
- `frontend/src/contracts/SecureBallot.json`
- `docs/API.md`

## Acceptance Criteria

- Adds an `npm run export:abi -w smart-contract` command.
- Exports ABI after compilation.
- Backend contract sync imports the generated ABI.
- Documentation explains when to regenerate the ABI.

## Difficulty

medium

## Estimated Points

150
