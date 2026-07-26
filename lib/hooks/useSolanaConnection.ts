import { useEffect, useState } from 'react'
import { Connection, clusterApiUrl } from '@solana/web3.js'

export function useSolanaConnection(network: 'mainnet-beta' | 'testnet' | 'devnet' = 'devnet') {
  const [connection, setConnection] = useState<Connection | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    try {
      const rpcUrl = process.env.NEXT_PUBLIC_SOLANA_RPC_URL || clusterApiUrl(network)
      const conn = new Connection(rpcUrl, 'confirmed')
      setConnection(conn)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to connect'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }, [network])

  return { connection, loading, error }
}
