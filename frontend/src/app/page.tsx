"use client";

import { Header } from "../components/Header";
import SpinnerWheel from "../components/SpinnerWheel";
import Logo from "../components/Logo";
import { WelcomeModal } from "../components/WelcomeModal";
import { useGame } from "@/context/GameContext";

export default function Home() {
  const { isInitialized, isLoading } = useGame();

  if (isLoading) {
    return (
      <main className="flex min-h-screen w-full items-center justify-center p-4">
        <div className="text-white text-xl">Loading...</div>
      </main>
    );
  }

  if (!isInitialized) {
    return (
      <main className="flex min-h-screen w-full items-center justify-center p-4">
        <WelcomeModal/>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen w-full items-center justify-center p-0">
      <div className="flex h-full min-h-screen w-full flex-col items-center justify-between bg-gradient-to-b from-purple-900 to-indigo-900 p-4 sm:min-h-0 sm:justify-start sm:p-6 md:max-w-4xl md:rounded-3xl md:p-8">
        <Header />
        <div className="flex flex-1 flex-col items-center justify-center">
          <SpinnerWheel />
          <Logo />
        </div>
      </div>
    </main>
  );
}
