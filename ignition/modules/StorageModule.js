const { buildModule } = require('@nomicfoundation/hardhat-ignition/modules');

module.exports = buildModule('StorageModule', (m) => {
	const initialOwner = m.getAccount(0);
	const storage = m.contract('MyNFT', [initialOwner]);

	return { storage };
});
