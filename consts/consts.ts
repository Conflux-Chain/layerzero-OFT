import { EndpointId } from '@layerzerolabs/lz-definitions'
import { ExecutorOptionType } from '@layerzerolabs/lz-v2-utilities'
import { OAppEnforcedOption, OmniPointHardhat } from '@layerzerolabs/toolbox-hardhat'

//  -------------- TOKEN METADATA --------------
export const TOKEN_DECIMALS = 18
export const OFT_TOKEN_NAME = 'ConfluxOFT'
export const OFT_TOKEN_SYMBOL = '$CFX'

//  -------------- CONTRACTS --------------
export const CONTRACTS_TESTNET: OmniPointHardhat[] = [
    {
        eid: EndpointId.CONFLUX_V2_TESTNET,
        contractName: 'ConfluxNativeOFTAdapter',
    },
    {
        eid: EndpointId.SEPOLIA_V2_TESTNET,
        contractName: 'ConfluxOFT',
    },
]

export const CONTRACTS_MAINNET: OmniPointHardhat[] = [
    {
        eid: EndpointId.CONFLUX_V2_MAINNET,
        contractName: 'ConfluxNativeOFTAdapter',
    },
    {
        eid: EndpointId.ETHEREUM_V2_MAINNET,
        contractName: 'ConfluxOFT',
    },
    {
        eid: EndpointId.KLAYTN_V2_MAINNET,
        contractName: 'ConfluxOFT',
    },
    {
        eid: EndpointId.HYPERLIQUID_V2_MAINNET,
        contractName: 'ConfluxOFT',
    },
]
export const CONTRACTS = [...CONTRACTS_TESTNET, ...CONTRACTS_MAINNET]

//  -------------- OFT CONFIGURATION --------------
const CHAIN_SPECIFIC_ENFORCED_OPTIONS: Record<number, OAppEnforcedOption[]> = {}

const DEFAULT_ENFORCED_OPTIONS: OAppEnforcedOption[] = [
    { msgType: 1, optionType: ExecutorOptionType.LZ_RECEIVE, gas: 70_000, value: 0 },
    { msgType: 2, optionType: ExecutorOptionType.LZ_RECEIVE, gas: 97_000, value: 0 },
]

const CHAIN_SPECIFIC_REQUIRED_DVNS: Record<number, string[]> = {
    // MAINNET
    [EndpointId.CONFLUX_V2_MAINNET]: ['Conflux', 'Canary'],
    [EndpointId.ETHEREUM_V2_MAINNET]: ['Conflux', 'Canary'],
    [EndpointId.KLAYTN_V2_MAINNET]: ['Conflux', 'Canary'],
    [EndpointId.HYPERLIQUID_V2_MAINNET]: ['Conflux', 'Canary'],

    // Testnet
    [EndpointId.SEPOLIA_V2_TESTNET]: [],
    [EndpointId.CONFLUX_V2_TESTNET]: [],
}

const CHAIN_SPECIFIC_OPTIONAL_DVNS: Record<number, string[]> = {
    // MAINNET
    [EndpointId.CONFLUX_V2_MAINNET]: ['Horizen', 'Deutsche Telekom'],
    [EndpointId.ETHEREUM_V2_MAINNET]: ['Horizen', 'Deutsche Telekom'],
    [EndpointId.KLAYTN_V2_MAINNET]: ['Horizen', 'Deutsche Telekom'],
    [EndpointId.HYPERLIQUID_V2_MAINNET]: ['Horizen', 'Deutsche Telekom'],

    // Testnet
    [EndpointId.SEPOLIA_V2_TESTNET]: ['LayerZero Labs'],
    [EndpointId.CONFLUX_V2_TESTNET]: ['LayerZero Labs'],
}

const CHAIN_SPECIFIC_OPTIONAL_DVNS_THRESHOLD: Record<number, number> = {
    // MAINNET
    [EndpointId.CONFLUX_V2_MAINNET]: 1,
    [EndpointId.ETHEREUM_V2_MAINNET]: 1,
    [EndpointId.HYPERLIQUID_V2_MAINNET]: 1,
    [EndpointId.KLAYTN_V2_MAINNET]: 1,

    // TESTNET
    [EndpointId.SEPOLIA_V2_TESTNET]: 1,
    [EndpointId.CONFLUX_V2_TESTNET]: 1,
}

const CHAIN_SPECIFIC_CONFIRMATIONS: Record<number, number> = {
    // TESTNET
    [EndpointId.CONFLUX_V2_TESTNET]: 1,
    [EndpointId.SEPOLIA_V2_TESTNET]: 2,

    // MAINNET
    [EndpointId.CONFLUX_V2_MAINNET]: 500,
    [EndpointId.ETHEREUM_V2_MAINNET]: 15,
    [EndpointId.HYPERLIQUID_V2_MAINNET]: 1,
    [EndpointId.KLAYTN_V2_MAINNET]: 5,
}

// ------------------CONTRACT ROLES --------------
const OWNERS: Record<number, string> = {
    // MAINNET
    [EndpointId.CONFLUX_V2_MAINNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',
    [EndpointId.ETHEREUM_V2_MAINNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',
    [EndpointId.HYPERLIQUID_V2_MAINNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',
    [EndpointId.KLAYTN_V2_MAINNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',

    // TESTNET
    [EndpointId.CONFLUX_V2_TESTNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',
    [EndpointId.SEPOLIA_V2_TESTNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',
}

const DELEGATES: Record<number, string> = {
    // MAINNET
    [EndpointId.CONFLUX_V2_MAINNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',
    [EndpointId.ETHEREUM_V2_MAINNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',
    [EndpointId.HYPERLIQUID_V2_MAINNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',
    [EndpointId.KLAYTN_V2_MAINNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',

    // TESTNET
    [EndpointId.CONFLUX_V2_TESTNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',
    [EndpointId.SEPOLIA_V2_TESTNET]: '0x6646194A17071A07c707f661aF4014999270fb7F',
}

export const getContractConfig = (eid: number) => {
    const owner = OWNERS[eid]
    if (!owner) {
        throw new Error(`No owner found for EID ${eid}`)
    }
    const delegate = DELEGATES[eid]
    if (!delegate) {
        throw new Error(`No delegate found for EID ${eid}`)
    }
    return {
        owner,
        delegate,
    }
}

export const getEnforcedOptions = (toEid: number) => {
    return CHAIN_SPECIFIC_ENFORCED_OPTIONS[toEid] ?? DEFAULT_ENFORCED_OPTIONS
}

export const getDVNsConfig = (eid: number): [string[], [string[], number]] => {
    const requiredDVNs = CHAIN_SPECIFIC_REQUIRED_DVNS[eid]
    if (!requiredDVNs) {
        throw new Error(`No required DVNS found for EID ${eid}`)
    }
    const optionalDVNs = CHAIN_SPECIFIC_OPTIONAL_DVNS[eid]
    if (!optionalDVNs) {
        throw new Error(`No optional DVNS found for EID ${eid}`)
    }
    const optionalDVNSThreshold = CHAIN_SPECIFIC_OPTIONAL_DVNS_THRESHOLD[eid]
    if (!optionalDVNSThreshold) {
        throw new Error(`No optional DVNS threshold found for EID ${eid}`)
    }

    return [requiredDVNs, [optionalDVNs, optionalDVNSThreshold]]
}

export const getConfirmations = (eid: number) => {
    const confirmations = CHAIN_SPECIFIC_CONFIRMATIONS[eid]
    if (!confirmations) {
        throw new Error(`No confirmations found for EID ${eid}`)
    }
    return confirmations
}
