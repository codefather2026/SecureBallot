const now = new Date().toISOString();

const proposals = new Map([
  [
    "demo-1",
    {
      id: "demo-1",
      contractProposalId: "0",
      title: "Fund first SecureBallot audit",
      summary: "Allocate treasury funds for a focused smart contract security review.",
      body: "This demo proposal represents the metadata that would sit alongside an on-chain proposal. Contributors can later replace this in-memory store with a database.",
      proposer: "SecureBallot core team",
      tags: ["security", "treasury"],
      status: "active",
      votes: { yes: 12, no: 2, abstain: 1 },
      deadline: "2026-06-01T00:00:00.000Z",
      createdAt: now,
      updatedAt: now
    }
  ]
]);

export function listProposals({ status } = {}) {
  const all = Array.from(proposals.values());
  if (!status) return all;
  return all.filter((proposal) => proposal.status === status);
}

export function getProposalById(id) {
  return proposals.get(id);
}

export function createProposalMetadata(input) {
  const id = `meta-${Date.now()}`;
  const timestamp = new Date().toISOString();
  const proposal = {
    id,
    contractProposalId: null,
    status: "pending",
    votes: { yes: 0, no: 0, abstain: 0 },
    deadline: null,
    createdAt: timestamp,
    updatedAt: timestamp,
    ...input
  };

  proposals.set(id, proposal);
  return proposal;
}

export function updateProposalMetadata(id, input) {
  const existing = proposals.get(id);
  if (!existing) return null;

  const proposal = {
    ...existing,
    ...input,
    updatedAt: new Date().toISOString()
  };

  proposals.set(id, proposal);
  return proposal;
}
