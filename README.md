# Pokémon Cards (WebGPU vs CSS)

A **WebGPU / WGSL** port of the holographic card effects from [pokemon-cards-css](https://github.com/simeydotme/pokemon-cards-css) by [@simeydotme](https://github.com/simeydotme).

The library includes **558 cards across 19 effects**. Development starts with CSS and WebGPU side by side. Production starts with WebGPU alone. Toggle **Card Library > Show CSS** to switch views.

Open **Card Library** to search across all categories by name, ID, expansion, species region, rarity or effect. Try `Unova`, `Black Bolt`, `White Flare Zorua` or `Eevee reverse`. Use the arrow keys to browse matches, Enter to select and Escape to clear the query. Selecting a result updates the effect and the shareable URL.

The [latest expansion](docs/card-expansion.md) adds 139 Illustration Rares from Black Bolt and White Flare to **Trainer Gallery Holofoil**. That category now includes 400 cards. See the [quality 90 measurements](docs/quality-90-parity.csv) for card-face comparisons at ten poses each.

Both renderers automatically use 4× card artwork. The original card images stay in the source repository for regeneration and comparison. Small print and fine lines can change during enhancement.

The [original 4× comparison](docs/upscaled-parity.csv) covers the first 173 card and effect combinations. Across 1,557 active views, the mean absolute RGB difference was **0.814** on a 0 to 255 scale. See [the import and measurement notes](docs/card-expansion.md#comparison-results).

## CSS vs. WebGPU in motion

[![Five cards tilting in sync, with CSS on the left and WebGPU on the right](docs/css-vs-webgpu.webp)](docs/css-vs-webgpu.mp4)

**[Open the full-resolution MP4](docs/css-vs-webgpu.mp4)** · 25 seconds · 1600 × 900 · 30 fps

CSS appears on the left and WebGPU on the right. Both follow the same tilt path for each card. The angle readout shows yaw and pitch in degrees.

| Start | Card              | Effect             |
| ----- | ----------------- | ------------------ |
| 0:00  | Pikachu           | Secret Rare (Gold) |
| 0:05  | Giratina V        | V Alternate Art    |
| 0:10  | Radiant Charizard | Radiant Holofoil   |
| 0:15  | Gengar VMAX       | VMAX Alternate Art |
| 0:20  | Mewtwo VSTAR      | VSTAR              |

## [CSS and WebGPU comparison report](reports/parity/final/README.md)

In the original benchmark, all **88 cards across 19 categories** averaged less than one 8-bit RGB level of error over nine active poses. The overall mean fell from **18.16 to 0.692**. Of 792 active views, 13 exceeded 1, with a maximum of 1.138. Four idle captures exceeded 1, with a maximum of 3.487.

The [per-card results](reports/parity/final/results.md) exclude the outer edge and shadow. The [separate shadow test](reports/parity/final/shadows.csv) covers resting, tilted and focused cards. Its highest mean error for any view was 0.667.

---

## 🌟 Features

- **Side-by-Side Comparison:** Direct visual comparison of CSS 3D transforms and radial gradients versus hardware-accelerated WebGPU/WGSL shaders.
- **Pointer Tracking & Physics:** Shared, synchronized cursor movement and 3D card tilt/glare between the two rendering targets.
- **Rich Holographic Types:** Ported shader logic for:
  - Common & Uncommon
  - Galaxy & Cosmos Holofoil
  - Amazing Rare
  - Rare / Regular Holofoil
  - Trainer Gallery Holofoil & V / VMax
  - Secret Rare & Rainbow Rare
  - Reverse Holo
  - Pokémon V, VMax, V-Max Alt, and VStar
  - Radiant Holofoil
  - Shiny Vault
- **Dynamic Controls:** Built-in interactive library UI powered by `lil-gui` to toggle card variants, adjust rendering parameters, and test different effects instantly.

---

## 📜 License

This project is licensed under the **GNU General Public License v3.0 (GPL-3.0)**.

### Why GPL-3.0?

This project copies and ports CSS stylesheets, layouts, mathematical formulas, and Svelte component logic directly from the [pokemon-cards-css](https://github.com/simeydotme/pokemon-cards-css) repository (licensed under GPL-3.0). As a derivative work distributed over the web, this repository must also be licensed under the GPL-3.0 license.

See the full [LICENSE](file:///Users/jeantimex/Workspace/github/pokemon-cards-webgpu/LICENSE) file for details.
