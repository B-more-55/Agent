import Head from 'next/head'
import { useWallet } from '@solana/wallet-adapter-react'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import Link from 'next/link'
import styles from '@/styles/Dashboard.module.css'

export default function Dashboard() {
  const { publicKey } = useWallet()
  const router = useRouter()

  useEffect(() => {
    if (!publicKey) {
      router.push('/')
    }
  }, [publicKey, router])

  if (!publicKey) {
    return <div>Loading...</div>
  }

  return (
    <>
      <Head>
        <title>Dashboard - Agent</title>
        <meta name="description" content="Your Agent dashboard" />
      </Head>
      <main className={styles.container}>
        <div className={styles.header}>
          <h1>Dashboard</h1>
          <p>Wallet: {publicKey.toBase58()}</p>
        </div>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h2>Random Number Generator</h2>
            <p>Generate random numbers between 0 and 1000</p>
            <Link href="/generator" className={styles.button}>
              Open Generator
            </Link>
          </div>

          <div className={styles.card}>
            <h2>Rewards</h2>
            <p>Track and manage your earned rewards</p>
            <Link href="/rewards" className={styles.button}>
              View Rewards
            </Link>
          </div>

          <div className={styles.card}>
            <h2>Transaction History</h2>
            <p>View all your payments and transactions</p>
            <Link href="/history" className={styles.button}>
              View History
            </Link>
          </div>
        </div>
      </main>
    </>
  )
}
