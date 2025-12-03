import React, { useState } from "react";
import { getContract } from "../ethereum/contract";

export default function Explorer() {
  const [uid, setUid] = useState("");
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("");

  const search = async () => {
    try {
      setStatus("Loading...");
      const contract = await getContract();
      const result = await contract.getProduct(Number(uid));
      // result is a tuple
      const mapped = {
        uid: result[0].toString(),
        name: result[1],
        code: result[2].toString(),
        price: result[3].toString(),
        category: result[4],
        manufacturer: result[5],
        currentOwner: result[6],
        state: Number(result[7])
      };
      setProduct(mapped);
      setStatus("");
    } catch (err) {
      console.error(err);
      setStatus(err.message || "Error occurred");
      setProduct(null);
    }
  };

  const stateLabel = (state) => {
    switch (state) {
      case 0:
        return "Manufactured";
      case 1:
        return "At Third Party";
      case 2:
        return "At Delivery Hub";
      case 3:
        return "Delivered to Customer";
      default:
        return "Unknown";
    }
  };

  return (
    <div className="page">
      <h1 className="page-title">Explorer</h1>
      <div className="card">
        <div className="explorer-search">
          <input
            className="input"
            placeholder="Enter Product UID"
            value={uid}
            onChange={(e) => setUid(e.target.value)}
          />
          <button className="primary-btn" onClick={search}>
            SEARCH
          </button>
        </div>
        {status && <p className="status-text">{status}</p>}

        {product && (
          <div className="product-card">
            <h3>Universal ID: {product.uid}</h3>
            <p>
              <strong>Name:</strong> {product.name}
            </p>
            <p>
              <strong>Code:</strong> {product.code}
            </p>
            <p>
              <strong>Price:</strong> {product.price}
            </p>
            <p>
              <strong>Category:</strong> {product.category}
            </p>
            <p>
              <strong>Manufacturer:</strong> {product.manufacturer}
            </p>
            <p>
              <strong>Current Owner:</strong> {product.currentOwner}
            </p>
            <p>
              <strong>Status:</strong> {stateLabel(product.state)}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
