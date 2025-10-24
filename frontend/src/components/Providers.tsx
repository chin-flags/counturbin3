"use client";

import React from "react";
import { GameProvider } from "@/context/GameContext";
import { WalletProvider } from "@/context/WalletContext";
import { RpcProvider } from "@/context/RpcContext";

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return (
    <RpcProvider>
      <WalletProvider>
        <GameProvider>{children}</GameProvider>
      </WalletProvider>
    </RpcProvider>
  );
};
