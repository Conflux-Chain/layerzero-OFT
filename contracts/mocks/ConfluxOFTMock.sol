// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import { ConfluxOFT } from "../ConfluxOFT.sol";

// @dev WARNING: This is for testing purposes only
contract ConfluxOFTMock is ConfluxOFT {
    constructor(
        string memory _name,
        string memory _symbol,
        address _lzEndpoint,
        address _delegate
    ) ConfluxOFT(_name, _symbol, _lzEndpoint, _delegate) {}

    function mint(address _to, uint256 _amount) public {
        _mint(_to, _amount);
    }
}
