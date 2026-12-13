# CSS and WebGPU card-face comparison

**[Final report including shadows and drag checks](final/README.md)** · [Earlier update](updated/README.md). This page documents the original renderer. The viewer opens on the final run and can switch between all three runs at the same pose.

Measured on 2026-12-13 at commit `04425bd` in Chrome 158.0.8127.109 on Windows with an NVIDIA Blackwell adapter.

**88 cards · 19 categories · 10 poses · 880 paired captures · 149,513,320 corresponding face pixels.** Shadows, the pane background and the outer edge are excluded.

[All category rankings, card scores and visual examples](results.md) · [Interactive viewer](index.html) · [Per-capture CSV](measurements.csv) · [Run inventory](manifest.json)

## Findings

Across the nine active poses the average absolute RGB error was **18.16 levels out of 255**. On average, **44.32%** of face pixels differed by more than 20 levels in at least one channel. At rest the corresponding numbers were 9.67 and 17.59%. All averages give each card and pose equal weight.

| Category               | Idle | Center | Eight tilts | Active mean | What stands out                                                                                |
| ---------------------- | ---: | -----: | ----------: | ----------: | ---------------------------------------------------------------------------------------------- |
| Radiant Holofoil       | 9.73 |  33.73 |       29.91 |       30.33 | WebGPU is brighter across all three channels. All three cards average above 29.                |
| Secret Rare (Gold)     | 8.56 |  27.51 |       27.92 |       27.87 | The gap persists across poses. Blue has the largest positive bias at +18.0.                    |
| Rainbow Rare           | 7.98 |  12.57 |       23.77 |       22.52 | Tilt adds 11.20 levels over center. Opposite local errors largely cancel in the average color. |
| Shiny Vault            | 8.36 |  12.85 |       21.71 |       20.72 | The largest difference is Lapras V at bottom left, 30.03.                                      |
| Reverse Holo non-rares | 7.86 |  27.68 |       19.65 |       20.54 | The centered effect is especially bright on WebGPU. Dedenne reaches 40.31.                     |

**Largest single difference** — Reverse Holo Dedenne, centered. The lower purple area is much lighter on WebGPU. The mean signed RGB change is +32.0, +42.3, +39.8. At 77.2% of face pixels at least one channel differs by over 20. The example shows CSS, WebGPU and absolute per-channel difference amplified threefold.

![Masked comparison of Dedenne](examples/04.webp)

**Most consistent large difference** — Radiant Holofoil. Active errors average 29.35 for Alakazam, 32.39 for Charizard and 29.26 for Jirachi. Even after smoothing, the category averages 27.48. The difference extends across the artwork and attack text area.

![Masked comparison of Radiant Charizard](examples/00.webp)

**Tilt sensitivity** — Bottom right has the largest overall average (18.88), but all four diagonals fall within 0.22 levels. Center averages 16.50. The category matters more than the direction. For Rainbow Rare, Whimsicott VSTAR at top left reaches 30.01. For Reverse Holo, center is worse than the average tilt.

![Masked comparison of Whimsicott VSTAR](examples/02.webp)

**Closest active average** — Pokémon V Full Art at 11.10, falling to 5.18 after smoothing. Across the whole library, smoothing reduces idle error from 9.67 to 3.01 and active error from 18.16 to 12.03. Fine artwork and text detail account for part of the difference even before interaction. In VStar the difference between the two panes is unchanged from idle to center, while tilting increases it.

## Implementation observations for follow-up

These are code differences worth isolating. This run measures final pixels and cannot assign a share of the error to any one layer.

- **Shared image sampling.** The [renderer](../../src/rendering/webgpu-card-renderer.ts) uploads a single texture level and shaders sample level zero. Browser image downscaling and GPU sampling can produce different fine detail. Compare idle text and artwork first to establish the baseline.
- **Radiant.** [CSS](../../src/effects/radiant-holofoil/radiant-holo.css) uses glare brightness 0.92 and contrast 1.35. [WGSL](../../src/effects/radiant-holofoil/webgpu.wgsl) uses 1.0 and 1.5 and also changes the glitter filter and contribution. Centered Charizard is a useful test because no rotation is involved.
- **Gold.** The [shader](../../src/effects/secret-rare/webgpu.wgsl) scales glare by 0.3 and adds contributions in dark regions. Check the [CSS layers](../../src/effects/secret-rare/secret-rare.css) and the separate Trainer Gallery rules with both Mew VMAX and a regular gold card.
- **Rainbow.** [WGSL](../../src/effects/rainbow-rare/webgpu.wgsl) applies additional factors of 0.36 to foil and 0.62 to glare. Both [CSS opacities](../../src/effects/rainbow-rare/rainbow-holo.css) vary with distance from center. The small signed bias alongside large absolute errors makes a global brightness correction a poor starting point.
- **Reverse Holo.** [CSS](../../src/effects/reverse-holo/reverse-holo.css) uses a filtered glare plus a second pseudo-element. The [shader](../../src/effects/reverse-holo/webgpu.wgsl) uses a single glare with different alpha stops. It also divides pointer distance by 0.7071 where the [CSS controller](../../src/ui/css-card-controller.ts) effectively divides by 0.5. That distance discrepancy affects diagonals and cannot explain the centered Dedenne result.

## Measurement method

- Enumerated the live card library directly. The three catalog records outside all categories are Flareon VMAX (swshp-SWSH180), Vaporeon VMAX (swshp-SWSH182) and Jolteon VMAX (swshp-SWSH184). No effect was assigned to those records.
- Captured both panes together as lossless PNGs, with sRGB output, device scale 1 and equal 500 × 600 panes. The flat card is approximately 360 × 501 pixels. Removed the divider, labels and transitions. No shader or card effect was changed.
- Drove the app's controllers with the same normalized inputs. Idle has zero interaction opacity. The active grid uses 22%, 50% and 78% on each axis, giving 0° or ±8° about each axis. Left gives +8° rotateY and top gives −8° rotateX. The four diagonals combine both rotations. The test advances 120 easing steps without intermediate GPU draws, submits the settled frame, waits for GPU completion and two animation frames, then captures.
- Compared corresponding screen pixels directly. Projected the 0.718 aspect-ratio card through the app's 600 px perspective, inset the face by six local pixels and cut another ten pixels off each corner along the edges. The same polygon applies to both panes. This retains printed borders, text and artwork. No image registration or color correction was fitted.
- MAE averages absolute differences across red, green and blue and across masked pixels. Bias is signed WebGPU minus CSS. P95 is the 95th percentile of the per-pixel mean absolute channel error. The over-20 statistic uses the maximum absolute channel error. Smoothed MAE uses a 9 × 9 Gaussian kernel with sigma 2 before differencing. Center response MAE compares (GPU center − GPU idle) against (CSS center − CSS idle) pixel by pixel with geometry held fixed.
- These are display RGB measurements from one browser, device, resolution and settled pose grid. They include rasterization and sampling differences and do not measure perceptual distance, animation timing or intermediate layers.

## Inspect or reproduce

The viewer uses local PNGs in `raw/` and `updated/raw/` (ignored by Git). The tables and 19 masked examples remain available without those files. Open the viewer via the local Vite URL for exact hover readings. Opening the HTML directly allows visual comparison without pixel readback.

From the repository root, install dependencies and start Vite in one terminal.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5187 --strictPort
```

With Chrome installed, run the following in another terminal to replace only the updated captures and regenerate the tables, CSV, examples and viewer data. The narrative above describes the original run.

```sh
python -m pip install playwright numpy opencv-python
python scripts/parity_capture.py
python scripts/parity_measure.py
python scripts/parity_compare.py
```

Open [the viewer on localhost](http://127.0.0.1:5187/reports/parity/). The capture script instruments Vite responses in memory and expects the current controller names and render loop structure.
