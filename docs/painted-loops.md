# Painted tracks for two ants

Two ants follow the same closed track in opposite directions and restore the original paint after each lap. Both examples use the square grid and the classic rules of turning left on white and right on blue. Both ants start facing up. Ant `A` at `(0, 0)` moves first on each step.

## A four-step square

Start with a blank grid. Paint `(0, 0)` and `(1, 1)` blue. Keep the original ant on `(0, 0)` and add the second at `(1, 0)`. [Play the Painted diagonal preset](https://joeleek1.github.io/langtons-ant/?preset=painted-square).

```text
A b
+ #
```

`A` is the first ant on blue, `b` is the second on white, `#` is blue and `+` is white. Each ant visits all four squares. After four steps each ant returns to its starting square and heading, and the two blue squares are back on the original diagonal.

## A 24-step diamond

Here the second ant starts at `(4, -3)`. Positive `x` is right and positive `y` is down. Paint the `#` squares and the `A` square blue. Leave `b`, `+`, and `.` white. The `+` squares are part of the route. [Play the Painted diamond preset](https://joeleek1.github.io/langtons-ant/?preset=painted-diamond).

```text
    x → 0 1 2 3 4 5 6
y −3    . . . + b . .
  −2    . . + # + # .
  −1    . # + . . + #
   0    A + . . . + #
   1    + # . . + # .
   2    . + # # + . .
   3    . . + + . . .
```

Each ant crosses all 24 track squares once per lap. Turn on **All visits** in the heatmap at step 24 to see the whole track. Each track square has exactly two visits.

## The same positions on a blank grid

Start two upward-facing ants at `(0, 0)` and `(4, -3)` with every square white. The first exact return is at step **632**, after the ants visit 116 distinct squares. At step **316** the board is white again and the ants are at `(4, -2)` and `(0, 1)`, both facing down. The second half repeats the first half rotated by 180° around `(2, -1)`. [Play 4 right, 3 up](https://joeleek1.github.io/langtons-ant/?preset=four-right-three-up).

## Why the painted tracks repeat

Both routes turn 90° at every square. For each square, choose the starting colour for the turn needed by the ant that gets there first. It flips the colour on leaving. The other ant traverses the corner in reverse order, so it needs the opposite turn. The flipped colour gives it that turn. When both ants leave a square during the same step, the app updates `A` first.

After a lap, each track square has flipped twice. Both ants have also returned to their starting positions and headings, so the same moves follow again. The proof applies to these drawn circuits with the order and rules above.
