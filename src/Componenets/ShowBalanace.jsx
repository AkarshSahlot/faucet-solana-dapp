import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useEffect, useState } from "react";

export function ShowBalance() {
  const {connection} = useConnection();
  const wallet = useWallet();
  const [balance, setBalance] = useState(0);
  
  useEffect(() => {
    async function getBalance() {
      if (wallet.publicKey) {
        const balance = await connection.getBalance(wallet.publicKey);
        setBalance(balance);
      }
    }
    getBalance();
  }, [wallet.publicKey, connection]);
  
  return (
    <div>
      Balance: <span>{balance}</span>
    </div>
  );
}