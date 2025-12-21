import { createConfig, http, injected } from "wagmi"
import { base, mainnet } from "wagmi/chains";
import { metaMask, safe, walletConnect } from "wagmi/connectors";

const projectId = '4b7e085ebc15197df010b3fe533661f7';

export const config = createConfig({
    chains: [mainnet, base],
    connectors: [
        injected(),
        walletConnect({projectId}),
        metaMask(),
        safe()
    ],
    transports: {
        [mainnet.id]: http(),
        [base.id]: http()
    }
})