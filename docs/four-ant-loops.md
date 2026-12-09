# Four interacting ants that fully reset

Both experiments start on a blank square grid with all four ants facing up. White means turn left and blue means turn right. Each ant flips the square it leaves. Ants act in order A, B, C, D, and one step moves them all once. Coordinates increase to the right and down.

| Ant | 28-step start | 606,068-step start |
| --- | --- | --- |
| A | `(0, 0)` | `(0, 0)` |
| B | `(0, 2)` | `(53, -15)` |
| C | `(-1, -2)` | `(-4, -45)` |
| D | `(-1, 0)` | `(49, -60)` |

## 28 steps

The ants visit 20 distinct squares. At step **7** there are 12 blue squares. The grid first returns to white at step **14**. The ants are then in the starting arrangement rotated 180°, with their headings turned down. At step **28**, every square and each ant's position and heading match the start. [Play the 28-step preset](https://joeleek1.github.io/langtons-ant/?preset=four-ant-28-step-loop).

![Four ants and 12 blue squares at step 7](images/four-ant-loop-7.png)

## 606,068 steps

This was the longest fully interacting four-ant reset we found in a finite search of blank-grid starts. The ants visit 151,180 distinct squares in one cycle. Open the preset and use **Jump to step** under **Playback** to inspect the checkpoints. Jump to **303,034** before jumping to **606,068** so each jump fits within the app's history limit. [Play the 606,068-step preset](https://joeleek1.github.io/langtons-ant/?preset=four-ant-long-loop).

| Step | What to look for |
| ---: | --- |
| 10,352 | A turns on paint left by B. C turns on paint left by D. |
| 151,517 | The grid reaches its peak of 35,236 blue squares. |
| 151,518 | B turns on C's paint at `(2788, 2699)`. D turns on A's paint at `(2784, 2654)`. |
| 303,034 | The grid is white. All four ants face down in the starting arrangement rotated 180°. |
| 606,068 | The grid and all four ants first return to their exact starting state. |

![Four ants and the full trail at step 151,517](images/four-ant-loop-151517.png)

![Close-up of the four ants at the two trail crossings at step 151,518](images/four-ant-loop-151518-detail.png)

## How we checked that all four interact

We tracked who painted each blue square. An interaction counts when an ant turns right on a blue square left by a different ant. The table counts turns in either direction for each pair over one complete cycle.

| Pair | 28-step loop | 606,068-step loop |
| --- | ---: | ---: |
| A and B | 2 | 2,694 |
| A and C | 10 | 28,768 |
| A and D | 16 | 46,074 |
| B and C | 12 | 46,226 |
| B and D | 10 | 28,768 |
| C and D | 2 | 2,694 |
| **Total** | **52** | **155,224** |

For the long loop, we also ran the same start four times, omitting a different ant each time. In each run, the other three ants' paths changed. Each ant therefore affects the motion of the whole group.
