module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 7546,         // <-- MUST MATCH Ganache RPC Server
      network_id: "1337", // <-- MUST MATCH Ganache Network ID
    }
  },

  compilers: {
    solc: {
      version: "0.8.20",
    }
  }
};
