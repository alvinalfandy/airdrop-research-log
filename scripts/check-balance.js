const { ethers } = require("ethers");

// Simple script to check ETH balance across multiple wallets
// Run with: node check-balance.js

const RPC_URL = "https://cloudflare-eth.com"; // Public RPC
const provider = new ethers.JsonRpcProvider(RPC_URL);

const WALLETS = [
    "0x0000000000000000000000000000000000000000", // Placeholder
    // Add your addresses here
];

async function checkBalances() {
    console.log("--- Checking Balances ---");
    for (const address of WALLETS) {
        try {
            const balance = await provider.getBalance(address);
            console.log(`${address}: ${ethers.formatEther(balance)} ETH`);
        } catch (error) {
            console.error(`Failed to fetch balance for ${address}:`, error.message);
        }
    }
}

checkBalances();
