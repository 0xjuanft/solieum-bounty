# Solieum Bounty

Repository for Solieum testnet tasks: SOL transfers, a CradleScript counter contract, and vulnerability-fix experiments.

## Repository Structure

- `transfer/` - wallet generation and SOL transfer scripts.
- `contract/` - the counter contract and Cradle Studio notes.
- `fix/` - notes for vulnerability-fix tasks.

## Task 1: Testnet Transfers

From the repository root:

```bash
cd transfer
npm install
npm run wallet
npm run transfer
```

The wallet script creates `transfer/rahasia.json` if it does not exist. The transfer script connects to the Solieum testnet RPC using the `processed` commitment, sends 0.001 SOL, checks the transaction status, and runs an insufficient-balance test.

Use a dedicated test wallet only. Never commit or share `rahasia.json`.

## Task 2: Counter Contract

Open `contract/my-counter-2.cradle` in [Cradle Studio](https://cradle.solvelang.com/), compile it, connect a test wallet, and select Solieum Devnet.

Record the compile result, deployment address, explorer link, and transaction evidence in `contract/catatan.md`.

## Task 3: Vulnerability Fixes

Use the `fix/` directory to record the vulnerable sample, the USVE warning, the change made, and the compile/test result.

## Evidence

Transaction records and environment notes are kept in the corresponding `catatan.md` files. A successful compile is not the same as a successful deployment; deployment details should only be added after they are verified.
