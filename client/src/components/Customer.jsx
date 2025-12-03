import React from "react";

export default function Customer({ currentAccount }) {
  return (
    <div className="page">
      <h1 className="page-title">Customer Dashboard</h1>
      <p className="hint">
        Logged in as: <strong>{currentAccount || "Not connected"}</strong>
      </p>
      <p>
        Customers can use the <strong>Explorer</strong> tab to track product
        details and verify authenticity on the blockchain.
      </p>
    </div>
  );
}
