# Agent

A Next.js application that gates access behind Solana wallet payments. Users connect their wallet and can access premium features after making a payment.

## Features

- **Solana Wallet Integration**: Connect and authenticate using Solana wallets
- **Payment Gateway**: Secure payment processing for access control
- **Random Number Generator**: Core application functionality for authenticated users
- **Rewards System**: Track and manage user rewards on the 4-rewards branch

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn
- A Solana wallet (Phantom, Solflare, etc.)

### Installation

```bash
# Clone the repository
git clone git@github.com:B-more-55/Agent.git

# Navigate to the project directory
cd Agent

# Install dependencies
npm install
# or
yarn install
```

### Configuration

Create a `.env.local` file in the root directory with your configuration:

```env
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_PROGRAM_ID=your_program_id_here
```

### Running the Application

```bash
# Development
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
/pages          - Next.js pages and routes
/components     - React components
/styles         - CSS and styling
/public         - Static assets
/lib            - Utility functions and Solana integration
```

## Branches

- `main` - Production-ready code
- `develop` - Development branch
- `4-rewards` - Rewards system implementation

## Technologies

- [Next.js](https://nextjs.org/) - React framework
- [Solana Web3.js](https://solana-labs.github.io/solana-web3.js/) - Solana blockchain interaction
- [Phantom Wallet](https://www.phantom.app/) - Wallet integration

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues and questions, please open an issue on the repository.
