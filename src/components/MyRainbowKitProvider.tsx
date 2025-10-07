"use client";
import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { createWalletConnectors, WalletConnector } from "../utils/walletConnectors";
import { MyRainbowKitProviderProps } from "../types";

// 钱包连接状态接口
export interface WalletState {
  isConnected: boolean;
  address?: string;
  chainId?: number;
  connector?: WalletConnector;
  balance?: string;
  error?: string;
}

// 创建上下文
const MyRainbowKitContext = createContext<{
  appName: string;
  projectId?: string;
  walletState: WalletState;
  connectWallet: (connectorId: string) => Promise<void>;
  disconnectWallet: () => Promise<void>;
  switchChain: (chainId: number) => Promise<void>;
  refreshBalance: () => Promise<void>;
  connectors: WalletConnector[];
} | null>(null);

// 自定义 Hook
export const useMyRainbowKit = () => {
  const context = useContext(MyRainbowKitContext);
  if (!context) {
    throw new Error("useMyRainbowKit must be used within MyRainbowKitProvider");
  }
  return context;
};

export const MyRainbowKitProvider: React.FC<MyRainbowKitProviderProps> = ({
  children,
  appName = "My RainbowKit App",
  projectId,
}) => {
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
  });

  const connectors = createWalletConnectors();

  // 连接钱包
  const connectWallet = useCallback(
    async (connectorId: string) => {
      try {
        setWalletState((prev) => ({ ...prev, error: undefined }));

        const connector = connectors.find((c) => c.id === connectorId);
        if (!connector) {
          throw new Error(`Wallet connector ${connectorId} not found`);
        }

        if (!connector.isInstalled()) {
          throw new Error(`${connector.name} is not installed. Please install it first.`);
        }

        const result = await connector.connect();

        setWalletState({
          isConnected: true,
          address: result.address,
          chainId: result.chainId,
          connector,
          error: undefined,
        });

        // 获取余额
        if (connector.getBalance) {
          try {
            const balance = await connector.getBalance(result.address);
            setWalletState((prev) => ({ ...prev, balance }));
          } catch (error) {
            console.warn("Failed to get balance:", error);
          }
        }
      } catch (error: any) {
        setWalletState((prev) => ({
          ...prev,
          error: error.message || "Failed to connect wallet",
        }));
      }
    },
    [connectors]
  );

  // 断开钱包连接
  const disconnectWallet = useCallback(async () => {
    try {
      if (walletState.connector) {
        await walletState.connector.disconnect();
      }

      setWalletState({
        isConnected: false,
      });
    } catch (error: any) {
      console.error("Failed to disconnect wallet:", error);
    }
  }, [walletState.connector]);

  // 切换链
  const switchChain = useCallback(
    async (chainId: number) => {
      try {
        if (!walletState.connector || !walletState.connector.switchChain) {
          throw new Error("Current wallet does not support chain switching");
        }

        await walletState.connector.switchChain(chainId);

        setWalletState((prev) => ({
          ...prev,
          chainId,
          error: undefined,
        }));
      } catch (error: any) {
        setWalletState((prev) => ({
          ...prev,
          error: error.message || "Failed to switch chain",
        }));
      }
    },
    [walletState.connector]
  );

  // 刷新余额
  const refreshBalance = useCallback(async () => {
    if (!walletState.connector || !walletState.address || !walletState.connector.getBalance) {
      return;
    }

    try {
      const balance = await walletState.connector.getBalance(walletState.address);
      setWalletState((prev) => ({ ...prev, balance }));
    } catch (error) {
      console.warn("Failed to refresh balance:", error);
    }
  }, [walletState.connector, walletState.address]);

  // 监听账户变化
  useEffect(() => {
    if (!walletState.connector || !walletState.isConnected) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        setWalletState({ isConnected: false });
      } else if (accounts[0] !== walletState.address) {
        setWalletState((prev) => ({ ...prev, address: accounts[0] }));
      }
    };

    const handleChainChanged = (chainId: string) => {
      setWalletState((prev) => ({ ...prev, chainId: parseInt(chainId, 16) }));
    };

    // 监听事件
    if (typeof window !== "undefined" && (window as any).ethereum) {
      (window as any).ethereum.on("accountsChanged", handleAccountsChanged);
      (window as any).ethereum.on("chainChanged", handleChainChanged);

      return () => {
        (window as any).ethereum.removeListener("accountsChanged", handleAccountsChanged);
        (window as any).ethereum.removeListener("chainChanged", handleChainChanged);
      };
    }
  }, [walletState.connector, walletState.isConnected, walletState.address]);

  // 上下文值
  const contextValue = {
    appName,
    projectId,
    walletState,
    connectWallet,
    disconnectWallet,
    switchChain,
    refreshBalance,
    connectors,
  };

  return <MyRainbowKitContext.Provider value={contextValue}>{children}</MyRainbowKitContext.Provider>;
};
