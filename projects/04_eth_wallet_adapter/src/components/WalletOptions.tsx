import { useConnect, useConnectors } from "wagmi";
import { Wallet, ArrowRight } from "lucide-react";

const WalletOptions = () => {
  const connectors = useConnectors();
  const { mutate } = useConnect();

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] w-full gap-6">
      <div className="text-center space-y-2">
        <div className="mx-auto w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 mb-4">
          <Wallet className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-bold text-white">Connect Wallet</h2>
        <p className="text-gray-400">Choose a wallet to get started</p>
      </div>

      <div className="grid grid-cols-1 gap-3 w-full max-w-xs">
        {connectors.map((connector) => (
          <button
            key={connector.uid}
            onClick={() => mutate({ connector })}
            className="flex items-center justify-between w-full px-5 py-4 bg-gray-800 hover:bg-gray-700 text-white rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all group"
          >
            <span className="font-semibold">{connector.name}</span>
            <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default WalletOptions;