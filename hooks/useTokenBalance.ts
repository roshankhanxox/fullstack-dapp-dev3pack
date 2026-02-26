import { useReadContract, useAccount } from "wagmi";
import { TOKEN_CONTRACT } from "../app/contracts/config";
import { formatUnits } from "viem";
import { use } from "react";

export function useTokenBalance() {
    const { address, isConnected } = useAccount();

    const { data, refetch,isLoading } = useReadContract({
        ...TOKEN_CONTRACT,
        functionName: "balanceOf",
        args: [address],
        query: {
            enabled: !!address,
        },
    });

    const formattedBalance = data ? formatUnits(data as bigint, 18) : "0";

    return {
        balance: formattedBalance,
        rawbalance: data,
        isLoading,
        refetch
    }
}
