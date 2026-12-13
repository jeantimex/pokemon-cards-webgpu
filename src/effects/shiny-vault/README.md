# Shiny Vault

This folder contains the reference CSS for Shiny Vault cards.
It is tricky because the visual treatment changes based on whether the card is
a plain shiny card, a shiny V card, or a shiny VMAX card.

## Files

`shiny-rare.css`

Copied from:

```text
pokemon-cards-css/public/css/cards/shiny-rare.css
```

`shiny-v.css`

Copied from:

```text
pokemon-cards-css/public/css/cards/shiny-v.css
```

`shiny-vmax.css`

Copied from:

```text
pokemon-cards-css/public/css/cards/shiny-vmax.css
```

`index.css`

Imports all three files:

```css
@import './shiny-rare.css';
@import './shiny-v.css';
@import './shiny-vmax.css';
```

## Trigger

The current category is `Shiny Vault`.
The runtime rewrites the displayed rarity from the `sv` number prefix into one
of three values:

- `rare shiny`
- `rare shiny v`
- `rare shiny vmax`

## Assets

The local resolver maps the shiny branches to the same foil families used by
the original proxy, mostly etched sunpillar and swsecret variants.

## WebGPU compositing

The registry includes `src/rendering/sunpillar.wgsl` for the stripe gradients,
blend functions and foil filters shared with Full Art and Trainer Gallery V.
The artwork and foil are composited at four neighboring card pixel centers
before the result is projected onto the tilted card.

- Shiny Rare clips the foil to the illustration and uses multiply glare.
  The Stage polygon leaves space for the evolution badge.
- Shiny V uses the full foil mask and a centered 120% ? 140% darken glare.
- Shiny VMAX places two 25% glitter tiles at 40% 45% and 55% 55%. The
  etched lighten layer and the moving hue gradient blend into the shine
  before the parent mask and color dodge. Its two glare layers form a
  separate overlay.

## Focused comparison

Mean absolute RGB error against Chrome 158 on NVIDIA hardware, in 8-bit
channel levels. Each score averages nine active poses and excludes shadows.

| Card              | Before | After |
| ----------------- | -----: | ----: |
| Charizard VMAX    |  11.41 |  5.25 |
| Cinccino          |   4.44 |  0.77 |
| Galarian Darumaka |   4.24 |  0.78 |
| Koffing           |   5.39 |  0.90 |
| Lapras V          |   8.06 |  1.41 |
| Minccino          |   4.36 |  0.81 |

All 54 active comparisons improved. Charizard VMAX retains the largest
difference in fine foil detail. An 11-frame slow drag per card found one
WebGPU brightness spike before the change and zero afterward. This check
counted pixels in a central crop exceeding both neighboring frames by more
than 15 mean RGB levels on a single path.

The shared gradient refactor left the WebGPU output pixel-identical in 252
captures of Full Art, Alternate Art and Trainer Gallery V cards.
