import type { NextApiRequest, NextApiResponse } from 'next'

interface ClaimResponse {
  success?: boolean
  transactionSignature?: string
  message?: string
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ClaimResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { publicKey, amount } = req.body

    if (!publicKey || !amount) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    // In production, create actual transaction
    const mockSignature = 'mock_' + Math.random().toString(36).substr(2, 9)

    res.status(200).json({
      success: true,
      transactionSignature: mockSignature,
      message: `Successfully claimed ${amount} SOL`,
    })
  } catch (error) {
    console.error('Claim error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
