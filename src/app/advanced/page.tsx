"use client";

import { useWallet } from "../../lib";
import { useState, useEffect } from "react";
import {
  Wallet,
  Network,
  Activity,
  Settings,
  Send,
  Download,
  RefreshCw,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

export default function AdvancedDemo() {
  const {
    address,
    isConnected,
    chainId,
    balance,
    formatAddress,
    getChainName,
    connectWallet,
    disconnect,
    switchChain,
    getWalletInfo,
  } = useWallet();

  const [copied, setCopied] = useState(false);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // 模拟获取交易记录
  useEffect(() => {
    if (isConnected && address) {
      // 这里应该调用实际的交易查询 API
      setTransactions([
        {
          hash: "0x1234...5678",
          type: "send",
          amount: "0.1",
          timestamp: Date.now() - 3600000,
          status: "confirmed",
        },
        {
          hash: "0x8765...4321",
          type: "receive",
          amount: "0.05",
          timestamp: Date.now() - 7200000,
          status: "confirmed",
        },
      ]);
    }
  }, [isConnected, address]);

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const switchToChain = async (chainId: number) => {
    setIsLoading(true);
    try {
      await switchChain({ chainId });
    } catch (error) {
      console.error("切换链失败:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const supportedChains = [
    { id: 1, name: "Ethereum", symbol: "ETH", color: "#627eea" },
    { id: 137, name: "Polygon", symbol: "MATIC", color: "#8247e5" },
    { id: 10, name: "Optimism", symbol: "ETH", color: "#ff0420" },
    { id: 42161, name: "Arbitrum", symbol: "ETH", color: "#28a0f0" },
    { id: 8453, name: "Base", symbol: "ETH", color: "#0052ff" },
    { id: 56, name: "BNB Chain", symbol: "BNB", color: "#f3ba2f" },
  ];

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Wallet className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-4">请先连接钱包</h2>
          <p className="text-gray-500">返回首页连接钱包后即可使用高级功能</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 头部 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold gradient-text">高级功能演示</h1>
            <p className="text-gray-600 mt-2">体验完整的 Web3 钱包功能</p>
          </div>
          <button onClick={disconnect} className="btn-secondary bg-red-100 text-red-700 hover:bg-red-200">
            断开连接
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧：钱包信息 */}
          <div className="lg:col-span-1 space-y-6">
            {/* 钱包状态卡片 */}
            <div className="card status-connected">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-green-800">钱包已连接</h3>
                  <p className="text-sm text-green-600">状态正常</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">钱包地址</label>
                  <div className="flex items-center space-x-2 mt-1">
                    <code className="text-sm bg-gray-100 px-2 py-1 rounded flex-1">{formatAddress(address || "")}</code>
                    <button onClick={copyAddress} className="p-1 hover:bg-gray-200 rounded transition-colors">
                      {copied ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">当前网络</label>
                  <div className="flex items-center space-x-2 mt-1">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: supportedChains.find((c) => c.id === chainId)?.color || "#666" }}
                    />
                    <span className="text-sm font-medium">{getChainName(chainId)}</span>
                    <span className="text-xs text-gray-500">(ID: {chainId})</span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">余额</label>
                  <div className="text-lg font-semibold">
                    {balance ? parseFloat(balance).toFixed(4) : "0.0000"}{" "}
                    {supportedChains.find((c) => c.id === chainId)?.symbol || "ETH"}
                  </div>
                </div>
              </div>
            </div>

            {/* 快速操作 */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">快速操作</h3>
              <div className="space-y-3">
                <button className="w-full btn-primary flex items-center justify-center space-x-2">
                  <Send className="w-4 h-4" />
                  <span>发送交易</span>
                </button>
                <button className="w-full btn-secondary flex items-center justify-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>导出私钥</span>
                </button>
                <button
                  onClick={() => window.open(`https://etherscan.io/address/${address}`, "_blank")}
                  className="w-full btn-secondary flex items-center justify-center space-x-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>查看区块浏览器</span>
                </button>
              </div>
            </div>
          </div>

          {/* 右侧：主要功能区域 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 网络切换 */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">🌐 切换网络</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {supportedChains.map((supportedChain) => (
                  <button
                    key={supportedChain.id}
                    onClick={() => switchToChain(supportedChain.id)}
                    disabled={isLoading || supportedChain.id === chainId}
                    className={`chain-card ${
                      supportedChain.id === chainId ? "ring-2 ring-blue-500 bg-blue-50" : "hover:bg-gray-50"
                    } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <div
                      className="w-8 h-8 rounded-full mx-auto mb-2"
                      style={{ backgroundColor: supportedChain.color }}
                    />
                    <h4 className="font-semibold text-sm">{supportedChain.name}</h4>
                    <p className="text-xs text-gray-500">{supportedChain.symbol}</p>
                    {supportedChain.id === chainId && (
                      <div className="text-xs text-blue-600 font-medium mt-1">当前网络</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 交易记录 */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">📊 最近交易</h3>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <RefreshCw className="w-4 h-4 text-gray-600" />
                </button>
              </div>

              {transactions.length > 0 ? (
                <div className="space-y-3">
                  {transactions.map((tx, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            tx.type === "send" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"
                          }`}
                        >
                          {tx.type === "send" ? "↗" : "↙"}
                        </div>
                        <div>
                          <div className="font-medium text-sm">
                            {tx.type === "send" ? "发送" : "接收"} {tx.amount} ETH
                          </div>
                          <div className="text-xs text-gray-500">{new Date(tx.timestamp).toLocaleString()}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-500 font-mono">{tx.hash}</div>
                        <div className={`text-xs ${tx.status === "confirmed" ? "text-green-600" : "text-yellow-600"}`}>
                          {tx.status === "confirmed" ? "已确认" : "待确认"}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Activity className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>暂无交易记录</p>
                </div>
              )}
            </div>

            {/* 高级设置 */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">⚙️ 高级设置</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">自动连接</div>
                    <div className="text-sm text-gray-600">自动连接到上次使用的钱包</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">交易通知</div>
                    <div className="text-sm text-gray-600">接收交易状态通知</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">开发者模式</div>
                    <div className="text-sm text-gray-600">启用开发者工具和调试信息</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
