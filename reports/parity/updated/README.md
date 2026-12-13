# WebGPU changes compared with the CSS reference

[Original run](../README.md) · [Updated card and pose tables](results.md) · [Updated measurements](measurements.csv) · [Viewer](../index.html)

Lower mean absolute error (MAE) indicates closer agreement. Each pose and card has equal weight. Over 20 is the percentage of face pixels with at least one channel differing by more than 20 out of 255. The same mask excludes the outer edges, shadows and background in both runs.

| Group      | Original MAE | Updated MAE | Reduction | Original over 20 | Updated over 20 |
| ---------- | -----------: | ----------: | --------: | ---------------: | --------------: |
| All active |        18.16 |        6.83 |     62.4% |            44.3% |           14.4% |
| idle       |         9.67 |        3.40 |     64.9% |            17.6% |            5.0% |
| center     |        16.50 |        5.24 |     68.3% |            36.6% |            9.2% |
| left       |        18.26 |        6.57 |     64.0% |            44.3% |           13.2% |
| right      |        18.26 |        6.55 |     64.1% |            44.4% |           13.1% |
| top        |        17.55 |        6.69 |     61.9% |            43.7% |           13.9% |
| bottom     |        17.93 |        6.79 |     62.1% |            43.8% |           13.3% |
| TL         |        18.67 |        7.36 |     60.6% |            46.8% |           16.9% |
| TR         |        18.66 |        7.57 |     59.4% |            46.5% |           17.4% |
| BL         |        18.73 |        7.42 |     60.4% |            46.3% |           16.2% |
| BR         |        18.88 |        7.24 |     61.6% |            46.5% |           15.9% |

## Active poses by category

| Group                     | Original MAE | Updated MAE | Reduction | Original over 20 | Updated over 20 |
| ------------------------- | -----------: | ----------: | --------: | ---------------: | --------------: |
| Trainer Gallery (VMax)    |        16.64 |       10.23 |     38.5% |            39.2% |           19.0% |
| Holofoil Amazing Rare     |        15.87 |        9.73 |     38.7% |            36.7% |           20.6% |
| VMax (Alternate/Rainbow)  |        19.70 |        9.57 |     51.4% |            39.8% |           21.3% |
| Pokemon V                 |        15.75 |        9.56 |     39.3% |            33.8% |           17.3% |
| Galaxy/Cosmos Holofoil    |        12.81 |        8.99 |     29.8% |            29.0% |           21.7% |
| VMax                      |        15.14 |        8.91 |     41.1% |            37.2% |           13.9% |
| Pokemon V (Alternate Art) |        15.77 |        8.73 |     44.7% |            38.3% |           20.4% |
| Trainer Gallery (V)       |        16.40 |        7.99 |     51.3% |            32.6% |           12.3% |
| Holofoil Rare             |        14.08 |        7.41 |     47.4% |            33.5% |           17.9% |
| Radiant Holofoil          |        30.33 |        6.77 |     77.7% |            79.7% |           17.5% |
| Shiny Vault               |        20.72 |        6.42 |     69.0% |            47.5% |           15.3% |
| Trainer Gallery Holofoil  |        14.35 |        6.24 |     56.5% |            32.6% |           15.5% |
| Pokemon V (Full Art)      |        11.10 |        6.09 |     45.1% |            26.8% |           13.5% |
| Trainer Holo              |        17.24 |        5.58 |     67.7% |            42.6% |           10.3% |
| Rainbow Rare              |        22.52 |        5.19 |     77.0% |            62.5% |           10.9% |
| Secret Rare (Gold)        |        27.87 |        5.17 |     81.5% |            78.9% |           11.4% |
| VStar                     |        13.72 |        4.34 |     68.4% |            27.9% |            8.3% |
| Reverse Holo non-rares    |        20.54 |        3.87 |     81.2% |            48.6% |            6.8% |
| Common & Uncommon         |        11.80 |        2.00 |     83.0% |            32.3% |            2.4% |

## Renderer changes

The CSS reference is unchanged. WebGPU now samples mipmapped card, foil and mask textures, aligns image bounds in CSS pixels and computes circular gradients in card space. Several effects now composite their child layers before applying the parent filter and mask. The full grid was captured in Chrome at 1000 x 600 and device scale 1. The comparison covers settled poses only. It does not measure frame rate, upload cost or other browsers.

## Individual comparisons

88 of 88 cards improved on average across active poses. Across all 880 comparisons including idle, 880 improved and 0 worsened. [All changes](changes.csv) lists every pair. Negative changes indicate lower error.

## Highest remaining errors

| Card                     | Category                  | Pose   |   MAE |
| ------------------------ | ------------------------- | ------ | ----: |
| Giratina V (swsh11-186)  | Pokemon V (Alternate Art) | TR     | 15.77 |
| Eevee (swshp-SWSH127)    | Galaxy/Cosmos Holofoil    | TL     | 14.60 |
| Morpeko (swshp-SWSH012)  | Galaxy/Cosmos Holofoil    | TL     | 14.44 |
| Umbreon VMAX (swsh7-215) | VMax (Alternate/Rainbow)  | BR     | 14.30 |
| Eevee (swshp-SWSH127)    | Galaxy/Cosmos Holofoil    | TR     | 14.25 |
| Giratina V (swsh11-186)  | Pokemon V (Alternate Art) | TL     | 14.04 |
| Umbreon VMAX (swsh7-215) | VMax (Alternate/Rainbow)  | BL     | 13.86 |
| Morpeko (swshp-SWSH012)  | Galaxy/Cosmos Holofoil    | TR     | 13.82 |
| Zacian (swsh4-82)        | Holofoil Amazing Rare     | bottom | 13.79 |
| Rayquaza (swsh4-138)     | Holofoil Amazing Rare     | bottom | 13.56 |
