import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";

import { Dashboard } from "./pages/Dashboard.jsx";
import { CreateProposal } from "./pages/CreateProposal.jsx";
import { ProposalDetails } from "./pages/ProposalDetails.jsx";
import { ProposalList } from "./pages/ProposalList.jsx";
import "./styles/main.css";

const initialProposals = [
  {
    id: "demo-1",
    title: "Fund first SecureBallot audit",
    summary: "Allocate treasury funds for a focused smart contract security review.",
    status: "active",
    deadline: "2026-06-01",
    proposer: "SecureBallot core team",
    votes: { yes: 12, no: 2, abstain: 1 }
  },
  {
    id: "demo-2",
    title: "Add proposal discussion links",
    summary: "Attach governance forum threads to each proposal metadata record.",
    status: "pending",
    deadline: "2026-06-15",
    proposer: "Community contributor",
    votes: { yes: 0, no: 0, abstain: 0 }
  }
];

function App() {
  const [route, setRoute] = useState({ name: "dashboard" });
  const [walletConnected, setWalletConnected] = useState(false);
  const [proposals, setProposals] = useState(initialProposals);
  const navItems = [
    { name: "dashboard", label: "Dashboard" },
    { name: "list", label: "Proposals" },
    { name: "create", label: "Create" }
  ];

  const selectedProposal = useMemo(
    () => proposals.find((proposal) => proposal.id === route.id) || proposals[0],
    [proposals, route.id]
  );

  function vote(proposalId, choice) {
    setProposals((current) =>
      current.map((proposal) => {
        if (proposal.id !== proposalId) return proposal;
        return {
          ...proposal,
          votes: {
            ...proposal.votes,
            [choice]: proposal.votes[choice] + 1
          }
        };
      })
    );
  }

  function createProposal(input) {
    const proposal = {
      id: `local-${Date.now()}`,
      status: "pending",
      votes: { yes: 0, no: 0, abstain: 0 },
      ...input
    };

    setProposals((current) => [proposal, ...current]);
    setRoute({ name: "details", id: proposal.id });
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setRoute({ name: "dashboard" })}>
          <span className="brand-mark">SB</span>
          <span>
            <strong>SecureBallot</strong>
            <small>Governance console</small>
          </span>
        </button>
        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              className={route.name === item.name ? "active" : ""}
              key={item.name}
              onClick={() => setRoute({ name: item.name })}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <button
          className={walletConnected ? "wallet connected" : "wallet"}
          onClick={() => setWalletConnected((connected) => !connected)}
        >
          <span aria-hidden="true" />
          {walletConnected ? "Wallet connected" : "Connect wallet"}
        </button>
      </header>

      <main>
        {route.name === "dashboard" && (
          <Dashboard proposals={proposals} onOpen={(id) => setRoute({ name: "details", id })} />
        )}
        {route.name === "list" && (
          <ProposalList proposals={proposals} onOpen={(id) => setRoute({ name: "details", id })} />
        )}
        {route.name === "details" && (
          <ProposalDetails
            proposal={selectedProposal}
            walletConnected={walletConnected}
            onVote={vote}
          />
        )}
        {route.name === "create" && <CreateProposal onCreate={createProposal} />}
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
