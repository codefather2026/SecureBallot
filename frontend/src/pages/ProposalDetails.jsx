import React from "react";

export function ProposalDetails({ proposal, walletConnected, onVote }) {
  const totalVotes = proposal.votes.yes + proposal.votes.no + proposal.votes.abstain || 1;

  return (
    <section className="page details-page">
      <div className="page-heading">
        <p>Proposal details</p>
        <h1>{proposal.title}</h1>
      </div>

      <div className="details-layout">
        <article className="details-panel">
          <span className={`status ${proposal.status}`}>{proposal.status}</span>
          <p className="summary">{proposal.summary}</p>
          <dl>
            <div>
              <dt>Proposer</dt>
              <dd>{proposal.proposer}</dd>
            </div>
            <div>
              <dt>Deadline</dt>
              <dd>{proposal.deadline}</dd>
            </div>
          </dl>
        </article>

        <aside className="vote-panel">
          <h2>Cast vote</h2>
          <p className="wallet-note">
            {walletConnected
              ? "Ready to submit a wallet vote."
              : "Connect wallet placeholder before voting on-chain."}
          </p>
          <div className="vote-buttons">
            <button onClick={() => onVote(proposal.id, "yes")}>Yes</button>
            <button onClick={() => onVote(proposal.id, "no")}>No</button>
            <button onClick={() => onVote(proposal.id, "abstain")}>Abstain</button>
          </div>

          <div className="results">
            {["yes", "no", "abstain"].map((choice) => (
              <div key={choice}>
                <span>{choice}</span>
                <meter min="0" max="100" value={(proposal.votes[choice] / totalVotes) * 100} />
                <strong>{proposal.votes[choice]}</strong>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
