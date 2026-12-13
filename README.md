# Pokémon Cards (WebGPU vs CSS)

A **WebGPU / WGSL** port of the holographic card effects from [pokemon-cards-css](https://github.com/simeydotme/pokemon-cards-css) by [@simeydotme](https://github.com/simeydotme).

WebGPU fills the viewport by default. Open **Card Library** and check **Show CSS** to compare both renderers.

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

All **88 cards across 19 categories** averaged less than one 8-bit RGB level of error over nine active poses. The overall mean fell from **18.16 to 0.692**. Of 792 active views, 13 exceeded 1, with a maximum of 1.138. Four idle captures exceeded 1, with a maximum of 3.487.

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
