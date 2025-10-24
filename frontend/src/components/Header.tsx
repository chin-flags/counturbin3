"use client";

import React from "react";
import { useGame } from "@/context/GameContext";
import { useWallet } from "@/context/WalletContext";

export const SOUND_STATE_KEY = "SOUND_STATE";

// Utility function to truncate Solana address
const truncateAddress = (address: string): string => {
  if (!address) return "";
  return `${address.slice(0, 4)}...${address.slice(-4)}`;
};

export const Header: React.FC = () => {
  const { spinsLeft, maxSpins } = useGame();
  const { address, balance } = useWallet();

  return (
    <header className="w-full h-full sm:px-4 py-8">
      <div className="flex items-start justify-between flex-wrap gap-4">
        {/* Wallet Info */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 rounded-2xl border-2 border-yellow-400 shadow-lg">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="text-yellow-300 font-bold text-sm">Address:</span>
              <span className="text-white font-extrabold text-sm">{truncateAddress(address || "")}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-yellow-300 font-bold text-sm">Balance:</span>
              <span className="text-white font-extrabold text-sm">{balance.toFixed(4)} SOL</span>
            </div>
          </div>
        </div>

        {/* Spins Info */}
        <div className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 rounded-full border-2 border-yellow-400 shadow-lg">
          <span className="text-yellow-300 font-bold text-lg">Spins:</span>
          <span className="text-white font-extrabold text-xl">{spinsLeft}/{maxSpins}</span>
        </div>
      </div>
    </header>
  );
};
