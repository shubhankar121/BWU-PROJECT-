# Supply Chain Management using Blockchain (Truffle + React + MetaMask)

This project is a ready-made template for a **Supply Chain DApp** similar to the
"Secure Chain" UI (purple sidebar, roles, explorer).

## 1. Requirements

- Node.js + npm
- Ganache (GUI or CLI)
- MetaMask (browser extension)
- Truffle (`npm install -g truffle`)

## 2. How to run

### Step 1 – Install dependencies

In the project root:

```bash
npm install
```

Then install client dependencies:

```bash
cd client
npm install
```

### Step 2 – Start Ganache

Start Ganache on:

- Host: `127.0.0.1`
- Port: `7545`

### Step 3 – Compile & migrate contracts

Back in the project root:

```bash
truffle compile
truffle migrate --reset
```

This creates `build/contracts/SupplyChain.json` containing the ABI and deployed
address.

### Step 4 – Copy ABI to React client

Copy the compiled artifact into the React app:

```bash
cp build/contracts/SupplyChain.json client/src/contracts/SupplyChain.json
```

(Overwrite the placeholder file.)

### Step 5 – Start the React UI

```bash
cd client
npm start
```

Open http://localhost:3000 in your browser.

### Step 6 – Connect MetaMask

1. Add a **Custom RPC** in MetaMask that points to Ganache
   (e.g., `HTTP://127.0.0.1:7545`).
2. Import one of the Ganache accounts into MetaMask using the private key.
3. Click **Connect Wallet** in the UI.

### 3. Roles & Flow

1. As the **contract owner** (first Ganache account):
   - Go to **Home**.
   - Use **Add Manufacturer / Third Party / Delivery Hub / Customer** to assign
     roles (addresses from Ganache).

2. Click **Visit As** buttons to open dashboards:
   - Manufacturer: add products and ship to third party
   - Third Party: ship to delivery hub
   - Delivery Hub: ship to customer

3. Use **Explorer** to search product by **UID** and see details and status.

The Solidity contract is in `contracts/SupplyChain.sol` and the React UI is
under `client/src`.
