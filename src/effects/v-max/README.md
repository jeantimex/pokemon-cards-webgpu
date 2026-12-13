# VMax

This folder contains the reference CSS for regular Pokemon VMAX cards.
It is the standard VMAX holo treatment with a broader foil pattern, stronger
texture, and a `vmaxbg.jpg` fallback for unmasked cards.

## Files

`v-max.css`

Copied from:

```text
pokemon-cards-css/public/css/cards/v-max.css
```

`index.css`

Imports the effect CSS:

```css
@import './v-max.css';
```

## Trigger

The current category is `VMax`.
Cards in this section render with:

```text
data-rarity="rare holo vmax"
```

## Assets

Regular VMAX cards use the etched sunpillar family:

```text
/foils/<set>/foils/upscaled/<number>_foil_etched_sunpillar_2x.webp
/foils/<set>/masks/upscaled/<number>_foil_etched_sunpillar_2x.webp
```

For the no-mask branch, the CSS falls back to:

```text
/img/vmaxbg.jpg
```

## CSS Behavior

The effect is a layered composition:

- a broad background texture
- repeating color gradients
- a diagonally moving metallic layer
- a radial pointer gradient
- a hard-light glare

The VMAX motion is broader and more subtle than the smaller V cards.

## WebGPU compositing

The secondary rainbow starts at 6% and repeats at 42%. Its hue preserves
the diagonal stripe's luminosity and channel range. Translucent gradient
stops use premultiplied interpolation. The radial hard-light glare applies
to the artwork before the masked color-dodge shine.

The shader samples the artwork and etched foil at four neighboring card
pixel centers. It blends the foil by difference at its original brightness,
applies the masked lighten layer, then interpolates the four results for
the tilted card. A fixed mip bias compensates for this second interpolation
and keeps the etched lines stable during rotation.

## Focused comparison

Mean absolute RGB differences from Chrome 158 on NVIDIA hardware, in 8-bit
channel levels. Active scores average nine pointer positions. The comparison
excludes shadows.

| Card          | Active before | Active after | Idle before | Idle after |
| ------------- | ------------: | -----------: | ----------: | ---------: |
| Ditto VMAX    |          8.75 |         1.48 |        0.31 |       0.31 |
| Gyarados VMAX |          9.24 |         1.32 |        3.48 |       0.54 |
| Kingler VMAX  |          8.73 |         1.35 |        3.52 |       0.54 |

All 27 active comparisons improved. In an 11-frame slow drag per card,
neither renderer showed pixels in the central crop exceeding both adjacent
frames by more than 15 mean RGB levels. This covers one drag path and
the three masked cards in the category. The fallback texture was untested.
