import type { NextApiRequest, NextApiResponse } from 'next'

interface Reward {
  id: string
  description: string
  amount: number
  earnedAt: number
  claimedAt?: number
  status: 'earned' | 'claimed' | 'pending'
}

interface RewardsResponse {
  rewards?: Reward[]
  total?: number
  error?: string
}

// Mock data - in production, query from database
const mockRewards: Reward[] = [
  {
    id: '1',
    description: 'Welcome Bonus',
    amount: 0.1,
    earnedAt: Date.now() - 604800000,
    status: 'claimed',
    claimedAt: Date.now() - 604800000,
  },
  {
    id: '2',
    description: 'Transaction Reward',
    amount: 0.05,
    earnedAt: Date.now() - 259200000,
    status: 'earned',
  },
  {
    id: '3',
    description: 'Referral Bonus',
    amount: 0.25,
    earnedAt: Date.now() - 86400000,
    status: 'pending',
  },
]

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<RewardsResponse>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const total = mockRewards.reduce((sum, r) => sum + r.amount, 0)

    res.status(200).json({
      rewards: mockRewards,
      total,
    })
  } catch (error) {
    console.error('Rewards error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
