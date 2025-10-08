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


// 增强的 Coinbase Wallet 检测函数
const isCoinbaseWalletInstalled = (): boolean => {
  if (typeof window === "undefined") return false;
  
  const ethereum = (window as any).ethereum;
  
  // 方法1: 直接检测 isCoinbaseWallet
  if (ethereum?.isCoinbaseWallet) {
    return true;
  }
  
  // 方法2: 检测 isCoinbase
  if (ethereum?.isCoinbase) {
    return true;
  }
  
  // 方法3: 检测 coinbaseWalletExtension
  if ((window as any).coinbaseWalletExtension) {
    return true;
  }
  
  // 方法4: 在 providers 数组中查找
  if (Array.isArray(ethereum?.providers)) {
    const coinbaseProvider = ethereum.providers.find((provider: any) => 
      provider.isCoinbaseWallet || provider.isCoinbase
    );
    if (coinbaseProvider) {
      return true;
    }
  }
  
  // 方法5: 检测 Coinbase Wallet 特有的方法
  if (ethereum && typeof ethereum.request === 'function') {
    try {
      // 尝试调用 Coinbase Wallet 特有的方法
      if (ethereum._metamask || ethereum.isMetaMask) {
        // 如果同时有 MetaMask，检查是否是 Coinbase Wallet 伪装
        if (ethereum.selectedAddress && ethereum.chainId) {
          return true;
        }
      }
    } catch (error) {
      // 静默处理错误
    }
  }
  
  return false;
};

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
      // 使用增强的检测函数
      return isCoinbaseWalletInstalled();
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
      // 优先查找 Coinbase Wallet 提供者
      const ethereum = (window as any).ethereum;
      if (ethereum?.isCoinbaseWallet || ethereum?.isCoinbase) {
        return ethereum;
      }
      // 如果 ethereum 是数组，查找 Coinbase 提供者
      if (Array.isArray(ethereum?.providers)) {
        return ethereum.providers.find((provider: any) => 
          provider.isCoinbaseWallet || provider.isCoinbase
        );
      }
      // 回退到 coinbaseWalletExtension
      return (window as any).coinbaseWalletExtension || ethereum;
    default:
      return null;
  }
};

// MetaMask 连接器
export const createMetaMaskConnector = (): WalletConnector => ({
  id: "metamask",
  name: "MetaMask",
  icon: "https://raw.githubusercontent.com/MetaMask/brand-resources/master/SVG/metamask-fox.svg",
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
  icon: "/assets/okx-logo.svg",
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
  icon: "/assets/phantom-logo.svg",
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
  icon: "https://images.ctfassets.net/q5ulk4bp65r7/3TBS4oVkD1ghowTqVQJlqj/2dfd4ea3b623a7c0d8deb2ff445dee9e/Consumer_Wordmark.svg",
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

