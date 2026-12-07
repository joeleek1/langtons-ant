const defaultTurns = Object.freeze([-1, 1]);
const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];

class LangtonsAnt {
  ants = [{ x: 0, y: 0, heading: 0 }];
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

  *colouredCells() {
    for (const [key, colour] of this.#cells) {
      const [x, y] = key.split(',').map(Number);
      yield { x, y, colour };
    }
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

  #editFrame() {
    this.discardFuture();
    if (!this.#edits.has(this.steps)) this.#edits.set(this.steps, { cells: new Map(), ants: [] });
    return this.#edits.get(this.steps);
  }

  addAnt(x, y) {
    const start = { x, y, heading: 0 };
    this.#editFrame().ants.push(start);
    this.ants.push({ ...start });
  }

  paint(x, y, colour) {
    const previous = this.colourAt(x, y);
    if (previous === colour) return;

    const { cells } = this.#editFrame();
    const key = `${x},${y}`;
    const original = cells.get(key)?.before ?? previous;
    if (original === colour) cells.delete(key);
    else cells.set(key, { before: original, after: colour });
    this.#setColour(key, colour);
  }

  #applyEdits(side) {
    const edits = this.#edits.get(this.steps);
    if (!edits) return;
    for (const [key, change] of edits.cells) this.#setColour(key, change[side]);
    if (side === 'after') {
      for (const ant of edits.ants) this.ants.push({ ...ant });
    } else {
      this.ants.length -= edits.ants.length;
    }
  }

  #planMove(ant, turns) {
    const colour = this.colourAt(ant.x, ant.y);
    return {
      beforeColour: colour,
      afterColour: (colour + 1) % turns.length,
      beforeHeading: ant.heading,
      afterHeading: (ant.heading + turns[colour] + directions.length) % directions.length,
    };
  }

  step(turns) {
    const moves = this.#moves[this.steps] ?? [];
    for (const [index, ant] of this.ants.entries()) {
      const move = moves[index] ??= this.#planMove(ant, turns);
      this.#setColour(`${ant.x},${ant.y}`, move.afterColour);
      ant.heading = move.afterHeading;
      const [dx, dy] = directions[ant.heading];
      ant.x += dx;
      ant.y += dy;
    }
    this.#moves[this.steps] = moves;
    this.steps++;
    this.#applyEdits('after');
  }

  back() {
    if (this.steps === 0) return;

    this.#applyEdits('before');
    const moves = this.#moves[--this.steps];
    // A later ant may have changed the same square, so undo in reverse order.
    for (let index = moves.length - 1; index >= 0; index--) {
      const ant = this.ants[index];
      const move = moves[index];
      const [dx, dy] = directions[move.afterHeading];
      ant.x -= dx;
      ant.y -= dy;
      ant.heading = move.beforeHeading;
      this.#setColour(`${ant.x},${ant.y}`, move.beforeColour);
    }
  }

  *#patternPoints() {
    yield* this.ants;
    yield* this.colouredCells();
  }

  bounds() {
    return boundsOf(this.#patternPoints());
  }
}

function boundsOf(points) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const { x, y } of points) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  return { minX, maxX, minY, maxY };
}
