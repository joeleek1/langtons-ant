# Three across, two up

Place a second ant three squares right and two up on a blank square grid. Both ants start facing up and follow the classic rules of left on white and right on blue. The original ant at `(0, 0)` moves first each step. The added ant starts at `(3, -2)`.

[**Play 3 right, 2 up**](https://joeleek1.github.io/langtons-ant/?preset=three-right-two-up). Press **Play** to run it or use **Jump to step** to reach one of the checkpoints below. A full loop takes about five seconds at 1,000 steps per second.

## The two halves of the loop

By step **1,178**, the grid holds 164 blue squares. The two ants eventually erase every blue square. At step **2,362**, they are at `(3, -1)` and `(0, 1)`, both facing down. That is the starting setup rotated half a turn around `(1.5, -0.5)`.

![The three-right, two-up pattern at step 1,178, with 164 blue squares](images/three-across-1178.png)

At step **3,540**, the same pattern appears rotated by 180°. By step **4,724**, the board is white again and both ants are back at their original squares, facing up. The next step therefore starts the same loop again.

![The rotated pattern at step 3,540, again with 164 blue squares](images/three-across-3540.png)

We compared every cell colour and both ants’ positions and headings across the two halves. The first exact return was at step **4,724**. Over one full loop the ants visit **500 distinct squares**.

## Three left, two up

The other horizontal placement loops too. Put the second ant at `(-3, -2)`, again facing up. The grid is white with the ants facing down at step **478**. The whole state first returns at step **956**. [Play 3 left, 2 up](https://joeleek1.github.io/langtons-ant/?preset=three-left-two-up).
