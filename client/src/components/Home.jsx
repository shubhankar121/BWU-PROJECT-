import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getContract } from "../ethereum/contract";

export default function Home({ currentAccount }) {
  const [manufacturer, setManufacturer] = useState("");
  const [thirdParty, setThirdParty] = useState("");
  const [deliveryHub, setDeliveryHub] = useState("");
  const [customer, setCustomer] = useState("");
  const [status, setStatus] = useState("");

  const navigate = useNavigate();

  // --- helper: validate + normalize address ---
  const normalizeAddress = (addr) => {
    const trimmed = addr.trim();

    if (!trimmed) {
      throw new Error("Address is empty. Please paste a Ganache address.");
    }

    // simple regex check: 0x + 40 hex chars
    if (!/^0x[0-9a-fA-F]{40}$/.test(trimmed)) {
      throw new Error("Invalid address format. It must be 0x + 40 hex characters.");
    }

    // make it all lowercase so ethers doesn't complain about checksum
    return trimmed.toLowerCase();
  };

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

  const addManufacturer = () =>
    withTx(async () => {
      const contract = await getContract();
      const addr = normalizeAddress(manufacturer);
      const tx = await contract.addManufacturer(addr);
      await tx.wait();
    });

  const addThirdParty = () =>
    withTx(async () => {
      const contract = await getContract();
      const addr = normalizeAddress(thirdParty);
      const tx = await contract.addThirdParty(addr);
      await tx.wait();
    });

  const addDeliveryHub = () =>
    withTx(async () => {
      const contract = await getContract();
      const addr = normalizeAddress(deliveryHub);
      const tx = await contract.addDeliveryHub(addr);
      await tx.wait();
    });

  const addCustomer = () =>
    withTx(async () => {
      const contract = await getContract();
      const addr = normalizeAddress(customer);
      const tx = await contract.addCustomer(addr);
      await tx.wait();
    });

  return (
    <div className="page">
      <h1 className="page-title">Assign Roles</h1>
      <p className="hint">
        Connected as: <strong>{currentAccount || "Not connected"}</strong>
      </p>

      <div className="card">
        <div className="role-row">
          <input
            className="input"
            placeholder="Enter Manufacturer Address"
            value={manufacturer}
            onChange={(e) => setManufacturer(e.target.value)}
          />
          <button className="secondary-btn" onClick={addManufacturer}>
            ADD MANUFACTURER
          </button>
        </div>

        <div className="role-row">
          <input
            className="input"
            placeholder="Enter Third Party Address"
            value={thirdParty}
            onChange={(e) => setThirdParty(e.target.value)}
          />
          <button className="secondary-btn" onClick={addThirdParty}>
            ADD THIRD PARTY
          </button>
        </div>

        <div className="role-row">
          <input
            className="input"
            placeholder="Enter Delivery Hub Address"
            value={deliveryHub}
            onChange={(e) => setDeliveryHub(e.target.value)}
          />
          <button className="secondary-btn" onClick={addDeliveryHub}>
            ADD DELIVERY HUB
          </button>
        </div>

        <div className="role-row">
          <input
            className="input"
            placeholder="Enter Customer Address"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
          />
          <button className="secondary-btn" onClick={addCustomer}>
            ADD CUSTOMER
          </button>
        </div>
      </div>

      <h2 className="section-title">Visit As</h2>
      <div className="visit-buttons">
        <button onClick={() => navigate("/manufacturer")} className="primary-btn">
          MANUFACTURER
        </button>
        <button onClick={() => navigate("/third-party")} className="primary-btn">
          THIRD PARTY
        </button>
        <button onClick={() => navigate("/delivery-hub")} className="primary-btn">
          DELIVERY HUB
        </button>
        <button onClick={() => navigate("/customer")} className="primary-btn">
          CUSTOMER
        </button>
      </div>

      {status && <p className="status-text">{status}</p>}
    </div>
  );
}
  