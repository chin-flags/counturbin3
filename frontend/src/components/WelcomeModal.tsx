'use client'
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useWallet } from "@/context/WalletContext";

export function WelcomeModal() {
  const { createWallet, isLoading } = useWallet();

  const handleOnboard = () => {
    createWallet();
  };

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.95, opacity: 0 }}
      className="relative w-[95vw] sm:w-full max-w-lg rounded-lg bg-gradient-to-b from-purple-900 to-indigo-900 p-3 sm:p-6 shadow-xl mx-auto"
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
            width={250}
            height={250}
            className="mx-auto mb-4 w-[200px] sm:w-[250px] h-auto"
          />
          <p className="text-lg sm:text-xl font-semibold text-white">
            Get ready for a wild and exciting web3 adventure!
          </p>
        </motion.div>
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mb-6"
        >
          <ul className="space-y-2">
            {[
              "No need to connect your precious asset wallets 🔒",
              "We&apos;ll give you a burner wallet to start playing right away 🔥",
              "Win tokens and keep them forever in your MetaMask portfolio 🏆",
            ].map((item, index) => (
              <motion.li
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                className="flex items-center space-x-2 text-base"
              >
                <span className="font-medium text-white">
                  {item}
                </span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mb-4"
        >
          <button
            onClick={handleOnboard}
            className="w-full rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-4 sm:px-6 py-2 sm:py-3 font-bold text-purple-900 text-base sm:text-lg transition-all hover:from-yellow-500 hover:to-yellow-700 hover:shadow-lg"
            disabled={isLoading}
          >
            {isLoading ? (
              <motion.span
                initial={{ scale: 1 }}
                animate={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="inline-block"
              >
                We are creating a smart account for you...
              </motion.span>
            ) : (
              <motion.span
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="inline-block"
              >
                Let&apos;s Spin to Win! 🎉🎡
              </motion.span>
            )}
          </button>
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-center"
        >
          <p className="text-sm sm:text-base font-bold text-red-500 mb-1">
            ⚠️ Warning: Don&apos;t clear your browser cache! ⚠️
          </p>
          <p className="text-xs sm:text-sm text-white">
            Clearing cache may result in losing your burner wallet and tokens.
          </p>
          <p className="text-xs sm:text-sm text-white">
            Don&apos;t clear your browser cache!
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
