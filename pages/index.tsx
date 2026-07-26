import Head from 'next/head'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import styles from '@/styles/Home.module.css'

export default function Home() {
  const { publicKey } = useWallet()

  return (
    <>
      <Head>
        <title>Agent - Solana Payment Gated App</title>
        <meta name="description" content="Connect your Solana wallet and access exclusive features" />
      </Head>
      <main className={styles.container}>
        <div className={styles.card}>
          <h1>Welcome to Agent</h1>
          <p>Connect your Solana wallet to get started</p>
          <WalletMultiButton />

          {publicKey && (
            <div className={styles.connected}>
              <h2>Wallet Connected!</h2>
              <p>Your address: {publicKey.toBase58().substring(0, 8)}...{publicKey.toBase58().substring(publicKey.toBase58().length - 8)}</p>
              <a href="/dashboard" className={styles.button}>
                Go to Dashboard
              </a>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
