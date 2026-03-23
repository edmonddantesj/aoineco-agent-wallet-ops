# Aoineco Agent Wallet Ops

Proof-first demo scaffold for two parallel hackathon tracks:
- Tether Hackathon Galactica — Agent Wallets
- Polkadot Solidity Hackathon — AI-powered Solidity dapp

## Current state
This is an early scaffold focused on:
- policy-bounded agent actions
- dry-run execution
- structured receipts
- reviewable evidence output
- benchmark-informed differentiation against DoraHacks submissions

## Positioning
This project is not trying to win by claiming the loudest autonomy.
It is trying to win by making agent wallet and intent execution **reviewable, bounded, and legible**.

## Quickstart
```bash
npm run demo
npm run export:proof
npm run export:packets
```

## Architecture
- `src/core`: policy, receipt schemas, and evidence model
- `src/agent`: planning + policy evaluation + preview flow
- `src/contracts`: Solidity boundary (Polkadot IntentEscrow path)
- `scripts/`: export scripts for proof bundles and submission packets
- `output/`: generated proof bundles and submission packets for each track

## Demo flow
The current script:
1. loads a policy
2. accepts a mocked operational goal
3. produces a bounded execution plan
4. simulates execution
5. prints a proof bundle
6. exports track-specific proof bundles for Tether and Polkadot

Generated artifacts:
- `output/tether-proof-bundle.json`
- `output/polkadot-proof-bundle.json`
- `output/tether-submission-packet.md`
- `output/polkadot-submission-packet.md`

## Planned folders
- `src/core` — policy + receipt types
- `src/agent` — plan + execution orchestrator
- `src/contracts` — Solidity stubs for Polkadot path
- `docs` — pitch / submission notes / capture checklist / submission drafts

## Hackathon fit
### Tether
Built around agent-wallet operations, bounded execution, and auditable receipts.

### Polkadot
Extends the same model into Solidity-based bounded execution and event-backed verification.

## Submission-prep docs
- `docs/HACKATHON_SUBMIT_CHECKLIST.md`
- `docs/DEMO_CAPTURE_SHOTLIST.md`
- `docs/DEMO_NARRATION_SCRIPT.md`
- `docs/SUBMISSION_FORM_DRAFTS.md`
- `docs/FINAL_SUBMIT_PASTE_BLOCKS.md`

## Reviewer takeaway
This repo is optimized for fast reviewer comprehension:
- run the demo
- inspect the proof bundle
- verify the policy guardrails
- compare the Tether wallet-ops story and the Polkadot IntentEscrow story
