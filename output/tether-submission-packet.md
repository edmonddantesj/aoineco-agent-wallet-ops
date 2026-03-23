# Aoineco Agent Wallet Ops — Submission Packet

## Track
- Tether Hackathon Galactica — Agent Wallets

## One-liner
Bounded agent wallet operations with proof-first receipts reviewers can inspect before trusting execution.

## What the demo shows
- Policy loads with explicit asset, action, and spend limits
- Agent receives a payout goal for 3 recipients totaling $130
- Policy evaluation returns **ALLOW**
- Intent preview is generated with intent id `b24db0174411d006143229d8fe4e6d14`
- Proof bundle is exported as JSON for reviewer inspection

## Reviewer-facing differentiation
- Benchmark edge: bounded autonomy + reviewable evidence
- Reviewers can inspect action preview, policy decision, timeline, and settlement surface separately
- Settlement surface: agent wallet runner adapter with bounded payout flow
- Human gate threshold: $150

## Core artifacts
- Proof bundle: `output/tether-proof-bundle.json`
- Demo runner: `scripts/demo.js`
- Policy engine: `src/core/policy.js`
- Submission notes: `docs/TETHER_SUBMISSION_NOTES.md`

## Demo script beats
1. goal_received
2. policy_loaded
3. plan_generated
4. action_preview_rendered
5. execution_simulated
6. proof_bundle_ready

## Current readiness
- Implemented now: proof-first dry-run demo, structured receipt export, track-specific positioning
- Still needed before final submission: short video capture, screenshots, hosted/public repo polish, live integration path or explicit mock-boundary explanation

## Quickstart
```bash
npm run demo
npm run export:proof
npm run export:packets
```
