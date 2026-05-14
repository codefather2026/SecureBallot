# Review and fix voting deadline boundary behavior

## Description

Review whether voting should be allowed at exactly the deadline timestamp and update contract logic/tests if needed.

## Expected Outcome

The deadline rule is explicit, documented, and covered by tests.

## Files Likely to Be Changed

- `smart-contract/contracts/SecureBallot.sol`
- `smart-contract/test/SecureBallot.test.js`
- `ARCHITECTURE.md`

## Acceptance Criteria

- Documents the chosen boundary rule.
- Adds tests for voting before, at, and after the deadline.
- Updates contract logic only if the current behavior does not match the documented rule.
- Existing proposal outcome tests still pass.

## Difficulty

medium

## Estimated Points

150
