const { expect } = require("chai");
const { ethers, network } = require("hardhat");

const VoteChoice = {
  None: 0,
  Yes: 1,
  No: 2,
  Abstain: 3
};

const ProposalStatus = {
  Pending: 0,
  Active: 1,
  Passed: 2,
  Rejected: 3,
  Expired: 4
};

describe("SecureBallot", function () {
  async function deployFixture() {
    const [owner, voterA, voterB] = await ethers.getSigners();
    const SecureBallot = await ethers.getContractFactory("SecureBallot");
    const secureBallot = await SecureBallot.deploy();
    await secureBallot.waitForDeployment();

    return { secureBallot, owner, voterA, voterB };
  }

  async function createProposal(secureBallot, title = "Fund audit", period = 3600) {
    const tx = await secureBallot.createProposal(title, "ipfs://proposal-audit", period);
    const receipt = await tx.wait();
    const event = receipt.logs
      .map((log) => secureBallot.interface.parseLog(log))
      .find((log) => log && log.name === "ProposalCreated");

    return event.args.proposalId;
  }

  async function increaseTime(seconds) {
    await network.provider.send("evm_increaseTime", [seconds]);
    await network.provider.send("evm_mine");
  }

  it("creates proposals with metadata and deadline", async function () {
    const { secureBallot, owner } = await deployFixture();
    const proposalId = await createProposal(secureBallot);

    const proposal = await secureBallot.getProposal(proposalId);

    expect(proposal.creator).to.equal(owner.address);
    expect(proposal.title).to.equal("Fund audit");
    expect(proposal.metadataURI).to.equal("ipfs://proposal-audit");
    expect(await secureBallot.getProposalCount()).to.equal(1);
  });

  it("rejects empty titles and invalid voting periods", async function () {
    const { secureBallot } = await deployFixture();

    await expect(secureBallot.createProposal("", "ipfs://empty", 3600))
      .to.be.revertedWithCustomError(secureBallot, "EmptyTitle");
    await expect(secureBallot.createProposal("Too short", "ipfs://short", 1))
      .to.be.revertedWithCustomError(secureBallot, "InvalidVotingPeriod");
  });

  it("casts yes, no, and abstain votes", async function () {
    const { secureBallot, owner, voterA, voterB } = await deployFixture();
    const proposalId = await createProposal(secureBallot);

    await secureBallot.connect(owner).castVote(proposalId, VoteChoice.Yes);
    await secureBallot.connect(voterA).castVote(proposalId, VoteChoice.No);
    await secureBallot.connect(voterB).castVote(proposalId, VoteChoice.Abstain);

    const proposal = await secureBallot.getProposal(proposalId);
    expect(proposal.yesVotes).to.equal(1);
    expect(proposal.noVotes).to.equal(1);
    expect(proposal.abstainVotes).to.equal(1);
  });

  it("prevents duplicate voting from one wallet", async function () {
    const { secureBallot, voterA } = await deployFixture();
    const proposalId = await createProposal(secureBallot);

    await secureBallot.connect(voterA).castVote(proposalId, VoteChoice.Yes);

    await expect(secureBallot.connect(voterA).castVote(proposalId, VoteChoice.No))
      .to.be.revertedWithCustomError(secureBallot, "AlreadyVoted");
  });

  it("prevents voting after the deadline", async function () {
    const { secureBallot, voterA } = await deployFixture();
    const proposalId = await createProposal(secureBallot);

    await increaseTime(3601);

    await expect(secureBallot.connect(voterA).castVote(proposalId, VoteChoice.Yes))
      .to.be.revertedWithCustomError(secureBallot, "VotingNotActive");
  });

  it("supports scheduled proposals with pending status", async function () {
    const { secureBallot, voterA } = await deployFixture();

    await secureBallot.createScheduledProposal("Scheduled vote", "ipfs://scheduled", 3600, 3600);

    expect(await secureBallot.getStatus(0)).to.equal(ProposalStatus.Pending);
    await expect(secureBallot.connect(voterA).castVote(0, VoteChoice.Yes))
      .to.be.revertedWithCustomError(secureBallot, "VotingNotActive");

    await increaseTime(3600);

    expect(await secureBallot.getStatus(0)).to.equal(ProposalStatus.Active);
    await secureBallot.connect(voterA).castVote(0, VoteChoice.Yes);
  });

  it("reports passed, rejected, and expired outcomes", async function () {
    const { secureBallot, owner, voterA } = await deployFixture();

    const passedId = await createProposal(secureBallot, "Passed proposal");
    await secureBallot.connect(owner).castVote(passedId, VoteChoice.Yes);
    await increaseTime(3601);
    expect(await secureBallot.getStatus(passedId)).to.equal(ProposalStatus.Passed);

    const rejectedId = await createProposal(secureBallot, "Rejected proposal");
    await secureBallot.connect(owner).castVote(rejectedId, VoteChoice.No);
    await secureBallot.connect(voterA).castVote(rejectedId, VoteChoice.Yes);
    await increaseTime(3601);
    expect(await secureBallot.getStatus(rejectedId)).to.equal(ProposalStatus.Rejected);

    const expiredId = await createProposal(secureBallot, "Expired proposal");
    await increaseTime(3601);
    expect(await secureBallot.getStatus(expiredId)).to.equal(ProposalStatus.Expired);
  });
});
