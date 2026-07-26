import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { useRouter } from 'next/router'
import styles from '../styles/Home.module.css'

export default function Home() {
  const { publicKey } = useWallet()
  const router = useRouter()

  const goToDashboard = () => {
    router.push('/dashboard')
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Welcome to Agent</h1>
        <p>A Solana-powered payment gated application with rewards system</p>
        <WalletMultiButton />
        {publicKey && (
          <div className={styles.connected}>
            <h2>Wallet Connected!</h2>
            <p>Your wallet address: {publicKey.toString()}</p>
            <button className={styles.button} onClick={goToDashboard}>
              Go to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
