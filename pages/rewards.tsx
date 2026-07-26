import Head from 'next/head'
import { useWallet } from '@solana/wallet-adapter-react'
import { useState, useEffect } from 'react'
import styles from '@/styles/Rewards.module.css'

interface Reward {
  id: string
  amount: number
  description: string
  earnedAt: string
  status: 'earned' | 'claimed' | 'pending'
}

export default function Rewards() {
  const { publicKey } = useWallet()
  const [rewards, setRewards] = useState<Reward[]>([])
  const [totalRewards, setTotalRewards] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!publicKey) return
    setLoading(false)
  }, [publicKey])

  const claimRewards = async () => {
    if (!publicKey) return
  }

  return (
    <>
      <Head>
        <title>Rewards - Agent</title>
        <meta name="description" content="View and manage your rewards" />
      </Head>
      <main className={styles.container}>
        <div className={styles.header}>
          <h1>Your Rewards</h1>
          <div className={styles.summary}>
            <div className={styles.totalRewards}>
              <h2>{totalRewards}</h2>
              <p>Total Rewards Earned</p>
            </div>
            <button onClick={claimRewards} className={styles.claimButton}>
              Claim Rewards
            </button>
          </div>
        </div>

        {loading ? (
          <p>Loading rewards...</p>
        ) : rewards.length === 0 ? (
          <p>No rewards earned yet. Start using the app to earn rewards!</p>
        ) : (
          <div className={styles.rewardsList}>
            {rewards.map((reward) => (
              <div key={reward.id} className={styles.rewardCard}>
                <h3>{reward.description}</h3>
                <p className={styles.amount}>+{reward.amount} points</p>
                <p className={styles.date}>{new Date(reward.earnedAt).toLocaleDateString()}</p>
                <span className={`${styles.status} ${styles[reward.status]}`}>
                  {reward.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </main>
    </>
  )
}
