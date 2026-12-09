# Three-ant loops and long resets

These experiments start on a blank square grid with every ant facing up. Coordinates increase to the right and down. The first ant starts at `(0, 0)` and the ants move in placement order. One step moves every ant once. An **exact reset** restores the board, every ant's position and heading, and their placement order. The step and heatmap counters keep counting.

## Three ants in 12 steps

Add ant B two squares up at `(0, -2)), then add ant C one left and one up at `(-1, -1)`. Set **white to left**, **blue to turn around**, and **teal to left**, with the colours cycling white → blue → teal → white. [Play the three-ant preset](https://joeleek1.github.io/langtons-ant/?preset=three-ant-loop).

All three ants are affected by the shared trail. C shares `(-1, 0)` with A and `(-1, -1)` with B. The ants visit ten distinct squares, with nine coloured at step 4. Step 12 is the first exact reset.

![Three ants at step 4, with nine coloured squares](images/three-ant-loop-4.png)

For the classic white-left, blue-right rules, we checked 14,641 ordered starts with B and C in the 11 × 11 area centred on A, allowing overlapping placements. This sweep found zero exact resets within 40,000 steps per start.

## Two long loops with the classic rules

Both use white → left and blue → right. At the first return to white, both ants face down in the starting arrangement rotated 180°. The next half of the run replays the first half with the same rotation.

| Second ant | First return to white | First exact reset |
| --- | ---: | ---: |
| [66 left, 33 up](https://joeleek1.github.io/langtons-ant/?preset=66-left-33-up) | 195,812 | **391,624** |
| [34 left, 41 up](https://joeleek1.github.io/langtons-ant/?preset=34-left-41-up) | 181,440 | **362,880** |

For **66 left, 33 up**, the ants visit 15,322 distinct squares. The board first reaches its peak of 4,684 blue squares at step 97,903. Enter `195,812` or `391,624` in **Jump to step** and select **Jump** to see the halfway point or the exact reset. This was the longest period measured in the sweep, tied by the offset 72 left and 31 up.

![The 66-left, 33-up loop at step 97,903, with 4,684 blue squares](images/long-ant-loop-97903.png)

We swept 6,480 opposite-checkerboard offsets within 80 squares of A along each axis, using one of each pair of opposite offsets. Each run stopped at its first exact reset, the search boundary, or step 350,000. Six runs still in bounds at that cutoff were extended to search for resets through step 3,000,000.

## Four ants in 17,764,064,640 steps

Leave the first pair at `(0, 0)` and `(-66, -33)`. Translate the other pair 2,400 squares right, to `(2400, 0)` and `(2366, -41)`. Both pairs use the classic rules. [Play the combined start](https://joeleek1.github.io/langtons-ant/?preset=four-ant-combined-loop).

The left pair stays between x = −521 and x = 455. The right pair stays between x = 1,211 and x = 3,555. Their trails are disjoint, so the overall board first resets when both pairs finish a cycle on the same step. The least common multiple of 391,624 and 362,880 is **17,764,064,640**.

## What tells us a start will repeat?

**Checkerboard test.** Under the classic rules, every move changes both the square's checkerboard colour and the ant's heading axis, horizontal or vertical. If all the ants start facing up on the same checkerboard colour, then every visit to any given square arrives along the same axis. In a proposed loop, take the rightmost visited square in the topmost visited row. Its only neighbours in the loop can be south and west, so an ant must use both of those edges on each visit. Alternating the turn on that square requires the two opposite traversals of the corner, which arrive on different axes. This rules out an exact loop for same-colour starts. Starts that use both colours can loop or build highways. [A highway example](two-ant-diagonal-offsets.md#what-happens-at-19-right-and-18-up).

**Half-turn test.** If after `k` steps the full board and the labelled ants' positions and headings match the starting state rotated 180°, the starting state returns at step `2k`. Rotation preserves both turn rules and the placement order.

**Confinement test.** A run resets exactly if all the ants stay in some finite region forever. There are finitely many board colourings and ant states in that region. When one state repeats, the individual moves can be reversed in reverse placement order, so the initial state lies on the same cycle.

With starting paint, periods can be arbitrarily long. Draw a staircase diamond by repeating each pair of moves `east, north`, `east, south`, `west, south` and `west, north` in turn, taking `n` pairs on each side for any `n ≥ 2`. This gives a simple track of `8n` squares, with a 90° turn at each square. Start two ants to traverse it in opposite directions and paint each square for the first ant to reach it. The second ant needs the opposite turn, and together they flip each square twice. One lap gives an exact reset after `8n` steps. [How the painted diamond works](painted-loops.md).
