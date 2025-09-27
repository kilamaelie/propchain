import  { createContext, useContext, useState, useEffect, ReactNode } from "react";

type WalletContextType = {
  account: string | null;
  chainId: string | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
};

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider = ({ children }: { children: ReactNode }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [chainId, setChainId] = useState<string | null>(null);

  useEffect(() => {
    const { ethereum } = window as any;
    if (ethereum) {
      // auto-connect if already authorized
      ethereum.request({ method: "eth_accounts" }).then((accounts: string[]) => {
        if (accounts.length > 0) setAccount(accounts[0]);
      });

      ethereum.request({ method: "eth_chainId" }).then((id: string) => setChainId(id));

      // listen for account/chain changes
      ethereum.on("accountsChanged", (accounts: string[]) => {
        setAccount(accounts.length > 0 ? accounts[0] : null);
      });
      ethereum.on("chainChanged", (id: string) => setChainId(id));
    }
  }, []);

  const connectWallet = async () => {
    try {
      if (!(window as any).ethereum) {
        alert("Please install MetaMask: https://metamask.io/");
        return;
      }

      const accounts: string[] = await (window as any).ethereum.request({
        method: "eth_requestAccounts",
      });
      const id: string = await (window as any).ethereum.request({
        method: "eth_chainId",
      });

      if (accounts.length > 0) {
        setAccount(accounts[0]);
        setChainId(id);
      }
    } catch (error: any) {
      if (error.code === 4001) {
        alert("Connection request rejected.");
      } else {
        console.error(error);
        alert("Failed to connect wallet.");
      }
    }
  };

  const disconnectWallet = () => {
    setAccount(null);
    setChainId(null);
  };

  return (
    <WalletContext.Provider value={{ account, chainId, connectWallet, disconnectWallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) throw new Error("useWallet must be used within WalletProvider");
  return context;
};
