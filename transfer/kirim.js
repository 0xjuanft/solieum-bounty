const {
  Connection,
  Keypair,
  SystemProgram,
  Transaction,
  sendAndConfirmTransaction,
  PublicKey,
  LAMPORTS_PER_SOL,
} = require("@solana/web3.js");
const fs = require("fs");

// 1. Konek ke RPC Solieum Testnet dengan commitment "processed"
const connection = new Connection(
  "https://rpc.testnet.solieum.com/solana",
  "processed"
);

// 2. Load wallet pengirim dari rahasia.json
const secretKey = Uint8Array.from(
  JSON.parse(fs.readFileSync("rahasia.json", "utf8"))
);
const pengirim = Keypair.fromSecretKey(secretKey);

// 3. Alamat tujuan ( wallet phantom)
const tujuan = new PublicKey("3wNwW1TnquLvziPm1VN8wQTGzi84o9qaDecHeahcCXBS");

async function main() {
  console.log("Pengirim:", pengirim.publicKey.toBase58());
  const saldo = await connection.getBalance(pengirim.publicKey);
  console.log("Saldo awal:", saldo / LAMPORTS_PER_SOL, "SOL");

  // --- TRANSFER 1: Sukses (0.001 SOL) ---
  try {
    console.log("\n[1] Mengirim transfer sukses 0.001 SOL...");
    const tx = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: pengirim.publicKey,
        toPubkey: tujuan,
        lamports: 0.001 * LAMPORTS_PER_SOL,
      })
    );

    const signature = await sendAndConfirmTransaction(connection, tx, [pengirim]);
    console.log("Transfer sukses! Signature:", signature);

    const status = await connection.getSignatureStatuses([signature]);
    console.log("Status transaksi:", status.value[0]);
  } catch (err) {
    console.error("Transfer 1 gagal:", err.message);
  }

  // --- TRANSFER 2: Sengaja gagal (lebih besar dari saldo) ---
  try {
    console.log("\n[2] Mencoba transfer gagal (100 SOL)...");
    const txGagal = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: pengirim.publicKey,
        toPubkey: tujuan,
        lamports: 100 * LAMPORTS_PER_SOL,
      })
    );

    await sendAndConfirmTransaction(connection, txGagal, [pengirim]);
  } catch (err) {
    console.log("Error berhasil ketangkep:", err.message);
  }
}

main();
