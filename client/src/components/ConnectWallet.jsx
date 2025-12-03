import React from "react";

export default function ConnectWallet({ currentAccount, setCurrentAccount }) {
  const connect = async () => {
    if (!window.ethereum) {
      alert("MetaMask not detected. Please install MetaMask extension.");
      return;
    }
    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts"
      });
      setCurrentAccount(accounts[0]);
    } catch (err) {
      console.error(err);
      alert("Failed to connect wallet");
    }
  };

  const shortAddress = (addr) =>
    addr ? addr.slice(0, 6) + "..." + addr.slice(-4) : "";

  return (
    <button className="primary-btn" onClick={connect}>
      {currentAccount ? `Connected: ${shortAddress(currentAccount)}` : "Connect Wallet"}
    </button>
  );
}
