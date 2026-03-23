# Polkadot/Tether Hackathon Demo Narration Script

## Scene 1: The Brain (Archive Exploration)
*   **Action:** Query `archive-ui-agent` for historical hackathon data via Base Agentic Wallet context.
*   **Narrator:** "Aoineco doesn't guess. We ground every intent in truth. Here, our Base Agentic Wallet interfaces with 'The Archive' to analyze historical hackathon payout patterns."
*   **Visual:** List of past winners and their prize distributions appearing on screen.

## Scene 2: The Guardrail (Solidity Boundary)
*   **Action:** AI proposes a $500 payout based on data, but `IntentEscrow.sol` (with `maxPayout` set to $100) reverts the transaction.
*   **Narrator:** "Intelligence is nothing without safety. Even when our Agent proposes a high-value plan based on data, our Solidity-enforced guardrails physically block any execution that exceeds defined risk parameters."
*   **Visual:** Terminal showing "Error: execution reverted: amount too high".

## Scene 3: The Imperial Execution ($10 USDC Live)
*   **Action:** Execute a valid $10 USDC intent from the Base Agentic Wallet through the escrow.
*   **Narrator:** "Now, the final step. Within the safe boundary, we execute a live $10 USDC intent directly from our Imperial Base Agentic Wallet. Real assets, real enforcement, audited on-chain via the IntentExecuted event."
*   **Visual:** Success message + On-chain transaction hash link + `IntentExecuted` event logs.
