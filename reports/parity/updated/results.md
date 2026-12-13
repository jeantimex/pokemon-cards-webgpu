# Results by category

Active is the mean of the nine pointer positions. Response compares the change from idle to center in each pane. All columns except counts and percentages are in 8-bit channel levels.

|Category|Cards|Idle|Center|Tilted|Active|Smoothed active|Center response|Active bias R / G / B|Over 20|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Trainer Gallery (VMax)|3|3.15|3.22|11.11|10.23|6.02|0.10|-5.7 / -7.1 / -1.4|19.0%|
|Holofoil Amazing Rare|9|8.71|10.51|9.63|9.73|6.98|10.34|-2.4 / +0.8 / -1.1|20.6%|
|VMax (Alternate/Rainbow)|3|3.30|4.03|10.27|9.57|4.96|2.34|+2.6 / -1.8 / +6.8|21.3%|
|Pokemon V|3|2.90|8.45|9.70|9.56|8.47|7.67|-4.0 / -3.2 / -4.0|17.3%|
|Galaxy/Cosmos Holofoil|3|2.25|4.80|9.52|8.99|7.93|3.61|+1.8 / +3.2 / +3.6|21.7%|
|VMax|3|3.12|4.53|9.46|8.91|7.71|2.80|+7.5 / +5.1 / +4.5|13.9%|
|Pokemon V (Alternate Art)|6|3.68|4.80|9.22|8.73|6.00|2.62|+0.6 / +1.7 / +0.6|20.4%|
|Trainer Gallery (V)|3|3.46|6.10|8.23|7.99|6.15|4.69|-2.2 / -2.5 / -3.2|12.3%|
|Holofoil Rare|6|2.85|7.14|7.44|7.41|5.84|6.16|-0.7 / -3.1 / -2.5|17.9%|
|Radiant Holofoil|3|3.17|7.20|6.71|6.77|3.85|6.09|-0.2 / -0.6 / -0.2|17.5%|
|Shiny Vault|6|2.58|4.77|6.63|6.42|4.14|2.45|-2.5 / -2.7 / -2.4|15.3%|
|Trainer Gallery Holofoil|3|3.35|4.44|6.47|6.24|4.19|2.13|-2.2 / -2.8 / -0.9|15.5%|
|Pokemon V (Full Art)|3|2.36|3.34|6.44|6.09|4.18|1.96|+0.1 / +0.6 / -0.8|13.5%|
|Trainer Holo|6|2.53|4.55|5.71|5.58|2.37|2.74|-1.7 / -1.5 / -1.5|10.3%|
|Rainbow Rare|6|2.48|3.44|5.41|5.19|2.20|1.09|-1.5 / -1.6 / -2.2|10.9%|
|Secret Rare (Gold)|7|2.60|4.32|5.28|5.17|2.45|2.79|-1.1 / -0.9 / -0.8|11.4%|
|VStar|3|3.20|3.20|4.48|4.34|1.87|0.00|-0.7 / -1.0 / -1.4|8.3%|
|Reverse Holo non-rares|9|2.50|3.77|3.88|3.87|1.66|2.53|+0.5 / +0.7 / +0.4|6.8%|
|Common & Uncommon|3|1.46|1.96|2.01|2.00|0.46|1.05|+0.1 / +0.2 / +0.1|2.4%|

## Results by pose

|Pose|MAE|Smoothed MAE|Over 20|
|---|---:|---:|---:|
|idle|3.40|0.98|5.0%|
|center|5.24|2.82|9.2%|
|left|6.57|4.16|13.2%|
|right|6.55|4.16|13.1%|
|top|6.69|4.40|13.9%|
|bottom|6.79|4.36|13.3%|
|TL|7.36|4.93|16.9%|
|TR|7.57|5.11|17.4%|
|BL|7.42|4.82|16.2%|
|BR|7.24|4.68|15.9%|

## Results by card

Each example shows CSS, WebGPU and absolute RGB difference ×3 from left to right. These compressed previews are for inspection only. Tables use the original lossless pixels. TL, TR, BL and BR indicate the four corners. See the [method and findings](README.md).

## Trainer Gallery (VMax)

Largest active difference for **Single Strike Urshifu VMAX** (swsh9tg-TG19) at **BL**, MAE **13.51**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/00.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Mimikyu VMAX|swsh9tg-TG17|3.28|3.38|10.24|9.87|9.14|9.76|11.99|13.29|12.53|12.99|
|Pikachu VMAX|swsh11tg-TG17|2.74|2.81|10.05|9.73|8.74|9.60|11.72|11.74|13.15|12.85|
|Single Strike Urshifu VMAX|swsh9tg-TG19|3.42|3.48|10.04|10.15|8.99|9.89|11.83|11.99|13.51|12.89|

## Holofoil Amazing Rare

Largest active difference for **Zacian** (swsh4-82) at **bottom**, MAE **13.79**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/01.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Celebi|swsh4-9|8.86|11.28|10.53|10.32|7.72|13.21|8.13|8.18|12.47|12.53|
|Jirachi|swsh4-119|8.58|10.48|9.69|9.83|8.01|11.38|8.14|8.40|10.98|11.23|
|Kyogre|swsh45-21|8.53|10.45|9.74|9.30|8.13|10.73|8.38|8.77|10.57|10.18|
|Raikou|swsh4-50|8.47|9.28|8.56|8.53|6.91|9.78|7.14|7.36|9.53|9.26|
|Rayquaza|swsh4-138|12.16|12.56|11.53|11.61|9.10|13.56|9.30|9.22|12.99|13.01|
|Reshiram|swsh45-17|8.33|10.38|9.16|9.00|7.36|11.30|7.82|8.03|11.07|10.65|
|Yveltal|swsh45-46|6.68|8.20|8.12|7.52|6.85|9.01|7.32|7.07|8.88|8.54|
|Zacian|swsh4-82|8.73|11.79|10.72|10.89|8.30|13.79|8.43|8.66|12.99|13.13|
|Zamazenta|swsh4-102|8.00|10.21|9.17|9.39|7.94|11.04|8.04|8.12|10.51|10.65|

## VMax (Alternate/Rainbow)

Largest active difference for **Umbreon VMAX** (swsh7-215) at **BR**, MAE **14.30**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/02.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Espeon VMAX|swsh8-270|3.33|4.19|8.94|9.41|8.10|8.83|9.61|10.24|11.48|10.54|
|Gengar VMAX|swsh8-271|3.04|3.91|9.06|9.67|8.77|8.85|11.04|11.24|11.43|10.91|
|Umbreon VMAX|swsh7-215|3.54|4.00|9.02|9.58|8.41|9.95|11.14|12.02|13.86|14.30|

## Pokemon V

Largest active difference for **Lugia V** (swsh12-138) at **bottom**, MAE **11.53**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/03.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Dragonite V|pgo-49|2.29|8.05|8.21|8.32|9.53|10.43|8.93|9.06|9.06|9.09|
|Lugia V|swsh12-138|3.38|9.32|9.83|9.96|10.33|11.53|9.89|10.28|10.57|10.15|
|Rayquaza V|swsh7-110|3.02|7.98|9.05|9.04|10.98|9.63|10.16|10.41|9.41|8.85|

## Galaxy/Cosmos Holofoil

Largest active difference for **Eevee** (swshp-SWSH127) at **TL**, MAE **14.60**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/04.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Eevee|swshp-SWSH127|2.37|5.26|10.43|10.26|11.54|7.82|14.60|14.25|9.17|9.25|
|Morpeko|swshp-SWSH012|1.96|4.86|10.44|10.04|11.26|7.42|14.44|13.82|8.83|8.96|
|Professor's Research|swsh45-60|2.42|4.27|6.55|6.74|6.67|6.17|8.19|7.71|6.92|6.93|

## VMax

Largest active difference for **Gyarados VMAX** (swsh7-29) at **TR**, MAE **11.10**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/05.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Ditto VMAX|swsh45-51|2.35|3.99|8.60|8.72|8.01|8.08|10.38|11.03|9.99|9.92|
|Gyarados VMAX|swsh7-29|3.48|4.85|9.05|9.66|8.56|8.27|10.91|11.10|10.35|10.51|
|Kingler VMAX|swsh9-29|3.52|4.75|8.96|8.74|7.89|8.20|9.78|10.52|9.97|9.88|

## Pokemon V (Alternate Art)

Largest active difference for **Giratina V** (swsh11-186) at **TR**, MAE **15.77**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/06.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Celebi V|swsh8-245|3.05|4.26|7.22|6.22|8.40|6.92|11.16|8.72|8.78|7.70|
|Flareon V|swshp-SWSH179|3.68|4.61|6.81|7.36|10.43|6.81|11.42|11.89|7.79|8.27|
|Giratina V|swsh11-186|6.43|6.75|9.05|9.91|12.18|9.15|14.04|15.77|11.08|11.24|
|Jolteon V|swshp-SWSH183|3.36|4.30|7.41|6.96|9.88|7.45|11.95|10.81|9.16|8.60|
|Origin Forme Dialga V|swsh10-177|2.65|4.37|6.89|7.87|10.08|7.65|10.63|12.31|9.01|9.96|
|Vaporeon V|swshp-SWSH181|2.93|4.53|7.39|7.05|8.32|8.16|10.09|8.87|8.68|9.14|

## Trainer Gallery (V)

Largest active difference for **Mimikyu V** (swsh9tg-TG16) at **TR**, MAE **9.80**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/07.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Mimikyu V|swsh9tg-TG16|3.88|6.07|7.30|7.44|9.59|8.57|9.70|9.80|8.04|8.37|
|Pikachu V|swsh11tg-TG16|2.46|5.38|6.38|7.02|8.69|7.75|8.22|8.96|7.44|7.61|
|Single Strike Urshifu V|swsh9tg-TG18|4.06|6.84|7.56|7.54|8.18|9.15|8.10|8.27|8.92|8.88|

## Holofoil Rare

Largest active difference for **Moltres** (pgo-12) at **TL**, MAE **11.51**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/08.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Articuno|pgo-24|3.18|9.49|9.87|10.23|10.14|8.63|10.23|10.33|9.13|9.20|
|Boss's Orders|swsh9-132|2.34|4.28|5.37|4.87|5.15|4.39|5.78|4.87|4.17|4.15|
|Gengar|swsh1-85|2.10|5.92|5.94|6.05|6.46|5.70|6.88|6.48|5.09|5.02|
|Moltres|pgo-12|2.52|10.20|10.82|10.89|10.93|8.81|11.51|10.88|9.38|9.35|
|Tyranitar|pgo-43|4.02|5.58|6.09|5.55|6.34|6.04|6.90|6.07|5.83|5.60|
|Zapdos|pgo-29|2.92|7.33|8.52|7.73|7.86|7.24|8.37|7.85|7.30|7.19|

## Radiant Holofoil

Largest active difference for **Radiant Charizard** (pgo-11) at **center**, MAE **7.94**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/09.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Radiant Alakazam|swsh12-59|3.01|7.27|6.98|6.86|6.60|7.19|6.81|6.72|7.07|7.12|
|Radiant Charizard|pgo-11|2.89|7.94|7.25|7.05|7.12|6.53|7.59|7.37|6.84|7.01|
|Radiant Jirachi|swsh12-120|3.61|6.40|6.16|6.03|5.63|6.39|5.94|5.86|6.58|6.43|

## Shiny Vault

Largest active difference for **Charizard VMAX** (swsh45sv-SV107) at **center**, MAE **13.49**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/10.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Charizard VMAX|swsh45sv-SV107|2.68|13.49|12.86|11.40|11.32|11.71|11.02|12.01|12.80|11.01|
|Cinccino|swsh45sv-SV094|2.80|3.16|4.10|4.38|4.26|4.05|5.42|5.56|4.61|4.59|
|Galarian Darumaka|swsh45sv-SV023|2.45|2.90|4.05|4.02|4.33|3.78|5.26|5.23|4.36|4.33|
|Koffing|swsh45sv-SV076|2.96|3.45|4.88|5.02|6.05|4.15|7.36|7.96|4.82|4.99|
|Lapras V|swsh45sv-SV110|2.21|2.85|6.84|7.01|7.70|7.28|10.49|11.78|9.67|9.06|
|Minccino|swsh45sv-SV093|2.40|2.75|4.13|4.56|4.25|3.78|5.33|5.71|4.46|4.42|

## Trainer Gallery Holofoil

Largest active difference for **Pikachu** (swsh11tg-TG05) at **TR**, MAE **9.77**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/11.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Charizard|swsh11tg-TG03|3.52|4.55|4.80|5.17|4.66|6.02|4.75|5.23|6.47|6.95|
|Milotic|swsh12tg-TG02|3.40|4.53|6.39|6.24|5.37|8.73|5.83|5.69|8.69|8.35|
|Pikachu|swsh11tg-TG05|3.14|4.24|6.03|6.26|7.83|5.67|7.98|9.77|6.36|5.98|

## Pokemon V (Full Art)

Largest active difference for **Unown V** (swsh12-176) at **TR**, MAE **8.59**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/12.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Mew V|swsh8-250|2.46|3.42|4.83|4.95|6.03|5.83|7.09|7.17|6.53|7.06|
|Scizor V|swsh3-183|2.24|3.29|5.40|5.04|6.55|5.77|8.04|8.16|6.53|6.65|
|Unown V|swsh12-176|2.37|3.30|5.16|5.03|7.55|5.42|8.55|8.59|6.17|6.36|

## Trainer Holo

Largest active difference for **Professor Burnet** (swsh12tg-TG26) at **BR**, MAE **7.79**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/13.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Barry|swsh9-167|2.49|4.40|5.16|5.20|4.48|5.59|5.77|5.07|6.07|6.42|
|Kabu|swsh11tg-TG26|2.43|3.96|4.31|4.88|4.37|4.57|4.90|5.00|5.26|5.79|
|Marnie|swsh1-200|2.53|5.47|6.17|6.85|5.89|6.57|7.03|7.22|6.90|7.33|
|Nessa|swsh11tg-TG27|2.60|4.22|4.93|4.97|4.64|5.11|5.21|5.13|5.58|5.38|
|Peonia|swsh6-196|2.69|4.53|5.08|5.26|4.66|5.59|5.13|5.19|6.16|6.38|
|Professor Burnet|swsh12tg-TG26|2.46|4.72|5.56|6.26|5.58|6.69|6.39|7.00|7.41|7.79|

## Rainbow Rare

Largest active difference for **Mew VMAX** (swsh8-268) at **BL**, MAE **7.92**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/14.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Alolan Vulpix VSTAR|swsh12-197|3.35|4.20|5.46|5.19|5.23|5.88|5.38|7.38|7.26|5.05|
|Furisode Girl|swsh12-205|2.02|2.95|4.72|4.64|4.54|4.90|4.69|6.43|7.13|4.18|
|Irida|swsh10-204|1.95|3.01|4.68|4.73|4.41|5.30|4.70|6.25|7.11|4.58|
|Mew VMAX|swsh8-268|2.51|3.70|5.67|5.39|5.42|5.97|5.44|7.21|7.92|5.41|
|Pikachu VMAX|swsh4-188|2.00|2.82|4.33|4.07|4.14|4.50|4.29|6.09|6.48|3.70|
|Whimsicott VSTAR|swsh9-175|3.05|3.94|5.18|4.69|5.04|5.34|5.18|7.15|6.61|4.55|

## Secret Rare (Gold)

Largest active difference for **Mew VMAX** (swsh11tg-TG30) at **BR**, MAE **12.12**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/15.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Arceus VSTAR|swsh9-184|3.28|4.32|5.05|5.05|5.17|5.04|5.49|5.62|5.56|5.51|
|Flaaffy|swsh8-280|2.20|3.28|4.12|3.91|4.19|4.20|4.57|4.62|4.69|4.60|
|Mew VMAX|swsh11tg-TG30|3.28|8.99|10.25|10.89|10.71|11.18|11.03|11.41|11.28|12.12|
|Path to the Peak|swsh10-213|2.89|3.51|3.74|3.72|3.60|3.69|3.77|3.90|3.97|3.98|
|Pikachu|swsh12pt5-160|2.63|3.69|3.97|3.95|4.05|3.76|4.29|4.30|4.14|4.07|
|Twin Energy|swsh2-209|2.13|3.18|3.76|3.44|3.78|3.73|4.00|3.97|3.95|3.96|
|Ultra Ball|swsh9-186|1.78|3.26|4.33|4.10|4.45|4.10|4.82|4.77|4.70|4.44|

## VStar

Largest active difference for **Mewtwo VSTAR** (pgo-31) at **BR**, MAE **5.72**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/16.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Charizard VSTAR|swsh9-18|3.14|3.14|3.54|3.33|3.86|3.70|4.82|4.52|4.87|5.12|
|Lucario VSTAR|swshp-SWSH214|3.26|3.26|3.81|3.73|3.92|3.70|5.03|5.49|4.97|5.34|
|Mewtwo VSTAR|pgo-31|3.20|3.20|4.00|3.80|4.31|3.84|5.68|5.24|5.22|5.72|

## Reverse Holo non-rares

Largest active difference for **Dedenne** (swsh12-85) at **top**, MAE **7.01**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/17.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Bidoof|swsh9-120|2.43|3.44|3.38|3.46|3.74|3.23|3.44|3.30|2.96|3.09|
|Dedenne|swsh12-85|2.22|4.60|5.27|4.52|7.01|5.50|5.16|4.96|4.18|4.30|
|Morpeko|swsh12-116|3.47|4.08|4.45|4.03|4.34|5.62|4.00|3.84|4.94|4.98|
|Onix|swsh8-138|2.46|4.11|4.41|3.98|5.75|4.31|4.62|4.32|3.64|3.72|
|Pikachu|swsh12-49|2.25|3.18|3.28|3.24|3.39|3.09|3.08|3.09|3.00|2.90|
|Poké Kid|swsh1-173|2.07|3.15|3.23|3.26|3.59|2.90|3.00|3.20|2.67|2.70|
|PokéStop|pgo-69|2.77|3.71|3.92|3.97|4.26|3.61|3.71|3.80|3.40|3.53|
|Togedemaru|swsh12-127|2.83|4.43|4.76|4.59|5.44|4.74|4.76|4.38|3.95|4.12|
|Ultra Ball|swsh9-150|2.03|3.20|3.25|3.31|3.66|2.85|2.94|3.14|2.73|2.67|

## Common & Uncommon

Largest active difference for **Squirtle** (sm10-33) at **BL**, MAE **2.75**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/18.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Bulbasaur|sm35-1|0.24|1.66|1.64|1.64|1.66|1.69|1.64|1.64|1.72|1.67|
|Charmander|sm115-7|1.59|1.66|1.71|1.65|1.71|1.79|1.72|1.71|1.84|1.78|
|Squirtle|sm10-33|2.54|2.57|2.61|2.58|2.53|2.71|2.51|2.52|2.75|2.71|
