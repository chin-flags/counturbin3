"use client";

import React from "react";
import { GameProvider } from "@/context/GameContext";

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers: React.FC<ProvidersProps> = ({ children }) => {
  return (
    <GameProvider>{children}</GameProvider>
  );
};
