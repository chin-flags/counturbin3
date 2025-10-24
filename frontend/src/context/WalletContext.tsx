"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface WalletContextType {
  address: string | null;
  balance: number;
  createWallet: () => void;
  hasWallet: boolean;
  isLoading: boolean;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

interface WalletProviderProps {
  children: ReactNode;
}

const WALLET_STORAGE_KEY = "TURBIN_WALLET_ADDRESS";
const WALLET_BALANCE_KEY = "TURBIN_WALLET_BALANCE";

// Generate a random Solana-like address (for now)
const generateRandomWalletAddress = (): string => {
  const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz123456789';
  let address = '';
  for (let i = 0; i < 44; i++) {
    address += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return address;
};

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<number>(0);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load wallet from localStorage after hydration
  useEffect(() => {
    const storedAddress = localStorage.getItem(WALLET_STORAGE_KEY);
    const storedBalance = localStorage.getItem(WALLET_BALANCE_KEY);

    if (storedAddress) {
      setAddress(storedAddress);
    }

    if (storedBalance) {
      const parsed = parseFloat(storedBalance);
      if (!isNaN(parsed)) {
        setBalance(parsed);
      }
    }

    setIsHydrated(true);
  }, []);

  // Sync address to localStorage whenever it changes
  useEffect(() => {
    if (isHydrated && address) {
      localStorage.setItem(WALLET_STORAGE_KEY, address);
    }
  }, [address, isHydrated]);

  // Sync balance to localStorage whenever it changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(WALLET_BALANCE_KEY, balance.toString());
    }
  }, [balance, isHydrated]);

  const createWallet = () => {
    setIsLoading(true);

    // Simulate wallet creation delay
    setTimeout(() => {
      const newAddress = generateRandomWalletAddress();
      setAddress(newAddress);
      setBalance(0); // Start with 0 balance
      setIsLoading(false);
    }, 1000);
  };

  const hasWallet = address !== null;

  return (
    <WalletContext.Provider
      value={{
        address,
        balance,
        createWallet,
        hasWallet,
        isLoading,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
};
