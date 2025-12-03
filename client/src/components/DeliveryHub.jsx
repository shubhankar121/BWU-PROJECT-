import React, { useState } from "react";
import { getContract } from "../ethereum/contract";

export default function DeliveryHub({ currentAccount }) {
  const [uid, setUid] = useState("");
  const [customer, setCustomer] = useState("");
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

  const shipToCustomer = (e) => {
    e.preventDefault();
    withTx(async () => {
      const contract = await getContract();
      const tx = await contract.transferToCustomer(
        Number(uid),
        customer
      );
      await tx.wait();
    });
  };

  return (
    <div className="page">
      <h1 className="page-title">Delivery Hub Dashboard</h1>
      <p className="hint">
        Logged in as: <strong>{currentAccount || "Not connected"}</strong>
      </p>

      <div className="card">
        <h2 className="section-title">Ship Product to Customer</h2>
        <form onSubmit={shipToCustomer} className="form-grid">
          <input
            className="input"
            placeholder="Product UID"
            value={uid}
            onChange={(e) => setUid(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Customer Address"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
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
