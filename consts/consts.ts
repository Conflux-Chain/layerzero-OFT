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

// no required DVNs
const REQUIRED_DVNS: string[] = []

const CHAIN_SPECIFIC_OPTIONAL_DVNS: Record<number, string[]> = {
    [EndpointId.SEPOLIA_V2_TESTNET]: ['LayerZero Labs'],
    [EndpointId.CONFLUX_V2_TESTNET]: ['LayerZero Labs'],
}
const DEFAULT_OPTIONAL_DVNS: string[] = ['Canary', 'Horizen', 'Deutsche Telekom']

const CHAIN_SPECIFIC_OPTIONAL_DVNS_THRESHOLD: Record<number, number> = {
    [EndpointId.SEPOLIA_V2_TESTNET]: 1,
    [EndpointId.CONFLUX_V2_TESTNET]: 1,
}
const OPTIONAL_DVNS_THRESHOLD = 2

const CHAIN_SPECIFIC_CONFIRMATIONS: Record<number, number> = {
    // TESTNET
    [EndpointId.CONFLUX_V2_TESTNET]: 1,
    [EndpointId.SEPOLIA_V2_TESTNET]: 2,

    // MAINNET
    [EndpointId.CONFLUX_V2_MAINNET]: 55,
    [EndpointId.ETHEREUM_V2_MAINNET]: 15,
    [EndpointId.HYPERLIQUID_V2_MAINNET]: 1,
    [EndpointId.KLAYTN_V2_MAINNET]: 5, // default 5
}
const DEFAULT_CONFIRMATIONS = 5

// ------------------CONTRACT ROLES --------------
const OWNERS: Record<number, string> = {
    [EndpointId.CONFLUX_V2_TESTNET]: '0x5e6e4f234c7Ad525700fcF5B7862589950589ed5',
    [EndpointId.SEPOLIA_V2_TESTNET]: '0x5e6e4f234c7Ad525700fcF5B7862589950589ed5',
}
const DEFAULT_OWNER = '0x6646194A17071A07c707f661aF4014999270fb7F'

const DELEGATES: Record<number, string> = {
    [EndpointId.CONFLUX_V2_TESTNET]: '0x5e6e4f234c7Ad525700fcF5B7862589950589ed5',
    [EndpointId.SEPOLIA_V2_TESTNET]: '0x5e6e4f234c7Ad525700fcF5B7862589950589ed5',
}
const DEFAULT_DELEGATE = '0x6646194A17071A07c707f661aF4014999270fb7F'

export const getContractConfig = (eid: number) => {
    return {
        owner: OWNERS[eid] ?? DEFAULT_OWNER,
        delegate: DELEGATES[eid] ?? DEFAULT_DELEGATE,
    }
}

export const getEnforcedOptions = (toEid: number) => {
    return CHAIN_SPECIFIC_ENFORCED_OPTIONS[toEid] ?? DEFAULT_ENFORCED_OPTIONS
}

export const getDVNsConfig = (eid: number): [string[], [string[], number]] => {
    const optionalDVNs = CHAIN_SPECIFIC_OPTIONAL_DVNS[eid] ?? DEFAULT_OPTIONAL_DVNS
    const optionalDVNSThreshold = CHAIN_SPECIFIC_OPTIONAL_DVNS_THRESHOLD[eid] ?? OPTIONAL_DVNS_THRESHOLD

    return [REQUIRED_DVNS, [optionalDVNs, optionalDVNSThreshold]]
}

export const getConfirmations = (eid: number) => {
    return CHAIN_SPECIFIC_CONFIRMATIONS[eid] ?? DEFAULT_CONFIRMATIONS
}
