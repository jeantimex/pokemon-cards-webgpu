import { cp, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: { copyPublicDir: false },
  plugins: [
    {
      name: 'publish-upscaled-cards',
      apply: 'build',
      async writeBundle({ dir }) {
        const cards = JSON.parse(await readFile('public/cards.json', 'utf8'));
        for (const card of cards) {
          if (!card.images.upscaled?.startsWith('cards-4x/')) {
            this.error(
              `Missing 4x export for ${card.id}. Run scripts/upscale-cards.py before building.`,
            );
          }
        }
        // Keep source artwork available to the dev server and the local upscaler.
        const originals = resolve('public/cards');
        await cp(resolve('public'), dir!, {
          recursive: true,
          filter: (path) => path !== originals && !path.endsWith('.partial'),
        });
      },
    },
  ],
});
