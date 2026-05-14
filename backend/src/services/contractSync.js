import { ethers } from "ethers";

import { config } from "../config.js";

const abi = [
  "function getProposalCount() view returns (uint256)",
  "function getProposal(uint256 proposalId) view returns (tuple(uint256 id,address creator,string title,string metadataURI,uint256 startTime,uint256 deadline,uint256 yesVotes,uint256 noVotes,uint256 abstainVotes,bool exists))",
  "function getStatus(uint256 proposalId) view returns (uint8)"
];

export async function getContractSnapshot() {
  if (!config.contractAddress) {
    return {
      configured: false,
      message: "Set SECUREBALLOT_CONTRACT_ADDRESS to enable contract sync.",
      proposals: []
    };
  }

  const provider = new ethers.JsonRpcProvider(config.rpcUrl);
  const contract = new ethers.Contract(config.contractAddress, abi, provider);
  const count = Number(await contract.getProposalCount());
  const proposals = [];

  for (let proposalId = 0; proposalId < count; proposalId++) {
    const [proposal, status] = await Promise.all([
      contract.getProposal(proposalId),
      contract.getStatus(proposalId)
    ]);

    proposals.push({
      id: proposal.id.toString(),
      creator: proposal.creator,
      title: proposal.title,
      metadataURI: proposal.metadataURI,
      startTime: Number(proposal.startTime),
      deadline: Number(proposal.deadline),
      votes: {
        yes: Number(proposal.yesVotes),
        no: Number(proposal.noVotes),
        abstain: Number(proposal.abstainVotes)
      },
      status
    });
  }

  return {
    configured: true,
    contractAddress: config.contractAddress,
    proposals
  };
}
