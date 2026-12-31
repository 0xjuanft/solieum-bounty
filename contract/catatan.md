# Task 2 & Task 4. Cradle Studio & Solieum Devnet
# Environment
- Tool: [Cradle Studio](https://cradle.solvelang.com/)
- Target: Solieum Devnet (chain 1111, RPC https://rpc.devnet.solieum.com, gas SEU)
- Wallet: Phantom 3wNwW1TnquLvziPm1VN8wQTGzi84o9qaDecHeahcCXBS (test wallet, balance 10 SEU)
- Contract: my-counter-2.cradle (forked from counter.cradle; removed funded and ensure(received >= 2901, Underpaid))
- Compile: 0 finding(s), 9 ABI, 1143 bytes
# Friction & Notes
1. Hosted build failed (cargo build-sbf)
- Action: Clicked Build & put on Solieum on solieum-devnet (chain 1111)
- Error: build failed: build service: this worker has no Solana build toolchain (cargo build-sbf). Build the Docker image (see Dockerfile) which installs it. or choose an already built so above
- Reported: Telegram t.me/solieumlabs (# General) on 2026-12-31 18:37 WIB (11:37 UTC) with cropped error screenshot (no wallet address); awaiting response
2. Terminal & compiler notes
- Header/output showed solc 0.8.35+commit.47b9dedd while working on the Solana/Solieum panel
- Raw \n appeared in the terminal welcome line
3. Warning cleanup
- USVE-XCHAIN-VALUE-001 appeared for hardcoded 2901 in increment() and cleared after removing funded and the payment check
# Status
- Task 2 temporarily postponed pending team reply / build toolchain fix; Task 3 next
