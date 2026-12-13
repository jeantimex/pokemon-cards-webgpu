# Results by category

Active is the mean of the nine pointer positions. Response compares the change from idle to center in each pane. All columns except counts and percentages are in 8-bit channel levels.

|Category|Cards|Idle|Center|Tilted|Active|Smoothed active|Center response|Active bias R / G / B|Over 20|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Radiant Holofoil|3|0.49|0.98|0.80|0.82|0.40|0.85|+0.3 / +0.2 / +0.2|0.2%|
|Pokemon V (Alternate Art)|6|0.57|0.74|0.81|0.81|0.37|0.48|+0.2 / +0.3 / +0.2|0.0%|
|Holofoil Amazing Rare|9|0.46|0.93|0.77|0.79|0.36|0.76|+0.1 / +0.3 / +0.2|0.1%|
|Trainer Holo|6|0.38|0.74|0.77|0.77|0.38|0.53|+0.2 / +0.3 / +0.2|0.0%|
|Secret Rare (Gold)|7|0.40|0.88|0.74|0.76|0.35|0.73|-0.1 / +0.1 / +0.5|0.0%|
|Trainer Gallery Holofoil|3|0.51|0.65|0.76|0.75|0.36|0.34|+0.2 / +0.2 / +0.2|0.3%|
|Pokemon V|3|1.38|0.78|0.74|0.74|0.36|1.44|+0.2 / +0.2 / +0.2|0.1%|
|VMax (Alternate/Rainbow)|3|1.49|0.69|0.74|0.73|0.28|1.35|+0.1 / +0.1 / +0.1|0.0%|
|Shiny Vault|6|0.42|0.54|0.70|0.68|0.33|0.18|+0.2 / +0.3 / +0.2|0.1%|
|Pokemon V (Full Art)|3|0.36|0.61|0.69|0.68|0.32|0.45|+0.1 / +0.3 / +0.1|0.0%|
|Holofoil Rare|6|0.45|0.70|0.67|0.67|0.31|0.48|+0.1 / +0.1 / +0.1|0.1%|
|VStar|3|0.50|0.50|0.68|0.66|0.29|0.00|+0.2 / +0.2 / +0.2|0.0%|
|Trainer Gallery (V)|3|0.46|0.64|0.65|0.65|0.25|0.49|+0.1 / +0.1 / +0.1|0.0%|
|Galaxy/Cosmos Holofoil|3|0.38|0.56|0.66|0.65|0.30|0.33|+0.1 / +0.1 / +0.1|0.2%|
|VMax|3|0.49|0.57|0.64|0.63|0.26|0.25|+0.2 / +0.2 / +0.2|0.0%|
|Rainbow Rare|6|0.37|0.46|0.63|0.61|0.23|0.12|+0.2 / +0.2 / +0.2|0.0%|
|Reverse Holo non-rares|9|0.71|0.64|0.59|0.59|0.26|0.79|+0.1 / +0.1 / +0.1|0.0%|
|Trainer Gallery (VMax)|3|0.47|0.47|0.55|0.54|0.17|0.00|+0.1 / +0.1 / +0.1|0.0%|
|Common & Uncommon|3|0.80|0.48|0.44|0.44|0.21|0.75|+0.1 / +0.1 / +0.1|0.0%|

## Results by pose

|Pose|MAE|Smoothed MAE|Over 20|
|---|---:|---:|---:|
|idle|0.55|0.11|0.1%|
|center|0.68|0.24|0.1%|
|left|0.62|0.29|0.0%|
|right|0.62|0.29|0.0%|
|top|0.66|0.32|0.0%|
|bottom|0.74|0.32|0.1%|
|TL|0.69|0.34|0.1%|
|TR|0.69|0.34|0.0%|
|BL|0.76|0.33|0.1%|
|BR|0.76|0.33|0.0%|

## Results by card

Each example shows CSS, WebGPU and absolute RGB difference ×3 from left to right. These compressed previews are for inspection only. Tables use the original lossless pixels. TL, TR, BL and BR indicate the four corners. See the [method and findings](README.md).

## Radiant Holofoil

Largest active difference for **Radiant Jirachi** (swsh12-120) at **center**, MAE **1.01**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/00.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Radiant Alakazam|swsh12-59|0.46|1.01|0.80|0.80|0.77|0.91|0.78|0.77|0.92|0.94|
|Radiant Charizard|pgo-11|0.45|0.92|0.70|0.70|0.71|0.79|0.72|0.71|0.79|0.81|
|Radiant Jirachi|swsh12-120|0.55|1.01|0.82|0.79|0.77|0.91|0.78|0.75|0.91|0.93|

## Pokemon V (Alternate Art)

Largest active difference for **Giratina V** (swsh11-186) at **BR**, MAE **1.14**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/01.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Celebi V|swsh8-245|0.47|0.67|0.66|0.65|0.68|0.74|0.74|0.73|0.83|0.85|
|Flareon V|swshp-SWSH179|0.58|0.72|0.70|0.69|0.84|0.76|0.91|0.92|0.83|0.84|
|Giratina V|swsh11-186|0.95|1.01|0.84|0.87|0.92|1.01|0.99|1.01|1.11|1.14|
|Jolteon V|swshp-SWSH183|0.54|0.74|0.71|0.72|0.73|0.79|0.81|0.84|0.91|0.91|
|Origin Forme Dialga V|swsh10-177|0.42|0.65|0.69|0.72|0.76|0.80|0.82|0.84|0.90|0.93|
|Vaporeon V|swshp-SWSH181|0.48|0.66|0.67|0.64|0.71|0.74|0.78|0.75|0.82|0.80|

## Holofoil Amazing Rare

Largest active difference for **Kyogre** (swsh45-21) at **center**, MAE **1.07**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/02.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Celebi|swsh4-9|0.37|0.91|0.68|0.67|0.70|0.93|0.67|0.66|0.84|0.82|
|Jirachi|swsh4-119|0.53|1.00|0.72|0.73|0.80|0.95|0.77|0.77|0.89|0.89|
|Kyogre|swsh45-21|0.63|1.07|0.78|0.78|0.83|1.00|0.81|0.79|0.93|0.91|
|Raikou|swsh4-50|0.30|0.81|0.59|0.59|0.64|0.79|0.61|0.62|0.72|0.68|
|Rayquaza|swsh4-138|0.52|1.06|0.77|0.77|0.87|1.01|0.81|0.80|0.92|0.90|
|Reshiram|swsh45-17|0.39|0.86|0.66|0.66|0.71|0.90|0.65|0.66|0.82|0.80|
|Yveltal|swsh45-46|0.52|0.78|0.64|0.63|0.70|0.84|0.68|0.66|0.81|0.80|
|Zacian|swsh4-82|0.37|0.95|0.70|0.72|0.74|0.98|0.68|0.71|0.87|0.86|
|Zamazenta|swsh4-102|0.46|0.93|0.68|0.69|0.73|0.92|0.70|0.71|0.83|0.84|

## Trainer Holo

Largest active difference for **Marnie** (swsh1-200) at **BR**, MAE **1.04**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/03.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Barry|swsh9-167|0.39|0.72|0.70|0.66|0.67|0.80|0.76|0.70|0.85|0.84|
|Kabu|swsh11tg-TG26|0.37|0.67|0.59|0.66|0.65|0.72|0.69|0.71|0.74|0.78|
|Marnie|swsh1-200|0.38|0.90|0.88|0.90|0.86|0.95|0.97|0.99|0.97|1.04|
|Nessa|swsh11tg-TG27|0.40|0.70|0.64|0.62|0.64|0.72|0.70|0.69|0.75|0.76|
|Peonia|swsh6-196|0.41|0.76|0.71|0.71|0.67|0.82|0.73|0.73|0.88|0.93|
|Professor Burnet|swsh12tg-TG26|0.37|0.72|0.67|0.73|0.68|0.85|0.73|0.77|0.86|0.93|

## Secret Rare (Gold)

Largest active difference for **Twin Energy** (swsh2-209) at **center**, MAE **1.01**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/04.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Arceus VSTAR|swsh9-184|0.50|0.98|0.80|0.75|0.84|0.86|0.82|0.85|0.89|0.85|
|Flaaffy|swsh8-280|0.34|0.79|0.69|0.65|0.70|0.77|0.70|0.71|0.79|0.78|
|Mew VMAX|swsh11tg-TG30|0.47|0.67|0.61|0.59|0.66|0.80|0.69|0.70|0.84|0.82|
|Path to the Peak|swsh10-213|0.44|0.86|0.64|0.65|0.68|0.70|0.68|0.69|0.71|0.71|
|Pikachu|swsh12pt5-160|0.41|0.95|0.71|0.70|0.73|0.73|0.72|0.72|0.75|0.74|
|Twin Energy|swsh2-209|0.34|1.01|0.74|0.72|0.76|0.76|0.78|0.75|0.80|0.78|
|Ultra Ball|swsh9-186|0.29|0.87|0.75|0.71|0.80|0.78|0.79|0.78|0.80|0.77|

## Trainer Gallery Holofoil

Largest active difference for **Milotic** (swsh12tg-TG02) at **BL**, MAE **0.91**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/05.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Charizard|swsh11tg-TG03|0.53|0.65|0.63|0.68|0.63|0.81|0.65|0.69|0.86|0.88|
|Milotic|swsh12tg-TG02|0.52|0.67|0.73|0.77|0.69|0.87|0.74|0.76|0.91|0.89|
|Pikachu|swsh11tg-TG05|0.48|0.64|0.72|0.73|0.70|0.75|0.75|0.77|0.82|0.80|

## Pokemon V

Largest active difference for **Rayquaza V** (swsh7-110) at **BL**, MAE **0.84**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/06.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Dragonite V|pgo-49|0.36|0.73|0.61|0.61|0.69|0.77|0.65|0.63|0.72|0.72|
|Lugia V|swsh12-138|3.32|0.83|0.70|0.71|0.73|0.82|0.74|0.73|0.81|0.82|
|Rayquaza V|swsh7-110|0.47|0.77|0.72|0.74|0.75|0.80|0.79|0.77|0.84|0.83|

## VMax (Alternate/Rainbow)

Largest active difference for **Umbreon VMAX** (swsh7-215) at **BR**, MAE **1.00**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/07.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Espeon VMAX|swsh8-270|0.50|0.72|0.62|0.64|0.67|0.80|0.69|0.70|0.86|0.87|
|Gengar VMAX|swsh8-271|0.47|0.68|0.60|0.61|0.68|0.77|0.72|0.72|0.83|0.84|
|Umbreon VMAX|swsh7-215|3.49|0.68|0.59|0.61|0.67|0.82|0.74|0.77|0.93|1.00|

## Shiny Vault

Largest active difference for **Charizard VMAX** (swsh45sv-SV107) at **center**, MAE **1.00**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/08.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Charizard VMAX|swsh45sv-SV107|0.43|1.00|0.78|0.73|0.83|0.97|0.81|0.83|0.99|0.92|
|Cinccino|swsh45sv-SV094|0.45|0.47|0.55|0.56|0.58|0.62|0.66|0.65|0.66|0.68|
|Galarian Darumaka|swsh45sv-SV023|0.40|0.44|0.55|0.53|0.58|0.62|0.67|0.64|0.66|0.65|
|Koffing|swsh45sv-SV076|0.47|0.52|0.60|0.59|0.66|0.68|0.75|0.75|0.72|0.72|
|Lapras V|swsh45sv-SV110|0.35|0.41|0.64|0.64|0.73|0.81|0.85|0.87|0.96|0.93|
|Minccino|swsh45sv-SV093|0.39|0.42|0.55|0.59|0.57|0.61|0.67|0.68|0.64|0.67|

## Pokemon V (Full Art)

Largest active difference for **Mew V** (swsh8-250) at **BR**, MAE **0.81**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/09.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Mew V|swsh8-250|0.38|0.61|0.62|0.64|0.66|0.70|0.71|0.71|0.77|0.81|
|Scizor V|swsh3-183|0.34|0.61|0.63|0.62|0.69|0.66|0.75|0.75|0.73|0.74|
|Unown V|swsh12-176|0.37|0.60|0.59|0.60|0.71|0.60|0.78|0.79|0.67|0.69|

## Holofoil Rare

Largest active difference for **Tyranitar** (pgo-43) at **BL**, MAE **0.85**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/10.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Articuno|pgo-24|0.50|0.71|0.63|0.61|0.64|0.71|0.68|0.64|0.70|0.72|
|Boss's Orders|swsh9-132|0.36|0.60|0.65|0.52|0.80|0.60|0.83|0.68|0.58|0.57|
|Gengar|swsh1-85|0.34|0.64|0.54|0.55|0.63|0.59|0.62|0.64|0.59|0.59|
|Moltres|pgo-12|0.41|0.74|0.66|0.65|0.67|0.67|0.73|0.64|0.66|0.66|
|Tyranitar|pgo-43|0.61|0.80|0.71|0.68|0.74|0.84|0.77|0.74|0.85|0.84|
|Zapdos|pgo-29|0.46|0.70|0.64|0.61|0.65|0.66|0.69|0.62|0.65|0.66|

## VStar

Largest active difference for **Mewtwo VSTAR** (pgo-31) at **BR**, MAE **0.81**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/11.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Charizard VSTAR|swsh9-18|0.48|0.48|0.58|0.56|0.63|0.68|0.72|0.69|0.76|0.77|
|Lucario VSTAR|swshp-SWSH214|0.52|0.52|0.59|0.59|0.64|0.68|0.71|0.73|0.76|0.78|
|Mewtwo VSTAR|pgo-31|0.49|0.49|0.59|0.58|0.64|0.69|0.71|0.72|0.80|0.81|

## Trainer Gallery (V)

Largest active difference for **Single Strike Urshifu V** (swsh9tg-TG18) at **BL**, MAE **0.78**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/12.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Mimikyu V|swsh9tg-TG16|0.59|0.67|0.59|0.59|0.67|0.69|0.73|0.73|0.71|0.71|
|Pikachu V|swsh11tg-TG16|0.38|0.55|0.51|0.52|0.60|0.61|0.64|0.65|0.64|0.66|
|Single Strike Urshifu V|swsh9tg-TG18|0.41|0.70|0.58|0.58|0.63|0.75|0.65|0.66|0.78|0.78|

## Galaxy/Cosmos Holofoil

Largest active difference for **Morpeko** (swshp-SWSH012) at **TL**, MAE **0.74**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/13.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Eevee|swshp-SWSH127|0.40|0.58|0.59|0.61|0.70|0.65|0.73|0.72|0.68|0.68|
|Morpeko|swshp-SWSH012|0.35|0.55|0.63|0.60|0.68|0.66|0.74|0.71|0.69|0.70|
|Professor's Research|swsh45-60|0.38|0.54|0.56|0.56|0.64|0.65|0.68|0.67|0.67|0.66|

## VMax

Largest active difference for **Kingler VMAX** (swsh9-29) at **BR**, MAE **0.76**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/14.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Ditto VMAX|swsh45-51|0.39|0.48|0.49|0.54|0.52|0.65|0.62|0.59|0.68|0.71|
|Gyarados VMAX|swsh7-29|0.54|0.61|0.56|0.58|0.59|0.71|0.66|0.64|0.75|0.76|
|Kingler VMAX|swsh9-29|0.54|0.61|0.55|0.58|0.58|0.72|0.66|0.63|0.74|0.76|

## Rainbow Rare

Largest active difference for **Alolan Vulpix VSTAR** (swsh12-197) at **BL**, MAE **0.79**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/15.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Alolan Vulpix VSTAR|swsh12-197|0.50|0.58|0.63|0.62|0.64|0.72|0.66|0.72|0.79|0.73|
|Furisode Girl|swsh12-205|0.30|0.40|0.54|0.53|0.53|0.59|0.58|0.62|0.68|0.61|
|Irida|swsh10-204|0.30|0.40|0.54|0.52|0.51|0.60|0.56|0.60|0.68|0.62|
|Mew VMAX|swsh8-268|0.37|0.48|0.59|0.58|0.59|0.68|0.61|0.68|0.75|0.70|
|Pikachu VMAX|swsh4-188|0.31|0.38|0.53|0.52|0.54|0.62|0.56|0.62|0.72|0.65|
|Whimsicott VSTAR|swsh9-175|0.45|0.53|0.62|0.60|0.61|0.68|0.65|0.70|0.74|0.69|

## Reverse Holo non-rares

Largest active difference for **Morpeko** (swsh12-116) at **bottom**, MAE **0.84**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/16.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Bidoof|swsh9-120|0.40|0.64|0.51|0.52|0.56|0.60|0.55|0.55|0.60|0.61|
|Dedenne|swsh12-85|0.36|0.66|0.56|0.55|0.59|0.69|0.57|0.58|0.66|0.67|
|Morpeko|swsh12-116|3.41|0.70|0.58|0.56|0.60|0.84|0.58|0.59|0.82|0.84|
|Onix|swsh8-138|0.40|0.68|0.56|0.56|0.60|0.67|0.58|0.59|0.66|0.65|
|Pikachu|swsh12-49|0.35|0.56|0.48|0.47|0.51|0.61|0.50|0.50|0.60|0.59|
|Poké Kid|swsh1-173|0.32|0.58|0.49|0.49|0.53|0.61|0.51|0.51|0.60|0.60|
|PokéStop|pgo-69|0.42|0.66|0.55|0.56|0.60|0.70|0.57|0.58|0.67|0.68|
|Togedemaru|swsh12-127|0.44|0.70|0.56|0.57|0.62|0.68|0.60|0.60|0.67|0.68|
|Ultra Ball|swsh9-150|0.32|0.57|0.49|0.48|0.52|0.58|0.50|0.51|0.59|0.58|

## Trainer Gallery (VMax)

Largest active difference for **Single Strike Urshifu VMAX** (swsh9tg-TG19) at **BR**, MAE **0.66**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/17.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Mimikyu VMAX|swsh9tg-TG17|0.49|0.49|0.50|0.48|0.52|0.62|0.55|0.57|0.65|0.66|
|Pikachu VMAX|swsh11tg-TG17|0.42|0.42|0.45|0.44|0.45|0.56|0.48|0.48|0.59|0.61|
|Single Strike Urshifu VMAX|swsh9tg-TG19|0.52|0.52|0.51|0.51|0.52|0.64|0.55|0.56|0.65|0.66|

## Common & Uncommon

Largest active difference for **Squirtle** (sm10-33) at **bottom**, MAE **0.55**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/18.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Bulbasaur|sm35-1|1.73|0.44|0.37|0.37|0.40|0.43|0.38|0.39|0.43|0.42|
|Charmander|sm115-7|0.27|0.45|0.39|0.38|0.41|0.46|0.40|0.40|0.46|0.46|
|Squirtle|sm10-33|0.41|0.54|0.44|0.44|0.48|0.55|0.47|0.47|0.55|0.55|
