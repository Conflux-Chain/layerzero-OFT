import { OAppEnforcedOption, OmniPointHardhat } from '@layerzerolabs/toolbox-hardhat'

import { getConfirmations, getDVNsConfig, getEnforcedOptions } from '../consts/consts'

type Pair = [
    OmniPointHardhat, // aContract
    OmniPointHardhat, // bContract
    [string[], [string[], number]], // [requiredDVNs, [optionalDVNs, optionalThreshold]]
    [number, number | undefined], // [a2bConfirmations, b2aConfirmations]
    [OAppEnforcedOption[], OAppEnforcedOption[]], // [a2bEnforcedOptions, b2aEnforcedOptions]
    // custom executor currently not used
]

// Generate pairs pathways
export const generatePairs = (contracts: OmniPointHardhat[]): Pair[] => {
    const pairs: Pair[] = []
    // Generate all possible pairs
    for (let i = 0; i < contracts.length; i++) {
        for (let j = i + 1; j < contracts.length; j++) {
            const aContract = contracts[i]
            const bContract = contracts[j]
            pairs.push([
                aContract,
                bContract,
                getDVNsConfig(aContract.eid),
                [getConfirmations(aContract.eid), getConfirmations(bContract.eid)],
                [getEnforcedOptions(bContract.eid), getEnforcedOptions(aContract.eid)],
            ])
        }
    }

    return pairs
}
