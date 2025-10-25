import { Keypair } from "@solana/web3.js";
import { createKeyPairSignerFromBytes, type Address, address as createAddress } from "@solana/kit";
import bs58 from "bs58";

const BURNER_WALLET_KEY = "counturbin3_burner_wallet";

export interface BurnerWallet {
  publicKey: string;
  secretKey: string;
}

export function getOrCreateBurnerWallet(): Keypair {
  if (typeof window === "undefined") {
    return Keypair.generate();
  }

  try {
    const stored = localStorage.getItem(BURNER_WALLET_KEY);

    if (stored) {
      const wallet: BurnerWallet = JSON.parse(stored);
      const secretKey = bs58.decode(wallet.secretKey);
      return Keypair.fromSecretKey(secretKey);
    }
  } catch (error) {
    console.error("Error loading burner wallet from localStorage:", error);
  }

  const keypair = Keypair.generate();
  saveBurnerWallet(keypair);
  return keypair;
}

export function saveBurnerWallet(keypair: Keypair): void {
  if (typeof window === "undefined") return;

  const wallet: BurnerWallet = {
    publicKey: keypair.publicKey.toBase58(),
    secretKey: bs58.encode(keypair.secretKey),
  };

  try {
    localStorage.setItem(BURNER_WALLET_KEY, JSON.stringify(wallet));
  } catch (error) {
    console.error("Error saving burner wallet to localStorage:", error);
  }
}

export function clearBurnerWallet(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(BURNER_WALLET_KEY);
}

export function getBurnerPublicKey(): string | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = localStorage.getItem(BURNER_WALLET_KEY);
    if (stored) {
      const wallet: BurnerWallet = JSON.parse(stored);
      return wallet.publicKey;
    }
  } catch (error) {
    console.error("Error getting burner public key:", error);
  }

  return null;
}

// Convert burner Keypair to TransactionSigner for @solana/kit v2
export async function getBurnerSigner() {
  const keypair = getOrCreateBurnerWallet();
  return await createKeyPairSignerFromBytes(keypair.secretKey);
}

// Get burner address for v2 API
export function getBurnerAddress(): Address {
  const keypair = getOrCreateBurnerWallet();
  return createAddress(keypair.publicKey.toBase58());
}
