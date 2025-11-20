import assert from 'assert'

import { type DeployFunction } from 'hardhat-deploy/types'

import { getEidForNetworkName } from '@layerzerolabs/devtools-evm-hardhat'

import { CONTRACTS, TOKEN_DECIMALS } from '../consts/consts'

const contractName = 'ConfluxNativeOFTAdapter'

const deploy: DeployFunction = async (hre) => {
    const { getNamedAccounts, deployments } = hre

    const { deploy } = deployments
    const { deployer } = await getNamedAccounts()
    assert(deployer, 'Missing named deployer account')

    console.log(`Network: ${hre.network.name}`)
    console.log(`Deployer: ${deployer}`)

    const endpointV2Deployment = await hre.deployments.get('EndpointV2')

    const { address } = await deploy(contractName, {
        from: deployer,
        // ctor(_localDecimals, _lzEndpoint, _delegate)
        args: [TOKEN_DECIMALS, endpointV2Deployment.address, deployer],
        log: true,
        skipIfAlreadyDeployed: false,
    })

    console.log(`Deployed contract: ${contractName}, network: ${hre.network.name}, address: ${address}`)
}

deploy.skip = async (hre) => {
    const eid = getEidForNetworkName(hre.network.name)
    const contract = CONTRACTS.find((c) => c.eid === eid)

    // skip if the contract should not be deployed on this network
    return contract?.contractName !== contractName
}

deploy.tags = [contractName]

export default deploy
