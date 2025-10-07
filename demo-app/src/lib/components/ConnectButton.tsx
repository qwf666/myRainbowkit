"use client";
import React, { useState } from "react";
import { useMyRainbowKit } from "./MyRainbowKitProvider";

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
  const { walletState, connectWallet, disconnectWallet, connectors } = useMyRainbowKit();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleConnect = async (connectorId: string) => {
    await connectWallet(connectorId);
    setIsModalOpen(false);
  };

  const handleDisconnect = async () => {
    await disconnectWallet();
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
    };
    return chainNames[chainId || 1] || "Unknown";
  };

  if (walletState.isConnected && walletState.address) {
    return (
      <div className={`wallet-connected ${className}`}>
        <div className="wallet-info">
          {showChainInfo && walletState.chainId && (
            <span className="chain-info">{getChainName(walletState.chainId)}</span>
          )}
          <span className="address">{formatAddress(walletState.address)}</span>
          {showBalance && walletState.balance && (
            <span className="balance">{parseFloat(walletState.balance).toFixed(4)} ETH</span>
          )}
        </div>
        <button onClick={handleDisconnect} className="disconnect-btn">
          断开连接
        </button>
      </div>
    );
  }

  return (
    <>
      <button onClick={() => setIsModalOpen(true)} className={`connect-btn ${className}`}>
        {label || "连接钱包"}
      </button>

      {isModalOpen && (
        <div className="wallet-modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="wallet-modal" onClick={(e) => e.stopPropagation()}>
            <div className="wallet-modal-header">
              <h3>选择钱包</h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>
                ×
              </button>
            </div>

            <div className="wallet-list">
              {connectors.map((connector) => (
                <button
                  key={connector.id}
                  onClick={() => handleConnect(connector.id)}
                  className={`wallet-option ${!connector.isInstalled() ? "not-installed" : ""}`}
                  disabled={!connector.isInstalled()}
                >
                  <img src={connector.icon} alt={connector.name} className="wallet-icon" />
                  <div className="wallet-info">
                    <span className="wallet-name">{connector.name}</span>
                    {!connector.isInstalled() && <span className="install-hint">需要安装</span>}
                  </div>
                </button>
              ))}
            </div>

            {walletState.error && <div className="error-message">{walletState.error}</div>}
          </div>
        </div>
      )}

      <style jsx>{`
        .wallet-connected {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 16px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
        }

        .wallet-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .chain-info {
          font-size: 12px;
          color: #64748b;
        }

        .address {
          font-size: 14px;
          font-weight: 500;
          color: #1e293b;
        }

        .balance {
          font-size: 12px;
          color: #059669;
        }

        .disconnect-btn {
          padding: 6px 12px;
          background: #ef4444;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 12px;
        }

        .disconnect-btn:hover {
          background: #dc2626;
        }

        .connect-btn {
          padding: 12px 24px;
          background: #6366f1;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
        }

        .connect-btn:hover {
          background: #4f46e5;
        }

        .wallet-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          width: 100%;
          height: 100vh;
        }

        .wallet-modal {
          margin-top: 50px;
          background: white;
          border-radius: 12px;
          padding: 24px;
          max-width: 400px;
          width: 90%;
          max-height: 80vh;
          overflow-y: auto;
        }

        .wallet-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .wallet-modal-header h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 600;
        }

        .close-btn {
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          color: #64748b;
        }

        .wallet-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .wallet-option {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          transition: all 0.2s;
        }

        .wallet-option:hover:not(.not-installed) {
          border-color: #6366f1;
          background: #f8fafc;
        }

        .wallet-option.not-installed {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .wallet-icon {
          width: 32px;
          height: 32px;
          border-radius: 6px;
        }

        .wallet-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .wallet-name {
          font-size: 14px;
          font-weight: 500;
          color: #1e293b;
        }

        .install-hint {
          font-size: 12px;
          color: #ef4444;
        }

        .error-message {
          margin-top: 16px;
          padding: 12px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          border-radius: 6px;
          color: #dc2626;
          font-size: 14px;
        }
      `}</style>
    </>
  );
};
