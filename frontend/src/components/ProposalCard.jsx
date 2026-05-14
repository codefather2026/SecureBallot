import React from "react";

export function ProposalCard({ proposal, onOpen }) {
  const totalVotes = proposal.votes.yes + proposal.votes.no + proposal.votes.abstain;
  const leadingChoice = Object.entries(proposal.votes).sort((a, b) => b[1] - a[1])[0];

  return (
    <article className="proposal-card">
      <div className="proposal-card-body">
        <div className="card-topline">
          <span className={`status ${proposal.status}`}>{proposal.status}</span>
          <span>{proposal.proposer}</span>
        </div>
        <h3>{proposal.title}</h3>
        <p>{proposal.summary}</p>
      </div>
      <footer>
        <span>
          <strong>{totalVotes}</strong>
          votes
        </span>
        <span>
          <strong>{leadingChoice[0]}</strong>
          leading
        </span>
        <span>{proposal.deadline}</span>
        <button onClick={() => onOpen(proposal.id)}>View</button>
      </footer>
    </article>
  );
}
