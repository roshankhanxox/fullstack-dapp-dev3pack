# Token Platform 🪙

A modern, production-ready ERC20 token management interface built with Next.js, Wagmi, and RainbowKit. Mint, transfer, and manage your tokens with a beautiful, intuitive UI.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Wagmi](https://img.shields.io/badge/Wagmi-2.12-purple)
![RainbowKit](https://img.shields.io/badge/RainbowKit-2.2-orange)

## ✨ Features

- 🔐 **Wallet Connection** - Connect with 100+ wallets via RainbowKit (MetaMask, WalletConnect, Coinbase Wallet, etc.)
- 💰 **Balance Checking** - View your token balance in real-time
- 🏭 **Token Minting** - Create new tokens with a single click
- 📤 **Token Transfers** - Send tokens to any Ethereum address
- ⚡ **Real-time Updates** - Automatic balance refresh after transactions
- 🎨 **Beautiful UI** - Gradient cards with smooth animations
- 🌐 **Multi-Network** - Supports Ethereum Mainnet and Sepolia Testnet
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile

## 🛠 Tech Stack

### Core Framework

- **Next.js 15** - React framework with App Router and Turbopack
- **React 19** - Latest React with improved performance
- **TypeScript 5** - Type safety and better developer experience

### Web3 Libraries (⚠️ PINNED VERSIONS!)

- **wagmi 2.12.0** - React hooks for Ethereum
- **viem 2.x** - TypeScript Ethereum library (modern ethers.js alternative)
- **@rainbow-me/rainbowkit 2.2.10** - Wallet connection UI
- **@tanstack/react-query 5.x** - Data fetching and caching

> **Important:** wagmi v3 is NOT compatible with RainbowKit 2.2.10. Always use wagmi v2.x!

### UI & Styling

- **Tailwind CSS 4** - Utility-first CSS framework
- **Framer Motion 12** - Smooth animations
- **clsx + tailwind-merge** - Conditional and merged classNames

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js 18+** - [Download](https://nodejs.org/)
- **pnpm** - Install with: `npm install -g pnpm`
- **MetaMask** - [Install browser extension](https://metamask.io/)
- **Sepolia ETH** - Get free testnet ETH from [Sepolia Faucet](https://sepoliafaucet.com/)
- **WalletConnect Project ID** - [Get free ID](https://cloud.walletconnect.com/)

## 🚀 Quick Start

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd token

# Install dependencies (use pnpm!)
pnpm install
```

### 2. Configure WalletConnect

Open `app/wagmi.ts` and add your WalletConnect Project ID:

```typescript
export const config = getDefaultConfig({
    appName: "Token Platform",
    projectId: "YOUR_WALLETCONNECT_PROJECT_ID", // 👈 Replace this
    chains: [mainnet, sepolia],
    ssr: true,
});
```

**Get your Project ID:**

1. Go to [cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Sign up (free)
3. Create a new project
4. Copy the Project ID

### 3. Verify Smart Contract

Open `app/contracts/config.ts` and verify the contract address:

```typescript
export const TOKEN_CONTRACT = {
    address: "0xD4e24d043eb67694701eaF586f85dA247022A83C" as `0x${string}`,
    abi: tokenAbi,
};
```

> **Note:** This is a pre-deployed ERC20 contract on Sepolia testnet. Replace with your own contract address if needed.

### 4. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Connect Wallet & Test

1. Click "Connect Wallet" in the navbar
2. Select MetaMask (or any wallet)
3. Switch to Sepolia testnet in MetaMask
4. Get test ETH from [Sepolia Faucet](https://sepoliafaucet.com/)
5. Navigate to `/mint` and mint some tokens!

## 📁 Project Structure

```
token/
├── app/
│   ├── contracts/           # Smart contract ABI and config
│   │   ├── token-abi.ts     # ERC20 ABI
│   │   └── config.ts        # Contract address and ABI export
│   ├── balance/             # Balance page route
│   │   └── page.tsx         # /balance endpoint
│   ├── mint/                # Mint page route
│   │   └── page.tsx         # /mint endpoint
│   ├── transfer/            # Transfer page route
│   │   └── page.tsx         # /transfer endpoint
│   ├── wagmi.ts             # Wagmi configuration
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Landing page (/)
│   └── globals.css          # Global styles
├── components/
│   ├── ui/
│   │   └── card-gradient.tsx # Gradient card component
│   ├── providers.tsx        # Wagmi + RainbowKit providers
│   ├── header.tsx           # Navigation header with wallet button
│   ├── token-balance-card.tsx # Balance display component
│   ├── mint-token-card.tsx  # Mint interface component
│   └── transfer-token-card.tsx # Transfer interface component
├── hooks/
│   ├── useTokenBalance.ts   # Read token balance (view function)
│   ├── useMintToken.ts      # Mint tokens (write function)
│   └── useTransferToken.ts  # Transfer tokens (write function)
└── lib/
    └── utils.ts             # Utility functions (cn helper)
```

## 🎯 Key Concepts

### Custom Wagmi Hooks

#### 1. **useTokenBalance** (Read Operation)

```typescript
const { balance, isLoading, refetch } = useTokenBalance();
```

- Reads token balance from the blockchain
- Auto-refreshes when wallet changes
- Uses `useReadContract` (no gas fees)
- Converts wei to human-readable format using `formatUnits(data, 18)`

#### 2. **useMintToken** (Write Operation)

```typescript
const { mintTokens, isPending, isConfirming, isSuccess } = useMintToken();
```

- Creates new tokens
- Uses `useWriteContract` (costs gas)
- Two loading states:
    - `isPending`: Waiting for user to confirm in wallet
    - `isConfirming`: Waiting for blockchain confirmation

#### 3. **useTransferToken** (Write Operation)

```typescript
const { transferTokens, isPending, isConfirming, isSuccess, hash } =
    useTransferToken();
```

- Sends tokens to another address
- Validates recipient address using `isAddress()`
- Shows Etherscan link after success using transaction `hash`

### Transaction Lifecycle

Understanding the transaction flow is crucial:

```
1. User clicks "Mint" button
   └─> isPending = true (MetaMask popup appears)

2. User confirms in MetaMask
   └─> isPending = false
   └─> Get transaction hash
   └─> isConfirming = true (transaction sent to mempool)

3. Miners include transaction in a block
   └─> isConfirming = false
   └─> isSuccess = true (confirmed on blockchain!)
```

**Why two loading states?**

- `isPending`: User action required (can cancel)
- `isConfirming`: Network action (can't cancel, just wait)

## 🔧 Configuration

### Switch Networks

By default, the app supports Mainnet and Sepolia. To add more networks:

```typescript
// app/wagmi.ts
import { polygon, arbitrum, optimism } from "wagmi/chains";

export const config = getDefaultConfig({
    // ...
    chains: [mainnet, sepolia, polygon, arbitrum, optimism],
});
```

### Customize Gradient Colors

Gradient colors are defined in `components/ui/card-gradient.tsx`:

```typescript
// Change these radial gradient colors
bg-[radial-gradient(circle_farthest-side_at_0_100%,#00ccb1,transparent),
    radial-gradient(circle_farthest-side_at_100%_0,#7b61ff,transparent),
    radial-gradient(circle_farthest-side_at_100%_100%,#ffc414,transparent),
    radial-gradient(circle_farthest-side_at_0_0,#1ca0fb,#141316)]
```

### Update Contract Address

If you deploy your own ERC20 contract:

1. Deploy contract to Sepolia (use Remix IDE)
2. Copy the contract address
3. Update `app/contracts/config.ts`:

```typescript
export const TOKEN_CONTRACT = {
    address: "0xYourNewContractAddress" as `0x${string}`,
    abi: tokenAbi,
};
```

## ⚠️ Common Issues & Solutions

### Issue: "dependency @metamask/sdk not found"

**Cause:** wagmi v3 installed instead of v2

**Fix:**

```bash
pnpm remove wagmi
pnpm add wagmi@^2.12.0
pnpm install
```

**Prevention:** Always check `package.json` shows `"wagmi": "^2.12.0"` NOT `"wagmi": "^3.x"`

---

### Issue: React 19 peer dependency warning

```
✕ unmet peer react@"^16.8.0 || ^17.0.0 || ^18.0.0": found 19.2.3
```

**This is SAFE to ignore!**

React 19 is backward compatible. The warning exists because some internal packages haven't updated their peer dependency ranges yet. Your app will work perfectly.

**DO NOT downgrade to React 18** - Next.js 15 works best with React 19.

---

### Issue: "Can't resolve 'tw-animate-css'"

**Cause:** Invalid import in `globals.css`

**Fix:** Ensure `app/globals.css` starts with ONLY:

```css
@import "tailwindcss";

@custom-variant dark (&:is(.dark *));
/* rest of your CSS... */
```

Remove these lines if they exist:

```css
@import "tw-animate-css";        ❌ DELETE
@import "shadcn/tailwind.css";   ❌ DELETE
```

---

### Issue: Balance not updating after transaction

**Cause:** Blockchain needs time to confirm (typically 10-20 seconds on testnets)

**Solutions:**

1. Click the "Refresh" button in the balance card
2. Wait 20 seconds for auto-refresh
3. Check transaction on [Sepolia Etherscan](https://sepolia.etherscan.io/)

---

### Issue: "Insufficient funds for gas"

**Cause:** No ETH in wallet for gas fees (even on testnet!)

**Fix:** Get Sepolia ETH from [Sepolia Faucet](https://sepoliafaucet.com/)

You need:

- 0.01 ETH minimum for testing
- Gas fees are required even on testnets
- Faucets are free but may have daily limits

---

### Issue: "User rejected transaction"

**Cause:** User clicked "Reject" in MetaMask

**Fix:** This is normal behavior! Just try again. Common reasons:

- Gas fee too high
- User changed their mind
- Wrong network selected

---

### Issue: Multiple package managers (npm + pnpm)

**Cause:** Both `package-lock.json` and `pnpm-lock.yaml` exist

**Fix:**

```bash
# Choose ONE package manager
rm -rf node_modules package-lock.json
pnpm install

# Or use npm
rm -rf node_modules pnpm-lock.yaml
npm install
```

## 🧪 Testing Checklist

### Before Production

- [ ] Connect wallet works (test 2-3 different wallets)
- [ ] Network switching works (Mainnet ↔ Sepolia)
- [ ] Balance displays correctly
- [ ] Mint transaction completes successfully
- [ ] Balance updates after minting
- [ ] Transfer transaction works
- [ ] Address validation catches invalid addresses
- [ ] Etherscan link opens correctly
- [ ] Disconnect wallet works
- [ ] Responsive on mobile (test iPhone/Android)
- [ ] Loading states show correctly
- [ ] Error messages are user-friendly

## 📦 Build for Production

```bash
# Create optimized production build
pnpm build

# Test production build locally
pnpm start
```

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Vercel auto-detects Next.js
4. Deploy!

No environment variables needed for basic setup (WalletConnect ID can be public).

### Deploy to Other Platforms

The app works on any platform that supports Next.js:

- Vercel ✅
- Netlify ✅
- Railway ✅
- Docker ✅

## 📚 Learn More

### Essential Reading

- **[Wagmi Documentation](https://wagmi.sh/)** - Learn all wagmi hooks and patterns
- **[RainbowKit Docs](https://rainbowkit.com/)** - Customize wallet connection UI
- **[Viem Documentation](https://viem.sh/)** - TypeScript Ethereum library
- **[Next.js App Router](https://nextjs.org/docs/app)** - Modern Next.js routing

### Smart Contract Development

- **[OpenZeppelin Contracts](https://docs.openzeppelin.com/)** - Secure smart contract library
- **[Remix IDE](https://remix.ethereum.org/)** - Online Solidity IDE
- **[Hardhat](https://hardhat.org/)** - Professional smart contract development

### Blockchain Explorers

- **[Etherscan](https://etherscan.io/)** - Mainnet explorer
- **[Sepolia Etherscan](https://sepolia.etherscan.io/)** - Testnet explorer

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Development Guidelines

- Use TypeScript for type safety
- Follow existing code style
- Add comments for complex logic
- Test on both Mainnet and Sepolia
- Update README if adding features

## 📄 License

MIT License - feel free to use this project for learning or production!

## 🙏 Credits

Built with amazing open-source tools:

- [Next.js](https://nextjs.org/) by Vercel
- [Wagmi](https://wagmi.sh/) by Wevm
- [RainbowKit](https://rainbowkit.com/) by Rainbow
- [Viem](https://viem.sh/) by Wevm
- [Tailwind CSS](https://tailwindcss.com/) by Tailwind Labs
- Design inspiration from [Aceternity UI](https://ui.aceternity.com/)

---

**Made with ❤️ for the Web3 community**

Need help? Found a bug? Open an issue or reach out!

⭐ Star this repo if you found it helpful!
