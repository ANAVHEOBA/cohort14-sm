import "dotenv/config";
import { createPublicClient, http, formatEther } from "viem";
import { liskSepolia } from "viem/chains";

async function main() {
  const rpcUrl = process.env.LISK_TESTNET_RPC_URL || "https://rpc.sepolia-api.lisk.com";
  const publicClient = createPublicClient({
    chain: liskSepolia,
    transport: http(rpcUrl),
  });

  const address = process.env.DEPLOYER_ADDRESS as `0x${string}`;
  if (!address) {
    console.error("DEPLOYER_ADDRESS not found in .env");
    process.exit(1);
  }

  const balance = await publicClient.getBalance({ address });
  console.log(`Address: ${address}`);
  console.log(`Balance: ${formatEther(balance)} ETH`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
