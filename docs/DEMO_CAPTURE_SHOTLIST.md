# Demo Capture Shot List

## Goal
Capture a fast, reviewer-friendly proof-first demo for the Tether track.

## Shared capture order
1. Terminal: run `npm run demo`
2. Terminal: run `npm run export:proof`
3. Terminal/editor: open `output/tether-proof-bundle.json`
4. Terminal/editor: open `output/tether-submission-packet.md`
5. Code view: show `src/core/policy.js`
6. Terminal/editor: show the wallet runner adapter / settlement boundary language in Tether docs or packet

## Shot list

### Shot 1 — Repo identity
- Frame: repo root + README top section
- Purpose: establish project name and track fit
- Keep: 3-4s

### Shot 2 — Demo execution
- Frame: terminal running `npm run demo`
- Purpose: show real executable flow instead of slideware
- Keep: 5-7s
- Must show: policy, goal, evaluation, receipt summary

### Shot 3 — Proof bundle artifact
- Frame: `output/tether-proof-bundle.json`
- Purpose: prove reviewer-inspectable artifact exists
- Keep: 4-6s
- Must show: intentId, actionHash, policyDecision, timeline

### Shot 4 — Policy guardrails
- Frame: `src/core/policy.js`
- Purpose: show bounded execution rules are explicit
- Keep: 4-5s
- Must show: allowedAssets, allowedActions, approvalThresholdUsd, dailyLimitUsd

### Shot 5 — Settlement boundary
- Show packet section mentioning wallet runner adapter / next settlement boundary
- Purpose: make the execution boundary explicit
- Keep: 4-6s

### Shot 6 — Submission packet summary
- Frame: `output/*-submission-packet.md`
- Purpose: show the project is packaged for submission, not just coded
- Keep: 4-5s
- Must show: one-liner, differentiation, readiness, artifact list

## Voiceover beats
- We built a proof-first execution demo instead of a black-box agent.
- Every action is evaluated against visible guardrails before execution.
- The reviewer can inspect proof bundles, not just trust narration.
- Tether path focuses on bounded wallet ops, visible guardrails, and proof-first receipts.

## Fastest capture path
- Screen record terminal at readable font size
- Cut between terminal, JSON artifact, and source code
- Use submission packet markdown as closing card
- Total target runtime: 45-75 seconds per track
