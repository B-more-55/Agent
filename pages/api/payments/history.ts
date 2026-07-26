import type { NextApiRequest, NextApiResponse } from 'next'

interface Payment {
  id: string
  signature: string
  amount: number
  timestamp: number
  status: 'pending' | 'confirmed' | 'failed'
}

interface PaymentResponse {
  payments?: Payment[]
  error?: string
}

// Mock data - in production, query from database
const mockPayments: Payment[] = [
  {
    id: '1',
    signature: 'mock_signature_1',
    amount: 0.5,
    timestamp: Date.now() - 86400000,
    status: 'confirmed',
  },
  {
    id: '2',
    signature: 'mock_signature_2',
    amount: 1.0,
    timestamp: Date.now() - 3600000,
    status: 'confirmed',
  },
]

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<PaymentResponse>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    res.status(200).json({
      payments: mockPayments,
    })
  } catch (error) {
    console.error('Payments error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
