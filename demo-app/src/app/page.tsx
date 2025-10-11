"use client";

import { ConnectButton, useWallet } from "../lib";
import { Wallet, Network, Activity, Settings, Zap, Shield, Globe } from "lucide-react";
import { useState } from "react";
import Navigation from "@/components/Navigation";
import { MetaMaskIcon, OKXIcon, PhantomIcon, CoinbaseIcon } from "@/components/WalletIcons";

export default function Home() {
  const { address, isConnected, chainId, balance, formatAddress, getChainName, connectWallet, disconnect } =
    useWallet();
  const [activeTab, setActiveTab] = useState("wallet");

  const walletOptions = [
    { id: "metamask", name: "MetaMask", icon: MetaMaskIcon, color: "from-orange-400 to-orange-600" },
    { id: "okx", name: "OKX", icon: OKXIcon, color: "from-green-500 to-green-700" },
    { id: "phantom", name: "Phantom", icon: PhantomIcon, color: "from-purple-500 to-purple-700" },
    { id: "coinbase", name: "Coinbase", icon: CoinbaseIcon, color: "from-blue-400 to-blue-600" },
  ];

  const supportedChains = [
    { id: 1, name: "Ethereum", symbol: "ETH", color: "#627eea" },
    { id: 137, name: "Polygon", symbol: "MATIC", color: "#8247e5" },
    { id: 10, name: "Optimism", symbol: "ETH", color: "#ff0420" },
    { id: 42161, name: "Arbitrum", symbol: "ETH", color: "#28a0f0" },
    { id: 8453, name: "Base", symbol: "ETH", color: "#0052ff" },
    { id: 56, name: "BNB Chain", symbol: "BNB", color: "#f3ba2f" },
  ];

  const features = [
    {
      icon: Wallet,
      title: "多钱包支持",
      description: "支持 MetaMask、Coinbase、Phantom、OKX 等主流钱包",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Network,
      title: "多链支持",
      description: "支持 Ethereum、Polygon、Optimism、Arbitrum 等主流链",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Shield,
      title: "安全可靠",
      description: "基于成熟的 RainbowKit 和 Wagmi 构建",
      color: "from-green-500 to-green-600",
    },
    {
      icon: Zap,
      title: "高性能",
      description: "优化的连接速度和用户体验",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      icon: Globe,
      title: "响应式设计",
      description: "完美支持桌面端和移动端",
      color: "from-indigo-500 to-indigo-600",
    },
    {
      icon: Settings,
      title: "高度可定制",
      description: "完全可定制的样式和功能",
      color: "from-pink-500 to-pink-600",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 英雄区域 */}
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 gradient-text leading-[1.5] md:leading-[1.5]">My RainbowKit 演示</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-[1.5]">
            体验完整的 Web3 钱包连接功能，支持多种钱包和区块链网络
          </p>

          {!isConnected && (
            <div className="flex flex-wrap justify-center gap-4 mb-8 w-full">
              {walletOptions.map((wallet) => (
                <button
                  key={wallet.id}
                  onClick={() => connectWallet(wallet.id)}
                  className={`wallet-card bg-gradient-to-r ${wallet.color} text-white w-[130px]`}
                >
                  <div className="mb-2 flex justify-center">
                    <wallet.icon />
                  </div>
                  <span className="font-semibold">{wallet.name}</span>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* 钱包状态 */}
        {isConnected && (
          <section className="card mb-8 status-connected">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">✅ 钱包已连接</h3>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-medium">地址:</span> {formatAddress(address || "")}
                  </p>
                  <p>
                    <span className="font-medium">网络:</span> {getChainName(chainId)} (ID: {chainId})
                  </p>
                  <p>
                    <span className="font-medium">余额:</span> {balance ? parseFloat(balance).toFixed(4) : "0.0000"} ETH
                  </p>
                </div>
              </div>
              <button onClick={disconnect} className="btn-secondary bg-red-100 text-red-700 hover:bg-red-200">
                断开连接
              </button>
            </div>
          </section>
        )}

        {/* 标签页导航 */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: "wallet", label: "钱包连接", icon: Wallet },
            { id: "chains", label: "支持链", icon: Network },
            { id: "features", label: "功能特性", icon: Activity },
            // { id: "demo", label: "功能演示", icon: Settings },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab.id ? "bg-blue-500 text-white shadow-lg" : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* 标签页内容 */}
        <div className="space-y-8">
          {/* 钱包连接 */}
          {activeTab === "wallet" && (
            <section>
              <h2 className="text-2xl font-bold mb-6">💼 支持的钱包</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {walletOptions.map((wallet) => (
                  <div key={wallet.id} className="wallet-card">
                    <div
                      className={`w-16 h-16 bg-gradient-to-r ${wallet.color} rounded-xl flex items-center justify-center mb-4 mx-auto`}
                    >
                      <wallet.icon />
                    </div>
                    <h3 className="text-lg font-semibold text-center mb-2">{wallet.name}</h3>
                    <p className="text-gray-600 text-sm text-center">
                      {wallet.id === "metamask" && "最受欢迎的以太坊钱包"}
                      {wallet.id === "okx" && "多链钱包支持"}
                      {wallet.id === "phantom" && "Solana 生态钱包"}
                      {wallet.id === "coinbase" && "Coinbase 官方钱包"}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 支持链 */}
          {activeTab === "chains" && (
            <section>
              <h2 className="text-2xl font-bold mb-6">⛓️ 支持的区块链</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {supportedChains.map((chain) => (
                  <div key={chain.id} className="chain-card">
                    <div className="w-8 h-8 rounded-full mx-auto mb-3" style={{ backgroundColor: chain.color }} />
                    <h4 className="font-semibold text-sm">{chain.name}</h4>
                    <p className="text-xs text-gray-500 mt-1">ID: {chain.id}</p>
                    <p className="text-xs text-gray-400">{chain.symbol}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 功能特性 */}
          {activeTab === "features" && (
            <section>
              <h2 className="text-2xl font-bold mb-6">🚀 功能特性</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="feature-card">
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center text-white mb-4`}
                    >
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 功能演示 */}
          {activeTab === "demo" && (
            <section>
              <h2 className="text-2xl font-bold mb-6">🎮 功能演示</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 代码示例 */}
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">📚 使用示例</h3>
                  <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                    <pre className="text-sm text-green-400">
                      <code>{`import React from 'react';
import { MyRainbowKitProvider, ConnectButton } from 'my-rainbowkit';

function App() {
  return (
    <MyRainbowKitProvider
      appName="我的 DApp"
      projectId="your-walletconnect-project-id"
    >
      <ConnectButton />
    </MyRainbowKitProvider>
  );
}`}</code>
                    </pre>
                  </div>
                </div>

                {/* 安装说明 */}
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">📦 安装说明</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium mb-2">1. 安装依赖</h4>
                      <div className="bg-gray-100 rounded p-3 font-mono text-sm">npm install my-rainbowkit</div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">2. 导入组件</h4>
                      <div className="bg-gray-100 rounded p-3 font-mono text-sm">
                        import {`{ MyRainbowKitProvider, ConnectButton }`} from 'my-rainbowkit';
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">3. 开始使用</h4>
                      <p className="text-sm text-gray-600">查看左侧代码示例，快速集成到你的项目中</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-600">🚀 完全自定义的钱包连接组件 | MIT License</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
