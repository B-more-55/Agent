import { useWallet } from '@solana/wallet-adapter-react'
import { useRouter } from 'next/router'
import { useRewards } from '../lib/context/RewardsContext'
import styles from '../styles/Rewards.module.css'

export default function Rewards() {
  const { publicKey } = useWallet()
  const router = useRouter()
  const { rewards, totalRewards, claimRewards, loading } = useRewards()

  if (!publicKey) {
    router.push('/')
    return null
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Your Rewards</h1>
        <div className={styles.summary}>
          <div className={styles.totalRewards}>
            <h2>{totalRewards.toFixed(2)}</h2>
            <p>Total Rewards (SOL)</p>
          </div>
          <button
            className={styles.claimButton}
            onClick={claimRewards}
            disabled={loading || totalRewards === 0}
          >
            {loading ? 'Processing...' : 'Claim Rewards'}
          </button>
        </div>
      </div>

      <div className={styles.rewardsList}>
        {rewards.length === 0 ? (
          <p>No rewards yet. Start using the app to earn rewards!</p>
        ) : (
          rewards.map((reward) => (
            <div key={reward.id} className={styles.rewardCard}>
              <h3>{reward.description}</h3>
              <div className={styles.amount}>{reward.amount.toFixed(4)} SOL</div>
              <div className={styles.date}>
                {new Date(reward.earnedAt).toLocaleDateString()}
              </div>
              <span className={`${styles.status} ${styles[reward.status]}`}>
                {reward.status}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
