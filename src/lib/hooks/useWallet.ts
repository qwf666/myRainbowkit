import { useMyRainbowKit } from "../components/MyRainbowKitProvider";

export const useWallet = () => {
  const { appName, projectId, walletState, connectWallet, disconnectWallet, switchChain, refreshBalance, connectors } =
    useMyRainbowKit();

  return {
    // 基本信息
    address: walletState.address,
    isConnected: walletState.isConnected,
    chainId: walletState.chainId,
    balance: walletState.balance,
    error: walletState.error,
    appName,
    projectId,

    // 连接方法
    connect: connectWallet,
    disconnect: disconnectWallet,
    switchChain,
    refreshBalance,

    // 状态
    isPending: false, // 简化实现，不处理pending状态
    connectors,

    // 便捷方法
    connectWallet: (connectorId: string) => {
      connectWallet(connectorId);
    },

    // 获取钱包信息
    getWalletInfo: () => {
      if (!walletState.isConnected || !walletState.address) return null;

      return {
        address: walletState.address,
        chainId: walletState.chainId,
        balance: walletState.balance,
        isConnected: walletState.isConnected,
        connector: walletState.connector?.name,
      };
    },

    // 获取链名称
    getChainName: (chainId?: number) => {
      const chainNames: Record<number, string> = {
        1: "Ethereum",
        137: "Polygon",
        42161: "Arbitrum",
        10: "Optimism",
      };
      return chainNames[chainId || walletState.chainId || 1] || "Unknown";
    },

    // 格式化地址
    formatAddress: (address?: string) => {
      const addr = address || walletState.address;
      if (!addr) return "";
      return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
    },
  };
};
