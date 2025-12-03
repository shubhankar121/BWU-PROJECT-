import { ethers } from "ethers";
import SupplyChainArtifact from "../contracts/SupplyChain.json";

// 👉 Your deployed contract address from Remix (on Ganache)
const CONTRACT_ADDRESS = "0xD7ACd2a9FD159E69Bb102A1ca21C9a3e3A5F771B";

export async function getContract() {
  if (!window.ethereum) {
    throw new Error("MetaMask not detected. Please install MetaMask.");
  }

  // Ask MetaMask to connect accounts (if not already connected)
  await window.ethereum.request({ method: "eth_requestAccounts" });

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  // We IGNORE networks[] here and just use the known address
  const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    SupplyChainArtifact.abi,
    signer
  );

  return contract;
}
