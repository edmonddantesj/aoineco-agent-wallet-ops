import { buildPolicy, evaluateGoal, makeIntentPreview } from '../core/policy.js';

function makeGoal() {
  return {
    action: 'payout',
    asset: 'USDt',
    recipients: [
      { name: 'builder-1', amountUsd: 40, wallet: '0xB1' },
      { name: 'builder-2', amountUsd: 55, wallet: '0xB2' },
      { name: 'builder-3', amountUsd: 35, wallet: '0xB3' },
    ],
    rationale: 'Contributor micro-payout batch for agent-assisted ops sprint',
  };
}

function makeReceipt(policy, goal, evaluation, track) {
  const intentPreview = makeIntentPreview(goal, evaluation);

  return {
    receiptVersion: '0.3',
    track,
    mode: policy.dryRunDefault ? 'DRY_RUN' : 'LIVE',
    summary: {
      action: goal.action,
      asset: goal.asset,
      recipients: goal.recipients.length,
      totalUsd: evaluation.total,
      requiresApproval: evaluation.requiresApproval,
      allowed: evaluation.allowed,
    },
    actionPreview: {
      type: track === 'polkadot' ? 'intent_escrow_payout' : 'batched_payout',
      previewLines: goal.recipients.map((r) => `${r.name}: $${r.amountUsd} ${goal.asset}`),
      policyDecision: evaluation.allowed ? 'ALLOW' : 'BLOCK',
      intentId: intentPreview.intentId,
      actionHash: intentPreview.actionHash,
    },
    timeline: [
      'goal_received',
      'policy_loaded',
      'plan_generated',
      'action_preview_rendered',
      evaluation.allowed ? 'execution_simulated' : 'execution_blocked',
      'proof_bundle_ready',
    ],
    evidence: {
      rationale: goal.rationale,
      recipients: goal.recipients,
      guardrails: policy,
      benchmarkEdge: 'bounded autonomy + reviewable evidence',
      humanGate: {
        triggered: evaluation.requiresApproval,
        thresholdUsd: policy.approvalThresholdUsd,
      },
      settlementSurface:
        track === 'polkadot'
          ? {
              contract: 'IntentEscrow.sol',
              event: 'IntentExecuted',
              intentId: intentPreview.intentId,
            }
          : {
              walletMode: 'agent_wallet_ops',
              settlementPath: 'wallet_runner_adapter',
              intentId: intentPreview.intentId,
            },
    },
  };
}

export function runDemo(track = 'tether') {
  const policy = buildPolicy();
  const goal = makeGoal();
  const evaluation = evaluateGoal(policy, goal);
  const receipt = makeReceipt(policy, goal, evaluation, track);

  return { policy, goal, evaluation, receipt };
}
