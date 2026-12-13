import { stat } from 'node:fs/promises';
import { collectAssets } from './card-assets.mjs';

const { images, foils, upscaled } = await collectAssets();
for (const file of [...images.keys(), ...upscaled, ...foils]) {
  const info = await stat(`public/${file}`);
  if (!info.isFile() || !info.size) throw Error(`Invalid card asset ${file}`);
}
console.log(
  `Checked ${images.size} images, ${upscaled.size} upscales and ${foils.size} foil and mask files.`,
);
