const { Keypair } = require("@solana/web3.js");
const fs = require("fs");

if (fs.existsSync("rahasia.json")) {
  console.log("rahasia.json udah ada, nggak ditimpa");
} else {
  const wallet = Keypair.generate();
  fs.writeFileSync("rahasia.json", JSON.stringify(Array.from(wallet.secretKey)));
  console.log("Address:", wallet.publicKey.toBase58());
}