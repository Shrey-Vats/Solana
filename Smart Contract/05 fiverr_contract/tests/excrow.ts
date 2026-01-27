import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Escrow } from "../target/types/escrow";
import { assert, expect } from "chai";
import { BN } from "bn.js";

describe("excrow", () => {
  // Configure the client to use the local cluster.
  let provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.excrow as Program<Escrow>;

  const sender = provider.wallet;
  const receiver = anchor.web3.Keypair.generate();

  const amount = anchor.web3.LAMPORTS_PER_SOL * 10;
  const counter_id = 1;

  before(async () => {
    await provider.connection.requestAirdrop(
      receiver.publicKey,
      anchor.web3.LAMPORTS_PER_SOL * 3
    )
  });

  const [escrowPda]= anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("escrow"), new Uint8Array(counter_id), sender.publicKey.toBuffer(), receiver.publicKey.toBuffer()],
    program.programId
  )

  it("Is initialized!", async () => {
    
    await program.methods.initialize(new BN(amount)).accounts({
      from: sender.publicKey,
      to: receiver.publicKey
    }).rpc();

    const escrowAccount = await program.account.escrow.fetch(escrowPda);
    assert.equal(escrowAccount.amount.toNumber(), amount);
  })

  it("Depositing token !", async () => {
    
  }) 

});
/*
shrey vats is the real king i can do it still and can do it can code and go to japan, and start a new life with my own 
*/