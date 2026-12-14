# Pokémon Cards (WebGPU vs CSS)

A **WebGPU / WGSL** port of the holographic card effects from [pokemon-cards-css](https://github.com/simeydotme/pokemon-cards-css) by [@simeydotme](https://github.com/simeydotme).

## Card library

Explore **558 unique cards across 19 effects** in the [live demo](https://jeantimex.github.io/pokemon-cards-webgpu/). The [catalog](public/cards.json) counts each card ID once. Four cards appear in both regular and reverse holo versions, giving you **562 selectable card and effect combinations**.

The collection includes **169 cards featuring Pokémon introduced in Unova**, including 69 Illustration Rares from Black Bolt and 70 from White Flare.

Development starts with CSS and WebGPU side by side. Production starts with WebGPU alone. Toggle **Card Library > Show CSS** to switch views.

Open **Card Library** to search across all categories by name, ID, expansion, species region, rarity or effect. Try `Unova`, `Black Bolt`, `White Flare Zorua` or `Eevee reverse`. Use the arrow keys to browse matches, Enter to select and Escape to clear the query. Selecting a result updates the effect and the shareable URL.

All 139 cards from the [latest expansion](docs/card-expansion.md) appear under **Trainer Gallery Holofoil**, bringing that category to 400 cards. The [full comparison](docs/quality-90-parity.csv) covers all 562 combinations at ten poses each.

The [original 4× comparison](docs/upscaled-parity.csv) covers the first 173 card and effect combinations. Across 1,557 active views, the mean absolute RGB difference was **0.814** on a 0 to 255 scale. See [the import and measurement notes](docs/card-expansion.md#comparison-results).

## Card images and 4× upscaling

The [card catalog](public/cards.json) records each original image URL in `images.large`. The 558 card images come from four sources.

| Image source                                                                           | Cards |
| -------------------------------------------------------------------------------------- | ----: |
| [TCGdex](https://tcgdex.dev/assets)                                                    |   392 |
| [Pokémon TCG API](https://pokemontcg.io/)                                              |    91 |
| [Official Pokémon card database](https://www.pokemon.com/us/pokemon-tcg/pokemon-cards) |    70 |
| [PkmnCards](https://pkmncards.com/)                                                    |     5 |

Our [upscaling script](scripts/upscale-cards.py) runs [Kandinsky ImageSR 2.0](https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0/tree/a4c0b6cdb9456c7dca23771303d5059d8b610807) locally on an NVIDIA GPU using PyTorch, CUDA and BF16 precision. We set **scale to 4×** and **creativity to 0** to preserve the printed design. A 600 × 825 card becomes 2400 × 3300 pixels.

The model processes the RGB image. We resize the transparency channel separately with Lanczos filtering to preserve the rounded corners, then save the combined image as **WebP at quality 90**. CSS and WebGPU load the same [precomputed artwork](public/cards-4x), so the browser never runs the model. Foil textures and masks keep their original resolution.

> **Note:** AI-powered 4× upscaling can distort letters or make text unreadable on some cards, especially in attack descriptions and copyright notices. Check the [original card images](public/cards) for accurate wording.

The original images also remain available for [regenerating the 4× artwork](docs/card-expansion.md#4-card-art).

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
