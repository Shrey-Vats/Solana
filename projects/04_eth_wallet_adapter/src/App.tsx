import {
  useBalance,
  useConnect,
  useConnectors,
  useDisconnect,
  useSendTransaction,
  useSignMessage,
  useConnection,
} from "wagmi";
import { ArrowRight, FileSignature, LogOut, Send, Wallet, ExternalLink, Loader2 } from "lucide-react";
import { useState } from "react";
import { parseEther, type Address, formatEther } from "viem";

function App() {
  const { address, isConnected } = useConnection();
  const connectors = useConnectors();
  const connect = useConnect();
  const disconnect = useDisconnect();

  // Form States
  const [receiver, setReceiver] = useState("");
  const [message, setMessage] = useState("");
  const [value, setValue] = useState("");

  // Wagmi Hooks
  const { data: balance } = useBalance({ address });
  const { mutate: sendTx, isPending: isSending, data: txHash, error: txError } = useSendTransaction();
  const { mutate: signMsg, isPending: isSigning, data: signature, error: signError } = useSignMessage();

  // Helper to truncate address
  const truncate = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  // --- 1. LOGIN VIEW ---
  if (!isConnected) {
    return (
      <div className="min-h-screen bg-neutral-950 flex items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-300">
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center text-blue-500 mb-6 border border-blue-500/20">
              <Wallet className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Web3 Dashboard</h1>
            <p className="text-neutral-400 mt-2">Connect your wallet to manage assets</p>
          </div>

          <div className="grid gap-3">
            {connectors.map((connector) => (
              <button
                key={connector.uid}
                onClick={() => connect.mutate({ connector })}
                className="flex items-center justify-between p-4 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-xl transition-all group active:scale-[0.98]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-neutral-800 rounded-lg flex items-center justify-center group-hover:bg-neutral-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  </div>
                  <span className="font-medium text-white">{connector.name}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-transform group-hover:translate-x-1" />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- 2. DASHBOARD VIEW ---
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 p-4 md:p-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* TOP BAR / HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-neutral-900/50 border border-neutral-800 p-6 rounded-3xl backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
              {address?.slice(2, 4).toUpperCase()}
            </div>
            <div>
              <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Connected Wallet</p>
              <h2 className="text-lg font-mono font-medium text-white">{truncate(address!)}</h2>
            </div>
          </div>

          <div className="flex items-center gap-6 w-full md:w-auto border-t md:border-t-0 border-neutral-800 pt-4 md:pt-0">
            <div className="text-left md:text-right">
              <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Balance</p>
              <p className="text-2xl font-bold text-blue-400">
                {balance ? `${parseFloat(formatEther(balance.value)).toFixed(4)} ${balance.symbol}` : "---"}
              </p>
            </div>
            <button
              onClick={() => disconnect.mutate()}
              className="p-3 bg-neutral-800 hover:bg-red-500/10 hover:text-red-500 rounded-xl transition-colors"
              title="Disconnect"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* SEND SECTION */}
          <section className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                <Send className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">Send Assets</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Recipient Address</label>
                <input
                  placeholder="0x..."
                  value={receiver}
                  onChange={(e) => setReceiver(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Amount (ETH)</label>
                <input
                  type="number"
                  placeholder="0.0"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all font-mono"
                />
              </div>
              
              <button
                disabled={isSending || !receiver || !value}
                onClick={() => sendTx({ to: receiver as Address, value: parseEther(value) })}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2"
              >
                {isSending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Send Transaction"}
              </button>

              {txHash && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center justify-between">
                  <span className="text-sm text-emerald-500 font-medium">Transaction Sent!</span>
                  <a href={`https://etherscan.io/tx/${txHash}`} target="_blank" className="text-emerald-500 hover:underline flex items-center gap-1 text-xs">
                    View <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
              {txError && <p className="text-xs text-red-400 px-2">Error: {txError.message.split('.')[0]}</p>}
            </div>
          </section>

          {/* SIGN SECTION */}
          <section className="bg-neutral-900 border border-neutral-800 rounded-3xl p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                <FileSignature className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-white">Sign Message</h3>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Message</label>
                <textarea
                  placeholder="Verify ownership of this wallet..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full h-40 bg-neutral-950 border border-neutral-800 rounded-xl p-4 text-white focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 outline-none transition-all resize-none"
                />
              </div>
              
              <button
                disabled={isSigning || !message}
                onClick={() => signMsg({ message })}
                className="w-full py-4 bg-neutral-800 hover:bg-neutral-700 disabled:opacity-50 text-white font-bold rounded-2xl border border-neutral-700 transition-all flex items-center justify-center gap-2"
              >
                {isSigning ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign Message"}
              </button>

              {signature && (
                <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                  <p className="text-xs text-purple-400 font-mono break-all line-clamp-2">Sig: {signature}</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;