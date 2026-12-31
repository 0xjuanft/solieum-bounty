# Task 1 - Testnet SOL Transfers

## Wallet

- Sender address: 6LaQ9xcSwSqG8YF5bb99Q67ZjdbAjGw1jNxYy273hsR9

## Successful Transfers

### Transfer 1 - 0.001 SOL

- Time: 2026-12-30 06:19:46 UTC
- Slot: 1302
- Signature: `UnRJ3bsp3Zvo5v7Br5jR4yaVnNwmCtvaTMGyX2UMfaVJL6Qna6cry9TABNt7pFYbaRAxAXocodsFG4efsneLr1z`
- Solieum block: [Block 1302](https://explorer.testnet.solieum.com/block/1302)
- Settlement: `4ug4KUe91U5SWDuMj9YAAf3kSMaHFjWidNerV5wpFj2ok6aS33avME1sJEFtd7JCjB7c55bHc8Y52yjbTMBxxGah`
- Solana Explorer: [View transaction](https://explorer.solana.com/tx/4ug4KUe91U5SWDuMj9YAAf3kSMaHFjWidNerV5wpFj2ok6aS33avME1sJEFtd7JCjB7c55bHc8Y52yjbTMBxxGah?cluster=devnet)
- Solscan: [View transaction](https://solscan.io/tx/4ug4KUe91U5SWDuMj9YAAf3kSMaHFjWidNerV5wpFj2ok6aS33avME1sJEFtd7JCjB7c55bHc8Y52yjbTMBxxGah?cluster=devnet)

### Transfer 2 - 0.001 SOL

- Time: 2026-12-31 00:53:04 UTC
- Slot: 1303
- Signature: `5jPN7SgBYs5srmaCiK8GpT482JbCcgsFmvG6NC6M96HyNfyrXWQSjgE72KJkCY2as4TBbLnw2EbRgVfByZTzTx2n`
- Solieum block: [Block 1303](https://explorer.testnet.solieum.com/block/1303)
- Settlement: `4mUvkaa6atpmLMitR7mSd643JTmRxvFEiunLk4MsGnDN6awRR2KztqTq7Pzy9pBBnFY7hA2g3kz2SkkCW9jBPdPr`
- Solana Explorer: [View transaction](https://explorer.solana.com/tx/4mUvkaa6atpmLMitR7mSd643JTmRxvFEiunLk4MsGnDN6awRR2KztqTq7Pzy9pBBnFY7hA2g3kz2SkkCW9jBPdPr?cluster=devnet)
- Solscan: [View transaction](https://solscan.io/tx/4mUvkaa6atpmLMitR7mSd643JTmRxvFEiunLk4MsGnDN6awRR2KztqTq7Pzy9pBBnFY7hA2g3kz2SkkCW9jBPdPr?cluster=devnet)

### Transfer 3 - 0.001 SOL

- Time: 2026-12-31 00:56:13 UTC
- Slot: 1304
- Signature: `2Be72uSqu8hUH9MeKQ36VzNN9rbHKBzaLn176MNZ3jmWRi1U4u8YHQxr6EzwMjfec6wfdZh95JWLAZrAdmrQX3gc`
- Solieum block: [Block 1304](https://explorer.testnet.solieum.com/block/1304)
- Settlement: `2BU9upYNHZwh59byHFMV29mxUEFETRPJ4RJvd1sa2H3mdWJnix8zfD5iHF5bqo6Nf4jQJEi8PVM1nYoDPJxZYqkH`
- Solana Explorer: [View transaction](https://explorer.solana.com/tx/2BU9upYNHZwh59byHFMV29mxUEFETRPJ4RJvd1sa2H3mdWJnix8zfD5iHF5bqo6Nf4jQJEi8PVM1nYoDPJxZYqkH?cluster=devnet)
- Solscan: [View transaction](https://solscan.io/tx/2BU9upYNHZwh59byHFMV29mxUEFETRPJ4RJvd1sa2H3mdWJnix8zfD5iHF5bqo6Nf4jQJEi8PVM1nYoDPJxZYqkH?cluster=devnet)

## Failed Transfer Test

- Requested amount: 100 SOL
- Time: 2026-12-31 00:56 UTC
- Error: `custom program error: 0x1`
- Log: `Transfer: insufficient lamports 97980000, need 100000000000`
- Result: The transaction failed during simulation; no block was produced.

## RPC Issue

- On 2026-12-30 06:38 UTC, the RPC returned `503 Service Unavailable` (`paused: the DA feed could not be read`).
- The RPC was working again on 2026-12-31 00:53 UTC.
