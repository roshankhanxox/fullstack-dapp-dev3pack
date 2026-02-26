import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { TOKEN_CONTRACT } from "../app/contracts/config";
import { parseUnits } from "viem"


export function useTransferToken() {
    const { data: hash, writeContract, isPending } = useWriteContract();

    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt(
        {
            hash,
        },
    );

    const transferTokens = async (to: string, amount: string) => {
        try {
            const amountInWei = parseUnits(amount, 18);

            writeContract({
                ...TOKEN_CONTRACT,
                functionName: "transfer",
                args: [to as `0x${string}`, amountInWei],
            });
        } catch (error) {
            console.error("Transfer failed:", error);
            throw error;
        }
    };

    return {
        transferTokens,
        isPending,
        isConfirming,
        isSuccess,
        hash,
    };
}
