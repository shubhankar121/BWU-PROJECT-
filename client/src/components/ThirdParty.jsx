import React, { useState } from "react";
import { getContract } from "../ethereum/contract";

export default function ThirdParty({ currentAccount }) {
  const [uid, setUid] = useState("");
  const [deliveryHub, setDeliveryHub] = useState("");
  const [status, setStatus] = useState("");

  const withTx = async (fn) => {
    try {
      setStatus("Sending transaction...");
      await fn();
      setStatus("Transaction confirmed ✅");
    } catch (err) {
      console.error(err);
      setStatus(err.message || "Error occurred");
    }
  };

  const shipToDeliveryHub = (e) => {
    e.preventDefault();
    withTx(async () => {
      const contract = await getContract();
      const tx = await contract.transferToDeliveryHub(
        Number(uid),
        deliveryHub
      );
      await tx.wait();
    });
  };

  return (
    <div className="page">
      <h1 className="page-title">Third Party Dashboard</h1>
      <p className="hint">
        Logged in as: <strong>{currentAccount || "Not connected"}</strong>
      </p>

      <div className="card">
        <h2 className="section-title">Ship Product to Delivery Hub</h2>
        <form onSubmit={shipToDeliveryHub} className="form-grid">
          <input
            className="input"
            placeholder="Product UID"
            value={uid}
            onChange={(e) => setUid(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Delivery Hub Address"
            value={deliveryHub}
            onChange={(e) => setDeliveryHub(e.target.value)}
            required
          />
          <button className="secondary-btn" type="submit">
            SHIP
          </button>
        </form>
      </div>

      {status && <p className="status-text">{status}</p>}
    </div>
  );
}
