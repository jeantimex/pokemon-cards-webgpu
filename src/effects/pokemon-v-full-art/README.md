# Pokemon V Full Art

This folder contains the reference CSS for the full-art Pokemon V family.
It is the base visual branch for the more decorative V cards and the trainer
gallery V cards that share the same sunpillar-style foil family.

## Files

`v-full-art.css`

Copied from:

```text
pokemon-cards-css/public/css/cards/v-full-art.css
```

`index.css`

Imports the effect CSS:

```css
@import './v-full-art.css';
```

## Trigger

The same WebGPU shader renders `Pokemon V (Alternate Art)` and `Pokemon V (Full Art)`.
The main selector uses:

```text
data-rarity="rare ultra"
```

with additional support for the trainer-gallery V selector:

```text
data-rarity="rare holo v"
data-trainer-gallery="true"
```

## Assets

The local resolver maps this family to the etched sunpillar files:

```text
/foils/<set>/foils/upscaled/<number>_foil_etched_sunpillar_2x.webp
/foils/<set>/masks/upscaled/<number>_foil_etched_sunpillar_2x.webp
```

The original CSS also falls back to `illusion.png` when the card is not masked.

## WebGPU compositing

The registry pairs the shared foil shader in `webgpu.wgsl` with `glare.wgsl`
for Alternate Art and Full Art. Trainer Gallery V uses the same foil shader
with its own glare functions in `../trainer-gallery-v/webgpu.wgsl`.

The two sunpillar gradients repeat every 30% starting at 5%. The secondary
layer starts with purple and moves its diagonal stripes in the opposite
direction. Wrapping the negative background position keeps the stripes
aligned with CSS. Hue blending preserves the stripe luminosity and channel
range.

The etched foil soft-lights each gradient stack. The filtered `::after`
layer uses exclusion. The white `::before` glow overlays the result at
z-index 1. The parent mask clips the entire group. The shader applies
hard-light glare to the artwork before the final color dodge.

The shader samples the artwork and foil at four neighboring pixel centers
on the flat card. It interpolates the blended results when projecting the
tilted card. Both texture mip levels are independent of tilt.

## Focused comparison

Mean absolute RGB error against Chrome 158 in 8-bit channel levels. Each
active score averages nine pointer positions and excludes the shadow.

| Category      | Card                  | Before | After |
| ------------- | --------------------- | -----: | ----: |
| Alternate Art | Celebi V              |   7.70 |  1.61 |
| Alternate Art | Flareon V             |   8.35 |  1.84 |
| Alternate Art | Giratina V            |  10.99 |  1.58 |
| Alternate Art | Jolteon V             |   8.48 |  1.85 |
| Alternate Art | Origin Forme Dialga V |   8.73 |  1.75 |
| Alternate Art | Vaporeon V            |   8.01 |  1.68 |
| Full Art      | Mew V                 |   5.86 |  1.61 |
| Full Art      | Scizor V              |   6.14 |  1.58 |
| Full Art      | Unown V               |   6.22 |  1.52 |

All 81 active comparisons improved. A separate 11-frame slow drag per card
found no pixels in the central crop that exceeded both adjacent frames by
more than 15 mean RGB levels in either renderer. This check covers one
drag path. All nine cards use masks, so the illusion fallback is untested.
