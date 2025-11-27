const hre = require('hardhat');

async function main() {
    // Replace with your deployed contract address
    const contractAddress = '0x483EF35d05Dbb219273FfBE65C636BB89A1F4a12';

    // Get the contract instance and signer
    const MyNFT = await hre.ethers.getContractFactory('MyNFT');
    const nft = await MyNFT.attach(contractAddress);
    const [signer] = await hre.ethers.getSigners();

    console.log('Interacting with MyNFT contract at:', contractAddress);
    console.log('Signer address:', signer.address);
    console.log('---');

    // Get contract details
    const name = await nft.name();
    const symbol = await nft.symbol();
    const owner = await nft.owner();
    console.log(`Contract: ${name} (${symbol})`);
    console.log(`Owner: ${owner}`);
    console.log('---');

    // Check balance
    const balance = await nft.balanceOf(signer.address);
    console.log(`Your balance: ${balance.toString()} NFT(s)`);

    // Mint a new NFT (only if you're the owner)
    if (signer.address.toLowerCase() === owner.toLowerCase()) {
        console.log('\nMinting a new NFT...');
        const mintTx = await nft.safeMint(signer.address);
        const mintReceipt = await mintTx.wait();
        console.log('NFT minted! Transaction hash:', mintReceipt.hash);

        // Check new balance
        const newBalance = await nft.balanceOf(signer.address);
        console.log(`Your new balance: ${newBalance.toString()} NFT(s)`);
    } else {
        console.log('You are not the contract owner, cannot mint NFTs');
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
