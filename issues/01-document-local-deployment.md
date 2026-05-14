# Document local contract deployment walkthrough

## Description

Create a beginner-friendly walkthrough for running a local Hardhat node, deploying `SecureBallot`, and connecting the deployed address to the backend.

## Expected Outcome

Contributors can follow one document from a clean checkout to a deployed local contract and working backend sync endpoint.

## Files Likely to Be Changed

- `README.md`
- `docs/LOCAL_DEPLOYMENT.md`
- `backend/.env.example`
- `smart-contract/.env.example`

## Acceptance Criteria

- Adds a `docs/LOCAL_DEPLOYMENT.md` guide.
- Includes commands for installing dependencies, starting Hardhat, deploying the contract, and setting `SECUREBALLOT_CONTRACT_ADDRESS`.
- Includes a simple verification step using `GET /api/sync/contract`.
- Links the guide from `README.md`.

## Difficulty

trivial

## Estimated Points

100
