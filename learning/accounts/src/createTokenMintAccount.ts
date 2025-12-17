import { Connection, Keypair, LAMPORTS_PER_SOL, sendAndConfirmTransaction, SystemProgram, Transaction } from "@solana/web3.js";
import { createInitializeMintInstruction, getMinimumBalanceForRentExemptMint, getMint, getMintLen, MINT_SIZE, TOKEN_2022_PROGRAM_ID } from "@solana/spl-token";

const connection = new Connection("https://solana-devnet.g.alchemy.com/v2/-ZOXWGksXSCTgRC9qT3FY");

let privateKey = new Uint8Array([174,217,44,3,193,127,233,224,23,180,120,88,144,88,204,199,98,220,65,32,103,165,16,16,115,86,152,47,105,134,74,46,154,253,199,5,198,231,171,60,121,11,236,253,35,184,152,126,122,106,64,10,119,187,78,232,139,180,151,185,3,0,237,246])
    
const feePayer = Keypair.fromSecretKey(privateKey);

const balance = await connection.getBalance(feePayer.publicKey);

if (balance === 0) {
    throw console.error("Balance is: " + balance);
}

const mint = Keypair.generate();
// for base size use --> MINT_SIZE
const mintLen = getMintLen([]);

const createAccountInstruction = SystemProgram.createAccount({
    fromPubkey: feePayer.publicKey,
    lamports: await connection.getMinimumBalanceForRentExemption(mintLen),
    space: MINT_SIZE,
    newAccountPubkey: mint.publicKey,
    programId: TOKEN_2022_PROGRAM_ID
});

const initializeMintInstruction = createInitializeMintInstruction(
    mint.publicKey, 
    9, 
    feePayer.publicKey, 
    feePayer.publicKey, 
    TOKEN_2022_PROGRAM_ID
);

const transaction = new Transaction().add(createAccountInstruction, initializeMintInstruction);

const transactionSignature = await sendAndConfirmTransaction(connection, transaction, [feePayer, mint]);

console.log("mint account: " + mint.publicKey.toBase58());
console.log("Transation Signature: "+ transactionSignature);

const accountInfo = await connection.getAccountInfo(mint.publicKey);
console.log("Account info: ", accountInfo);

const mintAccount = await getMint(connection,mint.publicKey, "confirmed", TOKEN_2022_PROGRAM_ID)

console.log("Mint Account: ", mintAccount);