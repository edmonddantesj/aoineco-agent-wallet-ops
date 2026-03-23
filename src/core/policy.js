import crypto from 'node:crypto';

export function buildPolicy() {
  return {
    dailyLimitUsd: 300,
    allowedAssets: ['USDt'],
    allowedActions: ['transfer', 'payout'],
    approvalThresholdUsd: 150,
    dryRunDefault: true,
  };
}

export function evaluateGoal(policy, goal) {
  const total = goal.recipients.reduce((sum, r) => sum + r.amountUsd, 0);
  const requiresApproval = total >= policy.approvalThresholdUsd;
  const withinLimit = total <= policy.dailyLimitUsd;
  const assetAllowed = policy.allowedAssets.includes(goal.asset);
  const actionAllowed = policy.allowedActions.includes(goal.action);

  return {
    total,
    requiresApproval,
    withinLimit,
    assetAllowed,
    actionAllowed,
    allowed: withinLimit && assetAllowed && actionAllowed,
  };
}

export function makeIntentPreview(goal, evaluation) {
  const actionPayload = {
    action: goal.action,
    asset: goal.asset,
    totalUsd: evaluation.total,
    recipients: goal.recipients.map(({ name, wallet, amountUsd }) => ({ name, wallet, amountUsd })),
  };

  const actionHash = crypto.createHash('sha256').update(JSON.stringify(actionPayload)).digest('hex');
  const intentId = actionHash.slice(0, 32);

  return {
    actionPayload,
    actionHash,
    intentId,
  };
}
