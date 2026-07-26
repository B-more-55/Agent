import Head from 'next/head'
import { useWallet } from '@solana/wallet-adapter-react'
import { useState } from 'react'
import styles from '@/styles/Generator.module.css'

export default function Generator() {
  const { publicKey } = useWallet()
  const [randomNumber, setRandomNumber] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)

  const generateNumber = async () => {
    if (!publicKey) return

    setLoading(true)
    try {
      const number = Math.floor(Math.random() * 1001)
      setRandomNumber(number)
    } catch (error) {
      console.error('Error generating number:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>Random Number Generator - Agent</title>
        <meta name="description" content="Generate random numbers with Agent" />
      </Head>
      <main className={styles.container}>
        <div className={styles.card}>
          <h1>Random Number Generator</h1>
          <p>Generate a random number between 0 and 1000</p>

          <button 
            onClick={generateNumber} 
            disabled={!publicKey || loading}
            className={styles.button}
          >
            {loading ? 'Generating...' : 'Generate Number'}
          </button>

          {randomNumber !== null && (
            <div className={styles.result}>
              <h2>Your Random Number:</h2>
              <div className={styles.number}>{randomNumber}</div>
            </div>
          )}
        </div>
      </main>
    </>
  )
}
