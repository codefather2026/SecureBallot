const hre = require("hardhat");

async function main() {
  const SecureBallot = await hre.ethers.getContractFactory("SecureBallot");
  const secureBallot = await SecureBallot.deploy();

  await secureBallot.waitForDeployment();

  console.log(`SecureBallot deployed to ${await secureBallot.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
