import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

import { collectAssets } from './card-assets.mjs';

async function download(url, outputPath) {
  if (existsSync(outputPath)) {
    return;
  }

  await mkdir(path.dirname(outputPath), { recursive: true });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: ${response.status} ${response.statusText}`);
  }

  await writeFile(outputPath, Buffer.from(await response.arrayBuffer()));
  console.log(`Downloaded ${path.relative(process.cwd(), outputPath)}`);
}

const { foils } = await collectAssets();
for (const file of foils) {
  await download(`https://poke-holo.b-cdn.net/${file}`, path.resolve('public', file));
}
