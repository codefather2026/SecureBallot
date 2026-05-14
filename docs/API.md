# API Documentation

Base URL: `http://localhost:4000`

## Health

`GET /health`

Response:

```json
{
  "status": "ok",
  "service": "secureballot-api"
}
```

## List Proposals

`GET /api/proposals`

Optional query:

- `status`: filters by status, such as `active` or `pending`.

Response:

```json
{
  "proposals": [
    {
      "id": "demo-1",
      "contractProposalId": "0",
      "title": "Fund first SecureBallot audit",
      "status": "active"
    }
  ]
}
```

## Get Proposal

`GET /api/proposals/:id`

Returns `404` when the proposal does not exist.

## Create Proposal Metadata

`POST /api/proposals`

Body:

```json
{
  "title": "Fund first SecureBallot audit",
  "summary": "Allocate treasury funds for a focused smart contract security review.",
  "body": "Long-form proposal text.",
  "proposer": "SecureBallot core team",
  "tags": ["security", "treasury"]
}
```

## Update Proposal Metadata

`PATCH /api/proposals/:id`

Accepts any subset of the create metadata fields.

## Sync Contract Data

`GET /api/sync/contract`

If no contract is configured:

```json
{
  "snapshot": {
    "configured": false,
    "message": "Set SECUREBALLOT_CONTRACT_ADDRESS to enable contract sync.",
    "proposals": []
  }
}
```

When configured, the endpoint reads proposal count, proposal details, and status from the deployed contract.
