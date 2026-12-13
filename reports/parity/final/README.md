# CSS and WebGPU card-face comparison

Across 88 entries in 19 categories, active RGB MAE went from 18.16 in the original audit to 6.83 in the earlier update and **0.692** in this run. Idle MAE was 0.550.

**88 of 88** card averages and **779 of 792** active views were at or below 1. The largest active-view MAE was 1.138 for Giratina V (swsh11-186, BR).

[Interactive viewer with local captures](../index.html) · [All angles and visual comparisons](results.md) · [Per-card comparison](cards.csv) · [RGB errors, bias and pixel percentiles](measurements.csv) · [Motion test](motion.csv)

## Category averages

| Category                  | Entries | Original | Earlier update | Final | Highest card average |
| ------------------------- | ------: | -------: | -------------: | ----: | -------------------: |
| Common & Uncommon         |       3 |   11.797 |          2.001 | 0.443 |                0.500 |
| Galaxy/Cosmos Holofoil    |       3 |   12.812 |          8.993 | 0.649 |                0.663 |
| Holofoil Amazing Rare     |       9 |   15.865 |          9.729 | 0.787 |                0.879 |
| Holofoil Rare             |       6 |   14.076 |          7.407 | 0.670 |                0.774 |
| Pokemon V                 |       3 |   15.750 |          9.557 | 0.742 |                0.778 |
| Pokemon V (Alternate Art) |       6 |   15.774 |          8.730 | 0.806 |                0.989 |
| Pokemon V (Full Art)      |       3 |   11.102 |          6.092 | 0.682 |                0.692 |
| Radiant Holofoil          |       3 |   30.335 |          6.769 | 0.823 |                0.855 |
| Rainbow Rare              |       6 |   22.523 |          5.189 | 0.608 |                0.676 |
| Reverse Holo non-rares    |       9 |   20.537 |          3.870 | 0.594 |                0.680 |
| Secret Rare (Gold)        |       7 |   27.871 |          5.170 | 0.759 |                0.850 |
| Shiny Vault               |       6 |   20.721 |          6.422 | 0.683 |                0.873 |
| Trainer Gallery (V)       |       3 |   16.397 |          7.992 | 0.652 |                0.680 |
| Trainer Gallery (VMax)    |       3 |   16.641 |         10.235 | 0.542 |                0.570 |
| Trainer Gallery Holofoil  |       3 |   14.353 |          6.243 | 0.748 |                0.781 |
| Trainer Holo              |       6 |   17.240 |          5.577 | 0.768 |                0.940 |
| VMax                      |       3 |   15.138 |          8.914 | 0.629 |                0.650 |
| VMax (Alternate/Rainbow)  |       3 |   19.697 |          9.575 | 0.733 |                0.756 |
| VStar                     |       3 |   13.716 |          4.339 | 0.663 |                0.670 |

## Individual views above 1

Idle measures the image before pointer movement. The capture batches started with entries 0, 22, 44, 66 and 84. At first load Chrome may rasterize the artwork differently from the transformed layer used after interaction. Idle outliers are included below.

| Category                  | Card             | ID         | Pose   |    MAE |
| ------------------------- | ---------------- | ---------- | ------ | -----: |
| VMax (Alternate/Rainbow)  | Umbreon VMAX     | swsh7-215  | idle   |  3.487 |
| Reverse Holo non-rares    | Morpeko          | swsh12-116 | idle   | 3.4093 |
| Pokemon V                 | Lugia V          | swsh12-138 | idle   | 3.3225 |
| Common & Uncommon         | Bulbasaur        | sm35-1     | idle   |  1.731 |
| Pokemon V (Alternate Art) | Giratina V       | swsh11-186 | BR     | 1.1381 |
| Pokemon V (Alternate Art) | Giratina V       | swsh11-186 | BL     | 1.1115 |
| Holofoil Amazing Rare     | Kyogre           | swsh45-21  | center | 1.0657 |
| Holofoil Amazing Rare     | Rayquaza         | swsh4-138  | center | 1.0641 |
| Trainer Holo              | Marnie           | swsh1-200  | BR     |  1.036 |
| Radiant Holofoil          | Radiant Jirachi  | swsh12-120 | center | 1.0138 |
| Pokemon V (Alternate Art) | Giratina V       | swsh11-186 | center | 1.0136 |
| Pokemon V (Alternate Art) | Giratina V       | swsh11-186 | bottom | 1.0131 |
| Holofoil Amazing Rare     | Rayquaza         | swsh4-138  | bottom |   1.01 |
| Secret Rare (Gold)        | Twin Energy      | swsh2-209  | center | 1.0065 |
| Pokemon V (Alternate Art) | Giratina V       | swsh11-186 | TR     | 1.0058 |
| Radiant Holofoil          | Radiant Alakazam | swsh12-59  | center | 1.0058 |
| Holofoil Amazing Rare     | Jirachi          | swsh4-119  | center | 1.0002 |

## Shadows and focus glow

Shadow MAE is measured independently in a band 2 to 32 CSS pixels outside the projected rounded card. The innermost two pixels are omitted to avoid counting the artwork edge. The two focus poses use the same angles as center and BR after the 400 ms glow transition. See [all shadow measurements](shadows.csv).

| Pose    | Mean shadow MAE | Highest shadow MAE |
| ------- | --------------: | -----------------: |
| idle    |           0.302 |              0.302 |
| center  |           0.302 |              0.302 |
| left    |           0.276 |              0.277 |
| right   |           0.277 |              0.277 |
| top     |           0.286 |              0.286 |
| bottom  |           0.286 |              0.286 |
| TL      |           0.295 |              0.295 |
| TR      |           0.295 |              0.295 |
| BL      |           0.295 |              0.295 |
| BR      |           0.295 |              0.295 |
| focus   |           0.608 |              0.663 |
| focusBR |           0.626 |              0.667 |

The following examples show CSS on the left and WebGPU on the right.

![Pikachu BR](examples/BR.webp)

![Pikachu focusBR](examples/focusBR.webp)

## Drag check

Eleven settled positions move from x = 0.645 to 0.670 in 0.0025 steps at y = 0.32. A peak is a pixel whose RGB mean exceeds both adjacent frames by more than 15 levels. Counts cover a fixed 280 × 385 interior rectangle over nine frame triplets per card. The delta MAE compares signed changes in RGB mean at the same screen positions. Artwork motion and intentional glitter also produce peaks. This test does not measure frame pacing.

CSS produced 4 peaks and WebGPU produced 0. Mean delta MAE was 0.250.

| Largest peak count differences | ID        | CSS | WebGPU | Difference |
| ------------------------------ | --------- | --: | -----: | ---------: |
| Raikou                         | swsh4-50  |   2 |      0 |         -2 |
| Rayquaza                       | swsh4-138 |   2 |      0 |         -2 |

## Scope and method

Chrome 158.0.8127.109 on nvidia blackwell, sRGB, 1000 × 600, DPR 1. Each pane measures 500 × 600. The projected face is inset by six pixels with clipped corners to exclude shadows and borders. Each score averages absolute differences over all three 8-bit channels and included pixels. Active averages weight the center, four sides and four corners equally. Idle is separate. The target applies to raw MAE. Smoothed scores are diagnostic only. Results may vary with browser rasterization, device scale and viewport.

The audit covers the complete Card Library menu. The three unlisted promo IDs in [the manifest](manifest.json) have no menu entry. Historical values come from the [original](../measurements.csv) and [earlier](../updated/measurements.csv) runs, matched by entry, category, ID and pose.

The renderer blends glare, masks and shine on the local artwork grid before projecting the result. Repeating glitter uses fractional tile positions and a separate reduction step. Trainer Gallery gold has its own unmasked exclusion and conic-gradient layers.

## Reproduction

Run Vite on 127.0.0.1 port 5187. Use Python with Playwright, Chrome, NumPy and OpenCV. The capture enables both panes independently of the default Show CSS checkbox.

```powershell
$env:PARITY_OUT = 'reports/parity/final'
$env:PARITY_DRAG = '1'
$env:PARITY_FOCUS = '1'
python scripts/parity_capture.py
python scripts/parity_measure.py
python scripts/parity_final.py
```
