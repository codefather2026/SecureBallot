import React from "react";
import { ProposalCard } from "../components/ProposalCard.jsx";

export function Dashboard({ proposals, onOpen }) {
  const active = proposals.filter((proposal) => proposal.status === "active").length;
  const pending = proposals.filter((proposal) => proposal.status === "pending").length;
  const totalVotes = proposals.reduce(
    (sum, proposal) => sum + proposal.votes.yes + proposal.votes.no + proposal.votes.abstain,
    0
  );

  return (
    <section className="page dashboard">
      <div className="dashboard-hero">
        <div className="page-heading">
          <p>Governance workspace</p>
          <h1>Proposal activity and voting overview</h1>
        </div>
        <div className="hero-panel">
          <span>Quorum signal</span>
          <strong>{totalVotes}</strong>
          <p>Recorded votes across open proposals</p>
        </div>
      </div>

      <div className="metric-grid">
        <div className="metric-card">
          <span>Active proposals</span>
          <strong>{active}</strong>
        </div>
        <div className="metric-card">
          <span>Pending proposals</span>
          <strong>{pending}</strong>
        </div>
        <div className="metric-card">
          <span>Proposal count</span>
          <strong>{proposals.length}</strong>
        </div>
      </div>

      <div className="section-title">
        <h2>Recent proposals</h2>
        <p>{proposals.length} tracked proposals</p>
      </div>
      <div className="proposal-grid">
        {proposals.slice(0, 3).map((proposal) => (
          <ProposalCard key={proposal.id} proposal={proposal} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}
