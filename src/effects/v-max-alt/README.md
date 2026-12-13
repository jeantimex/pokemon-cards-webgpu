# VMax Alternate / Rainbow

This folder contains the reference CSS for the alternate-art VMAX branch.
The same visual family is also used by Trainer Gallery VMAX cards.

## Files

`rainbow-alt.css`

Copied from:

```text
pokemon-cards-css/public/css/cards/rainbow-alt.css
```

`index.css`

Imports the effect CSS:

```css
@import './rainbow-alt.css';
```

## Trigger

The current category is `VMax (Alternate/Rainbow)`.
Cards in this section render with:

```text
data-rarity="rare rainbow alt"
```

## Assets

The local resolver maps these cards to the etched `swsecret` family:

```text
/foils/<set>/foils/upscaled/<number>_foil_etched_swsecret_2x.webp
/foils/<set>/masks/upscaled/<number>_foil_etched_swsecret_2x.webp
```

## CSS and WebGPU

The centered 25% glitter tile overlays two repeating 400% rainbow backgrounds.
The upper gradient moves in the opposite direction. Its negative background
position wraps across tile boundaries. The 133-degree stripes use 5% spacing.

The shader applies the radial overlay glare to the artwork using premultiplied
interpolation through the 45% stop. The foil mask clips the full color-dodge
shine, including the glitter in `::after`. Contrast is clamped before saturation.

Before interaction the artwork is sampled directly. During interaction the
shader blends artwork and glitter at four neighboring card pixel centers, then
interpolates the results. This keeps grains anchored during tilt and preserves
small highlights through the contrast and color-dodge operations.

## Focused comparison

Mean absolute RGB difference from Chrome CSS on a 0?255 scale, averaged over
nine active poses. The measurement excludes the card shadow.

| Card         | Before | After |
| ------------ | -----: | ----: |
| Espeon VMAX  |   6.41 |  2.09 |
| Gengar VMAX  |   6.22 |  1.99 |
| Umbreon VMAX |   7.08 |  2.83 |

All 27 active comparisons improved. Mean idle error fell from 2.32 to 0.46
when loading the cards in table order. In an 11-frame slow drag per card,
the central crop had no WebGPU pixels exceeding both adjacent frames by
more than 15 mean RGB levels, down from two. This short test covers one
drag path in Chrome 158 on NVIDIA hardware.
