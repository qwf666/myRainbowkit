import React from "react";
import { MyRainbowKitProvider, ConnectButton, useWallet, formatAddress } from "../src";
import { mainnet, polygon, optimism, arbitrum, base } from "viem/chains";

// 钱包信息组件
function WalletInfo() {
  const { address, isConnected, chain, connectWallet, disconnect, getWalletInfo } = useWallet();

  const walletInfo = getWalletInfo();

  if (!isConnected) {
    return (
      <div style={{ padding: "20px", border: "1px solid #e5e7eb", borderRadius: "8px", margin: "20px 0" }}>
        <h3>连接钱包</h3>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "10px" }}>
          <button
            onClick={() => connectWallet("metaMask")}
            style={{
              padding: "8px 16px",
              backgroundColor: "#f59e0b",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            🦊 MetaMask
          </button>
          <button
            onClick={() => connectWallet("coinbaseWallet")}
            style={{
              padding: "8px 16px",
              backgroundColor: "#0052ff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            🔵 Coinbase
          </button>
          <button
            onClick={() => connectWallet("phantom")}
            style={{
              padding: "8px 16px",
              backgroundColor: "#8b5cf6",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            👻 Phantom
          </button>
          <button
            onClick={() => connectWallet("okxWallet")}
            style={{
              padding: "8px 16px",
              backgroundColor: "#000000",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            ⚫ OKX
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #10b981",
        borderRadius: "8px",
        margin: "20px 0",
        backgroundColor: "#f0fdf4",
      }}
    >
      <h3>✅ 钱包已连接</h3>
      <div style={{ marginTop: "10px" }}>
        <p>
          <strong>地址:</strong> {formatAddress(address || "")}
        </p>
        <p>
          <strong>网络:</strong> {chain?.name} (ID: {chain?.id})
        </p>
        <p>
          <strong>状态:</strong> {walletInfo?.isConnected ? "已连接" : "未连接"}
        </p>
      </div>
      <button
        onClick={disconnect}
        style={{
          padding: "8px 16px",
          backgroundColor: "#ef4444",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        断开连接
      </button>
    </div>
  );
}

// 主应用组件
function App() {
  return (
    <MyRainbowKitProvider
      appName="My RainbowKit 演示"
      projectId="your-walletconnect-project-id"
      chains={[mainnet, polygon, optimism, arbitrum, base]}
      initialChain={mainnet}
      showRecentTransactions={true}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          padding: "20px",
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        }}
      >
        <header style={{ textAlign: "center", marginBottom: "40px" }}>
          <h1 style={{ color: "#1f2937", marginBottom: "10px" }}>🌈 My RainbowKit 演示</h1>
          <p style={{ color: "#6b7280", fontSize: "18px" }}>支持 MetaMask、Coinbase、Phantom、OKX 等多种钱包</p>
        </header>

        <main>
          <section style={{ marginBottom: "40px" }}>
            <h2 style={{ color: "#1f2937", marginBottom: "20px" }}>连接钱包</h2>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
              <ConnectButton showChainStatus={true} label="连接钱包" className="my-custom-button" />
            </div>
            <WalletInfo />
          </section>

          <section style={{ marginBottom: "40px" }}>
            <h2 style={{ color: "#1f2937", marginBottom: "20px" }}>支持的钱包</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
              <div style={{ padding: "20px", border: "1px solid #e5e7eb", borderRadius: "8px", textAlign: "center" }}>
                <div style={{ fontSize: "48px", marginBottom: "10px" }}>🦊</div>
                <h3 style={{ margin: "0 0 10px 0" }}>MetaMask</h3>
                <p style={{ color: "#6b7280", margin: 0 }}>最受欢迎的以太坊钱包</p>
              </div>
              <div style={{ padding: "20px", border: "1px solid #e5e7eb", borderRadius: "8px", textAlign: "center" }}>
                <div style={{ fontSize: "48px", marginBottom: "10px" }}>🔵</div>
                <h3 style={{ margin: "0 0 10px 0" }}>Coinbase</h3>
                <p style={{ color: "#6b7280", margin: 0 }}>Coinbase 官方钱包</p>
              </div>
              <div style={{ padding: "20px", border: "1px solid #e5e7eb", borderRadius: "8px", textAlign: "center" }}>
                <div style={{ fontSize: "48px", marginBottom: "10px" }}>👻</div>
                <h3 style={{ margin: "0 0 10px 0" }}>Phantom</h3>
                <p style={{ color: "#6b7280", margin: 0 }}>Solana 生态钱包</p>
              </div>
              <div style={{ padding: "20px", border: "1px solid #e5e7eb", borderRadius: "8px", textAlign: "center" }}>
                <div style={{ fontSize: "48px", marginBottom: "10px" }}>⚫</div>
                <h3 style={{ margin: "0 0 10px 0" }}>OKX</h3>
                <p style={{ color: "#6b7280", margin: 0 }}>多链钱包支持</p>
              </div>
            </div>
          </section>

          <section>
            <h2 style={{ color: "#1f2937", marginBottom: "20px" }}>支持的链</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "15px" }}>
              {[
                { name: "Ethereum", id: 1, color: "#627eea" },
                { name: "Polygon", id: 137, color: "#8247e5" },
                { name: "Optimism", id: 10, color: "#ff0420" },
                { name: "Arbitrum", id: 42161, color: "#28a0f0" },
                { name: "Base", id: 8453, color: "#0052ff" },
              ].map((chain) => (
                <div
                  key={chain.id}
                  style={{
                    padding: "15px",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                    textAlign: "center",
                    backgroundColor: "#f9fafb",
                  }}
                >
                  <div
                    style={{
                      width: "20px",
                      height: "20px",
                      backgroundColor: chain.color,
                      borderRadius: "50%",
                      margin: "0 auto 10px auto",
                    }}
                  />
                  <h4 style={{ margin: "0 0 5px 0", fontSize: "14px" }}>{chain.name}</h4>
                  <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>ID: {chain.id}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer style={{ marginTop: "60px", padding: "20px", borderTop: "1px solid #e5e7eb", textAlign: "center" }}>
          <p style={{ color: "#6b7280", margin: 0 }}>🚀 基于 RainbowKit 和 Wagmi 构建</p>
        </footer>
      </div>
    </MyRainbowKitProvider>
  );
}

export default App;
