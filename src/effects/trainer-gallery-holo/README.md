# Trainer Gallery Holofoil

This folder contains the reference CSS for the Trainer Gallery holofoil branch.
It is a special holo variant with a different gradient stack and a centered
radial after-layer.

## Files

`trainer-gallery-holo.css`

Copied from:

```text
pokemon-cards-css/public/css/cards/trainer-gallery-holo.css
```

`index.css`

Imports the effect CSS:

```css
@import './trainer-gallery-holo.css';
```

## Trigger

The current category is `Trainer Gallery Holofoil`.
Cards in this section render with:

```text
data-rarity="trainer gallery rare holo"
```

The original proxy also uses the `rare holo` + `data-trainer-gallery="true"`
selector path.

## Assets

The effect uses the regular holo family underneath, but the selector and glare
treatment are unique.

The local resolver maps these cards to:

```text
/foils/<set>/foils/upscaled/<number>_foil_holo_rainbow_2x.webp
/foils/<set>/masks/upscaled/<number>_foil_holo_rainbow_2x.webp
```

## WebGPU compositing

The shader applies the soft-light glare to the artwork first. It blends
the elliptical highlight into the translucent rainbow with hard-light,
then applies the parent filter and color dodge. Both radial gradients
interpolate their stops with premultiplied alpha.

The card-specific mask controls the highlight and the finished shine
independently. The rounded inset keeps the shine inside the border.
Artwork and mask samples use the same four neighboring card pixels
before interpolation into the tilted view.

## Focused comparison

Mean absolute RGB error against Chrome 158 in 8-bit channel levels.
Active scores average nine pointer positions and exclude shadows.

| Card      | Active before | Active after | Idle before | Idle after |
| --------- | ------------: | -----------: | ----------: | ---------: |
| Charizard |          5.39 |         0.70 |        3.45 |       0.33 |
| Milotic   |          6.63 |         0.77 |        3.40 |       0.52 |
| Pikachu   |          6.66 |         0.74 |        3.14 |       0.48 |

All 27 active comparisons improved. An 11-frame slow drag per card found
no single-frame brightness spikes in either renderer. This check counted
pixels in the central crop exceeding both adjacent frames by more than
15 mean RGB levels. It covers one drag path.
