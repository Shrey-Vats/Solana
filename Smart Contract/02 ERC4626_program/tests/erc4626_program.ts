import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Erc4626Program } from "../target/types/erc4626_program.ts";

describe("erc4626_program", () => {
  // Configure the client to use the local cluster.
  let provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.erc4626Program as Program<Erc4626Program>;

  const mintAccount = new anchor.web3.PublicKey("Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr")
  const sender = new anchor.web3.PublicKey("7gAybLmBS7koBit921gJxH3fckcPneUuExu6diK29bmw");

  let signer = provider.wallet;

  let vaultPda: anchor.web3.PublicKey;
  let positionPda : anchor.web3.PublicKey;

  before( async() => {
    vaultPda = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("vault"), mintAccount.toBuffer()],
      program.programId
    )[0];

    
  });

  it("initialized vault!", async () => {
    const tx = await program.methods.initializeVault().accounts({
      mint: mintAccount,
      sender: sender
    }).rpc();
      
    console.log("Your transaction signature", tx);
  });

  it("initialized position account", async () => {

    const tx = await program.methods.initializePosition().accounts({
      owner: signer.publicKey
    })


  })
});
