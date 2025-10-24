"use client";

import { Connection } from "@solana/web3.js";
import { Program } from "@coral-xyz/anchor";
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { Example } from "@/ldl/example";
import idl from "@/ldl/example.json";

interface GameContextType {
  spinsLeft: number;
  maxSpins: number;
  decrementSpin: () => void;
  resetSpins: () => void;
  canSpin: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

interface GameProviderProps {
  children: ReactNode;
}

const SPINS_STORAGE_KEY = "TURBIN_SPINS_LEFT";
const MAX_SPINS = 10;

export const GameProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [spinsLeft, setSpinsLeft] = useState<number>(MAX_SPINS);
  const [isHydrated, setIsHydrated] = useState(false);

  const connection = new Connection("http://127.0.0.1:8899", "confirmed");

  const program = new Program<Example>(idl, {
  connection,
});


  useEffect(() => {
    const stored = localStorage.getItem(SPINS_STORAGE_KEY);
    if (stored !== null) {
      const parsed = parseInt(stored, 10);
      if (!isNaN(parsed)) {
        setSpinsLeft(parsed);
      }
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(SPINS_STORAGE_KEY, spinsLeft.toString());
    }
  }, [spinsLeft, isHydrated]);

  const decrementSpin = () => {
    setSpinsLeft((prev) => Math.max(0, prev - 1));
  };

  const resetSpins = () => {
    setSpinsLeft(MAX_SPINS);
  };

  const canSpin = spinsLeft > 0;

  return (
    <GameContext.Provider
      value={{
        spinsLeft,
        maxSpins: MAX_SPINS,
        decrementSpin,
        resetSpins,
        canSpin,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return context;
};
