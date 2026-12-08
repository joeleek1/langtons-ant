# When a second ant dismantles a highway

In Langton’s Ant, the diagonal trail that looks like a ladder is called a **highway**. In our two-ant run, a second ant entered the trail, caught up to its builder and later travelled back along it while clearing the blue squares. The one-ant run kept extending the highway over the same interval.

## Reproduce the run

Open [**Ladder reversal**](https://joeleek1.github.io/langtons-ant/?preset=ladder-reversal) and press **Play**. The two ants are already in their starting squares. Use **Back** and **Forward** to inspect steps **11,048–11,050** and watch the trail shrink by about **11,580**.

![Ladder reversal preset at step 11,000 with the first ant at the head of the blue trail and the second ant near its entrance](images/ladder-reversal-start.png)

To place the second ant yourself, use the **Highway** preset.

1. Open [Langton’s Ant](https://joeleek1.github.io/langtons-ant/) and choose **Highway**. This loads step **11,000** with the first ant on `(34, 14)`, facing down.
2. Turn on **Heatmap** and hover or tap to find square **`(17, 0)`**. That is 17 squares left and 14 up from the first ant. Select **Add ants** and place one ant there. It starts facing up.
3. Exit **Add ants** and turn off **Heatmap** so you can see each square’s current colour. Use **Forward** to inspect steps **11,048–11,050**, then run to about **11,580** and watch the established ladder shrink.

## What happened

The second ant got to `(37, 12)` by step **11,048**, while the builder was one square to its right. On the next step, the builder moved onto that square. The second ant then turned, changed the square from white to blue and moved off. At **11,050** the builder read the new blue and turned north. In the one-ant run, the square was still white and the builder turned south. Both runs used the same rule for each colour.

By **11,200** the second ant was working back toward the start of the highway. We tracked the 64 squares that were blue at step 11,000 in the rectangle from `(26, 2)` to `(37, 16)`, inclusive. The table counts how many of **those same squares** were blue at each checkpoint.

| Step | Two ants | One ant |
| ---: | ---: | ---: |
| 11,000 | 64 | 64 |
| 11,049 | 44 | 56 |
| 11,200 | 45 | 51 |
| 11,500 | 10 | 50 |
| 11,580 | 1 | 50 |

The ants affect each other through the grid. Each move reads the square’s current colour and flips it, so a square that told the builder to turn one way can tell the following ant to turn the other way. In this run, the colour change at the meeting diverted the builder, and the later return along the highway undid much of the pattern. Other starting positions can produce different outcomes. Beuret and Tomassini describe related encounters and reversals with sequential ant updates. Chopard and colleagues also describe ants catching a builder and dismantling its highway in a model that updates ants simultaneously. [Beuret and Tomassini, *Behaviour of Multiple Generalized Langton’s Ants*](https://citeseerx.ist.psu.edu/document?doi=1bd77e59d60852dd135b541fa41b4492713c461b&repid=rep1&type=pdf#page=4) · [Chopard et al., *Cellular Automata and Lattice Boltzmann Techniques*, figure 19](https://cui.unige.ch/~chopard/CA/acsProof.pdf#page=30)
