# Results by category

Active is the mean of the nine pointer positions. Response compares the change from idle to center in each pane. All columns except counts and percentages are in 8-bit channel levels.

|Category|Cards|Idle|Center|Tilted|Active|Smoothed active|Center response|Active bias R / G / B|Over 20|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Radiant Holofoil|3|9.73|33.73|29.91|30.33|27.48|32.14|+23.7 / +28.7 / +24.8|79.7%|
|Secret Rare (Gold)|7|8.56|27.51|27.92|27.87|23.22|24.01|+9.4 / +11.5 / +18.0|78.9%|
|Rainbow Rare|6|7.98|12.57|23.77|22.52|16.28|5.98|+1.3 / +0.0 / -2.8|62.5%|
|Shiny Vault|6|8.36|12.85|21.71|20.72|14.48|5.64|+7.9 / +8.3 / +7.6|47.5%|
|Reverse Holo non-rares|9|7.86|27.68|19.65|20.54|17.11|25.96|+11.3 / +15.9 / +17.4|48.6%|
|VMax (Alternate/Rainbow)|3|11.54|14.05|20.40|19.70|8.83|6.98|+4.2 / -0.3 / +8.4|39.8%|
|Trainer Holo|6|8.33|16.30|17.36|17.24|11.45|12.60|+4.7 / +5.7 / +6.4|42.6%|
|Trainer Gallery (VMax)|3|10.53|10.60|17.40|16.64|8.05|0.09|-5.8 / -7.2 / -1.5|39.2%|
|Trainer Gallery (V)|3|11.36|13.74|16.73|16.40|7.91|5.76|-2.1 / -2.5 / -3.1|32.6%|
|Holofoil Amazing Rare|9|14.05|15.65|15.89|15.87|8.44|12.36|-1.7 / +0.9 / -0.8|36.7%|
|Pokemon V (Alternate Art)|6|12.30|11.82|16.27|15.77|6.99|3.66|+0.7 / +1.8 / +0.9|38.3%|
|Pokemon V|3|9.84|14.41|15.92|15.75|10.21|8.81|-4.1 / -3.4 / -4.3|33.8%|
|VMax|3|10.65|11.38|15.61|15.14|9.42|2.98|+8.1 / +5.5 / +5.0|37.2%|
|Trainer Gallery Holofoil|3|10.57|12.41|14.60|14.35|7.18|4.79|-2.7 / -3.8 / -2.0|32.6%|
|Holofoil Rare|6|8.83|13.43|14.16|14.08|8.01|8.38|-1.1 / -3.7 / -3.0|33.5%|
|VStar|3|10.78|10.78|14.08|13.72|6.42|0.00|-0.5 / -1.2 / -1.5|27.9%|
|Galaxy/Cosmos Holofoil|3|7.20|9.32|13.25|12.81|8.18|3.68|+1.8 / +2.9 / +2.8|29.0%|
|Common & Uncommon|3|6.27|17.36|11.10|11.80|8.69|15.50|-0.3 / +0.4 / +0.9|32.3%|
|Pokemon V (Full Art)|3|7.92|7.98|11.49|11.10|5.18|2.78|+0.3 / +1.0 / -0.4|26.8%|

## Results by pose

|Pose|MAE|Smoothed MAE|Over 20|
|---|---:|---:|---:|
|idle|9.67|3.01|17.6%|
|center|16.50|10.58|36.6%|
|left|18.26|12.23|44.3%|
|right|18.26|12.20|44.4%|
|top|17.55|11.61|43.7%|
|bottom|17.93|11.60|43.8%|
|TL|18.67|12.62|46.8%|
|TR|18.66|12.58|46.5%|
|BL|18.73|12.35|46.3%|
|BR|18.88|12.48|46.5%|

## Results by card

Each example shows CSS, WebGPU and absolute RGB difference ×3 from left to right. These compressed previews are for inspection only. Tables use the original lossless pixels. TL, TR, BL and BR indicate the four corners. See the [method and findings](README.md).

## Radiant Holofoil

Largest active difference for **Radiant Charizard** (pgo-11) at **center**, MAE **36.07**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/00.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Radiant Alakazam|swsh12-59|9.22|31.95|32.07|31.46|27.73|28.01|27.99|27.22|29.11|28.63|
|Radiant Charizard|pgo-11|8.70|36.07|35.91|35.73|30.73|29.83|31.10|31.05|30.83|30.28|
|Radiant Jirachi|swsh12-120|11.26|33.16|31.48|31.40|28.08|27.08|28.30|26.98|29.23|27.64|

## Secret Rare (Gold)

Largest active difference for **Mew VMAX** (swsh11tg-TG30) at **center**, MAE **35.94**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/01.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Arceus VSTAR|swsh9-184|10.83|28.31|30.41|29.32|28.81|29.57|29.69|28.64|31.01|29.96|
|Flaaffy|swsh8-280|7.03|23.34|25.20|26.56|25.19|27.13|27.01|26.69|27.72|28.03|
|Mew VMAX|swsh11tg-TG30|11.14|35.94|33.28|32.72|31.59|32.51|30.83|31.65|32.05|32.84|
|Path to the Peak|swsh10-213|8.98|21.75|23.06|22.80|23.03|22.09|22.61|22.66|22.47|22.52|
|Pikachu|swsh12pt5-160|8.48|26.98|27.66|28.16|28.66|28.54|27.79|27.13|27.56|27.95|
|Twin Energy|swsh2-209|7.36|30.05|29.78|28.76|28.30|29.20|27.99|28.27|28.31|30.08|
|Ultra Ball|swsh9-186|6.12|26.21|27.78|26.87|25.74|26.97|27.44|27.02|28.80|28.85|

## Rainbow Rare

Largest active difference for **Whimsicott VSTAR** (swsh9-175) at **TL**, MAE **30.01**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/02.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Alolan Vulpix VSTAR|swsh12-197|11.00|15.03|23.22|21.70|25.80|22.49|29.64|29.76|25.90|25.13|
|Furisode Girl|swsh12-205|6.19|10.31|20.02|18.65|21.55|19.28|25.46|26.53|23.25|23.05|
|Irida|swsh10-204|6.25|10.66|20.63|18.30|21.54|19.61|25.00|26.55|23.90|22.90|
|Mew VMAX|swsh8-268|8.25|12.95|22.51|20.21|23.64|21.42|26.15|28.80|25.76|25.21|
|Pikachu VMAX|swsh4-188|6.58|12.00|20.38|19.67|22.28|21.21|25.80|26.63|24.78|24.66|
|Whimsicott VSTAR|swsh9-175|9.63|14.46|22.74|21.13|26.15|21.98|30.01|29.43|25.95|24.48|

## Shiny Vault

Largest active difference for **Lapras V** (swsh45sv-SV110) at **BL**, MAE **30.03**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/03.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Charizard VMAX|swsh45sv-SV107|9.19|19.91|20.35|18.89|19.04|20.27|18.80|19.40|20.48|18.43|
|Cinccino|swsh45sv-SV094|8.65|11.38|23.02|22.47|21.63|19.66|27.45|26.90|24.77|24.43|
|Galarian Darumaka|swsh45sv-SV023|7.62|10.35|19.48|18.62|17.61|17.17|22.58|21.98|21.91|21.58|
|Koffing|swsh45sv-SV076|9.06|13.06|18.55|17.70|15.30|18.36|19.59|18.96|21.04|20.71|
|Lapras V|swsh45sv-SV110|8.25|11.77|21.59|21.31|21.08|23.71|27.24|26.03|30.03|29.80|
|Minccino|swsh45sv-SV093|7.43|10.61|22.29|21.82|21.11|18.14|26.65|26.76|23.62|23.52|

## Reverse Holo non-rares

Largest active difference for **Dedenne** (swsh12-85) at **center**, MAE **40.31**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/04.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Bidoof|swsh9-120|7.09|23.32|18.70|19.60|12.74|18.36|14.51|13.72|15.62|16.38|
|Dedenne|swsh12-85|6.73|40.31|32.42|33.33|27.04|26.12|26.24|25.39|21.86|24.11|
|Morpeko|swsh12-116|10.91|28.94|25.19|26.05|19.61|25.66|21.10|18.68|22.01|27.29|
|Onix|swsh8-138|7.26|35.49|28.46|28.91|22.96|24.81|22.72|21.83|20.83|22.11|
|Pikachu|swsh12-49|7.16|21.94|18.32|18.97|14.46|17.00|15.09|14.49|15.58|16.30|
|Poké Kid|swsh1-173|6.88|22.87|18.64|20.37|13.69|16.22|14.32|14.67|14.69|15.03|
|PokéStop|pgo-69|8.88|25.49|20.81|22.69|15.76|18.98|16.38|16.52|17.15|17.77|
|Togedemaru|swsh12-127|9.15|28.31|23.40|24.84|17.01|21.24|18.99|17.88|18.40|19.74|
|Ultra Ball|swsh9-150|6.65|22.42|18.28|19.55|12.95|16.07|14.02|14.13|14.73|14.94|

## VMax (Alternate/Rainbow)

Largest active difference for **Umbreon VMAX** (swsh7-215) at **BR**, MAE **24.73**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/05.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Espeon VMAX|swsh8-270|11.58|14.30|18.65|19.66|18.76|19.77|19.82|20.44|21.93|21.12|
|Gengar VMAX|swsh8-271|10.82|13.97|18.73|19.37|19.82|19.27|21.16|21.38|21.12|20.67|
|Umbreon VMAX|swsh7-215|12.21|13.89|18.38|19.49|18.77|19.99|20.90|22.04|23.69|24.73|

## Trainer Holo

Largest active difference for **Marnie** (swsh1-200) at **BR**, MAE **23.07**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/06.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Barry|swsh9-167|7.93|14.45|15.25|15.37|13.45|16.04|14.62|13.97|15.98|16.95|
|Kabu|swsh11tg-TG26|7.76|14.04|13.97|16.69|14.30|15.57|14.54|15.70|14.85|17.68|
|Marnie|swsh1-200|8.38|19.62|21.07|21.31|20.37|22.20|22.07|21.82|22.61|23.07|
|Nessa|swsh11tg-TG27|8.75|18.38|18.04|19.96|17.84|19.33|17.33|18.40|18.41|20.50|
|Peonia|swsh6-196|8.95|16.46|16.50|17.14|15.47|17.24|15.78|15.64|16.95|18.11|
|Professor Burnet|swsh12tg-TG26|8.19|14.86|14.92|17.48|14.98|17.01|15.06|16.73|16.71|18.23|

## Trainer Gallery (VMax)

Largest active difference for **Single Strike Urshifu VMAX** (swsh9tg-TG19) at **BL**, MAE **19.89**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/07.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Mimikyu VMAX|swsh9tg-TG17|10.96|11.05|15.79|15.74|16.77|17.89|18.55|19.35|18.78|18.85|
|Pikachu VMAX|swsh11tg-TG17|9.31|9.37|14.95|14.79|15.49|16.46|17.41|16.99|18.74|18.12|
|Single Strike Urshifu VMAX|swsh9tg-TG19|11.32|11.37|15.85|15.81|17.02|18.03|18.73|18.57|19.89|18.95|

## Trainer Gallery (V)

Largest active difference for **Mimikyu V** (swsh9tg-TG16) at **top**, MAE **19.68**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/08.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Mimikyu V|swsh9tg-TG16|12.53|14.34|15.25|15.29|19.68|18.82|18.67|18.72|17.08|17.32|
|Pikachu V|swsh11tg-TG16|8.52|11.39|12.50|13.10|16.01|15.64|15.43|16.07|14.66|14.98|
|Single Strike Urshifu V|swsh9tg-TG18|13.04|15.49|16.22|16.26|18.08|19.61|17.34|17.93|18.24|18.59|

## Holofoil Amazing Rare

Largest active difference for **Rayquaza** (swsh4-138) at **left**, MAE **19.57**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/09.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Celebi|swsh4-9|13.44|15.85|17.44|16.58|14.52|17.76|14.04|13.72|17.26|17.13|
|Jirachi|swsh4-119|15.34|17.77|18.51|18.27|17.53|18.49|16.78|16.90|18.18|18.34|
|Kyogre|swsh45-21|15.53|17.02|18.02|17.49|16.16|17.21|16.42|16.40|17.69|16.80|
|Raikou|swsh4-50|12.51|13.29|14.00|14.40|12.07|13.94|12.19|12.44|14.08|13.73|
|Rayquaza|swsh4-138|17.92|18.92|19.57|18.81|18.96|19.25|17.35|16.94|18.94|18.94|
|Reshiram|swsh45-17|12.37|13.92|15.23|14.76|13.09|14.93|13.08|13.15|15.18|14.48|
|Yveltal|swsh45-46|12.92|12.96|14.97|13.73|12.69|14.85|13.70|12.77|15.14|14.58|
|Zacian|swsh4-82|13.26|16.17|17.34|17.63|14.13|18.17|14.02|14.47|17.53|17.96|
|Zamazenta|swsh4-102|13.12|14.98|16.13|16.42|14.36|15.98|14.35|14.48|15.65|16.01|

## Pokemon V (Alternate Art)

Largest active difference for **Giratina V** (swsh11-186) at **TR**, MAE **26.70**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/10.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Celebi V|swsh8-245|10.65|10.34|14.23|13.37|13.56|12.07|17.42|15.12|14.76|13.95|
|Flareon V|swshp-SWSH179|12.39|11.70|14.70|15.34|16.75|12.84|18.34|18.99|14.44|15.29|
|Giratina V|swsh11-186|20.48|18.21|21.56|22.32|22.58|20.35|24.82|26.70|22.60|23.13|
|Jolteon V|swshp-SWSH183|11.61|11.18|15.46|14.67|15.62|13.12|18.51|17.08|15.80|15.25|
|Origin Forme Dialga V|swsh10-177|8.79|9.42|13.15|13.94|15.01|12.40|15.94|17.41|14.26|15.52|
|Vaporeon V|swshp-SWSH181|9.90|10.08|13.76|13.51|13.42|12.83|15.50|14.60|14.08|14.76|

## Pokemon V

Largest active difference for **Rayquaza V** (swsh7-110) at **top**, MAE **19.54**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/11.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Dragonite V|pgo-49|8.01|12.88|12.37|12.32|15.86|17.18|14.02|14.08|14.65|14.40|
|Lugia V|swsh12-138|11.04|15.78|15.63|15.41|17.78|19.24|16.01|16.58|17.30|16.75|
|Rayquaza V|swsh7-110|10.48|14.56|14.69|14.74|19.54|17.70|16.95|17.32|16.07|15.43|

## VMax

Largest active difference for **Gyarados VMAX** (swsh7-29) at **BL**, MAE **17.51**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/12.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Ditto VMAX|swsh45-51|7.93|9.00|13.44|13.68|12.22|13.17|15.00|16.01|15.52|15.54|
|Gyarados VMAX|swsh7-29|11.81|12.43|16.05|16.73|14.34|14.98|16.64|17.30|17.51|17.45|
|Kingler VMAX|swsh9-29|12.20|12.72|16.34|16.01|14.01|15.22|16.28|16.78|17.31|17.02|

## Trainer Gallery Holofoil

Largest active difference for **Pikachu** (swsh11tg-TG05) at **TR**, MAE **18.30**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/13.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Charizard|swsh11tg-TG03|10.91|12.64|14.13|14.23|13.36|15.37|13.69|13.86|16.05|16.30|
|Milotic|swsh12tg-TG02|10.75|12.30|13.98|13.78|12.87|16.14|12.80|12.88|15.80|15.83|
|Pikachu|swsh11tg-TG05|10.04|12.30|13.72|14.73|16.31|13.24|15.60|18.30|13.37|13.99|

## Holofoil Rare

Largest active difference for **Moltres** (pgo-12) at **top**, MAE **16.88**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/14.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Articuno|pgo-24|9.81|15.06|14.83|15.10|16.65|16.59|15.35|15.34|16.69|16.61|
|Boss's Orders|swsh9-132|7.54|10.88|11.16|10.71|12.92|10.12|12.46|11.56|10.18|10.03|
|Gengar|swsh1-85|6.70|11.80|11.58|11.84|13.56|13.16|12.54|12.25|12.57|12.16|
|Moltres|pgo-12|7.74|15.25|15.01|14.63|16.88|15.67|15.92|15.35|15.87|15.70|
|Tyranitar|pgo-43|12.39|14.53|15.72|14.95|16.18|16.57|16.15|15.51|16.37|16.04|
|Zapdos|pgo-29|8.78|13.04|13.59|12.96|15.02|14.13|14.16|13.71|13.82|13.69|

## VStar

Largest active difference for **Mewtwo VSTAR** (pgo-31) at **BR**, MAE **16.14**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/15.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Charizard VSTAR|swsh9-18|10.47|10.47|13.12|12.53|12.74|13.09|14.68|13.88|14.69|14.62|
|Lucario VSTAR|swshp-SWSH214|11.08|11.08|13.20|13.10|12.75|13.33|14.69|14.36|14.91|14.93|
|Mewtwo VSTAR|pgo-31|10.79|10.79|13.87|13.39|13.29|13.68|16.09|15.13|15.78|16.14|

## Galaxy/Cosmos Holofoil

Largest active difference for **Morpeko** (swshp-SWSH012) at **TL**, MAE **15.08**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/16.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Eevee|swshp-SWSH127|7.40|9.90|14.29|14.21|14.19|12.55|14.88|15.05|14.25|14.48|
|Morpeko|swshp-SWSH012|6.52|8.92|14.41|13.80|13.63|12.31|15.08|14.29|14.27|14.44|
|Professor's Research|swsh45-60|7.66|9.13|11.89|12.19|10.37|10.73|11.45|11.21|11.93|12.09|

## Common & Uncommon

Largest active difference for **Squirtle** (sm10-33) at **center**, MAE **17.69**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/17.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Bulbasaur|sm35-1|5.76|17.21|11.09|11.13|8.33|8.62|11.15|10.79|10.96|10.91|
|Charmander|sm115-7|5.04|17.18|11.30|11.26|8.47|9.05|11.30|11.33|11.29|11.20|
|Squirtle|sm10-33|8.01|17.69|12.82|13.09|10.24|11.21|12.49|12.29|13.00|13.07|

## Pokemon V (Full Art)

Largest active difference for **Unown V** (swsh12-176) at **TR**, MAE **13.74**.

![CSS, WebGPU and absolute RGB difference multiplied by three](examples/18.webp)

|Card|ID|idle|center|left|right|top|bottom|TL|TR|BL|BR|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|Mew V|swsh8-250|8.33|8.32|10.88|11.10|10.95|9.95|12.71|12.66|11.39|12.11|
|Scizor V|swsh3-183|7.69|7.81|11.12|10.91|11.40|9.95|13.03|13.50|11.10|11.43|
|Unown V|swsh12-176|7.73|7.80|10.88|10.83|12.04|8.97|13.66|13.74|10.58|10.95|
