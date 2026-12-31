# Task 2 and Task 4 - Cradle Studio and Solieum Devnet

## Environment

- Tool: [Cradle Studio](https://cradle.solvelang.com/)
- Target: Solieum Devnet (chain 1111)
- RPC: `https://rpc.devnet.solieum.com`
- Gas token: SEU
- Wallet: Phantom `3wNwW1TnquLvziPm1VN8wQTGzi84o9qaDecHeahcCXBS` (test wallet; balance was 10 SEU at the time of testing)
- Contract: `my-counter-2.cradle`
- Source: Forked from `counter.cradle`; the `funded` declaration and `ensure(received >= 2901, Underpaid)` payment check were removed.
- Compile result: 0 findings, 9 ABI entries, 1,143 bytes.

## Hosted Build Issue

- Action: Selected **Build & put on Solieum** on `solieum-devnet` (chain 1111).
- Error: `build failed: build service: this worker has no Solana build toolchain (cargo build-sbf). Build the Docker image (see Dockerfile) which installs it. or choose an already built so above`
- Reported: Posted in the Solieum Labs Telegram `#General` channel on 2026-12-31 at 18:37 WIB (11:37 UTC).
- Evidence: A cropped error screenshot was shared without the wallet address.
- Response: No team response was recorded in this note.

## Compiler and Terminal Notes

- The header/output showed `solc 0.8.35+commit.47b9dedd` while using the Solana/Solieum panel.
- The terminal welcome line displayed a literal `\\n`.

## Warning Cleanup

- `USVE-XCHAIN-VALUE-001` appeared because `2901` was hardcoded in `increment()`.
- The warning disappeared after removing `funded` and the payment check.

## Current Status

- The contract compiled with 0 findings.
- The hosted build was blocked by the missing Solana build toolchain.
- This repository note does not yet record a successful deployment, a program address, an explorer link, or the required three on-chain transactions.
- Task 2 deployment remains to be completed. Task 3 was next in the original work plan.
