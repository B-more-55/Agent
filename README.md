# Agent

A Next.js application that gates access behind Solana wallet payments. Users connect their wallet and can access premium features after making a payment. Includes a rewards system for tracking user engagement and incentivizing participation.

## Features

- **Solana Wallet Integration**: Connect and authenticate using Solana wallets (Phantom, Solflare, etc.)
- **Payment Gateway**: Secure payment processing for access control with transaction verification
- **Random Number Generator**: Core application functionality for authenticated users
- **Rewards System**: Track, earn, and redeem rewards on the 4-rewards branch
- **User Dashboard**: View wallet balance, transaction history, and earned rewards
- **Responsive Design**: Mobile-friendly interface for all devices

## Getting Started

### Prerequisites

- Node.js 16 or higher
- npm 8+ or yarn 3+
- A Solana wallet (Phantom, Solflare, Ledger, or equivalent)
- Git installed on your system

### Installation

```bash
# Clone the repository
git clone git@github.com:B-more-55/Agent.git

# Navigate to the project directory
cd Agent

# Checkout the 4-rewards branch (for rewards features)
git checkout 4-rewards

# Install dependencies
npm install
# or
yarn install
```

### Configuration

Create a `.env.local` file in the root directory:

```env
# Solana Configuration
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_SOLANA_RPC_URL=https://api.devnet.solana.com

# Program Configuration
NEXT_PUBLIC_PROGRAM_ID=your_program_id_here
NEXT_PUBLIC_PAYMENT_AMOUNT=0.5

# Optional: For rewards features
NEXT_PUBLIC_REWARDS_TOKEN_MINT=your_token_mint_here
NEXT_PUBLIC_REWARDS_VAULT=your_vault_address_here

# API Configuration (if using backend)
NEXT_PUBLIC_API_URL=http://localhost:3001
API_SECRET_KEY=your_secret_key_here
```

### Running the Application

```bash
# Development mode with hot reload
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

**Development Tools Available:**
- Next.js Fast Refresh for instant updates
- React DevTools for component debugging
- Network tab for transaction monitoring

## Project Structure

```
/pages              - Next.js pages and API routes
  /api             - Backend API endpoints
  /dashboard       - User dashboard pages
  /rewards         - Rewards system pages
  
/components         - Reusable React components
  /wallet          - Wallet connection components
  /payments        - Payment UI components
  /rewards         - Rewards display components
  
/lib                - Utility functions and services
  /solana          - Solana Web3.js integration
  /hooks           - Custom React hooks
  /context         - React context for global state
  
/styles             - CSS and Tailwind configuration
/public             - Static assets and images
```

## Branches Overview

- **main** - Production-ready, stable code
- **develop** - Integration branch for features
- **4-rewards** - Rewards system implementation (current)

## Technologies

- [Next.js 13+](https://nextjs.org/) - React framework with API routes
- [Solana Web3.js](https://solana-labs.github.io/solana-web3.js/) - Blockchain interaction
- [Phantom Wallet SDK](https://docs.phantom.app/) - Wallet integration
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first styling
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## API Endpoints

### Authentication
- `POST /api/auth/verify` - Verify wallet signature
- `GET /api/auth/session` - Get current session

### Payments
- `POST /api/payments/create` - Create payment transaction
- `GET /api/payments/history` - Get payment history
- `POST /api/payments/verify` - Verify transaction on chain

### Rewards
- `GET /api/rewards/balance` - Get user reward balance
- `GET /api/rewards/history` - Get reward transactions
- `POST /api/rewards/claim` - Claim accumulated rewards

## Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Self-Hosted

```bash
# Build for production
npm run build

# Start production server
npm start
```

**Environment variables needed on host:**
- All variables from `.env.local`
- Database connection strings (if applicable)
- API keys and secrets

## Troubleshooting

### Wallet Connection Issues
- Ensure your wallet extension is installed and enabled
- Try refreshing the page
- Check browser console for connection errors
- Verify you're on the correct network (devnet/mainnet)

### Payment Failures
- Confirm wallet has sufficient SOL for transaction fees
- Check account is on the correct network
- Verify program ID matches deployment
- Review transaction logs in wallet extension

### Rewards Not Showing
- Refresh the dashboard after transaction confirmation
- Check blockchain explorer to verify transaction
- Ensure rewards contract is deployed and initialized
- Check API logs for backend errors

### Build Issues
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

## Development Workflow

1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes and test locally
3. Commit with descriptive messages: `git commit -m 'Add: description'`
4. Push to branch: `git push origin feature/your-feature`
5. Open Pull Request to `develop` branch
6. Code review and merge

## Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Follow the existing code style
4. Write/update tests as needed
5. Submit a Pull Request with clear description

### Code Style
- Use TypeScript for type safety
- Follow Next.js conventions
- Format with Prettier: `npm run format`
- Lint with ESLint: `npm run lint`

## Testing

```bash
# Run unit tests
npm run test

# Run with coverage
npm run test:coverage

# Run end-to-end tests
npm run test:e2e
```

## Performance Optimization

- Images optimized with Next.js Image component
- Code splitting with dynamic imports
- API route caching where applicable
- Solana RPC call batching

## Security Considerations

- ⚠️ Never expose private keys
- Always verify signatures server-side
- Use secure RPC endpoints in production
- Validate all user inputs
- Keep dependencies updated: `npm audit fix`

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support & Resources

- **Issues**: [GitHub Issues](https://github.com/B-more-55/Agent/issues)
- **Solana Docs**: [docs.solana.com](https://docs.solana.com)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Wallet Docs**: [Phantom](https://docs.phantom.app/) | [Solflare](https://docs.solflare.com/)

## Roadmap

- [ ] Enhanced rewards analytics dashboard
- [ ] Multi-token support
- [ ] Advanced user permissions
- [ ] Referral program integration
- [ ] Mobile app (React Native)

## Author

Created by [@B-more-55](https://github.com/B-more-55)

---

**Last Updated**: July 2026 | **Branch**: 4-rewards
