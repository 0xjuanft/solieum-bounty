const { Keypair } = require("@solana/web3.js");
const fs = require("fs");
const path = require("path");

const walletFile = path.join(__dirname, "rahasia.json");

if (fs.existsSync(walletFile)) {
  console.log("Wallet file already exists. Not overwriting it.");
} else {
  const wallet = Keypair.generate();

  fs.writeFileSync(
    walletFile,
    JSON.stringify(Array.from(wallet.secretKey)),
    { flag: "wx", mode: 0o600 }
  );

  console.log("Wallet address:", wallet.publicKey.toBase58());
}
