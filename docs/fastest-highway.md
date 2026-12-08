# A ladder from the first move

An engineered pattern of **11 blue squares** starts a highway at step **0**, the earliest possible start. Open [**Ladder starter**](https://joeleek1.github.io/langtons-ant/?preset=ladder-starter) and press **Play**. There is one ant at `(0, 0)`, facing up, with the classic rules of left on white and right on blue.

![An ant facing up at step zero with the eleven blue starting squares](images/ladder-starter-grid.png)

## Recreate the seed

Choose **Demo** to load the classic rules, then **Blank** and **Paint cells** to draw the pattern below. `#` is blue, `.` is white, and `^` is the ant at the origin on a white square. Positive `x` is right and positive `y` is down.

```text
x   -2 -1  0  1  2  3
y
-3   .  .  .  .  #  .
-2   .  .  .  #  #  .
-1   .  .  #  .  #  .
 0   .  .  ^  .  #  #
 1   #  .  .  .  .  #
 2   .  .  .  #  #  .
```

## How we checked it

We took snapshots at each of the 104 phases of a running highway. For each phase we kept the blue squares the ant would encounter on its future path, then moved the ant to the origin and rotated the pattern so it faced up. Eleven blue squares was the smallest seed in that set. [Gajardo, Lutfalla and Rao describe a related highway seed in *Ants on the highway*, Example 1](https://ci2ma.udec.cl/pdf/pre-publicaciones2/2024/pp24-22.pdf#page=8).

After 104 moves, the ant is at `(-2, -2)`, facing up again. The starting pattern has shifted with it. The 12 extra blue squares form the trail and lie outside the path of every later cycle. The ant therefore reads the same sequence of colours, one translated cycle after another. We checked that the shift and the gain of 12 blue squares per cycle held for 100 cycles in the app’s engine.

![The northwest ladder after six repeats at step 624](images/ladder-starter-624.png)

## Other starts we tested

We measured the first step of the repeating 104-move trajectory and required at least ten matching periods for the placement search. A step gives each ant one move, in placement order. All ants started facing up, with the first at `(0, 0)`.

| Starting grid | Ants | Added ants in order | Ladder starts |
| --- | ---: | --- | ---: |
| Engineered seed | 1 | | 0 |
| Blank | 6 | `(0, 0)`, `(1, 1)`, `(-1, 1)`, `(1, 1)`, `(1, -1)` | 68 |
| Blank | 4 | `(0, 2)`, `(0, 2)`, `(2, 0)` | 70 |
| Blank | 3 | `(2, -2)`, `(0, -2)` | 103 |
| Dots | 2 | `(0, 3)` | 179 |
| Blank | 2 | `(1, -7)` | 375 |
| Chessboard | 1 | | 1,039 |
| Blank | 1 | | 9,977 |

The two-ant sweep covered 3,721 second-ant placements on each of Blank, Chessboard, Stripes, Dots and Frames, with coordinates from −30 to 30 on both axes. For larger groups we searched compact arrangements near the origin. The placement results are the best in those searches. For more examples, see [Starting positions that grow early highways](highway-starts.md).

To replay the fastest blank-grid run from the table, open [**Six-ant start**](https://joeleek1.github.io/langtons-ant/?preset=six-ant-start) and press **Play**.
