# Add smart contract voting invariant tests

## Description

Add invariant-style tests for voting behavior so future contract changes do not break core governance assumptions.

## Expected Outcome

Tests prove vote totals only increase through valid votes and one wallet cannot affect a proposal more than once.

## Files Likely to Be Changed

- `smart-contract/test/SecureBallot.test.js`
- `smart-contract/test/SecureBallot.invariant.test.js`

## Acceptance Criteria

- Adds tests for vote total consistency.
- Adds tests that invalid vote choices do not change totals.
- Adds tests that duplicate vote attempts do not change totals.
- Documents any limits of the invariant approach in comments or test names.

## Difficulty

high

## Estimated Points

200
