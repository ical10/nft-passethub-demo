const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('MyNFT', function() {
    let myNFT;
    let owner;
    let addr1;
    let addr2;

    beforeEach(async function() {
        // Get signers
        [owner, addr1, addr2] = await ethers.getSigners();

        // Deploy the MyNFT contract
        const MyNFT = await ethers.getContractFactory('MyNFT');
        myNFT = await MyNFT.deploy(owner.address);
        await myNFT.waitForDeployment();
    });

    describe('Deployment', function() {
        it('Should set the correct owner', async function() {
            expect(await myNFT.owner()).to.equal(owner.address);
        });

        it('Should have correct name and symbol', async function() {
            expect(await myNFT.name()).to.equal('MyNFT');
            expect(await myNFT.symbol()).to.equal('MNFT');
        });
    });

    describe('Minting', function() {
        it('Should allow owner to mint NFTs', async function() {
            await myNFT.safeMint(addr1.address);
            expect(await myNFT.ownerOf(0)).to.equal(addr1.address);
        });

        it('Should increment tokenId with each mint', async function() {
            await myNFT.safeMint(addr1.address);
            await myNFT.safeMint(addr2.address);

            expect(await myNFT.ownerOf(0)).to.equal(addr1.address);
            expect(await myNFT.ownerOf(1)).to.equal(addr2.address);
        });

        it('Should not allow non-owner to mint', async function() {
            await expect(myNFT.connect(addr1).safeMint(addr1.address))
                .to.be.revertedWithCustomError(myNFT, 'OwnableUnauthorizedAccount');
        });

        it('Should return correct balance after minting', async function() {
            await myNFT.safeMint(addr1.address);
            await myNFT.safeMint(addr1.address);

            expect(await myNFT.balanceOf(addr1.address)).to.equal(2);
        });
    });

    describe('Transfer', function() {
        beforeEach(async function() {
            await myNFT.safeMint(addr1.address);
        });

        it('Should allow owner to transfer NFT', async function() {
            await myNFT.connect(addr1).transferFrom(addr1.address, addr2.address, 0);
            expect(await myNFT.ownerOf(0)).to.equal(addr2.address);
        });

        it('Should update balances after transfer', async function() {
            await myNFT.connect(addr1).transferFrom(addr1.address, addr2.address, 0);

            expect(await myNFT.balanceOf(addr1.address)).to.equal(0);
            expect(await myNFT.balanceOf(addr2.address)).to.equal(1);
        });
    });
});
