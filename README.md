# Agent - Solana Payment Gated App with Rewards

A Next.js application with Solana wallet integration, payment gating, and a rewards system.

## Features

- **Wallet Integration**: Connect with Phantom, Solflare, and Ghostwallet
- **Payment Gating**: Secure payment transactions using Solana blockchain
- **Rewards System**: Track and claim earned rewards
- **Random Number Generator**: Generate random numbers between 0-1000
- **Transaction History**: View all payment transactions
- **Responsive Design**: Works on desktop and mobile devices

## Prerequisites

- Node.js 16+ 
- npm or yarn
- A Solana wallet (Phantom, Solflare, or Ghostwallet)

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd agent

# Install dependencies
npm install
# or
yarn install
```

## Configuration

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com
```

## Development

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Project Structure

```
agent/
├── pages/
│   ├── _app.tsx           # App wrapper with Solana providers
│   ├── _document.tsx      # HTML document setup
│   ├── index.tsx          # Home page
│   ├── dashboard.tsx      # Main dashboard
│   ├── generator.tsx      # Random number generator
│   ├── rewards.tsx        # Rewards page
│   └── api/              # API routes
│       ├── auth/         # Authentication endpoints
│       ├── payments/     # Payment endpoints
│       └── rewards/      # Rewards endpoints
├── lib/
│   ├── hooks/            # Custom React hooks
│   └── context/          # React context providers
├── styles/               # CSS modules
├── public/              # Static assets
└── package.json         # Dependencies
```

## API Endpoints

### Authentication
- `POST /api/auth/verify` - Verify wallet signature
- `GET /api/auth/session` - Check session validity

### Payments
- `POST /api/payments/create` - Create payment transaction
- `GET /api/payments/history` - Get payment history
- `POST /api/payments/verify` - Verify transaction

### Rewards
- `GET /api/rewards/balance` - Get rewards balance
- `GET /api/rewards/history` - Get rewards history
- `POST /api/rewards/claim` - Claim earned rewards

## Technologies Used

- **Next.js** - React framework
- **Solana Web3.js** - Blockchain interaction
- **Wallet Adapter** - Wallet integration
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **TweetNaCl** - Cryptography

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT
