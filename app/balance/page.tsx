import { TokenBalanceCard } from "@/components/token-balance-card";

export default function BalancePage() {
    return (
        <div className="min-h-screen bg-black">
            <main className="max-w-4xl mx-auto px-4 py-12">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        Token Balance
                    </h1>
                    <p className="text-zinc-400">
                        View your current token holdings
                    </p>
                </div>

                <TokenBalanceCard />
            </main>
        </div>
    );
}
