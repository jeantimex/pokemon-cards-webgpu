# Trainer Gallery V

This folder contains the reference CSS for Trainer Gallery V cards.
These cards mostly behave like the normal full-art V branch, but the glare and
selector routing are trainer-gallery specific.

## Files

`trainer-gallery-v-regular.css`

Copied from:

```text
pokemon-cards-css/public/css/cards/trainer-gallery-v-regular.css
```

`index.css`

Imports the effect CSS:

```css
@import './trainer-gallery-v-regular.css';
```

## Trigger

The current category is `Trainer Gallery (V)`.
Cards in this section render with:

```text
data-rarity="rare holo v"
data-trainer-gallery="true"
```

## Assets

Trainer Gallery V uses the same etched sunpillar family as the full-art V
branch:

```text
/foils/<set>/foils/upscaled/<number>_foil_etched_sunpillar_2x.webp
/foils/<set>/masks/upscaled/<number>_foil_etched_sunpillar_2x.webp
```

## CSS and WebGPU

The CSS inherits the etched sunpillar layers from Full Art and the radial
hard-light glare from regular Pok?mon V. Trainer Gallery V scales glare
opacity by 0.4. The white glow in the rare ultra selector does not apply.

The effect registry combines `../pokemon-v-full-art/webgpu.wgsl` with this
folder's `webgpu.wgsl`. The shared shader handles the artwork, foil, masks
and projection. The local functions supply the glare and disable the glow.
The glare interpolates translucent stops with premultiplied alpha.

## Focused comparison

Mean absolute RGB differences from Chrome 158 on NVIDIA hardware, in 8-bit
channel levels. Each active score averages nine pointer positions. The
measurements exclude shadows.

| Card                    | Active before | Active after | Idle before | Idle after |
| ----------------------- | ------------: | -----------: | ----------: | ---------: |
| Mimikyu V               |          8.32 |         1.00 |        0.41 |       0.41 |
| Pikachu V               |          7.48 |         1.13 |        2.46 |       0.38 |
| Single Strike Urshifu V |          8.14 |         1.08 |        4.06 |       0.61 |

All 27 active comparisons improved. An 11-frame slow drag per card found
no pixels in the central crop exceeding both adjacent frames by more than
15 mean RGB levels in either renderer. This check covers one drag path.
