# Solieum Bounty — Task 2 & Task 3 Notes (`my-unsafe_math-2.cradle`)

## Summary
- Target file: `my-unsafe_math-2.cradle`
- Compile output: `compiled with v0.8.35+commit.47b9dedd — 4 finding(s), 8 ABI, 1125 bytes`
- Wallet / Cluster: Phantom `3wNw…CXBS` (`3wNwW1TnquLvziPm1VN8wQTGzi84o9qaDecHeahcCXBS`), `10.000 SEU` on Solieum Devnet (chain `1111`, `https://rpc.devnet.solieum.com`)

## Task 2 — Static Analysis & Fixes
- `compute(x: u64)`: added `ensure(rate != 0, InvalidInput);` before `total = x / rate;` (resolved `USVE-DIV-001` and replaced undeclared `ZeroRate`).
- `scale(x: u64)`: added `ensure(x <= 18446744073709, Overflow);` and switched multiplication to `total = checked_mul(x, 1000000);` (resolved blocking `USVE-ARITH-001`).
- Remaining findings: 4 non-blocking findings (e.g., advisory notes such as `USVE-EVT-001`).

## Task 3 — Hosted Deploy Blocker
- Clicking **Build (cargo build-sbf)** or **Build & put on Solieum** in Cradle Studio fails with:
  `✗ build service: this worker has no Solana build toolchain (cargo build-sbf). Build the Docker image (see Dockerfile) which installs it.`
- Root cause: infrastructure / hosted worker limitation (not a wallet balance issue).
- Next step: keep source + compile log as evidence, or build/deploy externally using Docker / local Solana toolchain.
