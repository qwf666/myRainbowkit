# My RainbowKit 演示应用

这是一个完整的 React 演示应用，展示 My RainbowKit 的所有功能特性。

## 🚀 功能特性

### 基础功能
- ✅ **多钱包支持** - MetaMask、Coinbase、Phantom、OKX
- ✅ **多链支持** - Ethereum、Polygon、Optimism、Arbitrum、Base、BNB Chain
- ✅ **钱包连接** - 一键连接多种钱包
- ✅ **链切换** - 动态切换支持的区块链网络
- ✅ **响应式设计** - 完美支持桌面端和移动端

### 高级功能
- ✅ **钱包状态管理** - 实时显示连接状态和余额
- ✅ **交易记录** - 显示最近的交易历史
- ✅ **网络切换** - 支持多种区块链网络切换
- ✅ **地址复制** - 一键复制钱包地址
- ✅ **区块浏览器** - 快速跳转到区块浏览器
- ✅ **高级设置** - 自定义钱包行为

## 🛠️ 技术栈

- **Next.js 15** - React 框架
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架
- **My RainbowKit** - 钱包连接组件
- **Wagmi** - React Hooks for Ethereum
- **Viem** - 以太坊库
- **Lucide React** - 图标库

## 📦 安装和运行

### 1. 安装依赖

```bash
cd demo-app
npm install
# 或
pnpm install
```

### 2. 启动开发服务器

```bash
npm run dev
# 或
pnpm dev
```

### 3. 打开浏览器

访问 [http://localhost:3000](http://localhost:3000)

## 🎯 页面说明

### 首页 (`/`)
- 钱包连接演示
- 支持的钱包展示
- 支持的区块链展示
- 功能特性介绍
- 使用示例代码

### 高级功能页 (`/advanced`)
- 钱包状态管理
- 余额显示
- 交易记录
- 网络切换
- 高级设置

## 🔧 配置说明

### 环境变量

创建 `.env.local` 文件：

```env
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

### 钱包配置

在 `src/app/layout.tsx` 中配置支持的钱包和链：

```tsx
<MyRainbowKitProvider
  appName="My RainbowKit 演示"
  projectId="your-walletconnect-project-id"
  chains={[mainnet, polygon, optimism, arbitrum, base, bsc]}
  initialChain={mainnet}
  showRecentTransactions={true}
>
```

## 📱 响应式设计

- **桌面端** - 完整功能展示
- **平板端** - 适配中等屏幕
- **移动端** - 优化触摸体验

## 🎨 自定义样式

使用 Tailwind CSS 进行样式定制：

```css
/* 自定义渐变文字 */
.gradient-text {
  @apply bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent;
}

/* 自定义按钮 */
.btn-primary {
  @apply bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:from-blue-600 hover:to-purple-700 hover:shadow-lg hover:scale-105;
}
```

## 🚀 部署

### Vercel 部署

1. 连接 GitHub 仓库
2. 配置环境变量
3. 自动部署

### 其他平台

```bash
npm run build
npm start
```

## 📚 学习资源

- [My RainbowKit 文档](../README.md)
- [Wagmi 文档](https://wagmi.sh/)
- [Viem 文档](https://viem.sh/)
- [Next.js 文档](https://nextjs.org/docs)

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License
