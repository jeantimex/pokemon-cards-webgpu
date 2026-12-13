import { mkdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

import { collectAssets } from './card-assets.mjs';

const { images } = await collectAssets();
for (const [file, imageUrl] of images) {
  const outputPath = path.resolve('public', file);

  if (existsSync(outputPath)) {
    continue;
  }

  await mkdir(path.dirname(outputPath), { recursive: true });

  const response = await fetch(imageUrl);
  if (!response.ok) {
    throw new Error(`Failed to download ${imageUrl}: ${response.status} ${response.statusText}`);
  }

  const image = Buffer.from(await response.arrayBuffer());
  await writeFile(outputPath, image);
  console.log(`Downloaded ${path.relative(process.cwd(), outputPath)}`);
}
