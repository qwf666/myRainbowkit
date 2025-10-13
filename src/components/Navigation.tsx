"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Settings, Wallet, Network } from "lucide-react";
import { ConnectButton } from "../lib";

export default function Navigation() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "首页", icon: Home },
    // { href: "/advanced", label: "高级功能", icon: Settings },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">🌈</span>
            </div>
            <h1 className="text-xl font-bold gradient-text">My RainbowKit 演示</h1>
          </div>

          {/* 导航链接 */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
                  pathname === item.href ? "bg-blue-500 text-white shadow-lg" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          {/* 连接按钮 */}
          <div className="flex items-center space-x-4">
            <ConnectButton showChainInfo={true} showBalance={true} label="连接钱包" className="custom-connect-button" />
          </div>
        </div>

        {/* 移动端导航 */}
        <div className="md:hidden pb-4">
          <div className="flex space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg font-medium transition-all duration-300 ${
                  pathname === item.href ? "bg-blue-500 text-white shadow-lg" : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
