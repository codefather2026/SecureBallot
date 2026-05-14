import React from "react";
import { ProposalCard } from "../components/ProposalCard.jsx";

export function ProposalList({ proposals, onOpen }) {
  return (
    <section className="page">
      <div className="page-heading">
        <p>Proposal list</p>
        <h1>Review active, pending, and historical votes</h1>
      </div>

      <div className="proposal-grid">
        {proposals.map((proposal) => (
          <ProposalCard key={proposal.id} proposal={proposal} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
