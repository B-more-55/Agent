import type { NextApiRequest, NextApiResponse } from 'next'
import { PublicKey } from '@solana/web3.js'
import nacl from 'tweetnacl'

type ResponseData = {
  success: boolean
  message?: string
  sessionToken?: string
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ResponseData>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' })
  }

  try {
    const { publicKey, signature, message } = req.body

    if (!publicKey || !signature || !message) {
      return res.status(400).json({ success: false, message: 'Missing required fields' })
    }

    const publicKeyObj = new PublicKey(publicKey)
    const signatureBuffer = Buffer.from(signature, 'base64')
    const messageBuffer = Buffer.from(message)

    const isValid = nacl.sign.detached.verify(
      messageBuffer,
      signatureBuffer,
      publicKeyObj.toBytes()
    )

    if (!isValid) {
      return res.status(401).json({ success: false, message: 'Invalid signature' })
    }

    const sessionToken = Buffer.from(`session_${publicKey}_${Date.now()}`).toString('base64')

    res.status(200).json({
      success: true,
      message: 'Signature verified',
      sessionToken
    })
  } catch (error) {
    console.error('Auth error:', error)
    res.status(500).json({ success: false, message: 'Internal server error' })
  }
}
