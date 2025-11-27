### Deploy NFT Contract to PassetHub (Polkadot Hub Testnet)

- Install all required dependencies: `npm install`
- Create an account on Metamask 
- Export your private key (see this [guide](https://support.metamask.io/configure/accounts/how-to-export-an-accounts-private-key/)) to Hardhat environment (**use only throw-away private keys**): `npx hardhat vars set PRIVATE_KEY "INSERT_PRIVATE_KEY"`
- Compile `MyCoolNFT` smart contract: `npx hardhat compile`
- Get some PAS tokens for gas fees if you haven't, check [faucet](https://faucet.polkadot.io/?parachain=1111)
- Deploy to the Polkadot Hub TestNet using Ignition: `npx hardhat ignition deploy ./ignition/modules/StorageModule.js --network passetHub`


### Deployed Contract Example

https://blockscout-passet-hub.parity-testnet.parity.io/address/0x483EF35d05Dbb219273FfBE65C636BB89A1F4a12

### Interact with the Contract

After deploying your contract, you can interact with it using the provided script:

1. **Update the contract address** in `scripts/interact.js` with your deployed contract address
2. **Run the interaction script**:
   ```bash
   npx hardhat run scripts/interact.js --network passetHub
   ```

The script will:
- Display contract details (name, symbol, owner)
- Show your NFT balance
- Mint a new NFT (if you're the contract owner)

### Run Tests

To run the test suite:

```bash
npm test
```

This will run all tests in the `test/` directory and display gas usage statistics for contract functions.

### References

- (Polkadot Official Docs)[https://docs.polkadot.com/tutorials/smart-contracts/launch-your-first-project/test-and-deploy-with-hardhat/]
