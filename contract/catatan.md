# Task 2 and Task 4 - Cradle Studio and Solieum Devnet

## Environment

- Tool: [Cradle Studio](https://cradle.solvelang.com/)
- Target: Solieum Devnet (chain 1111)
- RPC: `https://rpc.devnet.solieum.com`
- Gas token: SEU
- Wallet: Phantom `3wNwW1TnquLvziPm1VN8wQTGzi84o9qaDecHeahcCXBS` (test wallet; balance was 10 SEU at the time of testing)
- Contract: `my-counter-2.cradle`
- Source: Forked from the read-only `counter.cradle` reference sample.

## Changes and Experiments

### First attempt

- Changed the payment threshold from `ensure(received >= 1000, Underpaid)` to `ensure(received >= 2901, Underpaid)`.
- At this stage, the `funded action increment()` declaration and the payment check were still present.

### Second attempt

- Kept the threshold value at `2901` while editing the increment action.
- Changed `funded action increment()` to `action increment()`.
- Removed the payment check `ensure(received >= 2901, Underpaid)`.
- Kept the counter update using `checked_add(count, 1)` and the `Incremented` event.

## Compile Result

- Cradle Studio reported: 0 findings, 9 ABI entries, 1,143 bytes.
- The screenshot shows the Phantom wallet connected to Solieum Devnet.

## Hosted Build Issue

- Action: Selected **Build & put on Solieum** on `solieum-devnet` (chain 1111).
- Result: The hosted build failed after the wallet was connected.
- Error: `build failed: build service: this worker has no Solana build toolchain (cargo build-sbf). Build the Docker image (see Dockerfile) which installs it. or choose an already built so above`
- This points to a missing Solana build toolchain on the hosted build worker. The screenshot does not indicate a Phantom connection failure.
- Reported: Posted in the Solieum Labs Telegram `#General` channel on 2026-12-31 at 18:37 WIB (11:37 UTC).
- Evidence: A cropped error screenshot was shared without the wallet address.
- Response: No team response was recorded in this note.

## Compiler and Terminal Notes

- The header/output showed `solc 0.8.35+commit.47b9dedd` while using the Solana/Solieum panel.
- The terminal welcome line displayed a literal `\\n`.

## Warning Cleanup

- The earlier notes recorded `USVE-XCHAIN-VALUE-001` in connection with the hardcoded value `2901`.
- The warning was no longer present after the second attempt removed `funded` and the payment check.

## Current Status

- The edited contract compiled with 0 findings.
- Phantom connected to Solieum Devnet.
- Hosted deployment was blocked by the missing Solana build toolchain on the worker.
- No successful deployment address, explorer link, or three on-chain contract transactions are recorded yet.
- Task 2 deployment remains incomplete. Task 3 was next in the original work plan.
