# Add initial security threat model

## Description

Create a threat model for SecureBallot covering the smart contract, backend metadata layer, frontend wallet flows, and future treasury actions.

## Expected Outcome

Maintainers and contributors understand the most important security assumptions before adding production-facing features.

## Files Likely to Be Changed

- `docs/THREAT_MODEL.md`
- `SECURITY.md`
- `ROADMAP.md`

## Acceptance Criteria

- Identifies assets, actors, trust boundaries, and abuse cases.
- Covers duplicate voting, proposal metadata integrity, RPC trust, wallet signing, and treasury action risks.
- Lists mitigations already present.
- Lists security work that should happen before production use.

## Difficulty

high

## Estimated Points

200
