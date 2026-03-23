# Final Submit Paste Blocks

Use these as short copy-paste blocks for the final submission forms.

---

## Tether Hackathon Galactica — Agent Wallets

### Project name
Aoineco Agent Wallet Ops

### One-line description
Proof-first agent wallet operations with bounded execution, visible policy guardrails, and reviewable receipts.

### Short description
Aoineco Agent Wallet Ops turns an operational goal into a bounded execution plan instead of a black-box agent action. The demo loads explicit policy guardrails, evaluates a payout request against spend and approval limits, generates a stable intent preview, and exports a proof bundle with receipts, timeline, and decision data. The goal is not unchecked autonomy. The goal is legible, reviewable wallet operations.

### What makes it different
Most agent wallet demos ask reviewers to trust narration. We generate proof-first artifacts: policy decisions, action hashes, intent IDs, approval thresholds, and reviewer-ready proof bundles. Our edge is bounded autonomy plus inspectable evidence.

### Demo summary
The demo processes a contributor payout batch, checks it against wallet policy guardrails, simulates execution, and exports a proof bundle that shows exactly what the agent intended to do and why it was allowed.

### Tech stack
Node.js, policy engine, structured JSON proof bundles, reviewable receipt pipeline.

### Repo
https://github.com/Aoineco/aoineco-agent-wallet-ops

### Demo video
https://to-be-captured.example.com/tether-demo-60s

---

## Polkadot Solidity Hackathon 2026

### Project name
Aoineco Intent Escrow

### One-line description
Natural-language treasury intent converted into bounded Solidity execution with proof-first artifacts.

### Short description
Aoineco Intent Escrow separates interpretation, approval, and settlement into inspectable layers. The system converts a payout request into a structured intent preview, evaluates a payout request against explicit guardrails, and exports a proof bundle with action hash, intent ID, and execution timeline. For the Polkadot track, the same flow maps to a bounded Solidity settlement surface through IntentEscrow and an auditable execution event.

### What makes it different
This is not a chat wrapper around Solidity. The product is a bounded execution bridge where AI interpretation, approval logic, and settlement constraints stay legible to the reviewer. Proof quality is part of the product.

### Demo summary
The demo parses a contributor payout goal, applies spend and approval limits, generates a stable intent preview, and shows how that preview maps into an auditable Solidity settlement path.

### Tech stack
Node.js, Solidity, policy evaluation, proof bundle export pipeline, auditable event-backed settlement design.

### Repo
https://github.com/Aoineco/aoineco-agent-wallet-ops

### Demo video
https://to-be-captured.example.com/polkadot-demo-60s
