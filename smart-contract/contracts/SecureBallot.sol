// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract SecureBallot {
    enum VoteChoice {
        None,
        Yes,
        No,
        Abstain
    }

    enum ProposalStatus {
        Pending,
        Active,
        Passed,
        Rejected,
        Expired
    }

    struct Proposal {
        uint256 id;
        address creator;
        string title;
        string metadataURI;
        uint256 startTime;
        uint256 deadline;
        uint256 yesVotes;
        uint256 noVotes;
        uint256 abstainVotes;
        bool exists;
    }

    uint256 public constant MIN_VOTING_PERIOD = 1 hours;
    uint256 public constant MAX_VOTING_PERIOD = 30 days;

    uint256 private nextProposalId;
    mapping(uint256 => Proposal) private proposals;
    mapping(uint256 => mapping(address => VoteChoice)) private votesByProposal;

    event ProposalCreated(
        uint256 indexed proposalId,
        address indexed creator,
        string title,
        string metadataURI,
        uint256 startTime,
        uint256 deadline
    );
    event VoteCast(uint256 indexed proposalId, address indexed voter, VoteChoice choice);

    error EmptyTitle();
    error InvalidVotingPeriod();
    error ProposalNotFound();
    error VotingNotActive();
    error AlreadyVoted();
    error InvalidVoteChoice();
    error InvalidVotingDelay();

    function createProposal(
        string calldata title,
        string calldata metadataURI,
        uint256 votingPeriod
    ) external returns (uint256 proposalId) {
        return _createProposal(title, metadataURI, 0, votingPeriod);
    }

    function createScheduledProposal(
        string calldata title,
        string calldata metadataURI,
        uint256 votingDelay,
        uint256 votingPeriod
    ) external returns (uint256 proposalId) {
        if (votingDelay > 30 days) revert InvalidVotingDelay();
        return _createProposal(title, metadataURI, votingDelay, votingPeriod);
    }

    function _createProposal(
        string calldata title,
        string calldata metadataURI,
        uint256 votingDelay,
        uint256 votingPeriod
    ) private returns (uint256 proposalId) {
        if (bytes(title).length == 0) revert EmptyTitle();
        if (votingPeriod < MIN_VOTING_PERIOD || votingPeriod > MAX_VOTING_PERIOD) {
            revert InvalidVotingPeriod();
        }

        proposalId = nextProposalId;
        uint256 startTime = block.timestamp + votingDelay;
        uint256 deadline = startTime + votingPeriod;

        proposals[proposalId] = Proposal({
            id: proposalId,
            creator: msg.sender,
            title: title,
            metadataURI: metadataURI,
            startTime: startTime,
            deadline: deadline,
            yesVotes: 0,
            noVotes: 0,
            abstainVotes: 0,
            exists: true
        });

        nextProposalId++;
        emit ProposalCreated(proposalId, msg.sender, title, metadataURI, startTime, deadline);
    }

    function castVote(uint256 proposalId, VoteChoice choice) external {
        Proposal storage proposal = proposals[proposalId];
        if (!proposal.exists) revert ProposalNotFound();
        if (block.timestamp < proposal.startTime || block.timestamp > proposal.deadline) {
            revert VotingNotActive();
        }
        if (votesByProposal[proposalId][msg.sender] != VoteChoice.None) revert AlreadyVoted();
        if (choice == VoteChoice.None) revert InvalidVoteChoice();

        votesByProposal[proposalId][msg.sender] = choice;

        if (choice == VoteChoice.Yes) {
            proposal.yesVotes++;
        } else if (choice == VoteChoice.No) {
            proposal.noVotes++;
        } else {
            proposal.abstainVotes++;
        }

        emit VoteCast(proposalId, msg.sender, choice);
    }

    function getProposal(uint256 proposalId) external view returns (Proposal memory) {
        Proposal memory proposal = proposals[proposalId];
        if (!proposal.exists) revert ProposalNotFound();
        return proposal;
    }

    function getProposalCount() external view returns (uint256) {
        return nextProposalId;
    }

    function getVote(uint256 proposalId, address voter) external view returns (VoteChoice) {
        if (!proposals[proposalId].exists) revert ProposalNotFound();
        return votesByProposal[proposalId][voter];
    }

    function getStatus(uint256 proposalId) public view returns (ProposalStatus) {
        Proposal memory proposal = proposals[proposalId];
        if (!proposal.exists) revert ProposalNotFound();

        if (block.timestamp < proposal.startTime) {
            return ProposalStatus.Pending;
        }

        if (block.timestamp <= proposal.deadline) {
            return ProposalStatus.Active;
        }

        if (proposal.yesVotes == 0 && proposal.noVotes == 0 && proposal.abstainVotes == 0) {
            return ProposalStatus.Expired;
        }

        if (proposal.yesVotes > proposal.noVotes) {
            return ProposalStatus.Passed;
        }

        return ProposalStatus.Rejected;
    }
}
