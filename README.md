# Counturbin3

A Web3 gaming application built on Solana that combines a Next.js frontend with Anchor smart contracts to create an interactive spinner wheel game with on-chain score tracking.

## What It Does

Counturbin3 is a blockchain-based spinner game where players:
- Spin a virtual wheel with 8 colored segments (numbered 1-8)
- Win when landing on segment #3 (this creates the name "Turbin3" which is the name of the class)
- Track their wins persistently on the Solana blockchain
- Enjoy gasless gameplay through fee sponsorship
- Use burner wallets for frictionless onboarding

All player data and wins are stored on-chain in a Solana smart contract, ensuring transparency and permanence.

## Tech Stack

### Backend/Blockchain
- **Solana**: Blockchain network (Devnet)
- **Anchor Framework v0.32.1**: Solana program development
- **Rust**: Smart contract language

### Frontend
- **Next.js 15.5.6**: React-based full-stack framework
- **React 19.1.0**: UI library
- **TypeScript 5.x**: Type safety
- **TailwindCSS 4**: Styling
- **Framer Motion 12.x**: Animations
- **@solana/web3.js**: Blockchain interaction
- **@coral-xyz/anchor**: Anchor client library

## Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────┐
│           Next.js Frontend (Port 3000)          │
├─────────────────────────────────────────────────┤
│  Components:                                    │
│  • SpinnerWheel - Game logic & animations       │
│  • Header - Wallet info & win counter           │
│  • WelcomeModal - Onboarding                    │
│                                                  │
│  State Management:                              │
│  • GameContext - Global game state              │
│  • Burner Wallet - Temporary wallet mgmt        │
└─────────────────┬───────────────────────────────┘
                  │
                  │ Server Actions
                  ▼
┌─────────────────────────────────────────────────┐
│         Anchor Program (Solana Devnet)          │
├─────────────────────────────────────────────────┤
│  Instructions:                                  │
│  • initialize_scorecard - Create player account │
│  • record_win - Increment win counter           │
│                                                  │
│  Accounts:                                      │
│  • Scorecard PDA [player_pubkey, wins: u64]     │
└─────────────────────────────────────────────────┘
```

### Smart Contract Architecture

The Anchor program ([lib.rs](programs/counturbine3/src/lib.rs)) implements two main instructions:

**1. `initialize_scorecard`**
- Creates a new scorecard account for a player
- Uses Program Derived Address (PDA) with seed: `["scorecard", player_key]`
- Initializes win count to 0
- Sponsor wallet pays transaction fees

**2. `record_win`**
- Increments the win count for an existing scorecard
- Updates on-chain state
- Sponsor wallet pays transaction fees

**Account Structure:**
```rust
pub struct Scorecard {
    pub player: Pubkey,    // 32 bytes - player wallet address
    pub wins: u64,         // 8 bytes - win counter
}
```


### Data Flow

1. **User loads game** → Frontend checks localStorage for existing burner wallet
2. **First-time user** → Welcome modal shown → Creates scorecard on-chain
3. **User spins wheel** → Animation plays (1.25-2s random duration)
4. **Wheel stops** → Calculate landing segment
5. **If segment #3** → Record win on blockchain → Update UI
6. **Otherwise** → Show loss modal (no blockchain transaction)

## Getting Started

### Prerequisites

- Node.js 18+ and Yarn
- Rust and Solana CLI tools
- Anchor CLI v0.32.1

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/chin-flags/counturbin3.git
cd counturbin3
```

2. **Install dependencies:**
```bash
# Install Anchor dependencies
yarn install

# Install frontend dependencies
cd frontend
yarn install
```

3. **Configure environment variables:**
```bash
cd frontend
cp .env.local.example .env.local
```

Edit `.env.local` and set:
```env
SPONSOR_PRIVATE_KEY=your_base58_private_key_here
RPC_ENDPOINT="https://api.devnet.solana.com"
```

### Building the Smart Contract

```bash
# From root directory
anchor build

# Get program ID
anchor keys list

# Update Anchor.toml and lib.rs with your program ID if deploying fresh
```

### Deploying to Devnet

```bash
# Configure Solana CLI for devnet
solana config set --url devnet

# Airdrop SOL to your wallet
solana airdrop 2

# Deploy the program
anchor deploy
```

### Running the Frontend

```bash
cd frontend
yarn dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Program Details

- **Program ID:** `4wnU5LvtaafkzV9MxbaEufchQae7ds1RUyKZBGiGsB8G`
- **Network:** Solana Devnet
- **Cluster RPC:** [https://api.devnet.solana.com](https://api.devnet.solana.com)

## Development Scripts

**Root (Anchor):**
```bash
anchor build      # Build the smart contract
anchor test       # Run tests
anchor deploy     # Deploy to configured cluster
```

**Frontend:**
```bash
yarn dev          # Start development server (with Turbopack)
yarn build        # Build for production
yarn start        # Start production server
yarn lint         # Run ESLint
```

## Game Rules

1. Click **SPIN** to start the wheel
2. The wheel spins for 1.25-2 seconds with random rotation
3. **Winning:** Landing on segment #3 records a win on-chain
4. **Losing:** Any other segment shows a loss (no transaction)
5. Your total wins are displayed in the header
6. Data persists across sessions via blockchain storage

## Fee Sponsorship

All game transactions are sponsored by a configured wallet, meaning:
- Players never pay gas fees
- The sponsor wallet must be funded with SOL
- Set via `SPONSOR_PRIVATE_KEY` environment variable
- Sponsor signs all `initialize_scorecard` and `record_win` transactions

## Project Structure

```
counturbin3/
├── programs/
│   └── counturbine3/
│       └── src/
│           └── lib.rs              # Anchor smart contract
├── frontend/
│   ├── src/                        # Next.js application
│   └── package.json
├── tests/                          # Anchor tests
├── Anchor.toml                     # Anchor configuration
├── Cargo.toml                      # Rust workspace config
└── package.json                    # Root dependencies
```

## Contributing

This is a demonstration project showcasing:
- Solana smart contract development with Anchor
- Full-stack Web3 application architecture
- Frictionless user onboarding in blockchain games
- Real-time on-chain state management

## License

This project is for educational and demonstration purposes.

## Links

- [GitHub Repository](https://github.com/chin-flags/counturbin3)
- [Solana Documentation](https://docs.solana.com)
- [Anchor Framework](https://www.anchor-lang.com)
- [Next.js Documentation](https://nextjs.org/docs)
