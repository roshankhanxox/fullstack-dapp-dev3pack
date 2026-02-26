"use client";

import { useTokenBalance } from "../hooks/useTokenBalance";
import { BackgroundGradient } from "./ui/background-gradient";
import { useAccount } from "wagmi";

export function TokenBalanceCard() {
    const {balance, isLoading, refetch} = useTokenBalance();
    const { isConnected,address } = useAccount();

    if (!isConnected) {
        return (
      <BackgroundGradient containerClassName="rounded-[22px]">
        <div className="bg-zinc-900 rounded-[18px] p-8 text-center">
          <p className="text-zinc-400">Connect wallet to view balance</p>
        </div>
      </BackgroundGradient>
    );
    }

    return (
    <BackgroundGradient containerClassName="rounded-[22px]">
      <div className="bg-zinc-900 rounded-[18px] p-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white">Your Balance</h3>
          <button
            onClick={() => refetch()}
            className="text-sm text-blue-400 hover:text-blue-300 transition"
          >
            Refresh
          </button>
        </div>

        {isLoading ? (
          <div className="animate-pulse">
            <div className="h-12 bg-zinc-800 rounded w-32" />
          </div>
        ) : (
          <div>
            <p className="text-4xl font-bold text-white mb-2">{balance}</p>
            <p className="text-sm text-zinc-400">SMPL Tokens</p>
          </div>
        )}
      </div>
    </BackgroundGradient>
  );
}