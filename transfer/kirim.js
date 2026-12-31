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

const rpc = new Connection("https://rpc.testnet.solieum.com/solana", "processed");
const kunci = Uint8Array.from(JSON.parse(fs.readFileSync("rahasia.json", "utf8")));
const pengirim = Keypair.fromSecretKey(kunci);
const penerima = new PublicKey("3wNwW1TnquLvziPm1VN8wQTGzi84o9qaDecHeahcCXBS");

async function transfer(jumlah) {
  const tx = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: pengirim.publicKey,
      toPubkey: penerima,
      lamports: jumlah * LAMPORTS_PER_SOL,
    })
  );
  return sendAndConfirmTransaction(rpc, tx, [pengirim]);
}

async function jalan() {
  console.log("wallet:", pengirim.publicKey.toBase58());
  const saldo = await rpc.getBalance(pengirim.publicKey);
  console.log("saldo:", saldo / LAMPORTS_PER_SOL, "SOL");

  try {
    const sig = await transfer(0.001);
    const status = await rpc.getSignatureStatuses([sig]);
    console.log("sig:", sig);
    console.log("status:", status.value[0]);
  } catch (e) {
    console.log("gagal kirim:", e.message);
  }

  try {
    await transfer(100);
  } catch (e) {
    console.log("tes gagal:", e.message);
  }
}

jalan();
