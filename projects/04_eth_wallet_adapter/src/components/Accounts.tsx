import { useState } from "react";
import { parseEther, type Address } from "viem";
import {
  useBalance,
  useConnection,
  useDisconnect,
  useSendTransaction,
  useSignMessage,
   // Added this to check connection status cleanly
} from "wagmi";
import { Send, FileSignature, Wallet, LogOut } from "lucide-react";
import WalletOptions from "./WalletOptions"; // Ensure this import path is correct

const Account = () => {
  // --- STATE ---
  let [reciver, setReciver] = useState("");
  let [message, setMessage] = useState("");
  let [value, setValue] = useState("");

  // --- HOOKS ---
  const { address, isConnected } = useConnection(); // Check if user is actually connected
  
  const Disconnect = useDisconnect();
  const balance = useBalance({ address });
  const sendTransaction = useSendTransaction();
  const signMessage = useSignMessage();

  // --- RENDER: If not connected, show Wallet Options ---
  if (!isConnected) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-4">
        <WalletOptions />
      </div>
    );
  }

  // --- RENDER: If connected, show Dashboard ---
  return (
    <div >
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* HEADER CARD */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-neutral-400 text-sm font-medium uppercase tracking-wider">
              <Wallet className="w-4 h-4" />
              <span>Wallet Address</span>
            </div>
            <h1 className="text-xl md:text-3xl font-bold break-all font-mono tracking-tight text-white">
              {address}
            </h1>
          </div>

          <div className="flex flex-col items-end gap-4 w-full md:w-auto">
            <div className="text-right">
              <div className="text-neutral-400 text-sm font-medium uppercase tracking-wider mb-1">
                Total Balance
              </div>
              <div className="text-3xl font-bold text-blue-400">
                 {/* Logic fix: Display generic 'Loading' if data isn't ready yet */}
                 {balance.data ? (
                    <span>
                      {(Number(balance.data.value) / Math.pow(10, balance.data.decimals)).toFixed(4)} <span className="text-lg text-neutral-500">{balance.data.symbol}</span>
                    </span>
                 ) : (
                   <span className="text-neutral-600 animate-pulse">Loading...</span>
                 )}
              </div>
            </div>
            <button 
              onClick={() => Disconnect.mutate()}
              className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-lg text-sm font-bold border border-red-500/20 transition-all flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Disconnect
            </button>
          </div>
        </div>

        {/* ACTIONS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* SEND TRANSACTION */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-lg flex flex-col gap-6">
            <div className="flex items-center gap-3 border-b border-neutral-800 pb-4">
              <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400">
                <Send className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold">Send Transaction</h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs text-neutral-400 ml-1">Receiver Address</label>
                <input
                  type="text"
                  placeholder="0x..."
                  value={reciver}
                  onChange={(e) => setReciver(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all font-mono"
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-xs text-neutral-400 ml-1">Amount (ETH)</label>
                <input
                  type="text"
                  placeholder="0.00"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  className="w-full bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all font-mono"
                />
              </div>

              <button 
                onClick={() => sendTransaction.mutate({
                  to: reciver as Address,
                  value: parseEther(value || "0") // Safety check for empty string
                })}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98]"
              >
                {sendTransaction.isPending ? "Confirming..." : "Send Now"}
              </button>

              {sendTransaction.data && (
                <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <p className="text-xs text-green-400 font-mono break-all">
                    Tx: {sendTransaction.data}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* SIGN MESSAGE */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-lg flex flex-col gap-6">
            <div className="flex items-center gap-3 border-b border-neutral-800 pb-4">
              <div className="bg-purple-500/20 p-2 rounded-lg text-purple-400">
                <FileSignature className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold">Sign Message</h2>
            </div>

            <div className="flex-1 flex flex-col gap-4">
               <div className="space-y-1 flex-1">
                <label className="text-xs text-neutral-400 ml-1">Message Content</label>
                <textarea 
                  placeholder="Type a message to sign..."
                  value={message} 
                  onChange={e => setMessage(e.target.value)}
                  className="w-full h-32 bg-neutral-950 border border-neutral-800 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all resize-none"
                />
              </div>

              <button 
                onClick={() => signMessage.mutate({ message })}
                className="w-full py-3 bg-neutral-800 hover:bg-neutral-700 text-white font-bold rounded-xl border border-neutral-700 hover:border-neutral-600 transition-all active:scale-[0.98]"
              >
                 {signMessage.isPending ? "Signing..." : "Sign Message"}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Account;