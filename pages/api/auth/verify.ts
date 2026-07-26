import type { NextApiRequest, NextApiResponse } from 'next'
import { PublicKey } from '@solana/web3.js'
import tweetnacl from 'tweetnacl'
import bs58 from 'bs58'

interface AuthRequest extends NextApiRequest {
  body: {
    publicKey: string
    message: string
    signature: string
  }
}

interface AuthResponse {
  success?: boolean
  token?: string
  message?: string
  error?: string
}

export default async function handler(
  req: AuthRequest,
  res: NextApiResponse<AuthResponse>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { publicKey, message, signature } = req.body

    if (!publicKey || !message || !signature) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const publicKeyObj = new PublicKey(publicKey)
    const messageBytes = new TextEncoder().encode(message)
    const signatureBytes = bs58.decode(signature)

    const verified = tweetnacl.sign.detached.verify(
      messageBytes,
      signatureBytes,
      publicKeyObj.toBytes()
    )

    if (!verified) {
      return res.status(401).json({ error: 'Signature verification failed' })
    }

    // Create a simple token (in production, use JWT)
    const token = Buffer.from(publicKey).toString('base64')

    res.status(200).json({
      success: true,
      token,
      message: 'Authentication successful',
    })
  } catch (error) {
    console.error('Auth error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
