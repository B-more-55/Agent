import type { NextApiRequest, NextApiResponse } from 'next'

interface SessionResponse {
  valid?: boolean
  publicKey?: string
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SessionResponse>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({ error: 'No token provided' })
    }

    // Decode the token (simple base64 decoding for demo)
    const publicKey = Buffer.from(token, 'base64').toString('utf-8')

    res.status(200).json({
      valid: true,
      publicKey,
    })
  } catch (error) {
    console.error('Session error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
