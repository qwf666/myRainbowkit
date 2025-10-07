// 导出主要组件
export { MyRainbowKitProvider, useMyRainbowKit } from "./components/MyRainbowKitProvider";
export { ConnectButton } from "./components/ConnectButton";

// 导出 Hooks
export { useWallet } from "./hooks/useWallet";

// 导出工具函数
export {
  createWalletConnectors,
  getSupportedWallets,
  createMetaMaskConnector,
  createOKXConnector,
  createPhantomConnector,
  createCoinbaseConnector,
} from "./utils/walletConnectors";

// 导出类型
export type { MyRainbowKitProviderProps, WalletConfig, WalletInfo } from "./types";
export type { MyConnectButtonProps } from "./components/ConnectButton";
export type { WalletConnector } from "./utils/walletConnectors";

// 默认导出
export { MyRainbowKitProvider as default } from "./components/MyRainbowKitProvider";
