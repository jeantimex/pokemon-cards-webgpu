# Trainer Gallery VMax

This folder contains the reference CSS for Trainer Gallery VMAX cards.
It reuses the alternate-rainbow VMAX shine stack and only changes the glare
response.

## Files

`rainbow-alt.css`

Shared rainbow-alt stack copied from:

```text
pokemon-cards-css/public/css/cards/rainbow-alt.css
```

`trainer-gallery-v-max.css`

Trainer-gallery-specific glare override copied from:

```text
pokemon-cards-css/public/css/cards/trainer-gallery-v-max.css
```

`index.css`

Imports both files:

```css
@import '../v-max-alt/rainbow-alt.css';
@import './trainer-gallery-v-max.css';
```

## Trigger

The current category is `Trainer Gallery (VMax)`.
Cards in this section render with:

```text
data-rarity="rare holo vmax"
data-trainer-gallery="true"
```

## Assets

Trainer Gallery VMAX uses the etched sunpillar foil and mask selected by
`getLocalFoilImageUrl`. The two shine backgrounds share `public/img/glitter.png`.

## Rendering

The CSS inherits its rainbow shine from `../v-max-alt/rainbow-alt.css`.
The shader wraps the second rainbow gradient at negative background positions
and clips the full shine group to the parent mask. Both layers use one centered
glitter tile. Compositing four card-local samples before interpolation preserves
small highlights as the card tilts.

The glare uses hard light. Its middle color has no explicit stop, so the browser
places it at 60%, halfway between 0% and 120%.

## Comparison with the CSS reference

Mean absolute RGB error in 8-bit levels, averaged over the nine active positions
in the [parity test](../../../reports/parity/README.md). The baseline is the
anti-flicker checkpoint `6410338`. Each card face was measured in a 500 by 600
pane at device scale 1 in Chrome 158. Shadows and the outer edge were excluded.

| Card                       | Checkpoint |  Updated |
| -------------------------- | ---------: | -------: |
| Mimikyu VMAX               |       8.59 |     3.58 |
| Pikachu VMAX               |       8.39 |     2.98 |
| Single Strike Urshifu VMAX |       8.60 |     3.52 |
| **Mean**                   |   **8.53** | **3.36** |

The largest gains came at the diagonals. Center scores were unchanged to two
decimal places. A separate slow-drag check used 11 settled positions at 32%
height, moving horizontally from 64.5% to 67% in 0.25 percentage point steps.
Neither pane showed any pixels whose mean RGB value exceeded both adjacent
frames by more than 15 levels in the central 280 by 385 pixel crop. This check
covers one short path and does not measure frame rate.
