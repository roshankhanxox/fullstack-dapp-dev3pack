"use client";

import { useState } from "react";
import { useTransferToken } from "@/hooks/useTransferToken";
import { useTokenBalance } from "@/hooks/useTokenBalance";
import { BackgroundGradient } from "./ui/background-gradient";
import { useAccount } from "wagmi";
import { isAddress } from "viem";

export function TransferTokenCard() {
    const [recipient, setRecipient] = useState("");
    const [amount, setAmount] = useState("");
    const { isConnected } = useAccount();
    const { transferTokens, isPending, isConfirming, isSuccess, hash } =
        useTransferToken();
    const { refetch: refetchBalance } = useTokenBalance();

    const isValidAddress = recipient ? isAddress(recipient) : true;

    const handleTransfer = async () => {
        if (!recipient || !amount || !isValidAddress) return;

        try {
            await transferTokens(recipient, amount);
            setTimeout(() => refetchBalance(), 2000);
            setRecipient("");
            setAmount("");
        } catch (error) {
            console.error("Transfer error:", error);
        }
    };

    if (!isConnected) {
        return null;
    }

    return (
        <BackgroundGradient containerClassName="rounded-[22px]">
            <div className="bg-zinc-900 rounded-[18px] p-8">
                <h3 className="text-xl font-semibold text-white mb-6">
                    Transfer Tokens
                </h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm text-zinc-400 mb-2">
                            Recipient Address
                        </label>
                        <input
                            type="text"
                            value={recipient}
                            onChange={(e) => setRecipient(e.target.value)}
                            placeholder="0x..."
                            className={`w-full bg-zinc-800 text-white rounded-lg px-4 py-3 outline-none ${
                                !isValidAddress
                                    ? "ring-2 ring-red-500"
                                    : "focus:ring-2 focus:ring-blue-500"
                            }`}
                            disabled={isPending || isConfirming}
                        />
                        {!isValidAddress && (
                            <p className="text-red-400 text-xs mt-1">
                                Invalid address
                            </p>
                        )}
                    </div>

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
                        onClick={handleTransfer}
                        disabled={
                            !recipient ||
                            !amount ||
                            !isValidAddress ||
                            isPending ||
                            isConfirming
                        }
                        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-zinc-700 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition"
                    >
                        {isPending && "Confirm in wallet..."}
                        {isConfirming && "Transferring..."}
                        {!isPending && !isConfirming && "Transfer Tokens"}
                    </button>

                    {isSuccess && hash && (
                        <div className="space-y-2">
                            <p className="text-green-400 text-sm text-center">
                                ✓ Transfer successful!
                            </p>
                            <a
                                href={`https://sepolia.etherscan.io/tx/${hash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block text-blue-400 hover:text-blue-300 text-xs text-center underline"
                            >
                                View on Etherscan →
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </BackgroundGradient>
    );
}
