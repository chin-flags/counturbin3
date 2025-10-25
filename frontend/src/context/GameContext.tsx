"use client";
import React, { createContext, useContext, useState, useRef, ReactNode, useEffect, useCallback } from "react";
import { Keypair } from "@solana/web3.js";
import { createScorecardAction, recordWinAction, fetchScorecardAction } from "@/actions/scorecard";

interface GameContextType {
  numOfWins: number;
  createScoreBoard: () => Promise<void>;
  updateScore: () => Promise<void>;
  burnerPublicKey: string | null;
  isInitialized: boolean;
  isLoading: boolean;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

interface GameProviderProps {
  children: ReactNode;
}

export const GameProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [numOfWins, setNumofWins] = useState<number>(0)
  const [burnerPublicKey, setBurnerPublicKey] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkExistingPlayer = async () => {
      try {
        const storedPlayerKey = localStorage.getItem('playerPublicKey');
        if (storedPlayerKey) {
          console.log("[Client] Found existing player:", storedPlayerKey);
          setBurnerPublicKey(storedPlayerKey);

          const scorecard = await fetchScorecardAction(storedPlayerKey);
          
          if (scorecard) {
            setNumofWins(scorecard.wins);
            setIsInitialized(true);
            console.log("[Client] Loaded existing scorecard with", scorecard.wins, "wins");
          }
        }
      } catch (error) {
        console.error("[Client] Error checking existing player:", error);
      } finally {
        setIsLoading(false);
      }
    };

    checkExistingPlayer();
  }, []);

const createScoreBoard = async () => {
  try {
    setIsLoading(true);

    const player = Keypair.generate();
    await createScorecardAction(player.publicKey.toBase58());

    setBurnerPublicKey(player.publicKey.toBase58());
    setIsInitialized(true);
    localStorage.setItem('playerPublicKey', player.publicKey.toBase58());

  } catch (error) {
    console.error("[Client] Error creating scorecard:", error);
    throw error;
  } finally {
    setIsLoading(false);
  }
}

const updateScore = async () => {
  try {
    if (!burnerPublicKey) {
      throw new Error("No player public key available");
    }
    await recordWinAction(burnerPublicKey);
    const scorecard = await fetchScorecardAction(burnerPublicKey);
    if (scorecard) {
      setNumofWins(scorecard.wins);
    }

  } catch (error) {
    console.error("[Client] Error recording win:", error);
    throw error;
  }
}

  return (
    <GameContext.Provider
      value={{
        createScoreBoard,
        updateScore,
        numOfWins,
        burnerPublicKey,
        isInitialized,
        isLoading,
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
