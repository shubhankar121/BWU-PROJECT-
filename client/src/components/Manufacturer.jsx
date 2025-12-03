import React, { useState } from "react";
import { getContract } from "../ethereum/contract";

export default function Manufacturer({ currentAccount }) {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [shipUid, setShipUid] = useState("");
  const [shipTo, setShipTo] = useState("");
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

  const addProduct = (e) => {
    e.preventDefault();
    withTx(async () => {
      const contract = await getContract();
      const tx = await contract.addProduct(
        name,
        Number(code),
        Number(price),
        category
      );
      await tx.wait();
    });
  };

  const shipProduct = (e) => {
    e.preventDefault();
    withTx(async () => {
      const contract = await getContract();
      const tx = await contract.transferToThirdParty(
        Number(shipUid),
        shipTo
      );
      await tx.wait();
    });
  };

  return (
    <div className="page">
      <h1 className="page-title">Manufacturer Dashboard</h1>
      <p className="hint">
        Logged in as: <strong>{currentAccount || "Not connected"}</strong>
      </p>

      <div className="card">
        <h2 className="section-title">Add Product</h2>
        <form onSubmit={addProduct} className="form-grid">
          <input
            className="input"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Product Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Product Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Product Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
          <button className="primary-btn" type="submit">
            SUBMIT
          </button>
        </form>
      </div>

      <div className="card">
        <h2 className="section-title">Ship Product to Third Party</h2>
        <form onSubmit={shipProduct} className="form-grid">
          <input
            className="input"
            placeholder="Product UID"
            value={shipUid}
            onChange={(e) => setShipUid(e.target.value)}
            required
          />
          <input
            className="input"
            placeholder="Third Party Address"
            value={shipTo}
            onChange={(e) => setShipTo(e.target.value)}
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
