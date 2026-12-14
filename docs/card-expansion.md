# Expanding the card library

## Black Bolt and White Flare

The library now includes 558 cards in 19 categories, with 562 selectable card and effect combinations. The 69 Black Bolt cards and 70 White Flare cards are all Illustration Rares. They use the existing unmasked Trainer Gallery Holofoil effect. The card records and original images come from [TCGdex](https://tcgdex.dev/rest/card), including [Snivy](https://api.tcgdex.net/v2/en/cards/sv10.5b-087) and [Tepig](https://api.tcgdex.net/v2/en/cards/sv10.5w-096).

Search for `Black Bolt` or `White Flare` to isolate a set. Searching `Unova` finds 169 cards representing 143 species across all sets. Region refers to the species' debut in [National Pokédex order](https://bulbapedia.bulbagarden.net/wiki/List_of_Pok%C3%A9mon_by_National_Pok%C3%A9dex_number), so Galarian Darumaka appears under Unova.

### WebP quality 90

Re-encoding the first 419 enhanced cards at quality 90 reduced their size from 758.5 MB to 610.1 MB. Resolution and alpha values were preserved. Compared with the prior quality 94 files, the average absolute difference per RGB channel was 1.193 at full size and 0.463 after area downsampling to 360 by 501 pixels. The new cards were encoded directly at quality 90 and add 203.9 MB. All sizes use decimal MB.

### Renderer comparison

The [full measurements](quality-90-parity.csv) cover the card face in Chrome with a 1000 by 600 viewport at DPR 1. The error is the mean absolute difference per RGB channel on a 0 to 255 scale, excluding the edge and shadow. Active views cover the center and eight tilt directions. These measurements compare the renderers using the same compressed artwork.

| Scope           | Idle mean | Active mean | Active views over 1 |              Highest active error |
| --------------- | --------: | ----------: | ------------------: | --------------------------------: |
| 139 additions   |     0.068 |       0.545 |          0 of 1,251 | 0.840 (sv10.5w-152, bottom right) |
| All 562 entries |     0.229 |       0.623 |        151 of 5,058 |         1.304 (swsh4-138, center) |

Two idle views exceeded 1. The highest idle error was 2.800 for swsh45sv-SV022. For a full rerun, follow the gallery comparison instructions below with `PARITY_CATEGORY` unset and a new `PARITY_OUT` directory.

## Scarlet & Violet Illustration Rares

The second expansion adds 250 distinct cards from 13 English sets, bringing the library to 419 cards and 423 menu entries across the existing 19 effects. All 261 cards in Trainer Gallery Holofoil are searchable by name, ID, rarity or effect. The 253 Illustration Rares keep their printed rarity and share the gallery effect without a dedicated foil mask. The remaining eight gallery cards retain their masks.

Each new [English card record](https://github.com/PokemonTCG/pokemon-tcg-data/tree/master/cards/en) was matched to [TCGdex artwork](https://tcgdex.dev/assets) by set, number and name. The 600 by 825 originals and 2400 by 3300 WebP enhancements are both available locally. The initial quality 94 exports of these 250 images totaled 476 MB. Only the selected card is loaded.

| Expansion           | New cards |
| ------------------- | --------: |
| Scarlet & Violet    |        24 |
| Paldea Evolved      |        36 |
| Obsidian Flames     |        12 |
| 151                 |        13 |
| Paradox Rift        |        34 |
| Paldean Fates       |         3 |
| Temporal Forces     |        22 |
| Twilight Masquerade |        21 |
| Shrouded Fable      |        15 |
| Stellar Crown       |        13 |
| Surging Sparks      |        23 |
| Journey Together    |        11 |
| Destined Rivals     |        23 |

### Gallery comparisons

The [per-view results](gallery-parity.csv) compare the 4× artwork in Chrome at 1000 by 600 pixels and DPR 1. Each view measures mean absolute RGB difference in 8-bit levels inside the card face, excluding edges and shadows. The nine active poses cover the center, four sides and four corners. The WebGPU path for unmasked illustrations uses a weighted three-texel filter when a mip level has an odd dimension, preserving the alignment of small lettering.

| Scope             | Idle mean | Active mean | Active views over 1 |                   Highest active error |
| ----------------- | --------: | ----------: | ------------------: | -------------------------------------: |
| 250 additions     |     0.071 |       0.543 |          2 of 2,250 |           1.022 (sv2-203, bottom left) |
| 261 gallery cards |     0.088 |       0.553 |         16 of 2,349 | 1.218 (swsh12pt5gg-GG10, bottom right) |

To rerun with Vite on port 5187, use a fresh output directory in PowerShell. The CSV uses card IDs and poses to identify views across runs.

```powershell
$env:PARITY_CATEGORY = 'Trainer Gallery Holofoil'
$env:PARITY_4X = '1'
$env:PARITY_OUT = 'node_modules/gallery-check'
python scripts/parity_capture.py
python scripts/parity_measure.py
```

## First expansion

The [Sword & Shield import list](card-candidates.csv) adds 78 cards to the menu. Three were already on disk. Four support both regular and reverse printings. The three additional 151 cards bring the total to 169 distinct IDs and 173 menu entries.

## 151 cards in Trainer Gallery Holofoil

Bulbasaur (`sv3pt5-166`), Charmander (`sv3pt5-168`) and Squirtle (`sv3pt5-170`) use [151 card data](https://github.com/PokemonTCG/pokemon-tcg-data/blob/master/cards/en/sv3pt5.json) and [TCGdex artwork](https://assets.tcgdex.net/en/sv/sv03.5/166/high.webp). These cards retain the printed Illustration Rare rarity. For rendering they use the existing [Trainer Gallery Holofoil effect](../src/effects/trainer-gallery-holo/), including its unmasked path in both CSS and WebGPU. No matching foil masks were available for these three cards.

## 4× card art

The original images remain in `public/cards`. The local Image Studio pipeline runs Kandinsky ImageSR 2.0 at creativity 0. Each output uses four times the source width and height, with the source alpha channel scaled separately. The WebP exports in `public/cards-4x` use quality 90. Foils, masks and repeating textures keep their original sampling scale.

The enhancement can alter lettering and invent fine details. Production builds require a 4× export for every card and omit the original artwork directory.

With the sibling upscaler environment and cached weights installed, run this from the card repository in PowerShell to generate missing exports and verify dimensions. To regenerate a changed source, move its old WebP out of the export directory first.

```powershell
..\upscaler\.venv\Scripts\python.exe scripts/upscale-cards.py
npm run check:cards
```

## Comparison results

The [first 4× measurements](upscaled-parity.csv) cover the initial 169 cards and 173 menu entries in 19 categories. The 1,557 active views averaged **0.814**. Of those, 176 exceeded 1 and the highest was 1.306 for `swsh4-138` at center. The 173 idle views averaged **0.596** with a maximum of 1.073. To reproduce the comparison with Vite on port 5187, set `PARITY_4X=1` and set `PARITY_OUT` to a fresh directory before running `scripts/parity_capture.py` and `scripts/parity_measure.py`. The same capture tools use original artwork when `PARITY_4X` is unset.

[Original-resolution measurements](expansion-parity.csv) cover 85 new menu entries in Chrome 158 on NVIDIA Blackwell, at 1000 by 600 pixels and DPR 1. The [card-face mask](../scripts/parity_measure.py) excludes edges and shadows. The mean absolute RGB error over 765 active views was **0.569** on a 0 to 255 scale. Twelve views exceeded 1. The highest was 1.159 for Giratina VSTAR GG69 at bottom left. The three 151 cards averaged **0.747** across 27 active views with a maximum of 0.905. These scores measure renderer agreement. Physical foil accuracy remains unverified.

## A first collection

Start with Umbreon. Compare the alternate VMAX (`swsh7-215`) with seven more prints. The collection includes V (94), full art (188), alternate art (189), VMAX (95), rainbow (214), and the two Brilliant Stars gallery cards (TG22 and TG23). This makes it easy to see how foil coverage changes for the same Pokémon.

## Sword & Shield additions by effect

Each identifier below belongs to the [English card data](https://github.com/PokemonTCG/pokemon-tcg-data/tree/master/cards/en). The shortlist is curated. Counts describe this sample only.

| Menu category             | Entries | Cards                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------- | ------: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Common & Uncommon         |       4 | Charmander `swsh4-23`, Charmeleon `swsh4-24`, Eevee `swsh7-125`, Pikachu `swsh7-49`                                                                                                                                                                                                                                                                                                    |
| Galaxy/Cosmos Holofoil    |       3 | Eevee `swshp-SWSH042`, Eevee `swshp-SWSH095`, Eevee `swshp-SWSH118`                                                                                                                                                                                                                                                                                                                    |
| Holofoil Amazing Rare     |       0 | All nine Sword & Shield Amazing Rares are already in the menu.                                                                                                                                                                                                                                                                                                                         |
| Holofoil Rare             |       4 | Gengar `swsh11-66`, Snorlax `swsh11-143`, Dragonite `swsh12-131`, Lugia `swsh4-132`                                                                                                                                                                                                                                                                                                    |
| Pokemon V                 |       3 | Umbreon V `swsh7-94`, Charizard V `swsh9-17`, Giratina V `swsh11-130`                                                                                                                                                                                                                                                                                                                  |
| Pokemon V (Alternate Art) |       4 | Charizard V `swsh9-154`, Umbreon V `swsh7-189`, Rayquaza V `swsh7-194`, Lugia V `swsh12-186`                                                                                                                                                                                                                                                                                           |
| Pokemon V (Full Art)      |       5 | Charizard V `swsh9-153`, Umbreon V `swsh7-188`, Rayquaza V `swsh7-193`, Lugia V `swsh12-185`, Giratina V `swsh11-185`                                                                                                                                                                                                                                                                  |
| Radiant Holofoil          |      12 | Radiant Venusaur `pgo-4`, Radiant Blastoise `pgo-18`, Radiant Heatran `swsh10-27`, Radiant Greninja `swsh10-46`, Radiant Hawlucha `swsh10-81`, Radiant Gardevoir `swsh11-69`, Radiant Hisuian Sneasler `swsh11-123`, Radiant Steelix `swsh11-124`, Radiant Tsareena `swsh12-16`, Radiant Charizard `swsh12pt5-20`, Radiant Charjabug `swsh12pt5-51`, Radiant Eternatus `swsh12pt5-105` |
| Rainbow Rare              |       5 | Charizard VSTAR `swsh9-174`, Giratina VSTAR `swsh11-201`, Lugia VSTAR `swsh12-202`, Rayquaza VMAX `swsh7-217`, Umbreon VMAX `swsh7-214`                                                                                                                                                                                                                                                |
| Reverse Holo non-rares    |       4 | Charmander `swsh4-23`, Charmeleon `swsh4-24`, Eevee `swsh7-125`, Pikachu `swsh7-49`                                                                                                                                                                                                                                                                                                    |
| Secret Rare (Gold)        |       5 | Giratina VSTAR `swsh11-212`, Lugia VSTAR `swsh12-211`, Galarian Articuno V `swsh9-181`, Giratina VSTAR `swsh12pt5gg-GG69`, Arceus VSTAR `swsh12pt5gg-GG70`                                                                                                                                                                                                                             |
| Shiny Vault               |       4 | Suicune `swsh45sv-SV022`, Ditto V `swsh45sv-SV118`, Lapras VMAX `swsh45sv-SV111`, Ditto VMAX `swsh45sv-SV119`                                                                                                                                                                                                                                                                          |
| Trainer Gallery (V)       |       3 | Umbreon V `swsh9tg-TG22`, Sylveon V `swsh9tg-TG14`, Suicune V `swsh12pt5gg-GG38`                                                                                                                                                                                                                                                                                                       |
| Trainer Gallery (VMax)    |       3 | Umbreon VMAX `swsh9tg-TG23`, Sylveon VMAX `swsh9tg-TG15`, Rayquaza VMAX `swsh12tg-TG20`                                                                                                                                                                                                                                                                                                |
| Trainer Gallery Holofoil  |       5 | Flareon `swsh9tg-TG01`, Vaporeon `swsh9tg-TG02`, Jolteon `swsh9tg-TG04`, Eevee `swsh9tg-TG11`, Mew `swsh12pt5gg-GG10`                                                                                                                                                                                                                                                                  |
| Trainer Holo              |       4 | Serena `swsh12-193`, Cynthia's Ambition `swsh9-169`, Marnie's Pride `swsh9-171`, Gloria `swsh9tg-TG26`                                                                                                                                                                                                                                                                                 |
| VMax                      |       4 | Umbreon VMAX `swsh7-95`, Rayquaza VMAX `swsh7-111`, Charizard VMAX `swsh3-20`, Pikachu VMAX `swsh4-44`                                                                                                                                                                                                                                                                                 |
| VMax (Alternate/Rainbow)  |       7 | Rayquaza VMAX `swsh7-218`, Leafeon VMAX `swsh7-205`, Glaceon VMAX `swsh7-209`, Sylveon VMAX `swsh7-212`, Flareon VMAX `swshp-SWSH180`, Vaporeon VMAX `swshp-SWSH182`, Jolteon VMAX `swshp-SWSH184`                                                                                                                                                                                     |
| VStar                     |       3 | Arceus VSTAR `swsh9-123`, Giratina VSTAR `swsh11-131`, Lugia VSTAR `swsh12-139`                                                                                                                                                                                                                                                                                                        |

## Coverage and checks

The 25 English Sword & Shield data files contain 3,667 distinct IDs. The original local database lacked 3,579 of these IDs. The baseline [menu snapshot](../reports/parity/final/manifest.json) includes 88 distinct IDs across 19 effects.

- Each listed image decoded successfully. The 75 external images came from [Pokémon](https://assets.pokemon.com/static-assets/content-assets/cms2/img/cards/web/SWSH9/SWSH9_EN_154.png) (70) and [PkmnCards](https://pkmncards.com/card/giratina-vstar-crown-zenith-crz-gg69/) (5). Local paths are relative to the repository root.
- For 66 entries, both the foil and mask decoded at the paths derived from [the effect rules](../src/effects/asset-paths.ts) and [the asset downloader](../scripts/download-foil-assets.mjs). Common and Radiant effects use no per-card foil or mask. [TCGdex printing data](https://tcgdex.dev/rest/card) confirmed both normal and reverse variants for all four shared IDs.
- Availability does not establish permission to redistribute assets. Check usage terms before publishing.

## Adding cards

1. Add a unique ID and a nonempty `categories` array to each record in [cards.json](../public/cards.json). Use the exact menu names. For example, `swsh4-23` uses `["Common & Uncommon", "Reverse Holo non-rares"]`. Order in the JSON file does not affect membership.
2. Check [display rarity and foil paths](../src/effects/asset-paths.ts). Rarity alone cannot distinguish all prints. For instance, Umbreon VMAX 214 and 215 both have Rare Rainbow rarity and use different effects.
3. Run `node scripts/download-card-images.mjs` and `node scripts/download-foil-assets.mjs` to fill missing files. Existing files are skipped. Run `npm run check:cards` to check IDs, category membership and local assets. The build also runs this check.
4. For a new effect, add a category to [the library](../src/effects/library.ts), load its CSS from [main.ts](../src/main.ts) and register WGSL in [the effect registry](../src/rendering/effect-registry.ts). For an effect without card-specific materials, update [the asset check](../scripts/card-assets.mjs). Compare both panes at rest and under tilt.
