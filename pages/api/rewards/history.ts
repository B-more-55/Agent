import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  success: boolean
  history?: Array<{
    id: string
    amount: number
    description: string
    earnedAt: string
    status: string
  }>
  message?: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method not allowed' })
  }

  try {
    const { publicKey } = req.query

    if (!publicKey) {
      return res.status(400).json({ success: false, message: 'Public key required' })
    }

    const history = []

    res.status(200).json({
      success: true,
      history
    })
  } catch (error) {
    console.error('History error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}
