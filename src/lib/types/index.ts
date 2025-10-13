import { ReactNode } from "react";

export interface MyRainbowKitProviderProps {
  children: ReactNode;
  appName?: string;
  projectId?: string;
}

export interface WalletConfig {
  id: string;
  name: string;
  icon: string;
  downloadUrl: string;
  isInstalled: boolean;
}

export interface WalletInfo {
  id: string;
  name: string;
  icon: string;
  downloadUrl: string;
  isInstalled: boolean;
}
