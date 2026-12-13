# Galaxy / Cosmos Holofoil

This folder contains the shared galaxy and cosmos holofoil reference used by the
card effects that need a bright textured foil under the art window.

The matching WebGPU implementation lives in `webgpu.wgsl`.

## Files

`cards.css`

Shared card geometry and pointer variables copied from:

```text
pokemon-cards-css/public/css/cards/cards.css
```

`cosmos-holo.css`

The actual galaxy/cosmos treatment copied from:

```text
pokemon-cards-css/public/css/cards/cosmos-holo.css
```

`index.css`

Imports both files:

```css
@import './cards.css';
@import './cosmos-holo.css';
```

## Trigger

The current category is `Galaxy/Cosmos Holofoil`.
The runtime renders cards in this section with:

```text
data-rarity="rare holo cosmos"
```

## Assets

The local resolver maps this family to the `cosmos` foil path:

```text
/foils/<set>/foils/upscaled/<number>_foil_holo_cosmos_2x.webp
/foils/<set>/masks/upscaled/<number>_foil_holo_cosmos_2x.webp
```

The visual texture itself comes from the shared image assets in `public/img`,
especially the galaxy and cosmos textures.

## WebGPU compositing

The base glare covers the card. Its soft-light pseudo-element follows the
artwork clip on both basic and Trainer cards, as defined in the shared
`base.css` and the local `cosmos-holo.css`. The shader interpolates translucent
radial stops with premultiplied alpha and overlays the filtered glare on the
artwork before applying the color-dodge shine.

The three cosmos textures use the same cover scale. The per-card seed sets
the tile offset in CSS pixels. Each layer blends with its own moving rainbow
gradient. The foil mask controls the two child layers and the final shine.

During interaction, the shader composites four neighboring pixels on the
flat card before interpolating their colors for the tilted view. The texture
mip level follows the flat tile size so the star pattern stays anchored.
Only pixels inside the masked artwork sample the three cosmos textures.

## Focused comparison

Mean absolute RGB differences from Chrome 158 on NVIDIA hardware, in 8-bit
channel levels. Each active score averages nine pointer positions. The
card-face measurements exclude the shadow.

| Card                 | Active before | Active after | Artwork before | Artwork after |
| -------------------- | ------------: | -----------: | -------------: | ------------: |
| Eevee                |         10.12 |         0.65 |          14.91 |          0.74 |
| Morpeko              |          9.76 |         0.66 |          14.49 |          0.77 |
| Professor's Research |          6.52 |         0.62 |          12.07 |          0.69 |

All 27 active card-face comparisons improved. Mean idle error fell from
1.57 to 0.36. The artwork columns use a projected inset inside the illustration
window. An 11-frame slow drag on each card found no pixels in the central
crop that exceeded both adjacent frames by more than 15 mean RGB levels
in either renderer. This test covers one drag path.
