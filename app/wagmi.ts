import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { sepolia, mainnet, base } from "wagmi/chains";

export const config = getDefaultConfig({
    appName: "Token",
    projectId: "d8d4a6c0c4f84f6b9f0f1f5a4d0a0d1d6a1b1c1e",
    chains: [mainnet, sepolia, base],
    ssr: true,
});
