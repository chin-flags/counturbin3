"use client";

import React from "react";
import { useGame } from "@/context/GameContext";
import { Button } from "@/components/ui/button";
import { clearBurnerWallet } from "@/lib/burnerWallet";

export const Header: React.FC = () => {
  const { numOfWins, burnerPublicKey, isInitialized } = useGame();

  const handleDisconnect = () => {
    try {
      clearBurnerWallet();
      localStorage.removeItem('playerPublicKey');
      window.location.reload();
    } catch (error) {
      console.error("Error disconnecting wallet:", error);
    }
  };

  return (
    <header className="w-full h-full sm:px-4 py-8">
      <div className="flex items-center justify-between flex-wrap gap-4">

        <div className="flex items-center gap-2 bg-linear-to-r from-gray-700 to-gray-800 px-3 py-2 rounded-full border-2 border-gray-500 shadow-lg">
          <span className="text-gray-300 font-bold text-xs sm:text-sm">Wallet:</span>
          <span className="text-white font-mono text-xs sm:text-sm">
            {isInitialized && burnerPublicKey ? `${burnerPublicKey.slice(0, 4)}...${burnerPublicKey.slice(-4)}` : "Not connected"}
          </span>
          {isInitialized && burnerPublicKey && (
            <Button
              onClick={handleDisconnect}
              className="ml-2 px-2 py-1 text-xs bg-red-500 hover:bg-red-600 text-white rounded-full h-auto"
            >
              Disconnect
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2 bg-linear-to-r from-purple-600 to-indigo-600 px-4 py-2 rounded-full border-2 border-yellow-400 shadow-lg">
          <span className="text-yellow-300 font-bold text-lg">Wins</span>
          <span className="text-white font-extrabold text-xl">{numOfWins}</span>
        </div>
      </div>
    </header>
  );
};
