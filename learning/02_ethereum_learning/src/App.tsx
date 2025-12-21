// crearing client

import { config } from "../config.ts";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { createPublicClient, http, type Address } from "viem";
import { mainnet } from "viem/chains";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const client = createPublicClient({
  chain: mainnet,
  transport: http(),
});

const getBalance = async (address: Address) => {
  const balance = await client.getBalance({ address: address });
  return balance.toString();
};

const getCurrentBlock = async () => {
  const block = await client.getBlockNumber();
  return block.toString();
};

const queryClient = new QueryClient();

export default function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <Todos />
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export function Todos() {
  const [address, setAddress] = useState("");

  const balanceQuery = useQuery({
    queryKey: ["balance", address],
    queryFn: () => getBalance(address as Address),
    enabled: false,
  });
  const blockQuery = useQuery({
    queryKey: ["currentBlock"],
    queryFn: getCurrentBlock,
    enabled: false,
  });

  return (
    <div>
      {balanceQuery.isFetched ? (
        <h1>Balance: {balanceQuery.data}</h1>
      ) : (
        <h1>Loading....</h1>
      )}
      {blockQuery.isFetched ? (
        <h1>Currect Block: {blockQuery.data}</h1>
      ) : (
        <h1>Loading....</h1>
      )}
      <div>
        <input
          type="text"
          placeholder="Enter wallet address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <button
          onClick={() => {
            if (!address) return;
            balanceQuery.refetch();
          }}
        >
          Get balance
        </button>
        <button onClick={() => blockQuery.refetch()}>Current Block</button>
      </div>
    </div>
  );
}
