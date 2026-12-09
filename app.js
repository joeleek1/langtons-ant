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
const jumpForm = byId('jump-form');
const jumpInput = byId('jump-step');
const jumpButton = byId('jump-button');
const ruleList = byId('rule-list');
const ruleTemplate = byId('rule-template');
const addColour = byId('add-colour');
const paintButton = byId('paint');
const paintTools = byId('paint-tools');
const paintColour = byId('paint-colour');
const antButton = byId('add-ants');
const antTools = byId('ant-tools');
const saveButton = byId('save-pattern');
const heatmapButton = byId('heatmap');
const heatmapSettings = byId('heatmap-settings');
const heatmapMode = byId('heatmap-mode');
const recentWindow = byId('recent-window');
const recentVisits = byId('recent-visits');
const heatmapLegend = byId('heatmap-legend');
const heatEmpty = byId('heat-empty');
const heatScale = byId('heat-scale');
const heatRamp = byId('heat-ramp');
const heatRange = byId('heat-range');
const squareHighlight = byId('square-highlight');
const squareInspector = byId('square-inspector');
const squareCount = byId('square-count');
const squareCoordinate = byId('square-coordinate');
const boardNotice = byId('board-notice');
const zoomOut = byId('zoom-out');
const zoomIn = byId('zoom-in');
const gridShape = byId('grid-shape');
const squarePresets = byId('square-presets');
const trianglePresets = byId('triangle-presets');
const presetButtons = document.querySelectorAll('[data-preset]');
const help = byId('help');
const legend = byId('legend');
const antCount = byId('ant-count');
const antLabel = byId('ant-label');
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
const heatColours = ['#ffe5bf', '#ffc991', '#ffa376', '#f4796e', '#da526e', '#a93669', '#64235c'];
const heatGradient = `linear-gradient(to right, ${heatColours.join(', ')})`;
const recentColour = heatColours.at(-1);
const recentGradient = `linear-gradient(to right, ${recentColour}0d, ${recentColour})`;
const minRecentVisits = Number(recentVisits.min);
const maxRecentVisits = Number(recentVisits.max);
const colourDefaults = [...defaultTurns, 1, 1, 0, 2];
const seedSize = 16;
const seedCentre = seedSize / 2;
const ladderStarterCells = [
  '2,-3',
  '1,-2', '2,-2',
  '0,-1', '2,-1',
  '2,0', '3,0',
  '-2,1', '3,1',
  '1,2', '2,2',
];

function seedFromCoordinates(coordinates) {
  const blue = new Set(coordinates);
  return (column, row) => blue.has(`${column - seedCentre},${row - seedCentre}`);
}

const classicHighway = { steps: 11_000, turns: defaultTurns };
const sixAntStart = { turns: defaultTurns, addedAnts: [[0, 0], [1, 1], [-1, 1], [1, 1], [1, -1]] };
const shallowLadderStart = { turns: defaultTurns, addedAnts: [[-3, -3], [-3, 2]] };
const twoFollowerLadderStart = { turns: defaultTurns, addedAnts: [[0, 0], [-1, -1], [3, -3]] };
const fiveColourLadder = { turns: [-1, -1, 2, 2, 1] };
const presets = {
  blank: {},
  demo: { steps: 640, turns: defaultTurns },
  highway: classicHighway,
  'four-colours': { steps: 12_000, turns: [-1, -1, 1, 1] },
  'ladder-reversal': { ...classicHighway, addedAnts: [[17, 0]] },
  'two-ant-loop': { turns: defaultTurns, addedAnts: [[1, 0]] },
  'two-ant-offset-loop': { turns: defaultTurns, addedAnts: [[2, -1]] },
  'three-right-two-up': { turns: defaultTurns, addedAnts: [[3, -2]] },
  'three-left-two-up': { turns: defaultTurns, addedAnts: [[-3, -2]] },
  'four-right-three-up': { turns: defaultTurns, addedAnts: [[4, -3]] },
  'three-ant-loop': { turns: [-1, 2, -1], addedAnts: [[0, -2], [-1, -1]] },
  '66-left-33-up': { turns: defaultTurns, addedAnts: [[-66, -33]] },
  '34-left-41-up': { turns: defaultTurns, addedAnts: [[-34, -41]] },
  'four-ant-28-step-loop': { turns: defaultTurns, addedAnts: [[0, 2], [-1, -2], [-1, 0]] },
  'four-ant-long-loop': { turns: defaultTurns, addedAnts: [[53, -15], [-4, -45], [49, -60]] },
  'four-ant-combined-loop': { turns: defaultTurns, addedAnts: [[-66, -33], [2400, 0], [2366, -41]] },
  'painted-square': {
    turns: defaultTurns,
    addedAnts: [[1, 0]],
    seed: seedFromCoordinates(['0,0', '1,1']),
  },
  'painted-diamond': {
    turns: defaultTurns,
    addedAnts: [[4, -3]],
    seed: seedFromCoordinates(['3,-2', '5,-2', '1,-1', '6,-1', '0,0', '6,0', '1,1', '5,1', '2,2', '3,2']),
  },
  'six-ant-start': sixAntStart,
  'six-ant-shared-ladder': { ...sixAntStart, stepsAfterPlacement: 2_600 },
  'three-ant-shallow-ladder': { ...shallowLadderStart, stepsAfterPlacement: 3_200 },
  'stacked-ladder': { turns: defaultTurns, addedAnts: [[-3, -3], [3, -3], [-6, 51]], stepsAfterPlacement: 36_000 },
  'four-ant-ladder-followers': { ...twoFollowerLadderStart, stepsAfterPlacement: 10_000 },
  'five-ant-ladder': {
    turns: defaultTurns,
    addedAnts: [...twoFollowerLadderStart.addedAnts, [-18, -11]],
    stepsAfterPlacement: 11_600,
  },
  'five-ant-shallow-ladder': {
    turns: defaultTurns,
    addedAnts: [...shallowLadderStart.addedAnts, [166, 78], [197, 95]],
    stepsAfterPlacement: 7_600,
  },
  'top-left-ladder-followers': {
    turns: defaultTurns,
    addedAnts: [...shallowLadderStart.addedAnts, [-126, -173], [-36, -119]],
    stepsAfterPlacement: 23_900,
  },
  'successive-layer-trial': {
    turns: defaultTurns,
    addedAnts: [...shallowLadderStart.addedAnts, [16, 36], [-60, -57]],
    stepsAfterPlacement: 19_500,
  },
  'six-ant-horizontal-ladder': { turns: defaultTurns, addedAnts: [[0, 4], [3, -2], [-2, -1], [2, 0], [2, 3]], stepsAfterPlacement: 10_000 },
  '14-degree-ladder-start': fiveColourLadder,
  '14-degree-ladder': { ...fiveColourLadder, steps: 12_000 },
  'ladder-starter': {
    turns: defaultTurns,
    seed: seedFromCoordinates(ladderStarterCells),
  },
  chessboard: { seed: (column, row) => (column + row) % 2 === 1 },
  stripes: { seed: (_column, row) => Math.floor(row / 2) % 2 === 0 },
  dots: { seed: (column, row) => column % 3 === 1 && row % 3 === 1 },
  frames: {
    seed: (column, row) => {
      const inset = Math.min(column, row, seedSize - 1 - column, seedSize - 1 - row);
      return inset === 0 || inset === 5;
    },
  },
  'triangle-demo': { shape: 'triangle', steps: 1_000, turns: defaultTurns },
  'triangle-blank': { shape: 'triangle' },
};
const zoomLevels = [0.03125, 0.0625, 0.125, 0.25, 0.5, 1, 2, 3, 4, 6, 8, 10, 13, 16, 19, 23, 28, 34, 42];
const defaultZoom = zoomLevels.indexOf(23);
const formatNumber = new Intl.NumberFormat('en-GB').format;
const maxJumpMoves = 2_000_000;
const view = { x: 0, y: 0, zoom: defaultZoom, following: true };
const gridRuns = new Map();

let simulation;
let shape = 'square';
let preset = 'demo';
let turns = [...defaultTurns];
let presetBounds;
let width = 0;
let height = 0;
let running = false;
let showHeatmap = false;
let recentLimit = Number(recentVisits.value);
let recentHeatmap = null;
let hoveredPointer = null;
let inspectedCell = null;
let editMode = null;
let editCursor = { x: 0, y: 0 };
let gesture;
let frameId;
let jumpFrame;
let previousFrame;
let stepCredit = 0;

function gridMetrics(cell) {
  const triangular = shape === 'triangle';
  return { cell, triangular, pitchX: triangular ? cell / 2 : cell, pitchY: triangular ? cell * Math.sqrt(3) / 2 : cell };
}

function geometry() {
  const metrics = gridMetrics(zoomLevels[view.zoom]);
  return {
    ...metrics,
    width,
    height,
    originX: Math.round(width / 2 - view.x * metrics.pitchX - metrics.cell / 2),
    originY: Math.round(height / 2 - (view.y + 0.5) * metrics.pitchY),
  };
}

function drawAnt(context, x, y, cell, angle) {
  context.save();
  context.translate(x + cell / 2, y + cell / 2);
  context.rotate(angle);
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

function antCentre(ant, { cell, triangular, pitchX, pitchY, originX, originY }) {
  const yOffset = triangular ? (trianglePointsUp(ant.x, ant.y) ? 2 / 3 : 1 / 3) : 0.5;
  return { x: originX + ant.x * pitchX + cell / 2, y: originY + (ant.y + yOffset) * pitchY };
}

function drawAnts(context, grid, minimumSize = 1) {
  const { cell, triangular, pitchY, width, height } = grid;
  const markerSize = triangular ? cell * 0.63 : cell;
  const headingAngle = Math.PI / (triangular ? 3 : 2);
  const occupied = new Map();
  for (const ant of simulation.ants) {
    const { x, y } = antCentre(ant, grid);
    if (x + cell / 2 <= 0 || x - cell / 2 >= width || y + pitchY <= 0 || y - pitchY >= height) continue;

    const key = `${ant.x},${ant.y}`;
    const tile = occupied.get(key);
    if (tile) tile.count++;
    else occupied.set(key, { x, y, heading: ant.heading, count: 1 });
  }

  for (const { x, y, heading, count } of occupied.values()) {
    if (markerSize >= Math.max(2, minimumSize)) drawAnt(context, x - markerSize / 2, y - markerSize / 2, markerSize, heading * headingAngle);
    else {
      context.fillStyle = colours.ant;
      context.fillRect(Math.floor(x - minimumSize / 2), Math.floor(y - minimumSize / 2), minimumSize, minimumSize);
    }

    if (count < 2 || cell < 16) continue;
    context.save();
    context.font = `700 ${Math.max(9, cell * 0.4)}px system-ui`;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    const label = formatNumber(count);
    const labelWidth = Math.min(cell, context.measureText(label).width + 5);
    const labelHeight = cell * 0.52;
    const labelX = x + cell / 2 - labelWidth * 0.55;
    const labelY = y - cell * 0.3;
    context.fillStyle = colours.ink;
    context.fillRect(labelX - labelWidth / 2, labelY - labelHeight / 2, labelWidth, labelHeight);
    context.fillStyle = 'white';
    context.fillText(label, labelX, labelY, labelWidth - 3);
    context.restore();
  }
}

function drawGridLines(context, { cell, triangular, pitchX, pitchY, originX, originY, width, height }) {
  if (cell < 4) return;

  context.beginPath();
  context.lineWidth = 1;
  context.strokeStyle = cell < 8 ? '#70847e19' : '#70847e2c';
  const firstY = ((originY % pitchY) + pitchY) % pitchY + 0.5;
  if (triangular) {
    for (const slope of [-pitchX / pitchY, pitchX / pitchY]) {
      const top = originX + pitchX - slope * originY;
      const shift = slope * height;
      const first = Math.floor((Math.min(0, -shift) - top) / cell);
      const last = Math.ceil((width + Math.max(0, -shift) - top) / cell);
      for (let column = first; column <= last; column++) {
        const x = top + column * cell;
        context.moveTo(x, 0);
        context.lineTo(x + shift, height);
      }
    }
  } else {
    const firstX = ((originX % cell) + cell) % cell + 0.5;
    for (let x = firstX; x < width; x += cell) {
      context.moveTo(x, 0);
      context.lineTo(x, height);
    }
  }
  for (let y = firstY; y < height; y += pitchY) {
    context.moveTo(0, y);
    context.lineTo(width, y);
  }
  context.stroke();
}

function traceTriangle(context, left, top, side, tileHeight, up) {
  const tip = up ? top : top + tileHeight;
  const base = up ? top + tileHeight : top;
  context.beginPath();
  context.moveTo(left + side / 2, tip);
  context.lineTo(left + side, base);
  context.lineTo(left, base);
  context.closePath();
}

function fillTile(context, { cell, triangular, pitchX, pitchY, originX, originY }, x, y) {
  const left = originX + x * pitchX;
  const top = originY + y * pitchY;
  if (triangular && cell >= 2) {
    traceTriangle(context, left, top, cell, pitchY, trianglePointsUp(x, y));
    context.fill();
  } else if (cell < 1 || triangular) {
    context.fillRect(Math.floor(left + cell / 2), Math.floor(top + pitchY / 2), 1, 1);
  } else {
    context.fillRect(left, top, cell, cell);
  }
}

function usingRecentVisits() {
  return showHeatmap && heatmapMode.value === 'recent';
}

function cellFill(value, logPeak, recent) {
  if (!showHeatmap) return cellColours[value].fill;
  if (recent) {
    const opacity = Math.round(255 * (1 - Math.exp(-1.65 * value)));
    return `${recentColour}${opacity.toString(16).padStart(2, '0')}`;
  }
  const relativeHeat = logPeak > 0 ? Math.log(value) / logPeak : 0;
  return heatColours[Math.floor(relativeHeat * (heatColours.length - 1))];
}

function viewEntries(recent) {
  return recent ? gridEntries(recent) : simulation.cellEntries(showHeatmap);
}

function updateSquareInspector(grid = geometry()) {
  const point = showHeatmap && (hoveredPointer ? cellAt(hoveredPointer) : inspectedCell);
  const { cell, triangular, pitchX, pitchY, originX, originY, width, height } = grid;
  const x = point ? originX + point.x * pitchX : 0;
  const y = point ? originY + point.y * pitchY : 0;
  const visible = Boolean(point && x < width && y < height && x + cell > 0 && y + pitchY > 0);
  squareInspector.hidden = !visible;
  squareHighlight.hidden = !visible;
  if (!visible) return;

  const count = recentHeatmap ? recentHeatmap.get(`${point.x},${point.y}`)?.count ?? 0 : simulation.visitsAt(point.x, point.y);
  const countText = `${formatNumber(count)} ${recentHeatmap ? 'recent ' : ''}visit${count === 1 ? '' : 's'}`;
  const coordinate = `${triangular ? 'Triangle' : 'Square'} (${point.x}, ${point.y})`;
  if (squareCount.textContent !== countText) squareCount.textContent = countText;
  if (squareCoordinate.textContent !== coordinate) squareCoordinate.textContent = coordinate;

  const left = Math.max(0, x);
  const top = Math.max(0, y);
  squareHighlight.style.left = `${left}px`;
  squareHighlight.style.top = `${top}px`;
  squareHighlight.style.width = `${Math.min(width, x + cell) - left}px`;
  squareHighlight.style.height = `${Math.min(height, y + pitchY) - top}px`;
  squareHighlight.dataset.tile = triangular ? (trianglePointsUp(point.x, point.y) ? 'up' : 'down') : 'square';

  const tooltipWidth = squareInspector.offsetWidth;
  const tooltipHeight = squareInspector.offsetHeight;
  const tooltipX = Math.max(6, Math.min(width - tooltipWidth - 6, x + (cell - tooltipWidth) / 2));
  const above = y - tooltipHeight - 6;
  const tooltipY = above >= 6 ? above : Math.min(height - tooltipHeight - 6, y + pitchY + 6);
  squareInspector.style.left = `${tooltipX}px`;
  squareInspector.style.top = `${tooltipY}px`;
}

function drawBoard() {
  if (!width || !height) return;

  const grid = geometry();
  const { cell, triangular, originX, originY, pitchX, pitchY } = grid;
  const firstX = Math.floor((-originX - cell + pitchX) / pitchX);
  const lastX = Math.ceil((width - originX) / pitchX);
  const firstY = Math.floor(-originY / pitchY);
  const lastY = Math.ceil((height - originY) / pitchY);
  const logPeak = Math.log(simulation.peakVisits);
  recentHeatmap = usingRecentVisits() ? simulation.recentVisits(recentLimit) : null;
  const visibleArea = (lastX - firstX) * (lastY - firstY);
  const markedSquares = recentHeatmap?.size ?? (showHeatmap ? simulation.visitedCount : simulation.colouredCount);
  const paintSquare = (x, y, value) => {
    context.fillStyle = cellFill(value, logPeak, recentHeatmap !== null);
    fillTile(context, grid, x, y);
  };

  context.fillStyle = cellColours[0].fill;
  context.fillRect(0, 0, width, height);
  if (markedSquares < visibleArea) {
    for (const { x, y, value } of viewEntries(recentHeatmap)) {
      if (x < firstX || x >= lastX || y < firstY || y >= lastY) continue;
      paintSquare(x, y, recentHeatmap ? value.weight : value);
    }
  } else {
    for (let y = firstY; y < lastY; y++) {
      for (let x = firstX; x < lastX; x++) {
        const value = recentHeatmap ? recentHeatmap.get(`${x},${y}`)?.weight ?? 0
          : showHeatmap ? simulation.visitsAt(x, y) : simulation.colourAt(x, y);
        if (value !== 0) paintSquare(x, y, value);
      }
    }
  }

  drawGridLines(context, grid);
  drawAnts(context, grid, 3);

  if (editMode && document.activeElement === board) {
    context.save();
    context.strokeStyle = colours.ant;
    context.lineWidth = 2;
    context.setLineDash([3, 2]);
    const left = originX + editCursor.x * pitchX;
    const top = originY + editCursor.y * pitchY;
    if (triangular) {
      traceTriangle(context, left, top, cell, pitchY, trianglePointsUp(editCursor.x, editCursor.y));
      context.stroke();
    } else {
      const inset = Math.min(1, cell / 4);
      context.strokeRect(left + inset, top + inset, cell - 2 * inset, cell - 2 * inset);
    }
    context.restore();
  }
  updateSquareInspector(grid);
}

function savePattern() {
  const recent = recentHeatmap;
  const { minX, maxX, minY, maxY } = simulation.bounds(viewEntries(recent));
  const unit = gridMetrics(1);
  const columns = (maxX - minX + 2) * unit.pitchX + unit.cell;
  const rows = (maxY - minY + 3) * unit.pitchY;
  const maxImageSide = 4096;
  const maxScale = maxImageSide / Math.max(columns, rows);
  const cell = maxScale < 1 ? maxScale : Math.min(24, Math.floor(maxScale));
  const image = document.createElement('canvas');
  image.width = Math.min(maxImageSide, Math.ceil(columns * cell));
  image.height = Math.min(maxImageSide, Math.ceil(rows * cell));
  const metrics = gridMetrics(cell);
  const grid = { ...metrics, originX: (1 - minX) * metrics.pitchX, originY: (1 - minY) * metrics.pitchY, width: image.width, height: image.height };
  const imageContext = image.getContext('2d');
  const filename = `langtons-ant-${grid.triangular ? 'triangles-' : ''}${recent ? 'recent-heatmap-' : showHeatmap ? 'heatmap-' : ''}step-${simulation.steps}.png`;
  const logPeak = Math.log(simulation.peakVisits);

  boardNotice.hidden = true;
  if (!imageContext) {
    showExportError();
    return;
  }

  saveButton.disabled = true;
  imageContext.fillStyle = cellColours[0].fill;
  imageContext.fillRect(0, 0, image.width, image.height);
  for (const { x, y, value } of viewEntries(recent)) {
    imageContext.fillStyle = cellFill(recent ? value.weight : value, logPeak, recent !== null);
    fillTile(imageContext, grid, x, y);
  }
  drawGridLines(imageContext, grid);
  drawAnts(imageContext, grid);

  image.toBlob((png) => {
    saveButton.disabled = false;
    if (!png) {
      showExportError();
      return;
    }

    const download = document.createElement('a');
    const url = URL.createObjectURL(png);
    download.href = url;
    download.download = filename;
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30_000);
    announcement.textContent = 'Pattern PNG ready to download.';
  }, 'image/png');
}

function showExportError() {
  boardNotice.hidden = false;
  boardNotice.textContent = 'The pattern image could not be saved. Try Save PNG again.';
}

function updateCounts() {
  antCount.textContent = formatNumber(simulation.ants.length);
  antLabel.textContent = simulation.ants.length === 1 ? 'ant' : 'ants';
  steps.textContent = formatNumber(simulation.steps);
  colouredCount.textContent = formatNumber(simulation.colouredCount);
  countLabel.textContent = `${turns.length === 2 ? 'blue' : 'coloured'} ${shape === 'triangle' ? 'triangles' : 'cells'}`;
  backButton.disabled = simulation.steps === 0;
  if (showHeatmap) updateHeatmapLegend();
}

function announcePosition() {
  const headings = shape === 'triangle' ? ['north', 'northeast', 'southeast', 'south', 'southwest', 'northwest'] : ['north', 'east', 'south', 'west'];
  const heading = headings[simulation.ants[0]?.heading];
  const antStatus = simulation.ants.length === 1 ? `The ant faces ${heading}.` : `${antCount.textContent} ants.`;
  const peak = simulation.peakVisits;
  const heatStatus = usingRecentVisits() ? `Showing up to ${formatNumber(recentLimit)} recent visits.`
    : peak === 0 ? 'No visits yet.' : `The busiest square has ${formatNumber(peak)} ${peak === 1 ? 'visit' : 'visits'}.`;
  announcement.textContent = `Step ${steps.textContent}. ${colouredCount.textContent} ${countLabel.textContent}. ${antStatus}${showHeatmap ? ` ${heatStatus}` : ''}`;
}

function updateZoomButtons() {
  zoomOut.disabled = view.zoom === 0;
  zoomIn.disabled = view.zoom === zoomLevels.length - 1;
}

function fitGrid({ minX, maxX, minY, maxY }, maxZoom = defaultZoom) {
  const unit = gridMetrics(1);
  const fit = Math.min(width / ((maxX - minX + 4) * unit.pitchX + unit.cell), height / ((maxY - minY + 5) * unit.pitchY));
  view.x = (minX + maxX) / 2;
  view.y = (minY + maxY) / 2;
  view.zoom = Math.max(0, zoomLevels.findLastIndex((cell, index) => index <= maxZoom && cell <= fit));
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

  if (presetBounds) fitGrid(presetBounds);
  else if (running) followAnt();
  drawBoard();
}

function keepInView(point) {
  const { pitchX, pitchY } = gridMetrics(zoomLevels[view.zoom]);
  const xLimit = Math.max(1, Math.floor(width / (2 * pitchX)) - 3);
  const yLimit = Math.max(1, Math.floor(height / (2 * pitchY)) - 3);
  view.x = Math.max(point.x - xLimit, Math.min(view.x, point.x + xLimit));
  view.y = Math.max(point.y - yLimit, Math.min(view.y, point.y + yLimit));
}

function followAnt() {
  const ant = simulation.ants[0];
  if (ant && view.following && gesture?.type !== 'pan') keepInView(ant);
}

function updatePlayback() {
  playLabel.textContent = running ? 'Pause' : 'Play';
  playIcon.setAttribute('href', running ? '#icon-pause' : '#icon-play');
  playStatus.textContent = jumpFrame !== undefined ? 'Jumping…' : running ? 'Running' : 'Paused';
  playStatus.classList.toggle('running', running);
}

function setRunning(next) {
  finishJump();
  if (running === next) return;
  running = next;
  updatePlayback();
  if (running) {
    presetBounds = null;
    setEditMode(null);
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
  for (let i = 0; i < count; i++) simulation.step(turns);
  refreshPosition();
}

function refreshPosition({ fit = false } = {}) {
  presetBounds = null;
  if (fit && view.following && gesture?.type !== 'pan') {
    const recent = usingRecentVisits() ? simulation.recentVisits(recentLimit) : null;
    presetBounds = simulation.bounds(viewEntries(recent));
    fitGrid(presetBounds);
  } else {
    followAnt();
  }
  drawBoard();
  updateCounts();
}

function finishJump({ fit = false } = {}) {
  if (jumpFrame === undefined) return;
  cancelAnimationFrame(jumpFrame);
  jumpFrame = undefined;
  jumpInput.readOnly = false;
  jumpButton.textContent = 'Jump';
  updatePlayback();
  refreshPosition({ fit });
}

function jumpToStep(event) {
  event.preventDefault();
  if (jumpFrame !== undefined) {
    finishJump();
    announcePosition();
    return;
  }

  const input = jumpInput.value.trim();
  const target = Number(input.replaceAll(',', ''));
  // Limit new history for a single jump. Previously recorded steps can be replayed freely.
  const maxTarget = Math.min(0xffffffff, simulation.recordedSteps + Math.floor(maxJumpMoves / Math.max(1, simulation.ants.length)));
  if (!/^(\d+|\d{1,3}(,\d{3})+)$/.test(input) || !Number.isSafeInteger(target)) {
    jumpInput.setCustomValidity('Enter a whole step number of 0 or more.');
  } else if (target > maxTarget) {
    jumpInput.setCustomValidity(`Enter ${formatNumber(maxTarget)} or less for this jump.`);
  }
  if (!jumpInput.reportValidity()) return;

  setRunning(false);
  setEditMode(null);
  if (gesture?.type === 'paint') finishGesture({ pointerId: gesture.pointer });
  jumpInput.value = formatNumber(target);
  if (target === simulation.steps) {
    refreshPosition({ fit: true });
    announcePosition();
    return;
  }

  const move = target > simulation.steps ? () => simulation.step(turns) : () => simulation.back();
  function jumpBatch() {
    const deadline = performance.now() + 10;
    do {
      const batch = Math.min(256, Math.abs(target - simulation.steps));
      for (let i = 0; i < batch; i++) move();
    } while (simulation.steps !== target && performance.now() < deadline);

    if (simulation.steps !== target) {
      jumpFrame = requestAnimationFrame(jumpBatch);
      return;
    }
    finishJump({ fit: true });
    announcePosition();
  }

  jumpInput.readOnly = true;
  jumpButton.textContent = 'Cancel';
  jumpFrame = requestAnimationFrame(jumpBatch);
  updatePlayback();
}

function takeStep() {
  setRunning(false);
  advance(1);
  announcePosition();
}

function rewindStep() {
  setRunning(false);
  if (simulation.steps === 0) return;
  simulation.back();
  refreshPosition();
  announcePosition();
}

function* seedSquares(seed) {
  for (let row = 0; row < seedSize; row++) {
    for (let column = 0; column < seedSize; column++) {
      if (seed(column, row)) yield [column, row];
    }
  }
}

function drawPresetPreviews() {
  for (const button of presetButtons) {
    const preview = button.querySelector('.preset-preview');
    if (!preview) continue;
    preview.width = seedSize;
    preview.height = seedSize;
    const previewContext = preview.getContext('2d');
    previewContext.fillStyle = cellColours[0].fill;
    previewContext.fillRect(0, 0, seedSize, seedSize);
    previewContext.fillStyle = cellColours[1].fill;
    for (const [column, row] of seedSquares(presets[button.dataset.preset].seed)) {
      previewContext.fillRect(column, row, 1, 1);
    }
  }
}

function refreshPresetControls() {
  for (const button of presetButtons) button.setAttribute('aria-pressed', String(button.dataset.preset === preset));
  renderPalette();
  drawBoard();
  updateCounts();
}

function loadPreset(name, { usePresetTurns = false, announce = true } = {}) {
  setRunning(false);
  const {
    steps: startingStep = 0, stepsAfterPlacement = 0, turns: presetTurns, seed, addedAnts = [],
  } = presets[name];
  if (usePresetTurns && (seed || addedAnts.length)) {
    setEditMode(null);
    setHeatmap(false);
  }
  preset = name;
  if (usePresetTurns && presetTurns) turns = [...presetTurns];
  simulation = new LangtonsAnt(shape);
  if (seed) {
    for (const [column, row] of seedSquares(seed)) simulation.paint(column - seedCentre, row - seedCentre, 1);
  }
  for (let i = 0; i < startingStep; i++) simulation.step(presetTurns);
  for (const [x, y] of addedAnts) simulation.addAnt(x, y);
  for (let i = 0; i < stepsAfterPlacement; i++) simulation.step(presetTurns);
  inspectedCell = null;
  editCursor = { ...simulation.ants[0] };
  view.following = true;
  presetBounds = simulation.bounds(simulation.cellEntries(showHeatmap));
  fitGrid(presetBounds);
  refreshPresetControls();
  if (announce) announcePosition();
}

function updateGridControls() {
  gridShape.value = shape;
  trianglePresets.hidden = shape !== 'triangle';
  squarePresets.hidden = shape === 'triangle';
  byId('board-title').textContent = shape === 'triangle' ? 'Triangular grid' : 'Simulation grid';
  byId('triangle-rules').hidden = shape !== 'triangle';
  updateBoardLabel();
}

function switchGrid(next) {
  if (next === shape) return;
  setRunning(false);
  setEditMode(null);
  gesture = null;
  board.classList.remove('is-panning');
  gridRuns.set(shape, { simulation, preset, turns, presetBounds, view: { ...view } });
  shape = next;
  hoveredPointer = null;
  inspectedCell = null;
  updateGridControls();

  const saved = gridRuns.get(shape);
  if (!saved) {
    loadPreset(shape === 'triangle' ? 'triangle-demo' : 'demo', { usePresetTurns: true });
    return;
  }
  ({ simulation, preset, turns, presetBounds } = saved);
  Object.assign(view, saved.view);
  if (presetBounds) {
    presetBounds = simulation.bounds(simulation.cellEntries(showHeatmap));
    fitGrid(presetBounds);
  }
  updateZoomButtons();
  refreshPresetControls();
  announcePosition();
}

function updateSpeed() {
  const speed = Number(speedControl.value);
  const formatted = formatNumber(speed);
  const proportion = (speed - Number(speedControl.min)) / (Number(speedControl.max) - Number(speedControl.min));
  speedControl.style.setProperty('--filled', `${proportion * 100}%`);
  speedControl.setAttribute('aria-valuetext', `${formatted} ${speed === 1 ? 'step' : 'steps'} per second`);
  speedLabel.value = `${formatted} ${speed === 1 ? 'step' : 'steps'}/s`;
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
    if (shape === 'triangle') {
      select.querySelector('[value="0"]').remove();
      select.querySelector('[value="-1"]').textContent = 'Turn left 60°';
      select.querySelector('[value="1"]').textContent = 'Turn right 60°';
    }
    select.value = turns[index];
    row.querySelector('label').htmlFor = select.id;
    row.querySelector('.rule-name').textContent = `${colour.name} ${shape === 'triangle' ? 'triangle' : 'square'}`;
    row.querySelector('.rule-swatch').style.setProperty('--cell-colour', colour.fill);
    select.addEventListener('change', () => {
      const next = Number(select.value);
      if (next === turns[index]) return;
      finishJump();
      turns[index] = next;
      simulation.discardFuture();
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

function updateHeatmapLegend() {
  const peak = simulation.peakVisits;
  heatScale.hidden = peak === 0;
  if (peak === 0) return;
  const recent = usingRecentVisits();
  const range = recent ? 'Fading activity' : peak === 1 ? '1 visit' : `1–${formatNumber(peak)} visits`;
  if (heatRange.textContent === range) return;
  heatRamp.style.background = recent ? recentGradient : peak === 1 ? heatColours[0] : heatGradient;
  heatRange.textContent = range;
}

function updateHeatmapSettings() {
  const recent = usingRecentVisits();
  recentWindow.hidden = !recent;
  heatEmpty.textContent = recent ? 'No recent visit' : 'Unvisited';
  updateHeatmapLegend();
  updateBoardLabel();
  drawBoard();
}

function updateRecentLimit(limit) {
  if (limit === recentLimit) return;
  recentLimit = limit;
  drawBoard();
}

function updateBoardLabel() {
  board.setAttribute('role', editMode || showHeatmap ? 'application' : 'img');
  board.tabIndex = editMode || showHeatmap ? 0 : -1;
  if (editMode) {
    const action = editMode === 'paint' ? 'paint' : 'add an ant';
    board.setAttribute('aria-label', `Simulation grid. Use arrow keys to move and Enter or Space to ${action}.`);
  } else {
    const heatLabel = usingRecentVisits() ? 'Fading heatmap of recent ant visits' : 'Heatmap of ant visits';
    const tiles = shape === 'triangle' ? 'triangles' : 'squares';
    board.setAttribute('aria-label', showHeatmap ? `${heatLabel}. Use arrow keys to inspect ${tiles}.` : `Grid of ${tiles} showing the ants and their trails`);
    board.title = showHeatmap ? '' : 'Click an ant to remove it. Drag to pan the grid.';
  }
}

function setHeatmap(next) {
  if (showHeatmap === next) return;
  showHeatmap = next;
  if (!showHeatmap) {
    hoveredPointer = null;
    inspectedCell = null;
  }
  heatmapButton.setAttribute('aria-pressed', String(showHeatmap));
  legend.hidden = showHeatmap;
  heatmapSettings.hidden = !showHeatmap;
  heatmapLegend.hidden = !showHeatmap;
  saveButton.title = showHeatmap ? 'Save the full heatmap as a PNG image' : 'Save the full pattern as a PNG image';
  if (presetBounds) {
    presetBounds = simulation.bounds(simulation.cellEntries(showHeatmap));
    fitGrid(presetBounds);
  }
  updateHeatmapSettings();
}

function setEditMode(next) {
  if (editMode === next) return;
  editMode = next;
  const editing = editMode !== null;
  const painting = editMode === 'paint';
  const placingAnts = editMode === 'place';
  if (editing) {
    setRunning(false);
    editCursor = { x: Math.round(view.x), y: Math.round(view.y) };
  }
  paintButton.setAttribute('aria-pressed', String(painting));
  antButton.setAttribute('aria-pressed', String(placingAnts));
  board.classList.toggle('is-editing', editing);
  const editAction = painting ? 'paint' : 'add an ant';
  if (editing) board.title = `Click to ${editAction}`;
  updateBoardLabel();
  paintTools.hidden = !painting;
  antTools.hidden = !placingAnts;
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
  const { triangular, pitchX, pitchY, originX, originY } = geometry();
  const column = (event.clientX - rect.left - originX) / pitchX;
  const row = (event.clientY - rect.top - originY) / pitchY;
  const x = Math.floor(column);
  const y = Math.floor(row);
  if (!triangular) return { x, y };

  const fraction = row - y;
  const leftEdge = trianglePointsUp(x, y) ? 1 - fraction : fraction;
  return { x: column - x >= leftEdge ? x : x - 1, y };
}

function antAt(event) {
  const grid = geometry();
  const rect = board.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  let closest;
  let distance = Math.max(grid.cell / 2, event.pointerType === 'touch' ? 10 : 4);
  for (const ant of simulation.ants) {
    const centre = antCentre(ant, grid);
    if (centre.x < 0 || centre.x > grid.width || centre.y < 0 || centre.y > grid.height) continue;
    const gap = Math.hypot(centre.x - x, centre.y - y);
    if (gap >= distance) continue;
    closest = ant;
    distance = gap;
  }
  return closest;
}

function brushColour(x, y) {
  return paintColour.value === 'cycle' ? (simulation.colourAt(x, y) + 1) % turns.length : Number(paintColour.value);
}

function paintLine(from, to, colour) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const distance = Math.max(Math.abs(dx), Math.abs(dy));
  for (let i = 1; i <= distance; i++) {
    simulation.paint(from.x + Math.round(dx * i / distance), from.y + Math.round(dy * i / distance), colour);
  }
}

function placeAnt({ x, y }) {
  simulation.addAnt(x, y);
  presetBounds = null;
  updateCounts();
  announcement.textContent = `Ant added. ${antCount.textContent} ants on the grid.`;
}

board.addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || gesture) return;

  if (editMode === 'place') {
    editCursor = cellAt(event);
    placeAnt(editCursor);
    if (showHeatmap) {
      hoveredPointer = null;
      inspectedCell = editCursor;
    }
    board.focus({ preventScroll: true });
    drawBoard();
    return;
  }

  board.setPointerCapture(event.pointerId);
  if (editMode === 'paint') {
    const point = cellAt(event);
    const colour = brushColour(point.x, point.y);
    gesture = { pointer: event.pointerId, type: 'paint', colour, last: point };
    simulation.paint(point.x, point.y, colour);
    editCursor = point;
    presetBounds = null;
    board.focus({ preventScroll: true });
    drawBoard();
    updateCounts();
  } else {
    gesture = { pointer: event.pointerId, type: 'pan', startX: event.clientX, startY: event.clientY, x: view.x, y: view.y, moved: false, ant: antAt(event) };
  }
});

document.addEventListener('pointermove', (event) => {
  if (!gesture) {
    if (event.target === board && showHeatmap && event.pointerType !== 'touch') {
      hoveredPointer = { clientX: event.clientX, clientY: event.clientY };
      inspectedCell = null;
      updateSquareInspector();
    }
    return;
  }
  if (gesture.pointer !== event.pointerId) return;
  if (event.pointerType === 'mouse' && !(event.buttons & 1)) {
    finishGesture(event);
    return;
  }
  if (gesture.type === 'paint') {
    const point = cellAt(event);
    if (point.x === gesture.last.x && point.y === gesture.last.y) return;
    paintLine(gesture.last, point, gesture.colour);
    gesture.last = point;
    editCursor = point;
    updateCounts();
  } else {
    const dx = event.clientX - gesture.startX;
    const dy = event.clientY - gesture.startY;
    if (!gesture.moved && Math.hypot(dx, dy) < 4) return;
    gesture.moved = true;
    hoveredPointer = null;
    inspectedCell = null;
    view.following = false;
    presetBounds = null;
    board.classList.add('is-panning');
    const { pitchX, pitchY } = gridMetrics(zoomLevels[view.zoom]);
    view.x = gesture.x - dx / pitchX;
    view.y = gesture.y - dy / pitchY;
  }
  drawBoard();
});

function finishGesture(event) {
  if (gesture?.pointer !== event.pointerId) return;
  const { type, moved, ant, startX, startY } = gesture;
  gesture = null;
  board.classList.remove('is-panning');
  if (type !== 'pan' || moved || event.type !== 'pointerup' || Math.hypot(event.clientX - startX, event.clientY - startY) >= 4) return;

  if (!editMode && ant && simulation.removeAnt(ant)) {
    finishJump();
    presetBounds = null;
    drawBoard();
    updateCounts();
    announcement.textContent = `Ant removed. ${antCount.textContent} ${antLabel.textContent} on the grid.`;
  } else if (showHeatmap && event.pointerType !== 'mouse') {
    hoveredPointer = null;
    inspectedCell = cellAt(event);
    updateSquareInspector();
    announcement.textContent = `${squareCoordinate.textContent}. ${squareCount.textContent}.`;
  }
}

document.addEventListener('pointerup', finishGesture);
document.addEventListener('pointercancel', finishGesture);
board.addEventListener('lostpointercapture', (event) => {
  if (!event.buttons) finishGesture(event);
});
board.addEventListener('pointerleave', () => {
  if (!hoveredPointer) return;
  hoveredPointer = null;
  updateSquareInspector();
});

board.addEventListener('focus', drawBoard);
board.addEventListener('blur', drawBoard);
board.addEventListener('keydown', (event) => {
  const heading = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(event.key);
  if (!editMode) {
    if (!showHeatmap || heading === -1) return;
    const point = hoveredPointer ? cellAt(hoveredPointer) : inspectedCell ?? { x: Math.round(view.x), y: Math.round(view.y) };
    const [dx, dy] = directions[heading];
    hoveredPointer = null;
    inspectedCell = { x: point.x + dx, y: point.y + dy };
    presetBounds = null;
    view.following = false;
    keepInView(inspectedCell);
    event.preventDefault();
    drawBoard();
    announcement.textContent = `${squareCoordinate.textContent}. ${squareCount.textContent}.`;
    return;
  }
  if (heading !== -1) {
    const [dx, dy] = directions[heading];
    editCursor.x += dx;
    editCursor.y += dy;
    presetBounds = null;
    keepInView(editCursor);
    if (showHeatmap) {
      hoveredPointer = null;
      inspectedCell = editCursor;
    }
  } else if (event.key === ' ' || event.key === 'Enter') {
    if (editMode === 'place') {
      if (!event.repeat) placeAnt(editCursor);
    } else {
      const { x, y } = editCursor;
      const colour = brushColour(x, y);
      simulation.paint(x, y, colour);
      presetBounds = null;
      updateCounts();
      announcement.textContent = `Painted ${cellColours[colour].name.toLowerCase()}. ${colouredCount.textContent} ${countLabel.textContent}.`;
    }
  } else if (event.key === 'Escape') {
    const activeTool = editMode === 'place' ? antButton : paintButton;
    setEditMode(null);
    activeTool.focus();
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
jumpForm.addEventListener('submit', jumpToStep);
jumpInput.addEventListener('input', () => jumpInput.setCustomValidity(''));
gridShape.addEventListener('change', () => switchGrid(gridShape.value));

function defaultTurn(index) {
  const turn = presets[preset].turns?.[index] ?? colourDefaults[index];
  return shape === 'triangle' && turn === 0 ? 2 : turn;
}

byId('restore-rules').addEventListener('click', () => {
  finishJump();
  const defaults = turns.map((_, index) => defaultTurn(index));
  if (turns.some((turn, index) => turn !== defaults[index])) simulation.discardFuture();
  turns = defaults;
  renderPalette();
  announcement.textContent = 'Default movement rules restored.';
});
addColour.addEventListener('click', () => {
  finishJump();
  const index = turns.length;
  turns.push(defaultTurn(index));
  simulation.discardFuture();
  renderPalette();
  updateCounts();
  if (addColour.disabled) ruleList.lastElementChild.querySelector('select').focus();
  announcement.textContent = `${cellColours[index].name} added to the colour cycle.`;
});

for (const button of presetButtons) button.addEventListener('click', () => loadPreset(button.dataset.preset, { usePresetTurns: true }));
paintButton.addEventListener('click', () => {
  setHeatmap(false);
  setEditMode(editMode === 'paint' ? null : 'paint');
});
antButton.addEventListener('click', () => setEditMode(editMode === 'place' ? null : 'place'));
heatmapButton.addEventListener('click', () => {
  if (editMode === 'paint') setEditMode(null);
  setHeatmap(!showHeatmap);
  if (showHeatmap) announcePosition();
});
heatmapMode.addEventListener('change', updateHeatmapSettings);
recentVisits.addEventListener('input', () => {
  const limit = recentVisits.valueAsNumber;
  if (Number.isInteger(limit) && limit >= minRecentVisits && limit <= maxRecentVisits) updateRecentLimit(limit);
});
recentVisits.addEventListener('change', () => {
  const limit = Number.isFinite(recentVisits.valueAsNumber) ? Math.round(recentVisits.valueAsNumber) : recentLimit;
  updateRecentLimit(Math.max(minRecentVisits, Math.min(maxRecentVisits, limit)));
  recentVisits.value = recentLimit;
});
saveButton.addEventListener('click', savePattern);
zoomOut.addEventListener('click', () => changeZoom(-1));
zoomIn.addEventListener('click', () => changeZoom(1));
byId('centre').addEventListener('click', () => {
  presetBounds = null;
  view.following = true;
  const hasAnts = simulation.ants.length > 0;
  fitGrid(hasAnts ? boundsOf(simulation.ants) : simulation.bounds(), view.zoom);
  drawBoard();
  announcement.textContent = hasAnts ? 'Centred on the ants. Following their movement.' : 'Centred on the grid.';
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

const query = new URLSearchParams(window.location.search);
const linkedPreset = query.get('preset');
const initialPreset = Object.hasOwn(presets, linkedPreset) ? linkedPreset : query.get('grid') === 'triangle' ? 'triangle-demo' : preset;
shape = presets[initialPreset].shape ?? 'square';
drawPresetPreviews();
updateGridControls();
loadPreset(initialPreset, { usePresetTurns: true, announce: false });
updateSpeed();
resizeBoard();
new ResizeObserver(resizeBoard).observe(board);
