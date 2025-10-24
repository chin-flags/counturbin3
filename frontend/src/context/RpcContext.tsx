"use client";

import React, { createContext, useContext, ReactNode, useMemo } from "react";
import type { Rpc, RpcSubscriptions, SolanaRpcApiMainnet, SolanaRpcSubscriptionsApi } from '@solana/kit';
import { createSolanaRpc, createSolanaRpcSubscriptions, } from '@solana/kit';

interface RpcContextType {
  rpc: Rpc<SolanaRpcApiMainnet>;
  rpcSubscriptions: RpcSubscriptions<SolanaRpcSubscriptionsApi>;
}

const RpcContext = createContext<RpcContextType | undefined>(undefined);

interface RpcProviderProps {
  children: ReactNode;
}


export const RpcProvider: React.FC<RpcProviderProps> = ({ children }) => {
  const rpc = useMemo(() => createSolanaRpc("http://localhost:8899"), []);
  const rpcSubscriptions = useMemo(() => createSolanaRpcSubscriptions("ws://localhost:8900"), []);

  return (
    <RpcContext.Provider
      value={{
        rpc,
        rpcSubscriptions
      }}
    >
      {children}
    </RpcContext.Provider>
  );
};

export const useRpc = () => {
  const context = useContext(RpcContext);
  if (context === undefined) {
    throw new Error("useRpc must be used within a RpcProvider");
  }
  return context;
};
