# Roadmap

SecureBallot is intentionally modest. The goal is to provide a real open-source base for decentralized voting while keeping the work approachable for contributors.

## Milestone 1: Maintainer-Ready Starter

- Solidity proposal and voting contract.
- Core contract tests.
- Backend API for proposal metadata.
- Contract sync endpoint.
- React demo for dashboard, proposal list, proposal detail, creation, and voting.
- Documentation, security policy, contribution guide, and scoped issue drafts.

## Milestone 2: Better Developer Experience

- Add CI for contract tests, backend checks, and frontend build.
- Add backend unit tests.
- Add frontend component tests.
- Add local deployment walkthrough with screenshots or terminal examples.
- Add contract ABI export script for frontend/backend reuse.

## Milestone 3: Wallet and Contract Integration

- Connect frontend to a wallet provider.
- Read live proposals from the contract.
- Submit vote transactions from the proposal details page.
- Show transaction pending, success, and failure states.
- Display whether the connected wallet already voted.

## Milestone 4: Metadata and Indexing

- Replace in-memory metadata storage with a small database.
- Add proposal metadata schema versioning.
- Add event-based sync from contract logs.
- Add pagination and filtering for proposals.

## Milestone 5: Governance Extensions

- Add configurable quorum.
- Add voting delay to support pending status before active status.
- Add proposal cancellation.
- Add optional treasury action metadata.
- Document threat model and audit checklist.

## Out of Scope for Now

- Production treasury execution.
- Token-weighted voting.
- Delegation.
- Cross-chain voting.
- Anonymous or private voting.
