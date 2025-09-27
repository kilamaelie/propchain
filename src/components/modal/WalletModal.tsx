import React from "react";
import { useWallet } from "../../context/WalletContext";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const WalletModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { account, chainId, connectWallet, disconnectWallet } = useWallet();
  if (!isOpen) return null;

  const short = (a: string) => a.slice(0, 6) + "..." + a.slice(-4);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
      <div className="relative bg-white rounded-xl shadow-2xl p-6 w-96">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
          Wallet
        </h2>

        {account ? (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-500">Connected Address</p>
              <p className="font-mono text-sm break-all">{account}</p>
              <p className="mt-1 text-sm text-gray-600">({short(account)})</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <p className="text-sm text-gray-500">Network Chain ID</p>
              <p className="font-mono">{chainId || "Unknown"}</p>
            </div>

            <button
              onClick={() => {
                disconnectWallet();
                onClose();
              }}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Disconnect
            </button>
          </div>
        ) : (
          <button
            onClick={async () => {
              await connectWallet();
              onClose();
            }}
            className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Connect with MetaMask
          </button>
        )}
      </div>
    </div>
  );
};
