# Task 1. Send testnet transfers
# Wallet
- Address: 6LaQ9xcSwSqG8YF5bb99Q67ZjdbAjGw1jNxYy273hsR9
# Transfers
1. Success 1 (0.001 SOL)
   - Time: 2026-12-30 06:19:46 UTC
   - Slot: 1302
   - Signature: UnRJ3bsp3Zvo5v7Br5jR4yaVnNwmCtvaTMGyX2UMfaVJL6Qna6cry9TABNt7pFYbaRAxAXocodsFG4efsneLr1z
   - Block: https://explorer.testnet.solieum.com/block/1302
   - Settlement: 4ug4KUe91U5SWDuMj9YAAf3kSMaHFjWidNerV5wpFj2ok6aS33avME1sJEFtd7JCjB7c55bHc8Y52yjbTMBxxGah
   - Solana Explorer: https://explorer.solana.com/tx/4ug4KUe91U5SWDuMj9YAAf3kSMaHFjWidNerV5wpFj2ok6aS33avME1sJEFtd7JCjB7c55bHc8Y52yjbTMBxxGah?cluster=devnet
   - Solscan: https://solscan.io/tx/4ug4KUe91U5SWDuMj9YAAf3kSMaHFjWidNerV5wpFj2ok6aS33avME1sJEFtd7JCjB7c55bHc8Y52yjbTMBxxGah?cluster=devnet
2. Success 2 (0.001 SOL)
   - Time: 2026-12-31 00:53:04 UTC
   - Slot: 1303
   - Signature: 5jPN7SgBYs5srmaCiK8GpT482JbCcgsFmvG6NC6M96HyNfyrXWQSjgE72KJkCY2as4TBbLnw2EbRgVfByZTzTx2n
   - Block: https://explorer.testnet.solieum.com/block/1303
   - Settlement: 4mUvkaa6atpmLMitR7mSd643JTmRxvFEiunLk4MsGnDN6awRR2KztqTq7Pzy9pBBnFY7hA2g3kz2SkkCW9jBPdPr
   - Solana Explorer: https://explorer.solana.com/tx/4mUvkaa6atpmLMitR7mSd643JTmRxvFEiunLk4MsGnDN6awRR2KztqTq7Pzy9pBBnFY7hA2g3kz2SkkCW9jBPdPr?cluster=devnet
   - Solscan: https://solscan.io/tx/4mUvkaa6atpmLMitR7mSd643JTmRxvFEiunLk4MsGnDN6awRR2KztqTq7Pzy9pBBnFY7hA2g3kz2SkkCW9jBPdPr?cluster=devnet
3. Success 3 (0.001 SOL)
   - Time: 2026-12-31 00:56:13 UTC
   - Slot: 1304
   - Signature: 2Be72uSqu8hUH9MeKQ36VzNN9rbHKBzaLn176MNZ3jmWRi1U4u8YHQxr6EzwMjfec6wfdZh95JWLAZrAdmrQX3gc
   - Block: https://explorer.testnet.solieum.com/block/1304
   - Settlement: 2BU9upYNHZwh59byHFMV29mxUEFETRPJ4RJvd1sa2H3mdWJnix8zfD5iHF5bqo6Nf4jQJEi8PVM1nYoDPJxZYqkH
   - Solana Explorer: https://explorer.solana.com/tx/2BU9upYNHZwh59byHFMV29mxUEFETRPJ4RJvd1sa2H3mdWJnix8zfD5iHF5bqo6Nf4jQJEi8PVM1nYoDPJxZYqkH?cluster=devnet
   - Solscan: https://solscan.io/tx/2BU9upYNHZwh59byHFMV29mxUEFETRPJ4RJvd1sa2H3mdWJnix8zfD5iHF5bqo6Nf4jQJEi8PVM1nYoDPJxZYqkH?cluster=devnet
4. Failed Transfer Demo (100 SOL)
   - Time: 2026-12-31 00:56 UTC
   - Error: custom program error: 0x1
   - Log: Transfer: insufficient lamports 97980000, need 100000000000
   - Note: Failed in simulation, no block link.
# Issues
- On 2026-12-30 06:38 UTC, RPC returned 503 Service Unavailable (paused: the DA feed could not be read).
- RPC worked again on 2026-12-31 00:53 UTC.
