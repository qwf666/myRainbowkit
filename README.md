# My RainbowKit

一个完全自定义的钱包连接组件，不依赖 RainbowKit 官方库，支持 MetaMask、OKX Wallet、Phantom 和 Coinbase Wallet。

## 功能特性

- 🔗 **多钱包支持**: 支持 MetaMask、OKX Wallet、Phantom、Coinbase Wallet
- ⛓️ **多链支持**: 支持 Ethereum、Polygon、Optimism、Arbitrum 等主流链
- 🎨 **完全自定义**: 不依赖 RainbowKit 官方库，完全自主实现
- 📱 **响应式设计**: 支持桌面端和移动端
- 🚀 **易于集成**: 简单的 API 设计，快速集成到现有项目
- 💰 **余额查询**: 支持查询钱包余额
- 🔄 **链切换**: 支持链切换功能

## 安装

```bash
npm install my-rainbowkit
# 或
yarn add my-rainbowkit
# 或
pnpm add my-rainbowkit
```

## 快速开始

### 1. 基本使用

```tsx
import React from 'react';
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
}

export default App;
```

### 2. 使用 Hook

```tsx
import React from 'react';
import { useWallet } from 'my-rainbowkit';

function WalletInfo() {
  const { 
    address, 
    isConnected, 
    chainId, 
    balance, 
    formatAddress, 
    getChainName,
    connectWallet, 
    disconnect 
  } = useWallet();

  if (!isConnected) {
    return (
      <div>
        <button onClick={() => connectWallet('metamask')}>
          连接 MetaMask
        </button>
      </div>
    );
  }

  return (
    <div>
      <p>地址: {formatAddress(address || "")}</p>
      <p>链: {getChainName(chainId)}</p>
      <p>余额: {balance ? parseFloat(balance).toFixed(4) : "0.0000"} ETH</p>
      <button onClick={disconnect}>断开连接</button>
    </div>
  );
}
```

## API 参考

### MyRainbowKitProvider

Provider 组件，用于包装整个应用。

#### Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `appName` | `string` | `"My RainbowKit App"` | 应用名称 |
| `projectId` | `string` | - | WalletConnect 项目 ID |

### ConnectButton

连接按钮组件。

#### Props

| 属性 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `showBalance` | `boolean` | `true` | 是否显示余额 |
| `showChainInfo` | `boolean` | `true` | 是否显示链信息 |
| `className` | `string` | - | 自定义样式类名 |
| `label` | `string` | - | 自定义按钮文本 |

### useWallet Hook

用于获取钱包状态和操作。

#### 返回值

| 属性 | 类型 | 描述 |
|------|------|------|
| `address` | `string \| undefined` | 当前连接的地址 |
| `isConnected` | `boolean` | 是否已连接 |
| `chainId` | `number \| undefined` | 当前链 ID |
| `balance` | `string \| undefined` | 钱包余额 |
| `error` | `string \| undefined` | 错误信息 |
| `connectWallet` | `(connectorId: string) => void` | 连接钱包 |
| `disconnect` | `() => void` | 断开连接 |
| `switchChain` | `(chainId: number) => void` | 切换链 |
| `refreshBalance` | `() => void` | 刷新余额 |
| `formatAddress` | `(address?: string) => string` | 格式化地址 |
| `getChainName` | `(chainId?: number) => string` | 获取链名称 |

## 支持的钱包

- **MetaMask**: 最流行的以太坊钱包
- **OKX Wallet**: OKX 官方钱包
- **Phantom**: Solana 生态钱包，支持以太坊
- **Coinbase Wallet**: Coinbase 官方钱包

## 支持的链

- **Ethereum Mainnet** (Chain ID: 1)
- **Polygon** (Chain ID: 137)
- **Optimism** (Chain ID: 10)
- **Arbitrum** (Chain ID: 42161)

## 演示

查看 `demo/simple.html` 文件了解完整的使用示例。

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建
npm run build

# 类型检查
npm run type-check

# 查看演示
npm run demo
```

## 技术实现

- **完全自定义**: 不依赖 RainbowKit 官方库
- **钱包连接器**: 实现 MetaMask、OKX Wallet、Phantom、Coinbase Wallet 连接器
- **Provider 组件**: 自定义的 MyRainbowKitProvider
- **ConnectButton 组件**: 自定义的连接按钮组件
- **Hook 支持**: useWallet hook 提供钱包状态管理
- **链切换**: 支持链切换功能
- **余额查询**: 支持查询钱包余额

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 更新日志

### v1.0.0
- 完全自定义实现，不依赖 RainbowKit 官方库
- 支持 MetaMask、OKX Wallet、Phantom、Coinbase Wallet
- 支持多链切换和余额查询
- 自定义样式支持