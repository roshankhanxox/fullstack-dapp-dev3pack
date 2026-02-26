"use client";

import { useState } from "react";
import { useMintToken } from "../hooks/useMintToken";
import { BackgroundGradient } from "./ui/background-gradient";
import { useTokenBalance } from "@/hooks/useTokenBalance";
import { useAccount } from "wagmi";

export function MintTokenCard() {
    const [amount, setAmount] = useState("");
    const { address, isConnected } = useAccount();
    const { mintTokens, isPending, isConfirming, isSuccess, hash } =
        useMintToken();
    const { refetch: refetchBalance } = useTokenBalance();

    const handleMint = async () => {
        if (!address || !amount) return;

        try {
            await mintTokens(address, amount);
            // Refetch balance after successful mint
            setTimeout(() => refetchBalance(), 10000);
            setAmount(""); // Clear input
        } catch (error) {
            console.error("Mint error:", error);
        }
    };

    if (!isConnected) {
        return null; // Hide if not connected
    }

    return (
        <BackgroundGradient containerClassName="rounded-[22px]">
            <div className="bg-zinc-900 rounded-[18px] p-8">
                <h3 className="text-xl font-semibold text-white mb-6">
                    Mint Tokens
                </h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm text-zinc-400 mb-2">
                            Amount
                        </label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0.0"
                            className="w-full bg-zinc-800 text-white rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                            disabled={isPending || isConfirming}
                        />
                    </div>

                    <button
                        onClick={handleMint}
                        disabled={!amount || isPending || isConfirming}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition"
                    >
                        {isPending && "Confirm in wallet..."}
                        {isConfirming && "Minting..."}
                        {!isPending && !isConfirming && "Mint Tokens"}
                    </button>

                    {isSuccess && (
                        <p className="text-green-400 text-sm text-center">
                            ✓ Tokens minted successfully!
                        </p>
                    )}
                </div>
            </div>
        </BackgroundGradient>
    );
}
