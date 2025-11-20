import { generateConnectionsConfig } from '@layerzerolabs/metadata-tools'

import { CONTRACTS_TESTNET, getContractConfig } from './consts/consts'
import { generatePairs } from './utils/utils'

export default async function () {
    const connections = await generateConnectionsConfig(generatePairs(CONTRACTS_TESTNET))

    return {
        contracts: CONTRACTS_TESTNET.map((contract) => ({
            contract,
            config: getContractConfig(contract.eid),
        })),
        connections: connections,
    }
}
