# Radiant Holofoil

This folder contains the reference CSS for Radiant cards.
The effect is brighter and more textured than a normal holo, but it still needs
to leave the artwork readable.

## Files

`radiant-holo.css`

Copied from:

```text
pokemon-cards-css/public/css/cards/radiant-holo.css
```

`index.css`

Imports the effect CSS:

```css
@import './radiant-holo.css';
```

## Trigger

The current category is `Radiant Holofoil`.
Cards in this section render with:

```text
data-rarity="radiant rare"
```

## Assets and compositing

All three current cards use the CSS fallback for unmasked cards. The artwork
uses `public/img/trainerbg.png` at 25% of the card width with its original
aspect ratio. The centered `public/img/glitter.png` tile covers 15% of the
card width and height.

The shader applies hard-light glare to the artwork. The shine combines
crossing diagonal gradients with the type-specific glow. The artwork-only
layer blends the repeating rainbow and trainer texture by difference.
The glitter layer overlays that result, accounting for the translucent
radial background under the glitter. The rounded inset clips the whole shine.

During tilt the shader composites four neighboring card pixels before
interpolating their colors. The glitter mip level follows the flat card
size so rotation does not change texture detail. The chosen mip bias
preserves small highlights that disappeared under stronger filtering.

## Focused comparison

Mean absolute RGB error against Chrome 158 on NVIDIA hardware, in 8-bit
channel levels. Active scores average nine pointer positions and exclude
shadows.

| Card              | Active before | Active after |
| ----------------- | ------------: | -----------: |
| Radiant Alakazam  |          5.58 |         1.53 |
| Radiant Charizard |          6.45 |         1.27 |
| Radiant Jirachi   |          4.93 |         1.53 |

All 27 active comparisons improved. Mean idle error fell from 2.27 to 0.44
in the paired captures. Chrome sometimes rasterized the first idle CSS
card differently on reload, while the WebGPU idle image stayed identical.

In an 11-frame slow drag per card, one WebGPU pixel in the central crop
exceeded both adjacent frames by more than 15 mean RGB levels before the
change and zero did afterward. The test covers one drag path.
