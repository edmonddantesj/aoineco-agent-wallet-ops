# Submission Form Drafts

## Tether Hackathon Galactica — Draft

### Project name
Aoineco Agent Wallet Ops

### One-line description
A bounded stablecoin wallet operations layer for AI agents, designed for treasury payouts and cash movement with human-reviewable controls and receipts.

### Problem
Teams want agents to handle repetitive stablecoin operations such as contributor payouts, vendor disbursements, and treasury workflows, but existing agent-wallet demos make it hard to inspect risk before funds move.

### Solution
Aoineco Agent Wallet Ops gives the agent a bounded execution surface for stablecoin operations. The agent interprets an operational goal, evaluates it against explicit spend and approval guardrails, generates an action preview, and exports a proof bundle reviewers can inspect. The current implementation proves policy evaluation, approval gating, action preview, and auditable receipt export end-to-end, with the wallet settlement adapter isolated as the next integration layer.

### What makes it different
Instead of showing an AI agent “using a wallet,” we show a stablecoin operations workflow with explicit spend policy, approval thresholds, action hashes, intent IDs, and auditable payout receipts. We reduce review from “trust the AI” to “inspect the plan.”

### Demo summary
The demo loads a payout policy, processes a contributor micro-payout batch for three recipients totaling $130, evaluates it against spend and approval thresholds, and exports a proof bundle showing exactly who would be paid, how much, under what threshold, and through which settlement path.

### Tech stack
- Node.js
- Structured JSON proof bundles
- Policy engine for bounded execution
- OpenClaw-aligned agent workflow design

### Repo / artifacts
- Repo: https://github.com/Aoineco/aoineco-agent-wallet-ops
- Proof bundle: `output/tether-proof-bundle.json`
- Submission packet: `output/tether-submission-packet.md`

## Tether Hackathon Galactica: WDK Edition 1 — Draft

### Project name
Aoineco Intent Escrow

### One-line description
A Solidity-first treasury intent execution flow for Polkadot builders: AI-generated intent becomes an inspectable payout plan enforced by contract-level guardrails.

### Problem
AI assistants can interpret treasury intent, but they often fail to make execution trustworthy. Reviewers need to inspect what was requested, what was allowed, and what settlement boundary actually enforces those limits.

### Solution
Aoineco Intent Escrow separates interpretation, approval, and settlement. Offchain logic converts intent into a structured payout plan and proof bundle. Solidity is used as the enforcement boundary: the AI can suggest intent, but the contract defines what can actually execute and what event trail reviewers can verify afterward. The current implementation proves the intent-to-execution control flow end-to-end, aligned to a Solidity settlement boundary and auditable event model.

### What makes it different
This is not a chat wrapper around Solidity. The core product is bounded execution with evidence. Intent preview, action hash, approval logic, and contract-level settlement constraints are first-class reviewer artifacts.

### Demo summary
The demo parses a contributor payout goal for three recipients totaling $130, applies explicit spend and approval limits, generates an intent preview with a stable intent id and action hash, and maps that preview to the `IntentEscrow` settlement path with event-backed verification.

### Tech stack
- Node.js
- Solidity (`IntentEscrow.sol`)
- Proof bundle export pipeline
- Policy evaluation and action preview layer

### Repo / artifacts
- Repo: https://github.com/Aoineco/aoineco-agent-wallet-ops
- Proof bundle: `output/polkadot-proof-bundle.json`
- Submission packet: `output/polkadot-submission-packet.md`
