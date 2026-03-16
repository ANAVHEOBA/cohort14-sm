import "dotenv/config";
import { createWalletClient, createPublicClient, http, parseAbi } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { liskSepolia } from "viem/chains";
import fs from "node:fs";

async function main() {
  const rpcUrl = process.env.LISK_TESTNET_RPC_URL || "https://rpc.sepolia-api.lisk.com";
  const privateKey = process.env.PRIVATE_KEY as `0x${string}`;

  if (!privateKey) {
    console.error("PRIVATE_KEY not found in .env");
    process.exit(1);
  }

  const account = privateKeyToAccount(privateKey);
  const publicClient = createPublicClient({
    chain: liskSepolia,
    transport: http(rpcUrl),
  });

  const walletClient = createWalletClient({
    account,
    chain: liskSepolia,
    transport: http(rpcUrl),
  });

  console.log(`Deploying HelloWorld from ${account.address}...`);

  // Artifact reading
  const artifactPath = "./artifacts/contracts/HelloWorld.sol/HelloWorld.json";
  if (!fs.existsSync(artifactPath)) {
    console.error("Artifact not found. Please run 'npx hardhat compile' first.");
    process.exit(1);
  }

  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf-8"));
  const abi = artifact.abi;
  const bytecode = artifact.bytecode;

  const hash = await walletClient.deployContract({
    abi,
    bytecode,
    args: ["Hello, Lisk Sepolia!"],
  });

  console.log(`Transaction hash: ${hash}`);
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  console.log(`Contract deployed at: ${receipt.contractAddress}`);

  // Save address for verification
  fs.writeFileSync("deployed-address.txt", receipt.contractAddress as string);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
