import { useEffect, useState } from 'react'
import { useConnection, useWallet } from '@solana/wallet-adapter-react'
import { LAMPORTS_PER_SOL } from '@solana/web3.js'

export function useWalletBalance() {
  const { connection } = useConnection()
  const { publicKey } = useWallet()
  const [balance, setBalance] = useState<number>(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!publicKey || !connection) return

    const getBalance = async () => {
      try {
        setLoading(true)
        const lamports = await connection.getBalance(publicKey)
        setBalance(lamports / LAMPORTS_PER_SOL)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch balance'
        setError(errorMessage)
      } finally {
        setLoading(false)
      }
    }

    getBalance()
  }, [publicKey, connection])

  return { balance, loading, error }
}
