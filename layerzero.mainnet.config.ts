import { generateConnectionsConfig } from '@layerzerolabs/metadata-tools'

import { CONTRACTS_MAINNET, getContractConfig } from './consts/consts'
import { generatePairs } from './utils/utils'

export default async function () {
    const connections = await generateConnectionsConfig(generatePairs(CONTRACTS_MAINNET))

    return {
        contracts: CONTRACTS_MAINNET.map((contract) => ({
            contract,
            config: getContractConfig(contract.eid),
        })),
        connections: connections,
    }
}
