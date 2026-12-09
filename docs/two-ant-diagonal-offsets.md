# Two-ant loops one square off the diagonal

Moving the second ant from three right and two up to four right and three up gave another loop. To see how far the pattern extends, we tested 20 starting positions where the second ant starts one square farther right than it is up. The first 18 repeat, as does the 20th. At 19 right and 18 up, the ants build separate highways in opposite directions.

## Setup

Start with a blank square grid and two ants facing up. Keep ant A at `(0, 0)` and put ant B at `(n, 1 − n)`, which is `n` squares right and `n − 1` squares up. Coordinates increase to the right and down. On each step, A moves before B. Both turn left on white and right on blue, flip the square they leave, then move one square.

Open a preset to try the setup in the browser. [3 right, 2 up](https://joeleek1.github.io/langtons-ant/?preset=three-right-two-up) · [4 right, 3 up](https://joeleek1.github.io/langtons-ant/?preset=four-right-three-up)

## Results

For each loop, the first exact return is the first step at which the grid is white and both ants are back at their original positions facing up. Each loop first returns to white halfway through.

| Right | Up | First return to white | First exact repeat |
| ---: | ---: | ---: | ---: |
| 1 | 0 | 14 | 28 |
| 2 | 1 | 20 | 40 |
| 3 | 2 | 2,362 | 4,724 |
| 4 | 3 | 316 | 632 |
| 5 | 4 | 434 | 868 |
| 6 | 5 | 336 | 672 |
| 7 | 6 | 1,538 | 3,076 |
| 8 | 7 | 4,420 | 8,840 |
| 9 | 8 | 786 | 1,572 |
| 10 | 9 | 9,460 | 18,920 |
| 11 | 10 | 1,598 | 3,196 |
| 12 | 11 | 5,736 | 11,472 |
| 13 | 12 | 7,298 | 14,596 |
| 14 | 13 | 4,504 | 9,008 |
| 15 | 14 | 30,286 | 60,572 |
| 16 | 15 | 5,588 | 11,176 |
| 17 | 16 | 7,950 | 15,900 |
| 18 | 17 | 5,276 | 10,552 |
| 19 | 18 | Never | Two diverging highways |
| 20 | 19 | 7,064 | 14,128 |

## Why the second half is rotated

At each loop's first return to white, A is at `(n, 2 − n)` and B is at `(0, 1)), both facing down. This is the starting state rotated 180° around `(n / 2, (2 − n) / 2)`. The movement rules still apply after a half-turn. Rotating each state in the first half therefore gives the corresponding state in the second half. The grid, positions and headings all reset at the end. The step and heatmap counters keep counting.

The 3-right, 2-up case has screenshots of the same pattern in the two orientations. [Three across, two up](three-across-two-up.md)

## What happens at 19 right and 18 up

The grid stays coloured through step 20,000. By then, A is at `(−324, 316)` and B is at `(251, −264)`, both facing up. Over the next 104 steps, A moves two squares left and two down, while B moves two squares right and two up. Both finish facing up again at the ends of their respective highways.

To check that the highways keep going, we recorded every square each ant acts on over those 104 steps. A's squares lie on the `x < y` side of the diagonal and B's on the `x > y` side. Each shift carries the ant farther into its own half of the grid, so the two trails stay separate.

For each ant, the squares it will act on in the next two 104-step blocks start with the same colours as in the first block, shifted by one or two displacements. Those colours come from the board at step 20,000 and the flips during earlier blocks. From the fourth block onward the ant acts beyond the blue squares present at step 20,000, and its next set of squares overlaps only the previous two blocks. The same pattern of flips therefore carries forward indefinitely. A stays off the diagonal from then on and never reaches its original square at `(0, 0)`.
