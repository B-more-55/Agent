import { useWallet } from '@solana/wallet-adapter-react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import styles from '../styles/Dashboard.module.css'
import { useWalletBalance } from '../lib/hooks/useWalletBalance'
import { useRewards } from '../lib/context/RewardsContext'

export default function Dashboard() {
  const { publicKey } = useWallet()
  const router = useRouter()
  const { balance } = useWalletBalance()
  const { totalRewards } = useRewards()

  if (!publicKey) {
    router.push('/')
    return null
  }

  const features = [
    {
      title: 'Random Generator',
      description: 'Generate random numbers between 0 and 1000',
      link: '/generator',
    },
    {
      title: 'Rewards',
      description: 'View and claim your earned rewards',
      link: '/rewards',
    },
    {
      title: 'Account',
      description: `Balance: ${balance.toFixed(4)} SOL`,
      link: '/account',
    },
  ]

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Dashboard</h1>
        <p>Wallet: {publicKey.toString()}</p>
      </div>

      <div className={styles.grid}>
        {features.map((feature, index) => (
          <Link href={feature.link} key={index}>
            <div className={styles.card}>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
              <button className={styles.button}>Explore</button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
