import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import Home from "./components/Home";
import Manufacturer from "./components/Manufacturer";
import ThirdParty from "./components/ThirdParty";
import DeliveryHub from "./components/DeliveryHub";
import Customer from "./components/Customer";
import Explorer from "./components/Explorer";
import ConnectWallet from "./components/ConnectWallet";

export default function App() {
  const [currentAccount, setCurrentAccount] = useState("");

  return (
    <Router>
      <div className="app-shell">
        <aside className="sidebar">
          <div className="logo">
            <span className="logo-icon">◆</span>
            <span className="logo-text">Secure<span className="logo-bold">Chain</span></span>
          </div>

          <nav className="nav">
            <NavLink to="/" className="nav-item">
              Home
            </NavLink>
            <NavLink to="/explorer" className="nav-item">
              Explorer
            </NavLink>
          </nav>

          <div className="sidebar-footer">
            <ConnectWallet
              currentAccount={currentAccount}
              setCurrentAccount={setCurrentAccount}
            />
          </div>
        </aside>

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={<Home currentAccount={currentAccount} />}
            />
            <Route
              path="/manufacturer"
              element={<Manufacturer currentAccount={currentAccount} />}
            />
            <Route
              path="/third-party"
              element={<ThirdParty currentAccount={currentAccount} />}
            />
            <Route
              path="/delivery-hub"
              element={<DeliveryHub currentAccount={currentAccount} />}
            />
            <Route
              path="/customer"
              element={<Customer currentAccount={currentAccount} />}
            />
            <Route path="/explorer" element={<Explorer />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
