# SecureBallot

SecureBallot is a decentralized governance and voting starter project built for open-source contribution cycles. It combines a Solidity smart contract, a small API service, and a React demo interface for creating proposals, voting yes/no/abstain, and viewing proposal outcomes.

The repository is intentionally scoped for short sprints. Contributors can pick up focused tasks across smart contracts, backend APIs, frontend UI, documentation, security, and developer experience.

## Monorepo Structure

```text
SecureBallot/
├── smart-contract/   # Solidity contract, Hardhat config, and contract tests
├── backend/          # Express API for proposal metadata and contract sync
├── frontend/         # Vite React demo app
├── docs/             # API and architecture notes
├── issues/           # Maintainer-ready GitHub issue drafts
├── README.md
├── CONTRIBUTING.md
├── ROADMAP.md
├── ARCHITECTURE.md
├── SECURITY.md
├── CODE_OF_CONDUCT.md
└── LICENSE
```

## Features

- Create governance proposals on-chain.
- Cast yes, no, or abstain votes.
- Enforce one wallet, one vote.
- Enforce deadline-based voting.
- Schedule proposals that remain pending until their start time.
- Read proposal status as active, passed, rejected, or expired.
- Store proposal metadata through a backend API.
- Sync proposal data from a deployed contract.
- Demo proposal dashboard, list, details, creation, and voting UI.

## Tech Stack

- Smart contracts: Solidity, Hardhat, ethers
- Backend: Node.js, Express, Zod, ethers
- Frontend: React, Vite, CSS
- Documentation: Markdown

## Setup

Install dependencies from the monorepo root:

```bash
npm install
```

Copy environment files:

```bash
cp smart-contract/.env.example smart-contract/.env
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

## Smart Contract Commands

```bash
npm run compile -w smart-contract
npm run test -w smart-contract
npm run node -w smart-contract
npm run deploy:local -w smart-contract
```

After deployment, copy the deployed address into `backend/.env` as `SECUREBALLOT_CONTRACT_ADDRESS`.

## Backend Commands

```bash
npm run dev -w backend
npm run start -w backend
npm run lint -w backend
```

Default API URL: `http://localhost:4000`

Core endpoints:

- `GET /health`
- `GET /api/proposals`
- `GET /api/proposals/:id`
- `POST /api/proposals`
- `PATCH /api/proposals/:id`
- `GET /api/sync/contract`

See [docs/API.md](docs/API.md) for request and response examples.

## Frontend Commands

```bash
npm run dev -w frontend
npm run build -w frontend
npm run preview -w frontend
```

Default frontend URL: `http://localhost:5173`

## Testing

Run the contract test suite:

```bash
npm test
```

The current smart contract tests cover proposal creation, invalid inputs, vote casting, duplicate vote prevention, deadline enforcement, and proposal outcome status.

## Contributor-Friendly Work

The [issues](issues/) folder contains scoped issue drafts with expected outcome, likely files, acceptance criteria, difficulty, and points. These are designed for Drips Wave-style sprint cycles.

Suggested first issues:

- [Add backend tests for proposal metadata validation](issues/05-backend-metadata-validation-tests.md)
- [Improve empty states on frontend proposal pages](issues/06-frontend-empty-states.md)
- [Document local deployment walkthrough](issues/01-document-local-deployment.md)

## Roadmap

See [ROADMAP.md](ROADMAP.md) for planned milestones.

## Security

SecureBallot is an educational starter and has not been audited. Do not use it to manage production funds without a professional review. See [SECURITY.md](SECURITY.md).

## License

SecureBallot is released under the MIT License.
# SecureBallot
