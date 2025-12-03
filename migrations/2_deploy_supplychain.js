const SupplyChain = artifacts.require("SupplyChain");

module.exports = function (deployer, network, accounts) {
  // Choose which Ganache account becomes owner:
  const owner = accounts[0];   // OR accounts[1], accounts[2], etc.

  deployer.deploy(SupplyChain, { from: owner });
};
