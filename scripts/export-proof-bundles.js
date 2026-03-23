import fs from 'node:fs/promises';
import path from 'node:path';
import { runDemo } from '../src/agent/run-demo.js';

const outDir = path.resolve(process.cwd(), 'output');

async function writeBundle(track) {
  const result = runDemo(track);
  const filePath = path.join(outDir, `${track}-proof-bundle.json`);
  await fs.writeFile(filePath, JSON.stringify(result, null, 2));
  return filePath;
}

await fs.mkdir(outDir, { recursive: true });
const tetherPath = await writeBundle('tether');
const polkadotPath = await writeBundle('polkadot');

console.log(JSON.stringify({
  exported: [tetherPath, polkadotPath]
}, null, 2));
