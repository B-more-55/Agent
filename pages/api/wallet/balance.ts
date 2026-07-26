import type { NextApiRequest, NextApiResponse } from 'next'
import { Connection, PublicKey } from '@solana/web3.js'

interface BalanceResponse {
  balance?: number
  publicKey?: string
  error?: string
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<BalanceResponse>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { address } = req.query

    if (!address || typeof address !== 'string') {
      return res.status(400).json({ error: 'Address is required' })
    }

    const connection = new Connection(
      process.env.NEXT_PUBLIC_SOLANA_RPC_URL || 'https://api.devnet.solana.com'
    )
    const publicKey = new PublicKey(address)
    const balance = await connection.getBalance(publicKey)
    const solBalance = balance / 1e9 // Convert lamports to SOL

    res.status(200).json({
      balance: solBalance,
      publicKey: address,
    })
  } catch (error) {
    console.error('Balance error:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
}
