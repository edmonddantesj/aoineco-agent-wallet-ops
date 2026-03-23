# Demo Narration Script

Target length: 45–75 seconds

## Single-take version
Aoineco Agent Wallet Ops is a proof-first execution demo for agent wallet operations.

Instead of asking you to trust a black-box agent, we make every step reviewable. The demo loads an explicit payout policy, accepts a contributor payout goal, and checks that request against visible guardrails like allowed actions, asset limits, and a human approval threshold.

Once the request passes policy, the system generates a structured intent preview with a stable intent ID and action hash, then simulates execution and exports a proof bundle. That means the reviewer can inspect the decision path, receipts, and timeline instead of relying on narration.

For Tether, the story is bounded wallet operations with a clear dry-run to wallet-runner boundary.
For Polkadot, the same intent flow maps to bounded Solidity settlement through IntentEscrow and an auditable execution event.

The core idea is simple: not more agent autonomy, but more legible, enforceable, and reviewable execution.

## Shot-by-shot voice beats

### 1. Repo / title card
"This is Aoineco Agent Wallet Ops, a proof-first execution demo for agent wallet operations and bounded onchain intent flows."

### 2. Run the demo
"We start with a real payout request, then load explicit policy rules before anything becomes executable."

### 3. Show policy decision
"The agent is constrained by visible guardrails: allowed actions, asset limits, and a human approval threshold."

### 4. Show proof bundle JSON
"Once approved, the system generates an intent ID, action hash, receipts, and a full proof bundle the reviewer can inspect directly."

### 5A. Tether close
"For Tether, the value is bounded wallet ops with reviewable evidence instead of black-box autonomy."

### 5B. Polkadot close
"For Polkadot, the same flow maps into IntentEscrow, where bounded execution can be tied to an auditable Solidity event."

### 6. Final line
"Our edge is not unchecked autonomy. It is legible, bounded execution with proof-first artifacts."
