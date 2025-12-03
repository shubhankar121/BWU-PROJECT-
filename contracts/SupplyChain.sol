// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SupplyChain
 * @dev Basic supply-chain example with roles and simple product tracking.
 *      States: 0 = Manufactured, 1 = AtThirdParty, 2 = AtDeliveryHub, 3 = DeliveredToCustomer.
 */
contract SupplyChain {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Only contract owner can call this function");
        _;
    }

    struct Roles {
        bool isManufacturer;
        bool isThirdParty;
        bool isDeliveryHub;
        bool isCustomer;
    }

    mapping(address => Roles) public roles;

    struct Product {
        uint256 uid;
        string name;
        uint256 code;
        uint256 price;
        string category;
        address manufacturer;
        address currentOwner;
        uint8 state; // 0=Manufactured,1=AtThirdParty,2=AtDeliveryHub,3=Delivered
    }

    uint256 public nextUid = 1;
    mapping(uint256 => Product) public products;

    event ManufacturerAdded(address indexed account);
    event ThirdPartyAdded(address indexed account);
    event DeliveryHubAdded(address indexed account);
    event CustomerAdded(address indexed account);

    event ProductAdded(uint256 indexed uid, string name, address indexed manufacturer);
    event ProductTransferred(uint256 indexed uid, address indexed from, address indexed to, uint8 state);

    // ----- ROLE MANAGEMENT -----

    function addManufacturer(address _addr) external onlyOwner {
        roles[_addr].isManufacturer = true;
        emit ManufacturerAdded(_addr);
    }

    function addThirdParty(address _addr) external onlyOwner {
        roles[_addr].isThirdParty = true;
        emit ThirdPartyAdded(_addr);
    }

    function addDeliveryHub(address _addr) external onlyOwner {
        roles[_addr].isDeliveryHub = true;
        emit DeliveryHubAdded(_addr);
    }

    function addCustomer(address _addr) external onlyOwner {
        roles[_addr].isCustomer = true;
        emit CustomerAdded(_addr);
    }

    // ----- PRODUCT MANAGEMENT -----

    modifier onlyManufacturer() {
        require(roles[msg.sender].isManufacturer, "Caller is not a manufacturer");
        _;
    }

    function addProduct(
        string memory _name,
        uint256 _code,
        uint256 _price,
        string memory _category
    ) external onlyManufacturer returns (uint256) {
        uint256 uid = nextUid++;
        products[uid] = Product({
            uid: uid,
            name: _name,
            code: _code,
            price: _price,
            category: _category,
            manufacturer: msg.sender,
            currentOwner: msg.sender,
            state: 0
        });
        emit ProductAdded(uid, _name, msg.sender);
        return uid;
    }

    function transferToThirdParty(uint256 _uid, address _thirdParty) external {
        require(roles[_thirdParty].isThirdParty, "Receiver is not a third party");
        Product storage p = products[_uid];
        require(msg.sender == p.currentOwner, "Caller is not current owner");
        address from = p.currentOwner;
        p.currentOwner = _thirdParty;
        p.state = 1;
        emit ProductTransferred(_uid, from, _thirdParty, p.state);
    }

    function transferToDeliveryHub(uint256 _uid, address _deliveryHub) external {
        require(roles[_deliveryHub].isDeliveryHub, "Receiver is not a delivery hub");
        Product storage p = products[_uid];
        require(msg.sender == p.currentOwner, "Caller is not current owner");
        address from = p.currentOwner;
        p.currentOwner = _deliveryHub;
        p.state = 2;
        emit ProductTransferred(_uid, from, _deliveryHub, p.state);
    }

    function transferToCustomer(uint256 _uid, address _customer) external {
        require(roles[_customer].isCustomer, "Receiver is not a customer");
        Product storage p = products[_uid];
        require(msg.sender == p.currentOwner, "Caller is not current owner");
        address from = p.currentOwner;
        p.currentOwner = _customer;
        p.state = 3;
        emit ProductTransferred(_uid, from, _customer, p.state);
    }

    function getProduct(uint256 _uid)
        external
        view
        returns (
            uint256 uid,
            string memory name,
            uint256 code,
            uint256 price,
            string memory category,
            address manufacturer,
            address currentOwner,
            uint8 state
        )
    {
        Product storage p = products[_uid];
        return (p.uid, p.name, p.code, p.price, p.category, p.manufacturer, p.currentOwner, p.state);
    }
}
