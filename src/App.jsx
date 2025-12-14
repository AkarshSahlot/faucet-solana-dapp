import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { RequestAirdrop } from './Componenets/RequestAirdrop.jsx';
// wallet adapter imports
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import {
    WalletModalProvider,
    WalletDisconnectButton,
    WalletMultiButton
} from '@solana/wallet-adapter-react-ui';
import '@solana/wallet-adapter-react-ui/styles.css';
import { ShowBalance } from './Componenets/ShowBalanace.jsx';

function App() {
  return (
    <ConnectionProvider endpoint={'https://solana-devnet.g.alchemy.com/v2/IXXM8p3saB2VrOvhElYHJ'}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <>
          <WalletMultiButton></WalletMultiButton>
          <WalletDisconnectButton></WalletDisconnectButton>
          <ShowBalance/>
          </>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
    
  )
}

export default App
