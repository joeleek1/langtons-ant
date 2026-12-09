# Langton’s Ant Simulator

[**Play Langton’s Ant in your browser**](https://joeleek1.github.io/langtons-ant/)

Explore **cellular automata** and **emergent patterns** in an interactive recreational maths lab. Set up one ant or several, change their rules, and step through a simulation to see how simple local moves create diagonal highways.

Open the link and select **Play** to run the demo. Choose **Blank** to start from an empty grid, **Highway** to see the repeating trail, or **4 colours** to try a different rule set.

Choose **Chessboard**, **Stripes**, **Dots** or **Frames** to start with a 16 × 16 blue-and-white pattern. These grids use your current colour rules, so you can compare how the same ant behaves on different starting squares.

[**Try the triangular grid**](https://joeleek1.github.io/langtons-ant/?grid=triangle), or choose **Triangles** under **Starting pattern**. Each triangle shares three edges. An ant can turn 60° left or right, or reverse through the edge it entered. The app keeps each grid’s run as you switch shapes.

## How it works

An ant reads the colour of its square and follows that colour’s movement rule. It changes the square to the next colour in the list, then moves one square. In the classic demo, it turns left on white, turns right on blue, and cycles between those two colours.

## Controls

- **Playback** runs at up to 1,000 steps per second. Use **Back** and **Forward** to step through the simulation. The left and right arrow keys also work.
- **Jump to step** moves directly to a numbered step and pauses there. Enter a number such as `195,812` and select **Jump**. Forward jumps record visits and stay rewindable. For very large targets, split the jump into smaller ranges to limit new history per jump.
- **Zoom out** shows more of the grid. Drag the grid to move the view while playback continues. The view stays where you leave it. **Centre on the ants** brings them back into view and resumes following.
- Under **Colour rules**, add up to six colours and choose a movement for each one. Try turning left, turning right, going straight or turning around.
- **Paint cells** lets you choose a colour and draw on the grid. Turn on **Add ants** to place ants. With both tools off, click or tap an ant to remove it. Its paint stays on the grid. The remaining ants move in placement order.
- **Heatmap** sits below the grid. Each time an ant applies its rule on a square, that square gains one visit. **All visits** uses the busiest square’s count as its upper value, so the scale grows as counts rise.
- **Recent visits** shows the last 19 visits by default. Choose any window from 1 to 10,000 moves across all ants. Older visits fade as the ants move. **Back** and **Forward** update either heatmap.
- **Inspect a square** by hovering or tapping while a heatmap is on. You’ll see its coordinates and exact count in the selected mode. In **Recent visits**, the count is the number of visits in the window and shading also reflects their age. With a keyboard, tab to the grid and use the arrow keys.
- **Save PNG** downloads the full pattern, including parts outside the current view. Turn on **Heatmap** first to save the selected visit map.

## Experiment

### Two-ant loops

Start with two upward-facing ants on a blank square grid. Use the classic rules of left on white and right on blue, with the ant at `(0, 0)` moving first. Choose a preset and press **Play**.

| Preset | Second ant | Exact repeat |
| --- | --- | ---: |
| [28-step loop](https://joeleek1.github.io/langtons-ant/?preset=two-ant-loop) | `(1, 0)`, one right | 28 steps |
| [40-step loop](https://joeleek1.github.io/langtons-ant/?preset=two-ant-offset-loop) | `(2, -1)`, one up and two right | 40 steps |
| [4 right, 3 up](https://joeleek1.github.io/langtons-ant/?preset=four-right-three-up) | `(4, -3)`, four right and three up | 632 steps |

At the halfway point of each loop, the board is white and both ants face down. At the end, the board, positions and headings match the start exactly, so the same moves repeat. The step and heatmap counters keep counting. The 28-step run was the shortest exact return in a sweep of 625 placements from −12 to 12 on both axes, checked up to 30,000 steps each.

Start the second ant one square farther right than it is up. The first 18 placements along that line loop, as does the 20th. The 19th sends the ants off in opposite directions on separate highways. [See all 20 starting positions and their results](docs/two-ant-diagonal-offsets.md).

### Featured experiment · Three across, two up

Place the second ant three squares right and two up. The grid returns to white halfway through and the whole state repeats after **4,724 steps**. [Play the preset](https://joeleek1.github.io/langtons-ant/?preset=three-right-two-up) or [see the feature with screenshots and checkpoints](docs/three-across-two-up.md).

### Painted tracks

Two ants can follow the same drawn route in opposite directions. Try the [four-step Painted diagonal](https://joeleek1.github.io/langtons-ant/?preset=painted-square) or the [24-step Painted diamond](https://joeleek1.github.io/langtons-ant/?preset=painted-diamond). The [painting guide](docs/painted-loops.md) shows both layouts and explains how the ants restore the paint after each lap.

### Three-ant loops and long resets

Try the [12-step three-ant loop](https://joeleek1.github.io/langtons-ant/?preset=three-ant-loop) or the [391,624-step pair](https://joeleek1.github.io/langtons-ant/?preset=66-left-33-up). The [experiment write-up](docs/three-ant-and-long-loops.md) gives their starting positions and explains which conditions guarantee a repeat.

### Four interacting ants

Every pair of ants interacts through shared paint during both the [28-step loop](https://joeleek1.github.io/langtons-ant/?preset=four-ant-28-step-loop) and the [606,068-step loop](https://joeleek1.github.io/langtons-ant/?preset=four-ant-long-loop). The [four-ant write-up](docs/four-ant-loops.md) includes starting positions, screenshots, checkpoints and a breakdown of the interactions.

### Highways

Open [**Six-ant start**](https://joeleek1.github.io/langtons-ant/?preset=six-ant-start) and press **Play**. The preset starts on a blank grid with six ants already placed. The first ladder cycle begins at step 68.

Open the [shared ladder at step 2,600](https://joeleek1.github.io/langtons-ant/?preset=six-ant-shared-ladder) to see two ants build at the tip while a third adds to the trail behind them. The [shared ladder write-up](https://joeleek1.github.io/langtons-ant/docs/six-ant-highways.html) gives the interaction counts, screenshots and more checkpoints.

Explore a [shallower three-ant ladder](https://joeleek1.github.io/langtons-ant/?preset=three-ant-shallow-ladder), a [ladder with two followers](https://joeleek1.github.io/langtons-ant/?preset=four-ant-ladder-followers), or a [pair that carries a 16-square pattern horizontally](https://joeleek1.github.io/langtons-ant/?preset=six-ant-horizontal-ladder).

The four-ant stacked ladder starts on a blank grid. Two ants extend the tip and two slower followers build successive layers. Each finished 20-row repeat grows from 96 to 168 to 268 blue squares. [Play the stacked ladder](https://joeleek1.github.io/langtons-ant/?preset=stacked-ladder) · [See the layers and why they keep their spacing](https://joeleek1.github.io/langtons-ant/docs/six-ant-highways.html#stacked-ladder).

A fifth ant can join the stacked ladder from a blank start and build a fourth pattern, but its faster repeat catches the builder ahead. [See how its starting position was calculated](https://joeleek1.github.io/langtons-ant/docs/six-ant-highways.html#fifth-ant-entry).

The five-colour ladder builds a band of repeating motifs at 14° from horizontal. [Start on a blank grid](https://joeleek1.github.io/langtons-ant/?preset=14-degree-ladder-start), [open the ladder at step 12,000](https://joeleek1.github.io/langtons-ant/?preset=14-degree-ladder), or [read the five-colour experiment](docs/14-degree-ladder.md).

The [steep five-ant ladder](https://joeleek1.github.io/langtons-ant/?preset=five-ant-ladder) and the [shallow five-ant ladder](https://joeleek1.github.io/langtons-ant/?preset=five-ant-shallow-ladder) both have two ants extending the tip and three adding paint behind them. All five start on a blank grid and use the classic white-left and blue-right rules. The [ladder shapes and angles write-up](https://joeleek1.github.io/langtons-ant/docs/ladder-shapes.html) compares the directions.

One five-ant trial builds three distinct layers behind the leading pair. Ant 5 falls back relative to ant 4, which catches ant 3 and breaks the chain at step 22,674. [See the layers, starting positions and replay](https://joeleek1.github.io/langtons-ant/docs/six-ant-highways.html#successive-layer-trial).

Open [**Ladder starter**](https://joeleek1.github.io/langtons-ant/?preset=ladder-starter) and press **Play** to grow a ladder from the first move. The [fastest highway experiment](docs/fastest-highway.md) shows the 11-square seed and how we checked that it repeats.

Open the [**Ladder reversal** preset](https://joeleek1.github.io/langtons-ant/?preset=ladder-reversal) and press **Play**. Both ants start in position at step 11,000. The [experiment write-up](docs/highway-reversal.md) explains the chase and gives checkpoints for the reversal.

[Highway starting positions](docs/highway-starts.md) shows two blank-grid setups that grow early ladders, with screenshots of the placements and the resulting trails.

## Run locally

Download the repository using **Code → Download ZIP** or clone it with Git. Keep the files together and open `index.html` in a modern web browser. The app runs directly from the file.
