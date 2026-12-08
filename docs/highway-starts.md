# Starting positions that grow early highways

To grow a ladder from the first move, try the [engineered 11-square seed](fastest-highway.md).

These two setups grow diagonal ladder trails from a blank grid. In both runs, the first ant starts at `(0, 0)` and both ants face up. Use the classic rules, left on white and right on blue. Positive `x` is right and positive `y` is down.

Open [Langton’s Ant](https://joeleek1.github.io/langtons-ant/), choose **Demo** to load the classic rules, then choose **Blank**. Turn on **Heatmap** and hover or tap to find the second ant’s square. Use **Add ants** to place it, then turn off **Heatmap** and press **Play**.

## One highway, with the second ant at `(1, −7)`

Place the second ant one square right and seven up from the first. The first ant began the repeating southeast pattern at step **375**. The result screenshot shows its trail at step **1,800**.

![Blank grid with two north-facing ants at (0, 0) and (1, −7)](images/one-highway-start.png)

![A single southeast ladder extending from the centre at step 1,800](images/one-highway-result.png)

## Two highways, with the second ant at `(−6, −2)`

Place the second ant six squares left and two up. The first ant began a southeast highway at step **544**. The second began a southwest highway at step **782**. The result screenshot shows both trails at step **2,400**.

![Blank grid with two north-facing ants at (0, 0) and (−6, −2)](images/two-highways-start.png)

![Two diagonal ladders extending in opposite directions at step 2,400](images/two-highways-result.png)

We checked that each ant on a highway repeated its positions and headings every 104 steps with a two-square shift on both axes, through step **2,600**. A single ant from the same empty grid had no complete repeat of that kind by then. These results use the app’s placement order, with the ant at `(0, 0)` moving first each step.

For a ladder that gets taken apart, see the [Ladder reversal experiment](highway-reversal.md).
