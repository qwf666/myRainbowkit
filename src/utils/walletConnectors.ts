import { createWalletClient, custom, getAddress, formatUnits } from "viem";
import { mainnet, polygon, arbitrum, optimism } from "viem/chains";

export interface WalletInfo {
  id: string;
  name: string;
  icon: string;
  downloadUrl: string;
  isInstalled: boolean;
}

export interface WalletConnector {
  id: string;
  name: string;
  icon: string;
  downloadUrl: string;
  isInstalled: () => boolean;
  connect: () => Promise<{
    address: string;
    chainId: number;
    provider: any;
  }>;
  disconnect: () => Promise<void>;
  switchChain?: (chainId: number) => Promise<void>;
  getBalance?: (address: string) => Promise<string>;
}

// 检查钱包是否已安装
const isWalletInstalled = (walletName: string): boolean => {
  if (typeof window === "undefined") return false;

  switch (walletName) {
    case "MetaMask":
      return !!(window as any).ethereum?.isMetaMask;
    case "OKX Wallet":
      return !!(window as any).okxwallet;
    case "Phantom":
      return !!(window as any).phantom?.ethereum;
    case "Coinbase Wallet":
      return !!(window as any).ethereum?.isCoinbaseWallet;
    default:
      return false;
  }
};

// 获取钱包提供者
const getWalletProvider = (walletName: string) => {
  if (typeof window === "undefined") return null;

  switch (walletName) {
    case "MetaMask":
      return (window as any).ethereum;
    case "OKX Wallet":
      return (window as any).okxwallet;
    case "Phantom":
      return (window as any).phantom?.ethereum;
    case "Coinbase Wallet":
      return (window as any).ethereum;
    default:
      return null;
  }
};

// MetaMask 连接器
export const createMetaMaskConnector = (): WalletConnector => ({
  id: "metamask",
  name: "MetaMask",
  icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iMTYiIGZpbGw9IiNFMjc2RjEiLz4KPHBhdGggZD0iTTI0LjU1IDQuNUwyMC4xIDguOTVMMjEuNDUgMTAuM0wyNS45IDUuODVMMjQuNTUgNC41WiIgZmlsbD0iI0ZGRiIvPgo8cGF0aCBkPSJNNy40NSA0LjVMMTEuOSA4Ljk1TDEwLjU1IDEwLjNMNi4xIDUuODVMNy40NSA0LjVaIiBmaWxsPSIjRkZGIi8+CjxwYXRoIGQ9Ik0yMC4xIDEwLjNMMjEuNDUgMTEuNjVMMjUuOSA3LjJMMjQuNTUgNS44NUwyMC4xIDEwLjNaIiBmaWxsPSIjRkZGIi8+CjxwYXRoIGQ9Ik0xMS45IDEwLjNMMTAuNTUgMTEuNjVMNi4xIDcuMkw3LjQ1IDUuODVMMTEuOSAxMC4zWiIgZmlsbD0iI0ZGRiIvPgo8cGF0aCBkPSJNMTEuOSAxMS42NUwyMC4xIDExLjY1TDE5LjI1IDEyLjVMMTIuNzUgMTIuNUwxMS45IDExLjY1WiIgZmlsbD0iI0ZGRiIvPgo8L3N2Zz4K",
  downloadUrl: "https://metamask.io/download/",
  isInstalled: () => isWalletInstalled("MetaMask"),
  connect: async () => {
    const provider = getWalletProvider("MetaMask");
    if (!provider) throw new Error("MetaMask not installed");

    const accounts = await provider.request({ method: "eth_requestAccounts" });
    const chainId = await provider.request({ method: "eth_chainId" });

    return {
      address: accounts[0],
      chainId: parseInt(chainId, 16),
      provider,
    };
  },
  disconnect: async () => {
    // MetaMask 没有标准的断开连接方法
    console.log("MetaMask disconnect");
  },
  switchChain: async (chainId: number) => {
    const provider = getWalletProvider("MetaMask");
    if (!provider) throw new Error("MetaMask not installed");

    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });
    } catch (error: any) {
      if (error.code === 4902) {
        // 链不存在，尝试添加链
        const chainConfig = getChainConfig(chainId);
        await provider.request({
          method: "wallet_addEthereumChain",
          params: [chainConfig],
        });
      } else {
        throw error;
      }
    }
  },
  getBalance: async (address: string) => {
    const provider = getWalletProvider("MetaMask");
    if (!provider) throw new Error("MetaMask not installed");

    const balance = await provider.request({
      method: "eth_getBalance",
      params: [address, "latest"],
    });

    return formatUnits(BigInt(balance), 18);
  },
});

// OKX Wallet 连接器
export const createOKXConnector = (): WalletConnector => ({
  id: "okx",
  name: "OKX Wallet",
  icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iMTYiIGZpbGw9IiMwMDAwMDAiLz4KPHBhdGggZD0iTTE2IDhMMjAgMTJMMTYgMTZMMTIgMTJMMTYgOFoiIGZpbGw9IiNGRkYiLz4KPHBhdGggZD0iTTE2IDE2TDIwIDIwTDE2IDI0TDEyIDIwTDE2IDE2WiIgZmlsbD0iI0ZGRiIvPgo8L3N2Zz4K",
  downloadUrl: "https://www.okx.com/web3",
  isInstalled: () => isWalletInstalled("OKX Wallet"),
  connect: async () => {
    const provider = getWalletProvider("OKX Wallet");
    if (!provider) throw new Error("OKX Wallet not installed");

    const accounts = await provider.request({ method: "eth_requestAccounts" });
    const chainId = await provider.request({ method: "eth_chainId" });

    return {
      address: accounts[0],
      chainId: parseInt(chainId, 16),
      provider,
    };
  },
  disconnect: async () => {
    console.log("OKX Wallet disconnect");
  },
  switchChain: async (chainId: number) => {
    const provider = getWalletProvider("OKX Wallet");
    if (!provider) throw new Error("OKX Wallet not installed");

    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });
    } catch (error: any) {
      if (error.code === 4902) {
        const chainConfig = getChainConfig(chainId);
        await provider.request({
          method: "wallet_addEthereumChain",
          params: [chainConfig],
        });
      } else {
        throw error;
      }
    }
  },
  getBalance: async (address: string) => {
    const provider = getWalletProvider("OKX Wallet");
    if (!provider) throw new Error("OKX Wallet not installed");

    const balance = await provider.request({
      method: "eth_getBalance",
      params: [address, "latest"],
    });

    return formatUnits(BigInt(balance), 18);
  },
});

// Phantom 连接器
export const createPhantomConnector = (): WalletConnector => ({
  id: "phantom",
  name: "Phantom",
  icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iMTYiIGZpbGw9IiM1NDJCRUEiLz4KPHBhdGggZD0iTTE2IDhMMjAgMTJMMTYgMTZMMTIgMTJMMTYgOFoiIGZpbGw9IiNGRkYiLz4KPHBhdGggZD0iTTE2IDE2TDIwIDIwTDE2IDI0TDEyIDIwTDE2IDE2WiIgZmlsbD0iI0ZGRiIvPgo8L3N2Zz4K",
  downloadUrl: "https://phantom.app/",
  isInstalled: () => isWalletInstalled("Phantom"),
  connect: async () => {
    const provider = getWalletProvider("Phantom");
    if (!provider) throw new Error("Phantom not installed");

    const accounts = await provider.request({ method: "eth_requestAccounts" });
    const chainId = await provider.request({ method: "eth_chainId" });

    return {
      address: accounts[0],
      chainId: parseInt(chainId, 16),
      provider,
    };
  },
  disconnect: async () => {
    console.log("Phantom disconnect");
  },
  switchChain: async (chainId: number) => {
    const provider = getWalletProvider("Phantom");
    if (!provider) throw new Error("Phantom not installed");

    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });
    } catch (error: any) {
      if (error.code === 4902) {
        const chainConfig = getChainConfig(chainId);
        await provider.request({
          method: "wallet_addEthereumChain",
          params: [chainConfig],
        });
      } else {
        throw error;
      }
    }
  },
  getBalance: async (address: string) => {
    const provider = getWalletProvider("Phantom");
    if (!provider) throw new Error("Phantom not installed");

    const balance = await provider.request({
      method: "eth_getBalance",
      params: [address, "latest"],
    });

    return formatUnits(BigInt(balance), 18);
  },
});

// Coinbase Wallet 连接器
export const createCoinbaseConnector = (): WalletConnector => ({
  id: "coinbase",
  name: "Coinbase Wallet",
  icon: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iMTYiIGZpbGw9IiMwMDUyRkYiLz4KPHBhdGggZD0iTTE2IDhMMjAgMTJMMTYgMTZMMTIgMTJMMTYgOFoiIGZpbGw9IiNGRkYiLz4KPHBhdGggZD0iTTE2IDE2TDIwIDIwTDE2IDI0TDEyIDIwTDE2IDE2WiIgZmlsbD0iI0ZGRiIvPgo8L3N2Zz4K",
  downloadUrl: "https://www.coinbase.com/wallet",
  isInstalled: () => isWalletInstalled("Coinbase Wallet"),
  connect: async () => {
    const provider = getWalletProvider("Coinbase Wallet");
    if (!provider) throw new Error("Coinbase Wallet not installed");

    const accounts = await provider.request({ method: "eth_requestAccounts" });
    const chainId = await provider.request({ method: "eth_chainId" });

    return {
      address: accounts[0],
      chainId: parseInt(chainId, 16),
      provider,
    };
  },
  disconnect: async () => {
    console.log("Coinbase Wallet disconnect");
  },
  switchChain: async (chainId: number) => {
    const provider = getWalletProvider("Coinbase Wallet");
    if (!provider) throw new Error("Coinbase Wallet not installed");

    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      });
    } catch (error: any) {
      if (error.code === 4902) {
        const chainConfig = getChainConfig(chainId);
        await provider.request({
          method: "wallet_addEthereumChain",
          params: [chainConfig],
        });
      } else {
        throw error;
      }
    }
  },
  getBalance: async (address: string) => {
    const provider = getWalletProvider("Coinbase Wallet");
    if (!provider) throw new Error("Coinbase Wallet not installed");

    const balance = await provider.request({
      method: "eth_getBalance",
      params: [address, "latest"],
    });

    return formatUnits(BigInt(balance), 18);
  },
});

// 获取链配置
const getChainConfig = (chainId: number) => {
  const chainConfigs: Record<number, any> = {
    1: {
      chainId: "0x1",
      chainName: "Ethereum Mainnet",
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      rpcUrls: ["https://mainnet.infura.io/v3/"],
      blockExplorerUrls: ["https://etherscan.io"],
    },
    137: {
      chainId: "0x89",
      chainName: "Polygon Mainnet",
      nativeCurrency: { name: "MATIC", symbol: "MATIC", decimals: 18 },
      rpcUrls: ["https://polygon-rpc.com/"],
      blockExplorerUrls: ["https://polygonscan.com"],
    },
    42161: {
      chainId: "0xa4b1",
      chainName: "Arbitrum One",
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      rpcUrls: ["https://arb1.arbitrum.io/rpc"],
      blockExplorerUrls: ["https://arbiscan.io"],
    },
    10: {
      chainId: "0xa",
      chainName: "Optimism",
      nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
      rpcUrls: ["https://mainnet.optimism.io"],
      blockExplorerUrls: ["https://optimistic.etherscan.io"],
    },
  };

  return chainConfigs[chainId] || chainConfigs[1];
};

// 创建所有连接器
export const createWalletConnectors = (): WalletConnector[] => [
  createMetaMaskConnector(),
  createOKXConnector(),
  createPhantomConnector(),
  createCoinbaseConnector(),
];

// 获取支持的钱包列表
export const getSupportedWallets = (): WalletInfo[] => {
  const connectors = createWalletConnectors();
  return connectors.map((connector) => ({
    id: connector.id,
    name: connector.name,
    icon: connector.icon,
    downloadUrl: connector.downloadUrl,
    isInstalled: connector.isInstalled(),
  }));
};
