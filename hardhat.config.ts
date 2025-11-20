// Get the environment configuration from .env file
//
// To make use of automatic environment setup:
// - Duplicate .env.example file and name it .env
// - Fill in the environment variables
import 'dotenv/config'

import 'hardhat-deploy'
import 'hardhat-contract-sizer'
import '@nomiclabs/hardhat-ethers'
import '@layerzerolabs/toolbox-hardhat'
import { HardhatUserConfig, HttpNetworkAccountsUserConfig } from 'hardhat/types'

import { EndpointId } from '@layerzerolabs/lz-definitions'
import './tasks/sendOFT'

const accounts: HttpNetworkAccountsUserConfig | undefined = process.env.PRIVATE_KEY
    ? [process.env.PRIVATE_KEY]
    : undefined

if (accounts == null) {
    console.warn(
        'Could not find PRIVATE_KEY environment variables. It will not be possible to execute transactions in your example.'
    )
}

const config: HardhatUserConfig = {
    paths: {
        cache: 'cache/hardhat',
    },
    solidity: {
        compilers: [
            {
                version: '0.8.22',
                settings: {
                    optimizer: {
                        enabled: true,
                        runs: 200,
                    },
                },
            },
        ],
    },
    networks: {
        /** MAINNET */
        'conflux-mainnet': {
            eid: EndpointId.CONFLUX_V2_MAINNET,
            url: process.env.RPC_URL_CONFLUX_MAINNET || 'https://conflux-espace.blockpi.network/v1/rpc/public',
            accounts,
        },
        'ethereum-mainnet': {
            eid: EndpointId.ETHEREUM_V2_MAINNET,
            url: process.env.RPC_URL_ETHEREUM_MAINNET || 'https://eth.llamarpc.com',
            accounts,
        },
        'klaytn-mainnet': {
            eid: EndpointId.KLAYTN_V2_MAINNET,
            url: process.env.RPC_URL_KLAYTN_MAINNET || 'https://rpc.ankr.com/klaytn',
            accounts,
        },
        'hyperliquid-mainnet': {
            eid: EndpointId.HYPERLIQUID_V2_MAINNET,
            url: process.env.RPC_URL_HYPERLIQUID_MAINNET || 'https://rpc.hypurrscan.io',
            accounts,
        },
        /** TESTNET */
        'conflux-testnet': {
            eid: EndpointId.CONFLUX_V2_TESTNET,
            url: process.env.RPC_URL_CONFLUX_TESTNET || 'https://evmtestnet.confluxrpc.com',
            accounts,
        },
        'sepolia-testnet': {
            eid: EndpointId.SEPOLIA_V2_TESTNET,
            url: process.env.RPC_URL_SEPOLIA_TESTNET || 'https://ethereum-sepolia.rpc.subquery.network/public',
            accounts,
        },
        hardhat: {
            // Need this for testing because TestHelperOz5.sol is exceeding the compiled contract size limit
            allowUnlimitedContractSize: true,
        },
    },
    namedAccounts: {
        deployer: {
            default: 0, // wallet address of index[0], of the mnemonic in .env
        },
    },
}

export default config
