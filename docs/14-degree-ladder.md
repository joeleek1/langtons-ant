# The 14° five-colour ladder

One ant starts facing up at `(0, 0)` on a blank square grid. The ant builds a patterned band that advances **four squares right and one down every 123 steps**, at about **14.0° below horizontal**.

[Start on a blank grid with the five rules loaded](https://joeleek1.github.io/langtons-ant/?preset=14-degree-ladder-start), or [open the finished band at step 12,000](https://joeleek1.github.io/langtons-ant/?preset=14-degree-ladder).

## Colour rules

| Colour in cycle order | Movement |
| --- | --- |
| White | Turn left |
| Blue | Turn left |
| Teal | Turn around |
| Purple | Turn around |
| Gold | Turn right |

After reading the colour and turning, the ant changes its square to the next colour, then moves. Gold cycles back to white.

![A long five-colour band angles down to the right at step 12,000](images/14-degree-ladder.png)

## The repeating band

The finished band has a repeating 19-square motif spread over four columns. Each motif contains four blue, seven teal, seven purple and one gold square. At step 12,000 we checked every column from x = 40 through x = 160. The colours in each column match the column four squares farther right and one square down, including the gaps.

![A close-up of the blue, teal, purple and gold motif repeating along the band](images/14-degree-ladder-detail.png)

The 123-step cycle first appears at step **6,005**. We checked that the ant's position and heading repeat with the same shift through step 20,000. Each period adds a net 19 coloured squares.

| Step | Ant position | Heading | Coloured squares |
| ---: | --- | --- | ---: |
| 6,005 | `(-9, 12)` | Right | 400 |
| 12,000 | `(186, 62)` | Down | 1,325 |
| 12,123 | `(190, 63)` | Down | 1,344 |

Use **Jump to step** to compare the last two rows. Coordinates increase to the right and down.
