import { Connection, Keypair, LAMPORTS_PER_SOL, sendAndConfirmTransaction, SystemProgram, Transaction } from "@solana/web3.js";


async function account() {
    const connection = new Connection("https://api.devnet.solana.com");

    const payer = Keypair.generate();
    console.log(payer)
    await connection.requestAirdrop(payer.publicKey, LAMPORTS_PER_SOL);

    const dataAccount = Keypair.generate();

    const tx = new Transaction().add(
        SystemProgram.createAccount({
            fromPubkey: payer.publicKey,
            lamports: await connection.getMinimumBalanceForRentExemption(1000),
            space: 1000,
            newAccountPubkey: dataAccount.publicKey,
            programId: SystemProgram.programId
        })
    )

    const {blockhash,lastValidBlockHeight} = await connection.getLatestBlockhash();

    tx.recentBlockhash = blockhash;
    tx.lastValidBlockHeight = lastValidBlockHeight;

    const signature = await sendAndConfirmTransaction(connection, tx, [dataAccount, payer]);

    console.log("Signature: " + signature);
}

account()