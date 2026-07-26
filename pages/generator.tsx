import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { useRouter } from 'next/router'
import styles from '../styles/Generator.module.css'

export default function Generator() {
  const { publicKey } = useWallet()
  const router = useRouter()
  const [generatedNumber, setGeneratedNumber] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  if (!publicKey) {
    router.push('/')
    return null
  }

  const generateNumber = async () => {
    setLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      const number = Math.floor(Math.random() * 1001)
      setGeneratedNumber(number)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Random Number Generator</h1>
        <p>Generate a random number between 0 and 1000</p>

        <button
          className={styles.button}
          onClick={generateNumber}
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate Number'}
        </button>

        {generatedNumber !== null && (
          <div className={styles.result}>
            <h2>Your Random Number</h2>
            <div className={styles.number}>{generatedNumber}</div>
          </div>
        )}
      </div>
    </div>
  )
}
