const defaultTurns = Object.freeze([-1, 1]);
const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];

class LangtonsAnt {
  x = 0;
  y = 0;
  heading = 0;
  steps = 0;
  #cells = new Map();
  #moves = [];
  #edits = new Map();

  get colouredCount() {
    return this.#cells.size;
  }

  colourAt(x, y) {
    return this.#cells.get(`${x},${y}`) ?? 0;
  }

  #setColour(key, colour) {
    if (colour === 0) this.#cells.delete(key);
    else this.#cells.set(key, colour);
  }

  discardFuture() {
    if (this.#moves.length === this.steps) return;
    this.#moves.length = this.steps;
    for (const step of this.#edits.keys()) {
      if (step > this.steps) this.#edits.delete(step);
    }
  }

  paint(x, y, colour) {
    const previous = this.colourAt(x, y);
    if (previous === colour) return;

    this.discardFuture();
    if (!this.#edits.has(this.steps)) this.#edits.set(this.steps, new Map());
    const edits = this.#edits.get(this.steps);
    const key = `${x},${y}`;
    const original = edits.get(key)?.before ?? previous;
    if (original === colour) edits.delete(key);
    else edits.set(key, { before: original, after: colour });
    this.#setColour(key, colour);
  }

  #applyEdits(side) {
    const edits = this.#edits.get(this.steps);
    if (!edits) return;
    for (const [key, change] of edits) this.#setColour(key, change[side]);
  }

  step(turns) {
    let move = this.#moves[this.steps];
    if (!move) {
      const colour = this.colourAt(this.x, this.y);
      move = {
        beforeColour: colour,
        afterColour: (colour + 1) % turns.length,
        beforeHeading: this.heading,
        afterHeading: (this.heading + turns[colour] + directions.length) % directions.length,
      };
      this.#moves.push(move);
    }

    this.#setColour(`${this.x},${this.y}`, move.afterColour);
    this.heading = move.afterHeading;
    const [dx, dy] = directions[this.heading];
    this.x += dx;
    this.y += dy;
    this.steps++;
    this.#applyEdits('after');
  }

  back() {
    if (this.steps === 0) return;

    this.#applyEdits('before');
    const move = this.#moves[--this.steps];
    const [dx, dy] = directions[move.afterHeading];
    this.x -= dx;
    this.y -= dy;
    this.heading = move.beforeHeading;
    this.#setColour(`${this.x},${this.y}`, move.beforeColour);
  }

  bounds() {
    let minX = this.x;
    let maxX = this.x;
    let minY = this.y;
    let maxY = this.y;

    for (const key of this.#cells.keys()) {
      const [x, y] = key.split(',').map(Number);
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }

    return { minX, maxX, minY, maxY };
  }
}
