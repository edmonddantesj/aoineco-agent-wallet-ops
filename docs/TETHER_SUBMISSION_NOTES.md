# Tether Track Submission Notes

## Positioning
Aoineco Agent Wallet Ops is a controllable stablecoin wallet operations layer for AI agents, built for treasury payouts and cash movement with human-reviewable controls and receipts.

## Why it fits this track
- focuses on stable-value funds movement instead of generic agent safety language
- frames the product as wallet operations infrastructure for contributor payouts, vendor disbursements, and treasury workflows
- keeps policy, approval, and settlement boundaries explicit so reviewers can inspect risk before funds move
- current implementation proves the full decision pipeline end-to-end, with the wallet settlement adapter isolated as the next integration layer

## Must-show demo moments
1. policy loads with explicit spend, asset, and approval guardrails
2. a stablecoin payout batch is parsed into a structured plan
3. the approval threshold is evaluated before any execution path is shown
4. a proof bundle is generated with action hash, intent id, and settlement surface
5. the reviewer can inspect who gets paid, how much, under which threshold, and why the action is allowed

## Reviewer-facing lines
- This is not an AI wallet demo; it is a controllable stablecoin ops layer for agents.
- We reduce wallet review from “trust the AI” to “inspect the plan.”
- The current implementation proves policy evaluation, approval gating, action preview, and auditable receipt export end-to-end.
- The wallet runner adapter is intentionally isolated as the next integration boundary, rather than hidden behind vague autonomy claims.
