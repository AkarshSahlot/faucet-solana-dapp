import React from 'react';
import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { LAMPORTS_PER_SOL } from '@solana/web3.js';

export function RequestAirdrop() {
  const wallet = useWallet();
  const {connection} = useConnection();
  
  async function requestAirdrop() {
    const publickey = wallet.publicKey;
    const amount = document.getElementById("amount").value;
    
    if (!publickey) {
      alert("Please connect your wallet first!");
      return;
    }
    
    try {
      await connection.requestAirdrop(publickey, amount * LAMPORTS_PER_SOL);
      alert("Airdrop successful!");
    } catch (error) {
      alert("Airdrop failed. You may have hit the rate limit.");
    }
  }
  
  return (
    <div>
      <input id="amount" type="text" placeholder='Amount...' />
      <button onClick={requestAirdrop}>Request Airdrop</button>
    </div>
  );
}