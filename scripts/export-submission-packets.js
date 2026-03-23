import fs from 'node:fs/promises';
import path from 'node:path';
import { runDemo } from '../src/agent/run-demo.js';

const outDir = path.resolve(process.cwd(), 'output');

function makePacket(track, result) {
  const title = track === 'tether' ? 'Aoineco Agent Wallet Ops' : 'Aoineco Intent Escrow';
  const trackLabel = track === 'tether' ? 'Tether Hackathon Galactica — Agent Wallets' : 'Polkadot Solidity Hackathon 2026';
  const settlementLine =
    track === 'tether'
      ? '- Settlement surface: agent wallet runner adapter with bounded payout flow'
      : '- Settlement surface: Solidity `IntentEscrow` contract with `IntentExecuted` event';
  const differentiator =
    track === 'tether'
      ? 'Bounded agent wallet operations with proof-first receipts reviewers can inspect before trusting execution.'
      : 'Natural-language treasury intent normalized into bounded Solidity execution with proof-first artifacts.';

  return `# ${title} — Submission Packet\n\n## Track\n- ${trackLabel}\n\n## One-liner\n${differentiator}\n\n## What the demo shows\n- Policy loads with explicit asset, action, and spend limits\n- Agent receives a payout goal for ${result.goal.recipients.length} recipients totaling $${result.evaluation.total}\n- Policy evaluation returns **${result.evaluation.allowed ? 'ALLOW' : 'BLOCK'}**\n- Intent preview is generated with intent id \`${result.receipt.actionPreview.intentId}\`\n- Proof bundle is exported as JSON for reviewer inspection\n\n## Reviewer-facing differentiation\n- Benchmark edge: ${result.receipt.evidence.benchmarkEdge}\n- Reviewers can inspect action preview, policy decision, timeline, and settlement surface separately\n${settlementLine}\n- Human gate threshold: $${result.policy.approvalThresholdUsd}\n\n## Core artifacts\n- Proof bundle: \`output/${track}-proof-bundle.json\`\n- Demo runner: \`scripts/demo.js\`\n- Policy engine: \`src/core/policy.js\`\n${track === 'polkadot' ? '- Contract: `src/contracts/IntentEscrow.sol`\n' : ''}- Submission notes: \`docs/${track === 'tether' ? 'TETHER' : 'POLKADOT'}_SUBMISSION_NOTES.md\`\n\n## Demo script beats\n${result.receipt.timeline.map((step, i) => `${i + 1}. ${step}`).join('\n')}\n\n## Current readiness\n- Implemented now: proof-first dry-run demo, structured receipt export, track-specific positioning\n- Still needed before final submission: short video capture, screenshots, hosted/public repo polish, live integration path or explicit mock-boundary explanation\n\n## Quickstart\n\`\`\`bash\nnpm run demo\nnpm run export:proof\nnpm run export:packets\n\`\`\`\n`;
}

async function writePacket(track) {
  const result = runDemo(track);
  const filePath = path.join(outDir, `${track}-submission-packet.md`);
  const content = makePacket(track, result);
  await fs.writeFile(filePath, content);
  return filePath;
}

await fs.mkdir(outDir, { recursive: true });
const tetherPath = await writePacket('tether');
const polkadotPath = await writePacket('polkadot');

console.log(JSON.stringify({
  exported: [tetherPath, polkadotPath]
}, null, 2));
