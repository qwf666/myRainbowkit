"use client";
import React, { useState } from "react";
import { useMyRainbowKit } from "./MyRainbowKitProvider";
import { useModal } from "../hooks/useModal";
import { Portal } from "./Portal";
import { ChevronDown, Copy, LogOut, Check } from "lucide-react";

export interface MyConnectButtonProps {
  /**
   * 自定义样式类名
   */
  className?: string;
  /**
   * 自定义按钮文本
   */
  label?: string;
  /**
   * 是否显示余额
   */
  showBalance?: boolean;
  /**
   * 是否显示链信息
   */
  showChainInfo?: boolean;
}

export const ConnectButton: React.FC<MyConnectButtonProps> = ({
  className = "",
  label,
  showBalance = true,
  showChainInfo = true,
}) => {
  const { walletState, connectWallet, disconnectWallet, connectors, switchChain } = useMyRainbowKit();
  const [copied, setCopied] = useState(false);
  const [activeModal, setActiveModal] = useState<"wallet" | "chain" | "user" | null>(null);
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  

  const openWalletModal = () => setActiveModal("wallet");
  const closeWalletModal = () => setActiveModal(null);
  const openChainModal = () => setActiveModal("chain");
  const closeChainModal = () => setActiveModal(null);
  const openUserModal = () => setActiveModal("user");
  const closeUserModal = () => setActiveModal(null);

  const handleConnect = async (connectorId: string) => {
    try {
      setIsConnecting(true);
      setConnectionError(null);
      
      await connectWallet(connectorId);
      
      closeWalletModal();
      setSelectedWallet(null);
      setIsConnecting(false);
    } catch (error) {
      setIsConnecting(false);
      const errorMessage = error instanceof Error ? error.message : "连接失败，请重试";

      // 处理用户拒绝连接的情况
      if (errorMessage.includes("User rejected the request") || errorMessage.includes("用户拒绝了请求")) {
        setConnectionError("用户拒绝了连接请求");
      } else {
        setConnectionError(errorMessage);
      }
    }
  };

  const handleRetry = async () => {
    if (selectedWallet) {
      await handleConnect(selectedWallet);
    }
  };

  const handleWalletSelect = async (connectorId: string) => {
    setSelectedWallet(connectorId);
    setConnectionError(null);
    // 直接开始连接
    await handleConnect(connectorId);
  };

  const handleDisconnect = async () => {
    await disconnectWallet();
    closeUserModal();
  };

  const handleSwitchChain = async (chainId: number) => {
    await switchChain(chainId);
    closeChainModal();
  };

  const handleCopyAddress = async () => {
    if (walletState.address) {
      await navigator.clipboard.writeText(walletState.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const getChainName = (chainId?: number) => {
    const chainNames: Record<number, string> = {
      1: "Ethereum",
      137: "Polygon",
      42161: "Arbitrum",
      10: "Optimism",
      8453: "Base",
      56: "BNB Chain",
    };
    return chainNames[chainId || 1] || "Unknown";
  };

  const getChainColor = (chainId?: number) => {
    const chainColors: Record<number, string> = {
      1: "#627eea",
      137: "#8247e5",
      42161: "#28a0f0",
      10: "#ff0420",
      8453: "#0052ff",
      56: "#f3ba2f",
    };
    return chainColors[chainId || 1] || "#64748b";
  };

  const supportedChains = [
    { id: 1, name: "Ethereum", symbol: "ETH", color: "#627eea" },
    { id: 137, name: "Polygon", symbol: "MATIC", color: "#8247e5" },
    { id: 42161, name: "Arbitrum", symbol: "ETH", color: "#28a0f0" },
    { id: 10, name: "Optimism", symbol: "ETH", color: "#ff0420" },
    { id: 8453, name: "Base", symbol: "ETH", color: "#0052ff" },
    { id: 56, name: "BNB Chain", symbol: "BNB", color: "#f3ba2f" },
  ];

  if (walletState.isConnected && walletState.address) {
    return (
      <>
        <div
          className={`flex items-center gap-1.5 bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-1.5 shadow-sm min-h-12 ${className}`}
        >
          {/* 左侧网络切换按钮 */}
          <button
            onClick={openChainModal}
            className="flex items-center gap-2 px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl cursor-pointer transition-all duration-300 ease-out font-medium text-sm min-h-9 shadow-sm hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm"
            style={{
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderColor: getChainColor(walletState.chainId),
              padding: "10px 20px",
              marginRight: "10px",
            }}
          >
            <div
              className="w-2.5 h-2.5 rounded-full shadow-sm"
              style={{ backgroundColor: getChainColor(walletState.chainId) }}
            />
            <span className="text-slate-800 font-semibold text-xs">{getChainName(walletState.chainId)}</span>
            <ChevronDown className="w-4 h-4 text-slate-500 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>

          {/* 右侧用户信息按钮 */}
          <button
            onClick={openUserModal}
            className="flex items-center gap-2 px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl cursor-pointer transition-all duration-300 ease-out font-medium text-sm min-h-9 shadow-sm hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm"
            style={{
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderColor: getChainColor(walletState.chainId),
              padding: "10px 20px",
            }}
          >
            <div className="flex flex-col items-start gap-0.5 min-w-0">
              <span className="text-slate-800 font-semibold text-xs whitespace-nowrap">
                {formatAddress(walletState.address)}
              </span>
          {showBalance && walletState.balance && (
                <span className="text-emerald-600 text-xs font-medium">
                  {parseFloat(walletState.balance).toFixed(4)} ETH
                </span>
          )}
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>
        </div>

        {/* 网络切换弹窗 */}
        {activeModal === "chain" && (
          <Portal>
            <div
              className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-[9999]"
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 9999,
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                backdropFilter: "blur(8px)",
              }}
              onClick={closeChainModal}
            >
              <div
                className="bg-white rounded-2xl max-w-md w-[90%] max-h-[85vh] overflow-y-auto shadow-2xl border border-white/20"
                style={{
                  backgroundColor: "white",
                  borderRadius: "20px",
                  maxWidth: "420px",
                  width: "90%",
                  maxHeight: "85vh",
                  overflowY: "auto",
                  boxShadow: "0 32px 64px -12px rgba(0, 0, 0, 0.25)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  padding: "20px",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* 标题和关闭按钮 */}
                <div className="flex justify-between items-center p-6 pb-4">
                  <h3 className="text-xl font-bold text-gray-900">切换网络</h3>
                  <button
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                    onClick={closeChainModal}
                  >
                    ×
                  </button>
                </div>

                {/* 网络列表 */}
                <div className="px-6 pb-6">
                  <div className="flex flex-col gap-2" style={{ flexDirection: "column" }}>
                    {supportedChains.map((chain) => (
                      <button
                        key={chain.id}
                        onClick={() => handleSwitchChain(chain.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                          walletState.chainId === chain.id
                            ? "bg-blue-500 text-white"
                            : "bg-white border border-gray-200 hover:bg-gray-50"
                        }`}
                        style={{ display: "flex", width: "100%" }}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: walletState.chainId === chain.id ? "white" : chain.color }}
                          >
                            {walletState.chainId === chain.id ? (
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: chain.color }} />
                            ) : (
                              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: chain.color }} />
                            )}
                          </div>
                          <span
                            className={`text-sm font-medium ${
                              walletState.chainId === chain.id ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {chain.name}
                          </span>
                        </div>
                        {walletState.chainId === chain.id && (
                          <div className="flex items-center gap-1 text-white text-xs">
                            <div className="w-1.5 h-1.5 bg-green-400 rounded-full"></div>
                            <span>已连接</span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Portal>
        )}

        {/* 用户信息弹窗 */}
        {activeModal === "user" && (
          <Portal>
            <div
              className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-[9999]"
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 9999,
                backgroundColor: "rgba(0, 0, 0, 0.6)",
                backdropFilter: "blur(8px)",
              }}
              onClick={closeUserModal}
            >
              <div
                className="bg-white rounded-2xl max-w-sm w-[90%] max-h-[85vh] overflow-y-auto shadow-2xl border border-white/20"
                style={{
                  backgroundColor: "white",
                  borderRadius: "20px",
                  maxWidth: "400px",
                  width: "90%",
                  maxHeight: "85vh",
                  overflowY: "auto",
                  boxShadow: "0 32px 64px -12px rgba(0, 0, 0, 0.25)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  padding: "20px",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* 关闭按钮 */}
                <div className="flex justify-end" style={{ width: "100%", justifyContent: "end" }}>
                  <button
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                    onClick={closeUserModal}
                  >
                    ×
                  </button>
                </div>

                {/* 钱包图标 */}
                <div className="flex justify-center mb-6">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center shadow-lg overflow-hidden">
                    {walletState.connector ? (
                      <img 
                        src={walletState.connector.icon} 
                        alt={walletState.connector.name}
                        className="w-12 h-12 rounded-lg"
                      />
                    ) : (
                      <div className="text-3xl">👛</div>
          )}
        </div>
                </div>

                {/* 账户信息 */}
                <div className="text-center mb-8 px-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-2">账户</h4>
                  <p className="text-sm text-gray-600 font-mono bg-gray-50 px-3 py-2 rounded-lg border border-gray-200 mb-2">
                    {formatAddress(walletState.address)}
                  </p>
                  <p className="text-base text-gray-700 font-semibold">
                    {walletState.balance ? parseFloat(walletState.balance).toFixed(6) : "0.000000"} ETH
                  </p>
                </div>

                {/* 操作按钮 */}
                <div className="flex gap-3 px-6 pb-6">
                  <button
                    onClick={handleCopyAddress}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 rounded-xl bg-white cursor-pointer transition-all duration-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copied ? "已复制" : "复制地址"}</span>
                  </button>

                  <button
                    onClick={handleDisconnect}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-gray-200 rounded-xl bg-white cursor-pointer transition-all duration-200 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>断开连接</span>
        </button>
      </div>
              </div>
            </div>
          </Portal>
        )}
      </>
    );
  }

  return (
    <>
      <button
        onClick={openWalletModal}
        className={`px-7 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-none rounded-xl cursor-pointer text-sm font-semibold transition-all duration-300 ease-out shadow-lg hover:from-indigo-600 hover:to-purple-700 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:shadow-lg min-h-12 ${className}`}
        style={{ padding: "10px 20px" }}
      >
        {label || "连接钱包"}
      </button>

      {activeModal === "wallet" && (
        <Portal>
          <div
            className="fixed top-0 left-0 right-0 bottom-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-[9999]"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 9999,
              backgroundColor: "rgba(0, 0, 0, 0.6)",
              backdropFilter: "blur(8px)",
            }}
            onClick={closeWalletModal}
          >
            <div
              className="bg-white rounded-2xl max-w-2xl w-[90%] max-h-[85vh] overflow-y-auto shadow-2xl border border-white/20"
              style={{
                backgroundColor: "white",
                borderRadius: "20px",
                maxWidth: "600px",
                width: "90%",
                maxHeight: "85vh",
                overflowY: "auto",
                boxShadow: "0 32px 64px -12px rgba(0, 0, 0, 0.25)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                padding: "20px",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* 标题和关闭按钮 */}
              <div className="flex justify-between items-center p-5 pb-4 pl-4">
                <h3 className="text-xl font-bold text-gray-900">连接钱包</h3>
                <button
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
                  onClick={closeWalletModal}
                >
                ×
              </button>
            </div>

              <div className="flex">
                {/* 左侧钱包列表 */}
                <div className="w-[200px] p-5 pl-4">
                  <div className="space-y-2">
              {connectors.map((connector) => (
                <button
                  key={connector.id}
                        onClick={() => handleWalletSelect(connector.id)}
                        className={`w-full flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all duration-200 border ${
                          !connector.isInstalled()
                            ? "opacity-60 cursor-not-allowed border-gray-200 hover:bg-gray-50"
                            : selectedWallet === connector.id
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:bg-blue-50 hover:border-blue-300"
                        }`}
                  disabled={!connector.isInstalled()}
                >
                        <img src={connector.icon} alt={connector.name} className="w-8 h-8 rounded-lg mr-[20px]" />
                        <div className="flex flex-col items-start">
                          <span className="text-sm font-semibold text-gray-900">{connector.name}</span>
                          {!connector.isInstalled() && (
                            <div className="flex flex-col">
                              <span className="text-xs text-red-500">需要安装</span>
                              <a 
                                href={connector.downloadUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-xs text-blue-500 hover:text-blue-700 underline"
                                onClick={(e) => e.stopPropagation()}
                              >
                                点击安装
                              </a>
                            </div>
                          )}
                        </div>
                        {selectedWallet === connector.id && (
                          <div className="ml-auto w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 右侧连接状态 */}
                <div className="flex-1 bg-gray-50 p-5 rounded-r-2xl">
                  <div className="text-center">
                    {!selectedWallet ? (
                      <div className="p-4">
                        <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                          <div className="text-2xl">👛</div>
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">请选择钱包连接</h4>
                        <p className="text-sm text-gray-600">从左侧列表中选择一个钱包进行连接</p>
                      </div>
                    ) : isConnecting ? (
                      <div>
                        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                          <img
                            src={connectors.find((c) => c.id === selectedWallet)?.icon}
                            alt={connectors.find((c) => c.id === selectedWallet)?.name}
                            className="w-8 h-8 rounded-lg"
                          />
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                          正在打开 {connectors.find((c) => c.id === selectedWallet)?.name}...
                        </h4>
                        <p className="text-sm text-gray-600 mb-4">在扩展中确认连接</p>
                        <div className="w-6 h-6 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
                      </div>
                    ) : connectionError ? (
                      <div>
                        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                          <img
                            src={connectors.find((c) => c.id === selectedWallet)?.icon}
                            alt={connectors.find((c) => c.id === selectedWallet)?.name}
                            className="w-12 h-12 rounded-lg opacity-50"
                          />
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">连接失败</h4>
                        <p className="text-sm text-gray-600 mb-4">{connectionError}</p>
                        <button
                          onClick={handleRetry}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        >
                          重试连接
                </button>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>

              {walletState.error && (
                <div className="mx-5 mb-5 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm font-medium">
                  {walletState.error}
                </div>
              )}
            </div>
          </div>
        </Portal>
      )}
    </>
  );
};
