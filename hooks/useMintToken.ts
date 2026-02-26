import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { TOKEN_CONTRACT } from "../app/contracts/config";
import { parseUnits } from "viem";

export function useMintToken() {
    const { data: hash, writeContract, isPending } = useWriteContract();

    const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt(
        { hash },
    );

    const mintTokens = async (to: string, amount: string) => {
        try {
            // Convert human-readable amount to wei
            const amountInWei = parseUnits(amount, 18);

            writeContract({
                ...TOKEN_CONTRACT,
                functionName: "mint",
                args: [to as `0x${string}`, amountInWei],
            });
        } catch (error) {
            console.error("Mint failed:", error);
            throw error;
        }
    };

    return {
        mintTokens,
        isPending, // Waiting for user to confirm in wallet
        isConfirming, // Transaction submitted, waiting for block confirmation
        isSuccess, // Transaction confirmed on blockchain
        hash, // Transaction hash (for Etherscan link)
    };
}
