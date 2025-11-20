// SPDX-License-Identifier: MIT
pragma solidity ^0.8.22;

import { ConfluxNativeOFTAdapter } from "../ConfluxNativeOFTAdapter.sol";

// @dev WARNING: This is for testing purposes only
contract ConfluxNativeOFTAdapterMock is ConfluxNativeOFTAdapter {
    constructor(
        uint8 _localDecimals,
        address _lzEndpoint,
        address _delegate
    ) ConfluxNativeOFTAdapter(_localDecimals, _lzEndpoint, _delegate) {}

    function removeDust(uint256 _amountLD) public view returns (uint256 amountLD) {
        return _removeDust(_amountLD);
    }
}
