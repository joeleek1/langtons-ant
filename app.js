const byId = (id) => document.getElementById(id);
const board = byId('board');
const context = board.getContext('2d');
const playButton = byId('play');
const backButton = byId('back');
const playLabel = byId('play-label');
const playIcon = byId('play-icon');
const playStatus = byId('play-status');
const speedControl = byId('speed');
const speedLabel = byId('speed-label');
const ruleList = byId('rule-list');
const ruleTemplate = byId('rule-template');
const addColour = byId('add-colour');
const paintButton = byId('paint');
const paintTools = byId('paint-tools');
const paintColour = byId('paint-colour');
const zoomOut = byId('zoom-out');
const zoomIn = byId('zoom-in');
const presetButtons = document.querySelectorAll('[data-preset]');
const help = byId('help');
const legend = byId('legend');
const steps = byId('steps');
const colouredCount = byId('coloured-count');
const countLabel = byId('count-label');
const announcement = byId('announcement');

const palette = getComputedStyle(document.documentElement);
const colours = {
  ant: palette.getPropertyValue('--ant').trim(),
  ink: palette.getPropertyValue('--ink').trim(),
};
const cellColours = [
  { name: 'White', fill: '#fdfefa' },
  { name: 'Blue', fill: palette.getPropertyValue('--blue').trim() },
  { name: 'Teal', fill: '#138d79' },
  { name: 'Purple', fill: '#a848bd' },
  { name: 'Gold', fill: '#e5b73c' },
  { name: 'Pink', fill: '#e56596' },
];
const colourDefaults = [...defaultTurns, 1, 1, 0, 2];
const presets = {
  blank: { steps: 0, turns: defaultTurns },
  demo: { steps: 640, turns: defaultTurns },
  highway: { steps: 11_000, turns: defaultTurns },
  'four-colours': { steps: 12_000, turns: [-1, -1, 1, 1] },
};
const zoomLevels = [4, 6, 8, 10, 13, 16, 19, 23, 28, 34, 42];
const defaultZoom = zoomLevels.indexOf(23);
const formatNumber = new Intl.NumberFormat('en-GB').format;
const view = { x: 0, y: 0, zoom: defaultZoom };

let ant;
let preset = 'demo';
let turns = [...defaultTurns];
let presetBounds;
let width = 0;
let height = 0;
let running = false;
let painting = false;
let paintCursor = { x: 0, y: 0 };
let gesture;
let frameId;
let previousFrame;
let stepCredit = 0;

function geometry() {
  const cell = zoomLevels[view.zoom];
  return {
    cell,
    originX: Math.round(width / 2 - (view.x + 0.5) * cell),
    originY: Math.round(height / 2 - (view.y + 0.5) * cell),
  };
}

function drawAnt(x, y, cell) {
  context.save();
  context.translate(x + cell / 2, y + cell / 2);
  context.rotate(ant.heading * Math.PI / 2);
  context.scale(cell / 24, cell / 24);

  context.fillStyle = colours.ant;
  context.strokeStyle = 'white';
  context.lineWidth = 1.25;
  context.beginPath();
  context.moveTo(0, -13);
  context.lineTo(4, -8.3);
  context.arc(0, 0, 9.2, -1.12, Math.PI * 1.36);
  context.closePath();
  context.fill();
  context.stroke();

  if (cell >= 13) {
    context.fillStyle = colours.ink;
    context.strokeStyle = colours.ink;
    context.lineWidth = 0.95;
    context.lineCap = 'round';
    context.beginPath();
    for (const side of [-1, 1]) {
      context.moveTo(side, -4.4);
      context.lineTo(side * 2.7, -6.4);
      for (const leg of [-2, 0, 2.2]) {
        context.moveTo(side, leg);
        context.lineTo(side * 3.5, leg - 0.35);
        context.lineTo(side * 5, leg + 1.1);
      }
    }
    context.stroke();
    for (const [centre, radius, length] of [[-3.4, 1.8, 1.6], [-0.4, 1.55, 1.45], [2.7, 2.4, 2.7]]) {
      context.beginPath();
      context.ellipse(0, centre, radius, length, 0, 0, Math.PI * 2);
      context.fill();
    }
  }

  context.restore();
}

function drawBoard() {
  if (!width || !height) return;

  const { cell, originX, originY } = geometry();
  const firstX = Math.floor(-originX / cell);
  const lastX = Math.ceil((width - originX) / cell);
  const firstY = Math.floor(-originY / cell);
  const lastY = Math.ceil((height - originY) / cell);

  context.fillStyle = cellColours[0].fill;
  context.fillRect(0, 0, width, height);
  for (let y = firstY; y < lastY; y++) {
    for (let x = firstX; x < lastX; x++) {
      const colour = ant.colourAt(x, y);
      if (colour === 0) continue;
      context.fillStyle = cellColours[colour].fill;
      context.fillRect(originX + x * cell, originY + y * cell, cell, cell);
    }
  }

  context.beginPath();
  context.lineWidth = 1;
  context.strokeStyle = cell < 8 ? '#70847e19' : '#70847e2c';
  for (let x = firstX; x <= lastX; x++) {
    const line = originX + x * cell + 0.5;
    context.moveTo(line, 0);
    context.lineTo(line, height);
  }
  for (let y = firstY; y <= lastY; y++) {
    const line = originY + y * cell + 0.5;
    context.moveTo(0, line);
    context.lineTo(width, line);
  }
  context.stroke();

  drawAnt(originX + ant.x * cell, originY + ant.y * cell, cell);

  if (painting && document.activeElement === board) {
    context.save();
    context.strokeStyle = colours.ant;
    context.lineWidth = 2;
    context.setLineDash([3, 2]);
    context.strokeRect(originX + paintCursor.x * cell + 1, originY + paintCursor.y * cell + 1, cell - 2, cell - 2);
    context.restore();
  }
}

function updateCounts() {
  steps.textContent = formatNumber(ant.steps);
  colouredCount.textContent = formatNumber(ant.colouredCount);
  countLabel.textContent = turns.length === 2 ? 'blue cells' : 'coloured cells';
  backButton.disabled = ant.steps === 0;
}

function announcePosition() {
  announcement.textContent = `Step ${steps.textContent}. ${colouredCount.textContent} ${countLabel.textContent}. Facing ${['north', 'east', 'south', 'west'][ant.heading]}.`;
}

function updateZoomButtons() {
  zoomOut.disabled = view.zoom === 0;
  zoomIn.disabled = view.zoom === zoomLevels.length - 1;
}

function fitPreset() {
  const { minX, maxX, minY, maxY } = presetBounds;
  const fit = Math.min(width / (maxX - minX + 5), height / (maxY - minY + 5));
  view.x = (minX + maxX) / 2;
  view.y = (minY + maxY) / 2;
  view.zoom = Math.max(0, zoomLevels.findLastIndex((cell, index) => index <= defaultZoom && cell <= fit));
  updateZoomButtons();
}

function resizeBoard() {
  const rect = board.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  width = rect.width;
  height = rect.height;
  board.width = Math.max(1, Math.round(width * ratio));
  board.height = Math.max(1, Math.round(height * ratio));
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  if (presetBounds) fitPreset();
  else if (running) keepInView(ant);
  drawBoard();
}

function keepInView(point) {
  const cell = zoomLevels[view.zoom];
  const xLimit = Math.max(1, Math.floor(width / (2 * cell)) - 3);
  const yLimit = Math.max(1, Math.floor(height / (2 * cell)) - 3);
  view.x = Math.max(point.x - xLimit, Math.min(view.x, point.x + xLimit));
  view.y = Math.max(point.y - yLimit, Math.min(view.y, point.y + yLimit));
}

function updatePlayback() {
  playLabel.textContent = running ? 'Pause' : 'Play';
  playIcon.setAttribute('href', running ? '#icon-pause' : '#icon-play');
  playStatus.textContent = running ? 'Running' : 'Paused';
  playStatus.classList.toggle('running', running);
}

function setRunning(next) {
  if (running === next) return;
  running = next;
  updatePlayback();
  if (running) {
    presetBounds = null;
    setPainting(false);
    previousFrame = undefined;
    stepCredit = 0;
    frameId = requestAnimationFrame(animate);
  } else {
    cancelAnimationFrame(frameId);
  }
}

function animate(timestamp) {
  if (previousFrame !== undefined) {
    const elapsed = Math.min(timestamp - previousFrame, 100);
    stepCredit += elapsed * Number(speedControl.value) / 1000;
    const count = Math.floor(stepCredit);
    stepCredit -= count;
    if (count > 0) advance(count);
  }
  previousFrame = timestamp;
  frameId = requestAnimationFrame(animate);
}

function advance(count) {
  for (let i = 0; i < count; i++) ant.step(turns);
  refreshPosition();
}

function refreshPosition() {
  presetBounds = null;
  keepInView(ant);
  drawBoard();
  updateCounts();
}

function takeStep() {
  setRunning(false);
  advance(1);
  announcePosition();
}

function rewindStep() {
  setRunning(false);
  if (ant.steps === 0) return;
  ant.back();
  refreshPosition();
  announcePosition();
}

function loadPreset(name, { usePresetTurns = false, announce = true } = {}) {
  setRunning(false);
  preset = name;
  const starting = presets[name];
  if (usePresetTurns && name !== 'blank') turns = [...starting.turns];
  ant = new LangtonsAnt();
  for (let i = 0; i < starting.steps; i++) ant.step(starting.turns);
  paintCursor = { x: ant.x, y: ant.y };
  presetBounds = ant.bounds();
  fitPreset();
  for (const button of presetButtons) button.setAttribute('aria-pressed', String(button.dataset.preset === name));
  renderPalette();
  drawBoard();
  updateCounts();
  if (announce) announcePosition();
}

function updateSpeed() {
  const speed = Number(speedControl.value);
  const proportion = (speed - Number(speedControl.min)) / (Number(speedControl.max) - Number(speedControl.min));
  speedControl.style.setProperty('--filled', `${proportion * 100}%`);
  speedControl.setAttribute('aria-valuetext', `${speed} ${speed === 1 ? 'step' : 'steps'} per second`);
  speedLabel.value = `${speed} ${speed === 1 ? 'step' : 'steps'}/s`;
}

function renderPalette() {
  const activeColours = cellColours.slice(0, turns.length);
  const selectedPaint = paintColour.value;
  paintColour.replaceChildren(new Option('Next colour', 'cycle'));
  ruleList.replaceChildren();
  legend.replaceChildren();

  for (const [index, colour] of activeColours.entries()) {
    const row = ruleTemplate.content.cloneNode(true);
    const select = row.querySelector('select');
    select.id = `${colour.name.toLowerCase()}-rule`;
    select.value = turns[index];
    row.querySelector('label').htmlFor = select.id;
    row.querySelector('.rule-name').textContent = `${colour.name} square`;
    row.querySelector('.rule-swatch').style.setProperty('--cell-colour', colour.fill);
    select.addEventListener('change', () => {
      const next = Number(select.value);
      if (next === turns[index]) return;
      turns[index] = next;
      ant.discardFuture();
    });
    ruleList.append(row);

    const entry = document.createElement('span');
    const swatch = document.createElement('i');
    swatch.className = 'swatch';
    swatch.setAttribute('aria-hidden', 'true');
    swatch.style.setProperty('--cell-colour', colour.fill);
    entry.append(swatch, colour.name);
    legend.append(entry);

    paintColour.add(new Option(index === 0 ? 'White (erase)' : colour.name, index));
  }

  const antEntry = document.createElement('span');
  const antDot = document.createElement('i');
  antDot.className = 'ant-dot';
  antDot.setAttribute('aria-hidden', 'true');
  antEntry.append(antDot, 'Ant');
  legend.append(antEntry);

  if ([...paintColour.options].some((option) => option.value === selectedPaint)) paintColour.value = selectedPaint;
  addColour.disabled = turns.length === cellColours.length;
}

function setPainting(next) {
  if (painting === next) return;
  painting = next;
  if (painting) {
    setRunning(false);
    paintCursor = { x: Math.round(view.x), y: Math.round(view.y) };
  }
  paintButton.setAttribute('aria-pressed', String(painting));
  board.classList.toggle('is-painting', painting);
  board.setAttribute('role', painting ? 'application' : 'img');
  board.setAttribute('aria-label', painting
    ? 'Paint grid. Use arrow keys to move and Enter or Space to paint.'
    : 'Simulation grid showing the ant and its trail');
  board.title = painting ? 'Click or drag to paint cells' : 'Drag to pan the grid';
  board.tabIndex = painting ? 0 : -1;
  paintTools.hidden = !painting;
  drawBoard();
}

function changeZoom(offset) {
  view.zoom += offset;
  presetBounds = null;
  updateZoomButtons();
  drawBoard();
}

function cellAt(event) {
  const rect = board.getBoundingClientRect();
  const { cell, originX, originY } = geometry();
  return {
    x: Math.floor((event.clientX - rect.left - originX) / cell),
    y: Math.floor((event.clientY - rect.top - originY) / cell),
  };
}

function brushColour(x, y) {
  return paintColour.value === 'cycle' ? (ant.colourAt(x, y) + 1) % turns.length : Number(paintColour.value);
}

function paintLine(from, to, colour) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distance = Math.max(Math.abs(dx), Math.abs(dy));
  for (let i = 1; i <= distance; i++) {
    ant.paint(from.x + Math.round(dx * i / distance), from.y + Math.round(dy * i / distance), colour);
  }
}

board.addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || gesture) return;
  board.setPointerCapture(event.pointerId);
  if (painting) {
    const point = cellAt(event);
    const colour = brushColour(point.x, point.y);
    gesture = { pointer: event.pointerId, type: 'paint', colour, last: point };
    ant.paint(point.x, point.y, colour);
    paintCursor = point;
    presetBounds = null;
    board.focus({ preventScroll: true });
    drawBoard();
    updateCounts();
  } else {
    gesture = { pointer: event.pointerId, type: 'pan', startX: event.clientX, startY: event.clientY, x: view.x, y: view.y, moved: false };
  }
});

board.addEventListener('pointermove', (event) => {
  if (gesture?.pointer !== event.pointerId) return;
  if (gesture.type === 'paint') {
    const point = cellAt(event);
    if (point.x === gesture.last.x && point.y === gesture.last.y) return;
    paintLine(gesture.last, point, gesture.colour);
    gesture.last = point;
    paintCursor = point;
    updateCounts();
  } else {
    const dx = event.clientX - gesture.startX;
    const dy = event.clientY - gesture.startY;
    if (!gesture.moved && Math.hypot(dx, dy) < 4) return;
    gesture.moved = true;
    setRunning(false);
    presetBounds = null;
    board.classList.add('is-panning');
    view.x = gesture.x - dx / zoomLevels[view.zoom];
    view.y = gesture.y - dy / zoomLevels[view.zoom];
  }
  drawBoard();
});

function finishGesture(event) {
  if (gesture?.pointer !== event.pointerId) return;
  gesture = null;
  board.classList.remove('is-panning');
}

board.addEventListener('pointerup', finishGesture);
board.addEventListener('pointercancel', finishGesture);
board.addEventListener('lostpointercapture', finishGesture);

board.addEventListener('focus', drawBoard);
board.addEventListener('blur', drawBoard);
board.addEventListener('keydown', (event) => {
  if (!painting) return;
  const heading = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(event.key);
  if (heading !== -1) {
    const [dx, dy] = directions[heading];
    paintCursor.x += dx;
    paintCursor.y += dy;
    presetBounds = null;
    keepInView(paintCursor);
  } else if (event.key === ' ' || event.key === 'Enter') {
    const { x, y } = paintCursor;
    const colour = brushColour(x, y);
    ant.paint(x, y, colour);
    presetBounds = null;
    updateCounts();
    announcement.textContent = `Painted ${cellColours[colour].name.toLowerCase()}. ${colouredCount.textContent} ${countLabel.textContent}.`;
  } else {
    return;
  }
  event.preventDefault();
  drawBoard();
});

playButton.addEventListener('click', () => setRunning(!running));
backButton.addEventListener('click', rewindStep);
byId('step').addEventListener('click', takeStep);
byId('reset').addEventListener('click', () => loadPreset(preset));
speedControl.addEventListener('input', updateSpeed);
byId('restore-rules').addEventListener('click', () => {
  const startingTurns = presets[preset].turns;
  const defaults = turns.map((turn, index) => startingTurns[index] ?? colourDefaults[index]);
  if (turns.some((turn, index) => turn !== defaults[index])) ant.discardFuture();
  turns = defaults;
  renderPalette();
  announcement.textContent = 'Default movement rules restored.';
});
addColour.addEventListener('click', () => {
  const index = turns.length;
  turns.push(colourDefaults[index]);
  ant.discardFuture();
  renderPalette();
  updateCounts();
  if (addColour.disabled) ruleList.lastElementChild.querySelector('select').focus();
  announcement.textContent = `${cellColours[index].name} added to the colour cycle.`;
});

for (const button of presetButtons) button.addEventListener('click', () => loadPreset(button.dataset.preset, { usePresetTurns: true }));
paintButton.addEventListener('click', () => setPainting(!painting));
zoomOut.addEventListener('click', () => changeZoom(-1));
zoomIn.addEventListener('click', () => changeZoom(1));
byId('centre').addEventListener('click', () => {
  presetBounds = null;
  view.x = ant.x;
  view.y = ant.y;
  drawBoard();
});

byId('show-help').addEventListener('click', () => {
  setRunning(false);
  help.showModal();
});

document.addEventListener('keydown', (event) => {
  if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || help.open) return;
  if (event.target.closest('input, select, textarea, [contenteditable]')) return;

  if (event.code === 'Space' && !event.target.closest('button, a')) {
    event.preventDefault();
    if (!event.repeat) setRunning(!running);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    takeStep();
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault();
    rewindStep();
  } else if (event.key.toLowerCase() === 'r' && !event.repeat) {
    loadPreset(preset);
  }
});

loadPreset(preset, { announce: false });
updateSpeed();
resizeBoard();
new ResizeObserver(resizeBoard).observe(board);
