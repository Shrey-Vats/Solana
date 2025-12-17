import { Wallet } from "@project-serum/anchor";
import { bs58 } from "@project-serum/anchor/dist/cjs/utils/bytes/index.js";
import { Keypair, VersionedTransaction } from "@solana/web3.js";
import axios from "axios";
import {config} from "dotenv"

config();

const wallet = new Wallet(Keypair.fromSecretKey(bs58.decode(process.env.PRIVATE_KEY!)));

const main = async () => {
  const orderResponse = await (
    await axios.get(
      "https://api.jup.ag/ultra/v1/order" +
        "?inputMint=So11111111111111111111111111111111111111112" +
        "&outputMint=EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v" +
        "&amount=100000000" +
        `&taker=${wallet.publicKey}`,
      { headers: { "x-api-key": process.env.API_KEY } }
    )
  ).data;

  console.log(orderResponse);

  const transationBase64 = orderResponse.transaction;
  const transation = VersionedTransaction.deserialize(
    Buffer.from(transationBase64, "base64")
  );
  transation.sign([wallet.payer]);
  const signedTransaction = Buffer.from(transation.serialize()).toString(
    "base64"
  );

  const executeResponse = await (
    await axios.post(
      "https://api.jup.ag/ultra/v1/execute",
      {
        signedTransaction: signedTransaction,
        requestId: orderResponse.requestId,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.API_KEY,
        },
      }
    )
  ).data;

  if (executeResponse.status === "Success") {
    console.log("Swap successful:", JSON.stringify(executeResponse, null, 2));
    console.log(`https://solscan.io/tx/${executeResponse.signature}`);
  } else {
    console.error("Swap failed:", JSON.stringify(executeResponse, null, 2));
    console.log(`https://solscan.io/tx/${executeResponse.signature}`);
  }
};
main();
