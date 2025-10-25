'use client'
import { useState } from "react";
import Image from "next/image"
import { motion } from "framer-motion";
import { useGame } from "@/context/GameContext";

export function WelcomeModal() {
  const [isCreating, setIsCreating] = useState(false);
  const { createScoreBoard } = useGame();

  const handleCreate = async () => {
    try {
      setIsCreating(true);
      await createScoreBoard();
    } catch (error) {
      console.error("Failed to create scorecard:", error);
      setIsCreating(false);
    }
  };

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.95, opacity: 0 }}
      className="relative w-[95vw] sm:w-full max-w-lg rounded-lg bg-linear-to-b from-purple-900 to-indigo-900 p-3 sm:p-6 shadow-xl mx-auto"
    >
      <div className="rounded-xl p-3 sm:p-6">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mb-4 text-center"
        >
          <Image
            src="/logo.svg"
            alt="counturbin3-logo"
            width={400}
            height={250}
            className="mx-auto mb-4 w-[400px] sm:w-[400px] h-auto"
          />
          <p className="text-lg sm:text-xl font-semibold text-white">
            Get ready for a wild and exciting web3 adventure!
          </p>
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center"
        >
          <button
            onClick={handleCreate}
            disabled={isCreating}
            className="w-full rounded-lg bg-linear-to-r from-purple-600 to-indigo-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition-all hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-wait"
          >
            {isCreating ? "Creating your account..." : "Start Playing"}
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
