import React from "react";
import { createRoot } from "react-dom/client";
import { MyRainbowKitProvider, ConnectButton, useWallet } from "../src";
import "./styles.css";

// 钱包信息组件
function WalletInfo() {
  const { address, isConnected, chainId, balance, formatAddress, getWalletInfo, getChainName } = useWallet();
  const walletInfo = getWalletInfo();

  if (!isConnected) {
    return (
      <div className="wallet-section">
        <h3>🔗 连接钱包</h3>
        <p>点击下面的连接按钮选择钱包：</p>
        <ConnectButton label="选择钱包" />
      </div>
    );
  }

  return (
    <div className="wallet-section connected">
      <h3>✅ 钱包已连接</h3>
      <div className="wallet-details">
        <div className="detail-item">
          <strong>地址:</strong> {formatAddress(address || "")}
        </div>
        <div className="detail-item">
          <strong>网络:</strong> {getChainName(chainId)} (ID: {chainId})
        </div>
        <div className="detail-item">
          <strong>余额:</strong> {balance ? parseFloat(balance).toFixed(4) : "0.0000"} ETH
        </div>
        <div className="detail-item">
          <strong>状态:</strong> {walletInfo?.isConnected ? "已连接" : "未连接"}
        </div>
      </div>
    </div>
  );
}

// 链信息组件
function ChainInfo() {
  const { chainId, getChainName, switchChain } = useWallet();

  const supportedChains = [
    { id: 1, name: "Ethereum", color: "#627eea" },
    { id: 137, name: "Polygon", color: "#8247e5" },
    { id: 10, name: "Optimism", color: "#ff0420" },
    { id: 42161, name: "Arbitrum", color: "#28a0f0" },
  ];

  return (
    <div className="chain-section">
      <h3>⛓️ 当前链</h3>
      <div className="current-chain">
        <div
          className="chain-dot"
          style={{ backgroundColor: supportedChains.find((c) => c.id === chainId)?.color || "#666" }}
        />
        <span>{getChainName(chainId) || "未连接"}</span>
      </div>
      <div className="supported-chains">
        <h4>支持的链：</h4>
        <div className="chain-grid">
          {supportedChains.map((chainInfo) => (
            <div key={chainInfo.id} className="chain-item">
              <div className="chain-dot" style={{ backgroundColor: chainInfo.color }} />
              <span>{chainInfo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// 功能演示组件
function FeatureDemo() {
  const { address, isConnected } = useWallet();

  return (
    <div className="features-section">
      <h3>🚀 功能演示</h3>
      <div className="feature-grid">
        <div className="feature-card">
          <div className="feature-icon">🔗</div>
          <h4>多钱包支持</h4>
          <p>支持 MetaMask、Coinbase、Phantom、OKX 等主流钱包</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⛓️</div>
          <h4>多链支持</h4>
          <p>支持 Ethereum、Polygon、Optimism、Arbitrum 等主流链</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🎨</div>
          <h4>自定义样式</h4>
          <p>完全可定制的 UI 组件和样式</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📱</div>
          <h4>响应式设计</h4>
          <p>支持桌面端和移动端</p>
        </div>
      </div>
    </div>
  );
}

// 主应用组件
function DemoApp() {
  return (
    <MyRainbowKitProvider appName="My RainbowKit 演示" projectId="your-walletconnect-project-id">
      <div className="demo-container">
        <header className="demo-header">
          <h1>🌈 My RainbowKit 演示</h1>
          <p>支持 MetaMask、Coinbase、Phantom、OKX 等多种钱包连接</p>
        </header>

        <main className="demo-main">
          <section className="demo-section">
            <h2>🚀 快速开始</h2>
            <p>点击下面的按钮连接你的钱包，体验多钱包支持功能。</p>
            <div className="connect-button-container">
              <ConnectButton
                showChainInfo={true}
                showBalance={true}
                label="连接钱包"
                className="custom-connect-button"
              />
            </div>
            <WalletInfo />
          </section>

          <section className="demo-section">
            <ChainInfo />
          </section>

          <section className="demo-section">
            <FeatureDemo />
          </section>

          <section className="demo-section">
            <h2>📚 使用示例</h2>
            <div className="code-example">
              <pre>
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
          </section>
        </main>

        <footer className="demo-footer">
          <p>🚀 完全自定义的钱包连接组件 | MIT License</p>
        </footer>
      </div>
    </MyRainbowKitProvider>
  );
}

// 渲染应用
const container = document.getElementById("root");
if (container) {
  const root = createRoot(container);
  root.render(<DemoApp />);
}
