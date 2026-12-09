const defaultTurns = Object.freeze([-1, 1]);
const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const triangleDirections = [[0, -1], [1, 0], [1, 0], [0, 1], [-1, 0], [-1, 0]];

function trianglePointsUp(x, y) {
  return (x + y) % 2 === 0;
}

class LangtonsAnt {
  ants = [{ x: 0, y: 0, heading: 0 }];
  steps = 0;
  #cells = new Map();
  #visits = new Map();
  #peakVisits = 0;
  #history = [];
  #edits = new Map();
  #directions;

  constructor(shape = 'square') {
    this.#directions = shape === 'triangle' ? triangleDirections : directions;
  }

  get colouredCount() {
    return this.#cells.size;
  }

  get visitedCount() {
    return this.#visits.size;
  }

  get peakVisits() {
    return this.#peakVisits;
  }

  get recordedSteps() {
    return this.#history.length;
  }

  colourAt(x, y) {
    return this.#cells.get(`${x},${y}`) ?? 0;
  }

  visitsAt(x, y) {
    return this.#visits.get(`${x},${y}`) ?? 0;
  }

  cellEntries(heatmap = false) {
    return gridEntries(heatmap ? this.#visits : this.#cells);
  }

  recentVisits(limit) {
    const cells = new Map();
    let age = 0;
    for (let step = this.steps - 1; step >= 0 && age < limit; step--) {
      const { moves } = this.#history[step];
      for (let index = moves.length - 1; index >= 0 && age < limit; index--) {
        const { key } = moves[index];
        const weight = (limit - age) / limit;
        const cell = cells.get(key);
        if (cell) {
          cell.count++;
          cell.weight += weight;
        } else {
          cells.set(key, { count: 1, weight });
        }
        age++;
      }
    }
    return cells;
  }

  #setColour(key, colour) {
    if (colour === 0) this.#cells.delete(key);
    else this.#cells.set(key, colour);
  }

  discardFuture() {
    if (this.#history.length === this.steps) return;
    this.#history.length = this.steps;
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
    const heading = this.#directions === triangleDirections && !trianglePointsUp(x, y) ? 3 : 0;
    const start = { x, y, heading };
    this.#editFrame().ants.push({ index: this.ants.length, ant: start, added: true });
    this.ants.push({ ...start });
  }

  removeAnt(ant) {
    const index = this.ants.indexOf(ant);
    if (index === -1) return false;
    this.#editFrame().ants.push({ index, ant: { ...ant }, added: false });
    this.ants.splice(index, 1);
    return true;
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
    const forward = side === 'after';
    for (const { index, ant, added } of forward ? edits.ants : edits.ants.slice().reverse()) {
      if (added === forward) this.ants.splice(index, 0, { ...ant });
      else this.ants.splice(index, 1);
    }
  }

  #planMove(ant, turns) {
    const key = `${ant.x},${ant.y}`;
    const colour = this.#cells.get(key) ?? 0;
    const headings = this.#directions.length;
    const turn = turns[colour] === 2 ? headings / 2 : turns[colour];
    return {
      key,
      beforeColour: colour,
      afterColour: (colour + 1) % turns.length,
      beforeHeading: ant.heading,
      afterHeading: (ant.heading + turn + headings) % headings,
    };
  }

  step(turns) {
    const moves = this.#history[this.steps]?.moves ?? [];
    const previousPeak = this.#peakVisits;
    for (const [index, ant] of this.ants.entries()) {
      const move = moves[index] ??= this.#planMove(ant, turns);
      const { key } = move;
      const visits = (this.#visits.get(key) ?? 0) + 1;
      this.#visits.set(key, visits);
      this.#peakVisits = Math.max(this.#peakVisits, visits);
      this.#setColour(key, move.afterColour);
      ant.heading = move.afterHeading;
      const [dx, dy] = this.#directions[ant.heading];
      ant.x += dx;
      ant.y += dy;
    }
    this.#history[this.steps] = { moves, previousPeak };
    this.steps++;
    this.#applyEdits('after');
  }

  back() {
    if (this.steps === 0) return;

    this.#applyEdits('before');
    const { moves, previousPeak } = this.#history[--this.steps];
    // A later ant may have changed the same square, so undo in reverse order.
    for (let index = moves.length - 1; index >= 0; index--) {
      const ant = this.ants[index];
      const move = moves[index];
      const [dx, dy] = this.#directions[move.afterHeading];
      ant.x -= dx;
      ant.y -= dy;
      ant.heading = move.beforeHeading;
      const { key } = move;
      const visits = this.#visits.get(key) - 1;
      if (visits === 0) this.#visits.delete(key);
      else this.#visits.set(key, visits);
      this.#setColour(key, move.beforeColour);
    }
    this.#peakVisits = previousPeak;
  }

  *#patternPoints(entries) {
    yield* this.ants;
    yield* entries;
  }

  bounds(entries = this.cellEntries()) {
    return boundsOf(this.#patternPoints(entries));
  }
}

function* gridEntries(cells) {
  for (const [key, value] of cells) {
    const [x, y] = key.split(',').map(Number);
    yield { x, y, value };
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
  if (minX === Infinity) return { minX: 0, maxX: 0, minY: 0, maxY: 0 };
  return { minX, maxX, minY, maxY };
}
