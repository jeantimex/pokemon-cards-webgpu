import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

// Load the browser's TypeScript rules without starting a listening server.
export async function collectAssets() {
  const cards = JSON.parse(await readFile('public/cards.json', 'utf8'));
  const server = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  try {
    const { buildCardLibrary } = await server.ssrLoadModule('/src/effects/library.ts');
    const { cardImagePath, foilImagePath } = await server.ssrLoadModule(
      '/src/effects/asset-paths.ts',
    );
    const library = buildCardLibrary(cards, new Set());
    const ids = new Set();
    const images = new Map();
    const foils = new Set();
    const upscaled = new Set();
    for (const card of cards) {
      if (!card.id || ids.has(card.id)) throw Error(`Missing or duplicate ID ${card.id}`);
      ids.add(card.id);
      if (!card.categories.length || new Set(card.categories).size !== card.categories.length)
        throw Error(`Missing or duplicate category for ${card.id}`);
      const image = cardImagePath(card.images.large);
      if (images.has(image) && images.get(image) !== card.images.large)
        throw Error(`Conflicting image sources for ${image}`);
      images.set(image, card.images.large);
      if (card.images.upscaled) upscaled.add(card.images.upscaled);
      for (const category of card.categories) {
        if (!library.categories[category]?.includes(card))
          throw Error(`Unknown category ${category} for ${card.id}`);
        for (const type of ['foils', 'masks']) {
          const file = foilImagePath(card, type, category, library.variants[category]);
          if (file) foils.add(file);
          else if (
            !['Common & Uncommon', 'Radiant Holofoil'].includes(category) &&
            !(category === 'Trainer Gallery Holofoil' && card.rarity === 'Illustration Rare')
          )
            throw Error(`Missing foil mapping for ${category} / ${card.id}`);
        }
      }
    }
    return { images, foils, upscaled };
  } finally {
    await server.close();
  }
}
