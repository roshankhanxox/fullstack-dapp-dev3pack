import Link from "next/link";

export default function Home() {
    return (
        <div className="min-h-screen bg-black">
            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 pt-32 pb-20 text-center">
                <div className="space-y-8">
                    <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight">
                        Token Platform
                    </h1>
                    <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto">
                        The easiest way to mint, transfer, and manage your ERC20
                        tokens on Ethereum.
                    </p>

                    <div className="flex gap-4 justify-center pt-8">
                        <Link
                            href="/balance"
                            className="px-8 py-4 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition"
                        >
                            Get Started
                        </Link>
                        <Link
                            href="/mint"
                            className="px-8 py-4 bg-zinc-800 text-white font-semibold rounded-xl hover:bg-zinc-700 transition"
                        >
                            Mint Tokens
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="max-w-7xl mx-auto px-4 py-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 bg-zinc-900 rounded-2xl border border-zinc-800">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Check Balance
                        </h3>
                        <p className="text-zinc-400 mb-6">
                            View your token balance in real-time
                        </p>
                        <Link
                            href="/balance"
                            className="text-blue-400 hover:text-blue-300"
                        >
                            View Balance →
                        </Link>
                    </div>

                    <div className="p-8 bg-zinc-900 rounded-2xl border border-zinc-800">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Mint Tokens
                        </h3>
                        <p className="text-zinc-400 mb-6">
                            Create new tokens instantly
                        </p>
                        <Link
                            href="/mint"
                            className="text-blue-400 hover:text-blue-300"
                        >
                            Start Minting →
                        </Link>
                    </div>

                    <div className="p-8 bg-zinc-900 rounded-2xl border border-zinc-800">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Transfer Tokens
                        </h3>
                        <p className="text-zinc-400 mb-6">
                            Send tokens to any address
                        </p>
                        <Link
                            href="/transfer"
                            className="text-blue-400 hover:text-blue-300"
                        >
                            Transfer Now →
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
