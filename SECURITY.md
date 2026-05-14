# Security Policy

SecureBallot is a starter project and has not been professionally audited. Do not deploy it for production governance or treasury management without a full security review.

## Supported Scope

Security reports should focus on:

- Smart contract voting correctness.
- Deadline and status calculation.
- Duplicate vote prevention.
- Proposal metadata trust boundaries.
- Backend input validation and error handling.
- Frontend transaction safety once wallet support is added.

## Reporting a Vulnerability

Please open a private maintainer discussion or contact the maintainers directly before publishing details. Include:

- A clear description of the issue.
- Steps to reproduce.
- Expected impact.
- Suggested fix, if known.

If this is a public fork without private reporting enabled, open a minimal issue that says a security report is available and avoid including exploit details.

## Known Limitations

- No audit has been performed.
- No quorum, delegation, or token-weighted voting exists yet.
- The backend metadata store is in memory.
- The frontend voting controls are a demo placeholder until wallet transactions are integrated.
- Treasury execution is out of scope until stronger governance controls are designed.

## Security Improvement Ideas

- Add fuzz tests for voting invariants.
- Add quorum and voting delay.
- Add proposal cancellation rules.
- Add event indexing tests.
- Add frontend transaction confirmation states.
- Add a threat model document before any treasury action support.
