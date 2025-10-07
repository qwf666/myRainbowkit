import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MyRainbowKitProvider } from "../lib";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "My RainbowKit 演示应用",
  description: "完全自定义的钱包连接组件演示，支持多种钱包和链",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <MyRainbowKitProvider appName="My RainbowKit 演示" projectId="your-walletconnect-project-id">
          {children}
        </MyRainbowKitProvider>
      </body>
    </html>
  );
}
