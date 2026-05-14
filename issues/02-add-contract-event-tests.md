# Add smart contract event emission tests

## Description

Add tests that assert `ProposalCreated` and `VoteCast` events are emitted with the expected indexed values and payloads.

## Expected Outcome

The contract test suite verifies that indexers and backend sync jobs can rely on emitted events.

## Files Likely to Be Changed

- `smart-contract/test/SecureBallot.test.js`
- `smart-contract/contracts/SecureBallot.sol`

## Acceptance Criteria

- Tests assert `ProposalCreated` includes proposal ID, creator, title, metadata URI, start time, and deadline.
- Tests assert `VoteCast` includes proposal ID, voter, and vote choice.
- Existing tests continue to pass.

## Difficulty

medium

## Estimated Points

150
