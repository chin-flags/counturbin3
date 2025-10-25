import { IdlAccounts, Program } from "@coral-xyz/anchor";
import type {  Counturbin3 } from "./counturbin3"
import IDL from "./counturbin3.json";
import { Connection, PublicKey } from "@solana/web3.js";

export const programId = new PublicKey(IDL.address);

const rpcEndpoint = process.env.RPC_ENDPOINT;

if(!rpcEndpoint) {
  throw Error("RPC_ENDPOINT not set")
}

export const connection = new Connection(rpcEndpoint, "confirmed");

export const program = new Program<Counturbin3>(IDL as Counturbin3, {
  connection,
});

export type ScoreCardData = IdlAccounts<Counturbin3>["scorecard"];