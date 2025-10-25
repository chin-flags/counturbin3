"use server";

import { Keypair, PublicKey } from "@solana/web3.js";
import { AnchorProvider, Program } from "@coral-xyz/anchor";
import NodeWallet from "@coral-xyz/anchor/dist/cjs/nodewallet";
import { programId, connection } from "@/anchor/setup";
import type { Counturbin3 } from "@/anchor/counturbin3";
import IDL from "@/anchor/counturbin3.json";
import bs58 from "bs58";

export async function createScorecardAction(playerPublicKeyStr: string): Promise<string> {
  try {
    console.log("[Server] Creating scorecard for player:", playerPublicKeyStr);

    const sponsorPrivateKeyString = process.env.SPONSOR_PRIVATE_KEY;
    if (!sponsorPrivateKeyString) {
      throw new Error("SPONSOR_PRIVATE_KEY is not set in environment variables");
    }

    const sponsorPrivateKey = bs58.decode(sponsorPrivateKeyString);
    const sponsor = Keypair.fromSecretKey(sponsorPrivateKey);

    const wallet = new NodeWallet(sponsor);
    const provider = new AnchorProvider(connection, wallet, {
      commitment: "confirmed",
      preflightCommitment: "confirmed",
    });

    const program = new Program<Counturbin3>(IDL as Counturbin3, provider);
    const playerPublicKey = new PublicKey(playerPublicKeyStr);

    PublicKey.findProgramAddressSync(
      [Buffer.from("scorecard"), playerPublicKey.toBuffer()],
      programId
    );

    const signature = await program.methods
      .initializeScorecard()
      .accounts({
        sponsor: sponsor.publicKey,
        player: playerPublicKey,
      })
      .rpc();

    return signature;

  } catch (error) {
    console.error("[Server] Error creating scorecard:", error);
    throw new Error(`Failed to create scorecard: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export async function recordWinAction(playerPublicKeyStr: string): Promise<string> {
  try {
    const sponsorPrivateKeyString = process.env.SPONSOR_PRIVATE_KEY;
    if (!sponsorPrivateKeyString) {
      throw new Error("SPONSOR_PRIVATE_KEY is not set in environment variables");
    }

    const sponsorPrivateKey = bs58.decode(sponsorPrivateKeyString);
    const sponsor = Keypair.fromSecretKey(sponsorPrivateKey);

    const wallet = new NodeWallet(sponsor);
    const provider = new AnchorProvider(connection, wallet, {
      commitment: "confirmed",
      preflightCommitment: "confirmed",
    });

    const program = new Program<Counturbin3>(IDL as Counturbin3, provider);
    const playerPublicKey = new PublicKey(playerPublicKeyStr);

    const signature = await program.methods
      .recordWin()
      .accounts({
        sponsor: sponsor.publicKey,
        player: playerPublicKey,
      })
      .rpc();

    console.log("[Server] Win recorded:", signature);
    return signature;

  } catch (error) {
    console.error("[Server] Error recording win:", error);
    throw new Error(`Failed to record win: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export async function fetchScorecardAction(playerPublicKeyStr: string): Promise<{ player: string; wins: number } | null> {
  try {
    const program = new Program<Counturbin3>(IDL as Counturbin3, {
      connection,
    });

    const playerPublicKey = new PublicKey(playerPublicKeyStr);
    const [scorecardPda] = PublicKey.findProgramAddressSync(
      [Buffer.from("scorecard"), playerPublicKey.toBuffer()],
      programId
    );

    const scorecard = await program.account.scorecard.fetch(scorecardPda);

    return {
      player: scorecard.player.toBase58(),
      wins: Number(scorecard.wins),
    };

  } catch (error) {
    console.log("[Server] Scorecard not found or error:", error);
    return null;
  }
}
