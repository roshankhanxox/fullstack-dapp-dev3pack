import { MintTokenCard } from "@/components/mint-token-card";

export default function MintPage() {
    return (
        <div className="min-h-screen bg-black">
            <main className="max-w-4xl mx-auto px-4 py-12">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        Mint Tokens
                    </h1>
                    <p className="text-zinc-400">
                        Create new tokens and add them to your wallet
                    </p>
                </div>

                <MintTokenCard />
            </main>
        </div>
    );
}
