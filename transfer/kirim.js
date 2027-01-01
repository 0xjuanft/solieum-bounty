const {
  Connection,
  Keypair,
  SystemProgram,
  Transaction,
  PublicKey,
  LAMPORTS_PER_SOL,
} = require("@solana/web3.js");
const fs = require("fs");
const path = require("path");

const rpc = new Connection("https://rpc.testnet.solieum.com/solana", "processed");
const walletFile = path.join(__dirname, "rahasia.json");
const secretKey = Uint8Array.from(JSON.parse(fs.readFileSync(walletFile, "utf8")));
const sender = Keypair.fromSecretKey(secretKey);
const recipient = new PublicKey("3wNwW1TnquLvziPm1VN8wQTGzi84o9qaDecHeahcCXBS");

async function transfer(lamports) {
  if (!Number.isSafeInteger(lamports) || lamports <= 0) {
    throw new Error("Transfer amount must be a positive safe integer in lamports.");
  }

  const transaction = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: sender.publicKey,
      toPubkey: recipient,
      lamports,
    })
  );

  const latestBlockhash = await rpc.getLatestBlockhash("processed");
  transaction.recentBlockhash = latestBlockhash.blockhash;
  transaction.feePayer = sender.publicKey;

  const signature = await rpc.sendTransaction(transaction, [sender]);

  await rpc.confirmTransaction(
    {
      signature,
      blockhash: latestBlockhash.blockhash,
      lastValidBlockHeight: latestBlockhash.lastValidBlockHeight,
    },
    "processed"
  );

  const status = await rpc.getSignatureStatuses([signature]);
  const transactionStatus = status.value[0];

  if (!transactionStatus) {
    throw new Error("Transaction status was not returned by the RPC.");
  }

  if (transactionStatus.err) {
    throw new Error(JSON.stringify(transactionStatus.err));
  }

  return { signature, status: transactionStatus };
}

async function main() {
  console.log("Sender:", sender.publicKey.toBase58());

  const balance = await rpc.getBalance(sender.publicKey, "processed");
  console.log("Balance:", balance / LAMPORTS_PER_SOL, "SOL");

  try {
    const result = await transfer(Math.round(0.001 * LAMPORTS_PER_SOL));
    console.log("Transfer signature:", result.signature);
    console.log("Transaction status:", result.status);
  } catch (error) {
    console.log("Transfer failed:", error.message);
  }

  try {
    const currentBalance = await rpc.getBalance(sender.publicKey, "processed");
    const testAmount = currentBalance + LAMPORTS_PER_SOL;

    console.log(
      "Insufficient-balance test amount:",
      testAmount / LAMPORTS_PER_SOL,
      "SOL"
    );

    const result = await transfer(testAmount);
    console.log("Warning: the test transfer succeeded unexpectedly:", result.signature);
  } catch (error) {
    console.log("Test transfer error:", error.message);

    if (Array.isArray(error.logs)) {
      console.log("Test transfer logs:", error.logs);
    }
  }
}

main().catch((error) => {
  console.error("Script failed:", error.message);
  process.exitCode = 1;
});
