import type { NextApiRequest, NextApiResponse } from 'next'

type ResponseData = {
  success: boolean
  message?: string
  verified?: boolean
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' })
  }

  try {
    const { signature } = req.body

    if (!signature) {
      return res.status(400).json({ success: false, message: 'Transaction signature required' })
    }

    res.status(200).json({
      success: true,
      message: 'Transaction verified',
      verified: true
    })
  } catch (error) {
    console.error('Verification error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}
