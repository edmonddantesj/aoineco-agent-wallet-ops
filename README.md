# Aoineco Agent Wallet Ops

A controllable USDT payout operations layer for AI agents.

Aoineco Agent Wallet Ops is designed to make agent-driven wallet activity easier to review, bound, and trust in operational settings such as contributor payouts, vendor disbursements, contractor payments, and lightweight treasury workflows.

Instead of asking users to hand a wallet to a black-box agent, this project focuses on visible policy guardrails, approval thresholds, structured action previews, and proof-first receipts that can be inspected before funds move.

## Core idea

The system turns wallet automation into a bounded review loop:

1. load a wallet policy
2. receive an operational goal
3. generate a structured payout/action plan
4. evaluate it against visible rules
5. surface approval requirements
6. export proof-first evidence and receipts

## What it emphasizes

- allowed assets and allowed actions
- daily spend limits
- human approval thresholds
- inspectable plan previews
- replayable proof bundles
- explicit execution boundaries

## Why it exists

Most agent-wallet demos emphasize autonomy first.
This project emphasizes operational trust first:

- not "trust the agent"
- but **inspect the plan**

The goal is to make small, policy-bounded wallet operations legible enough for real review workflows.

## Quickstart

```bash
npm run demo
npm run export:proof
npm run export:packets
```

## Repository structure

- `src/core` — policy evaluation and wallet-operation guardrails
- `src/agent` — demo orchestration and bounded planning flow
- `scripts/` — proof bundle and packet export scripts
- `output/` — generated receipts and submission-facing artifacts
- `docs/` — capture notes, demo narration, checklist, and form drafts

## Demo flow

The current demo shows:

1. a policy being loaded
2. a payout goal being parsed into a structured plan
3. policy evaluation and approval gating
4. an inspectable proof bundle being generated
5. the settlement boundary being made explicit

## Current public framing

Aoineco Agent Wallet Ops is a controllable wallet-operations layer for AI agents, built around bounded actions, visible approval logic, and proof-first receipts.

It is designed to reduce wallet review from **trusting the agent** to **inspecting the plan**.
