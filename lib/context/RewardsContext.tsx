import { createContext, useContext, ReactNode, useState, useEffect } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'

interface Reward {
  id: string
  amount: number
  description: string
  earnedAt: Date
  status: 'earned' | 'claimed' | 'pending'
}

interface RewardsContextType {
  rewards: Reward[]
  totalRewards: number
  loading: boolean
  error: string | null
  claimRewards: () => Promise<void>
  refreshRewards: () => Promise<void>
}

const RewardsContext = createContext<RewardsContextType | undefined>(undefined)

export function RewardsProvider({ children }: { children: ReactNode }) {
  const { publicKey } = useWallet()
  const [rewards, setRewards] = useState<Reward[]>([])
  const [totalRewards, setTotalRewards] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refreshRewards = async () => {
    if (!publicKey) return

    try {
      setLoading(true)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch rewards'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const claimRewards = async () => {
    if (!publicKey || totalRewards === 0) return

    try {
      setLoading(true)
      await refreshRewards()
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to claim rewards'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshRewards()
  }, [publicKey])

  return (
    <RewardsContext.Provider value={{ rewards, totalRewards, loading, error, claimRewards, refreshRewards }}>
      {children}
    </RewardsContext.Provider>
  )
}

export function useRewards() {
  const context = useContext(RewardsContext)
  if (!context) {
    throw new Error('useRewards must be used within RewardsProvider')
  }
  return context
}
