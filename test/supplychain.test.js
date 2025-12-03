const SupplyChain = artifacts.require("SupplyChain");

contract("SupplyChain", accounts => {
  it("deploys successfully", async () => {
    const instance = await SupplyChain.deployed();
    assert(instance.address !== "");
  });
});
