import { TransferTokenCard } from "@/components/transfer-token-card";

export default function TransferPage() {
    return (
        <div className="min-h-screen bg-black">
            <main className="max-w-4xl mx-auto px-4 py-12">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Transfer Tokens</h1>
                    <p className="text-zinc-400">Send tokens to any Ethereum address</p>
                </div>

                <TransferTokenCard />
            </main>
        </div>
    );
}
