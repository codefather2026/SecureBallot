# Architecture

SecureBallot is a monorepo with three runnable application layers and a documentation/issues layer for maintainers.

## Components

### Smart Contract

Path: `smart-contract/`

The Solidity contract is the source of truth for proposal creation, voting, vote counts, deadlines, and proposal outcomes. It exposes read methods for proposal data, proposal count, voter choice, and status.

Core files:

- `contracts/SecureBallot.sol`
- `test/SecureBallot.test.js`
- `scripts/deploy.js`

### Backend API

Path: `backend/`

The backend provides a small API for proposal metadata and contract data sync. Metadata is currently stored in memory so contributors can work without database setup. The contract sync service uses ethers and can read live data once `SECUREBALLOT_CONTRACT_ADDRESS` is configured.

Core files:

- `src/app.js`
- `src/routes/proposals.js`
- `src/routes/sync.js`
- `src/services/proposalStore.js`
- `src/services/contractSync.js`

### Frontend

Path: `frontend/`

The frontend is a Vite React demo app. It currently uses local state and demo proposals so contributors can work quickly. It includes a wallet connection placeholder and voting buttons that can later be wired to contract calls.

Core files:

- `src/main.jsx`
- `src/pages/Dashboard.jsx`
- `src/pages/ProposalList.jsx`
- `src/pages/ProposalDetails.jsx`
- `src/pages/CreateProposal.jsx`

## Data Flow

1. A user creates a proposal through the frontend.
2. Proposal metadata can be sent to the backend.
3. The contract records the on-chain proposal title, metadata URI, creator, start time, deadline, and vote counts.
4. The backend sync endpoint reads contract proposals through RPC.
5. The frontend can later merge metadata from the backend with on-chain counts from the contract.

## Proposal Status

The contract currently returns:

- `Active`: deadline has not passed.
- `Pending`: scheduled start time has not arrived.
- `Passed`: deadline passed and yes votes are greater than no votes.
- `Rejected`: deadline passed and yes votes are not greater than no votes.
- `Expired`: deadline passed and no votes were cast.

The default `createProposal` path starts immediately. `createScheduledProposal` supports delayed voting windows.

## Design Decisions

- One wallet gets one vote per proposal.
- Abstain votes are counted separately and do not make a proposal pass.
- Ties are rejected.
- Metadata is kept off-chain through a URI to avoid storing long proposal bodies on-chain.
- The backend starts with an in-memory store to reduce setup burden for contributors.

## Extension Points

- Add database persistence to `backend/src/services/proposalStore.js`.
- Add event indexing to `backend/src/services/contractSync.js`.
- Add wallet and transaction logic to `frontend/src/pages/ProposalDetails.jsx`.
- Add quorum and voting delay to `smart-contract/contracts/SecureBallot.sol`.
