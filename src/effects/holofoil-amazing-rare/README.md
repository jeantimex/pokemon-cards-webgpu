# Holofoil Amazing Rare

This folder contains the reference CSS for Amazing Rare cards.
The effect is brighter and shinier than a standard holo, and the foil extends
past the frame with a mask-driven glitter treatment.

## Files

`amazing-rare.css`

Copied from:

```text
pokemon-cards-css/public/css/cards/amazing-rare.css
```

`index.css`

Imports the effect CSS:

```css
@import './amazing-rare.css';
```

## Trigger

The current category is `Holofoil Amazing Rare`.
Cards in this section render with:

```text
data-rarity="amazing rare"
```

## Assets

The local resolver maps Amazing Rare to the `swsecret` etched family:

```text
/foils/<set>/foils/upscaled/<number>_foil_etched_swsecret_2x.webp
/foils/<set>/masks/upscaled/<number>_foil_etched_swsecret_2x.webp
```

The effect also uses the shared glitter texture from `public/img/glitter.png`.

## Rendering

The glare group blends its masked overlay into the radial background before
applying the parent filter. Both layers fade out with interaction opacity.
The higher stacking order of the shine places color dodge over the glare.

The shine combines two fixed glitter tiles with the etched foil. Its parent
mask clips the entire group, including the pseudo-elements. The 133-degree
gradient changes saturation while preserving luminosity. Its six intervals
span 5% through 35% of the gradient line.

The shader blends artwork and glitter at four neighboring card-local pixel
centers before interpolating the result. This keeps the grains attached to
the card during tilt. The artwork uses a mip bias of -0.4 to offset the extra
interpolation. This adds texture reads, and frame time has not been measured.

## CSS comparison

Measured against commit `9e2a30a` in Chrome 158 on NVIDIA Blackwell. Each pane
was 500 by 600 pixels at device scale 1. The values below are mean absolute
errors in 8-bit RGB levels over the nine active positions from the
[card-face comparison](../../../reports/parity/README.md). The face mask
excludes shadows, the background and the outer edge.

| Card      |   Before |  Updated |
| --------- | -------: | -------: |
| Celebi    |    10.10 |     3.11 |
| Jirachi   |     9.48 |     2.73 |
| Kyogre    |     9.18 |     2.96 |
| Raikou    |     8.06 |     2.75 |
| Rayquaza  |    10.87 |     3.18 |
| Reshiram  |     9.08 |     2.95 |
| Yveltal   |     7.68 |     2.43 |
| Zacian    |    10.63 |     2.99 |
| Zamazenta |     9.10 |     3.02 |
| **Mean**  | **9.35** | **2.90** |

All 81 active comparisons and all nine idle comparisons improved. Mean idle
error fell from 8.54 to 0.63.

For each card, a separate motion check used 11 settled pointer positions at
32% height, moving horizontally from 64.5% to 67% in 0.25 percentage point
steps. Within the central 280 by 385 pixels, no WebGPU pixel exceeded both
adjacent frames by more than 15 levels of average RGB brightness. The test
covers one short path. Individual glitter positions still differ from CSS.
