import { useEffect, useRef } from 'react';

// Kaizendae = kaizen + daemon: a DevOps loop that never stops running.
// The pen lines of the name unwind into a loop. The dot of the i jumps off,
// runs one lap of dev and ops, and lands back on the i.
const NAME_WIDTH = 126;
const NAME_HEIGHT = 27;
// Letters of the page title (Literata), redrawn with an unsteady hand.
const NAME = [
  'M17.8 22.4Q17.1 22.4 16.6 22.2Q16 22 15.4 21.6Q14.8 21.3 14.2 20.8Q13.7 20.3 13.3 19.8L9.2 13L8 14.6L7.9 19.8Q8 20.5 8.2 20.8Q8.4 21 9 21L10.5 21.1L10.5 22L2.9 22L2.9 21.3L4.3 21.2Q4.8 21.2 4.9 20.9Q5.1 20.7 5.2 19.9L5.2 5.8Q5.1 5.1 4.9 4.9Q4.7 4.6 4.1 4.5L2.5 4.3L2.5 3.5L10 3.3L9.9 4.1L8.4 4.1Q8 4.2 7.9 4.5Q7.8 4.8 7.8 5.6L8 13.2L14.9 5.7Q15.3 5.4 15.3 5.1Q15.4 4.9 15.1 4.6Q14.9 4.4 14.4 4.3L13.2 4.1L13.4 3.4L19.4 3.1L19.5 4L18.6 4.2Q18.1 4.3 17.8 4.5Q17.4 4.8 16.9 5.1Q16.5 5.5 16 5.9L11.1 10.9L15.9 18.4Q16.7 19.5 17.2 20.1Q17.7 20.7 18.1 20.8Q18.5 21 19.1 20.9Q19.4 20.9 19.6 20.8Q19.9 20.7 20.3 20.5L20.4 21.2Q19.9 21.7 19.2 22Q18.5 22.3 17.8 22.4Z', // K
  'M24.8 22.5Q23.3 22.3 22.4 21.4Q21.4 20.5 21.3 19Q21.3 17.8 22 17Q22.6 16 24.5 15.3Q26.2 14.9 28.7 15L28.7 12.5Q28.9 11.4 28.8 10.7Q28.5 9.9 27.9 9.6Q27.2 9.2 26.2 9.2Q25.4 9.3 24.6 9.7Q23.9 10 23.4 10.5Q23.7 10.9 23.9 11.3Q24.1 11.6 24.2 11.8Q24.3 12 24.3 12.2Q24.4 12.6 24 12.9Q23.6 13.2 22.9 13.2Q22.2 13.2 21.9 12.8Q21.6 12.4 21.6 11.7Q21.6 10.9 22.2 10.3Q23 9.6 24.1 9.1Q25.1 8.4 26.5 8.3Q28.3 8.5 29.5 9Q30.5 9.5 30.9 10.4Q31.4 11.5 31.4 13.3L31.4 19.9Q31.4 20.6 31.7 20.9Q31.9 21.2 32.5 21.1Q32.8 21 33.1 20.9Q33.4 20.8 33.8 20.7L34.1 21.3Q33.4 22 32.7 22.3Q31.9 22.7 31.2 22.8Q30.1 22.8 29.6 22.1Q29.2 21.4 29.1 20.1Q28.6 21.1 27.9 21.6Q27.3 22.1 26.6 22.3Q25.8 22.5 24.8 22.5ZM26 21.3Q26.8 21.3 27.5 20.9Q28.2 20.5 28.5 19.8Q28.8 19.1 28.7 18.2L28.7 15.7Q27.1 15.7 26.1 15.9Q25.1 16.2 24.7 16.9Q24.3 17.7 24.3 18.8Q24.1 19.8 24.5 20.5Q24.9 21.2 26 21.3Z', // a
  'M34.5 21.8L34.6 21L35.9 21Q36.3 20.9 36.4 20.7Q36.6 20.4 36.6 19.7L36.4 11.3Q36.4 10.2 36.3 9.9Q36.2 9.5 35.7 9.5L34.6 9.5L34.6 8.6L38.7 8.4L39 8.5L39.1 19.6Q39.2 20.3 39.4 20.6Q39.6 20.9 40.1 21L41.6 21L41.6 21.9Z', // i
  'M42.1 21.9L42.1 21.1L50.2 9.6L46.8 9.8Q45.9 9.7 45.3 10.1Q44.8 10.4 44.4 11.1Q44 11.8 43.5 13L42.6 13L42.7 8.9L53.4 9.1L53.3 9.8L45.5 21.2L48.6 21.5Q49.4 21.5 49.9 21.3Q50.5 21 50.8 20.5Q51.2 20 51.6 19.2Q51.9 18.4 52.3 17.4L53.3 17.4L53 22.3Z', // z
  'M60.7 22.2Q59 22.3 57.7 21.5Q56.1 20.6 55.2 19.2Q54.7 17.8 54.8 15.4Q54.6 13.2 55.5 11.8Q56.1 10 57.7 8.9Q59.3 8 61 8.2Q62.3 8.3 63.5 8.8Q64.8 9.3 65.4 10.4Q65.8 11.5 65.6 12.7Q65.7 13.2 65.6 13.6Q65.7 14.1 65.6 14.7L57.3 14.7Q57.4 16.4 58 17.8Q58.6 19.1 59.5 19.7Q60.3 20.2 61.4 20Q62.5 20 63.6 19.7Q64.7 19.4 65.6 18.6L66.2 19.1Q65.3 20.4 63.8 21.3Q62.3 22.3 60.7 22.2ZM57.4 13.9L63.3 13.7Q63.3 13.4 63.3 13.1Q63.3 12.8 63.3 12.4Q63.2 10.5 62.5 9.8Q61.8 9.1 60.7 9Q59.8 8.9 59.1 9.3Q58.4 9.9 58.1 11.1Q57.7 12.3 57.4 13.9Z', // e
  'M67.5 22.2L67.3 21.5L68.7 21.4Q69.1 21.3 69.2 21Q69.4 20.7 69.4 20L69.5 11.5Q69.6 10.5 69.4 10.1Q69.3 9.8 68.6 9.7L67.2 9.6L67.4 8.8L71.8 8.8L72 8.9L71.8 11.1L71.8 11.1Q72.6 9.9 73.7 9.3Q74.9 8.7 76.5 8.7Q78 8.5 78.8 9Q79.5 9.6 80 10.7Q80.6 11.8 80.7 13.3L80.4 20.3Q80.4 20.9 80.6 21.1Q80.7 21.3 81.2 21.4L82.6 21.7L82.7 22.5L76.1 22L76.1 21.3L77.3 21.3Q77.8 21.2 77.9 21.1Q78 20.9 78 20.4L77.7 13.2Q77.9 12.1 77.8 11.4Q77.6 10.8 77.1 10.5Q76.6 10.2 75.6 10.2Q74.5 10.1 73.7 10.4Q72.9 10.7 72.4 11.4Q71.9 12.3 72 13.5L72.2 20Q72.1 20.7 72.1 20.9Q72.2 21.2 72.6 21.3L73.9 21.4L73.8 22.2Z', // n
  'M89.4 22.1Q87.7 22.2 86.3 21.5Q85.1 20.6 84.5 19.2Q83.9 17.9 83.9 15.9Q83.6 13.4 84.5 11.7Q85.1 10.2 86.5 9.2Q88.2 8.1 90.3 8.2Q91.2 8.2 91.9 8.3Q92.6 8.5 93.2 8.9L93.5 4.4Q93.4 3.5 93.2 3.2Q93 2.9 92.2 3L90.9 2.9L90.8 2.1L95.7 1.9L95.8 2.2L96.3 19.6Q96.3 20.3 96.5 20.5Q96.6 20.8 97.1 20.9L98.2 21L98.1 21.8L93.8 22.2L93.4 19.9L93.4 19.9Q92.8 20.8 92.2 21.4Q91.6 21.9 90.9 22.1Q90.3 22.2 89.4 22.1ZM90.1 20.9Q91 21 91.7 20.6Q92.5 20.1 92.9 19.2Q93.3 18.3 93.3 17.2L93.3 10.3Q92.6 9.7 91.8 9.4Q91.1 9.2 90.3 9.3Q89.1 9.4 88.2 10Q87.4 10.7 87.2 11.9Q86.8 13 86.7 15.2Q86.7 17.4 86.9 18.7Q87.3 19.9 88.2 20.4Q89.1 20.9 90.1 20.9Z', // d
  'M102.9 22.6Q101.4 22.6 100.4 21.7Q99.3 20.6 99.4 19Q99.3 17.5 100 16.5Q100.7 15.7 102.5 15.5Q104.3 15.2 106.9 15L107.1 12.2Q107.2 11.2 106.8 10.5Q106.4 10 105.8 9.7Q105.1 9.4 104.2 9.4Q103.5 9.3 102.9 9.4Q102.2 9.6 101.8 10Q102.1 10.6 102.2 11Q102.3 11.4 102.4 11.7Q102.4 12 102.4 12.2Q102.4 12.7 102 13.1Q101.7 13.4 101.1 13.3Q100.5 13.3 100.1 12.9Q99.7 12.6 99.7 12Q99.7 11.1 100.5 10.2Q101.2 9.3 102.4 8.8Q103.3 8.5 104.5 8.7Q106.2 8.6 107.5 9.2Q108.6 9.8 109.1 10.9Q109.6 11.8 109.5 13.2L109.6 19.8Q109.6 20.4 109.9 20.7Q110.1 21 110.6 21.1Q110.8 21.2 111.1 21.2Q111.4 21.1 111.7 21L111.9 21.6Q111.4 22.1 110.8 22.3Q110.1 22.5 109.5 22.5Q108.4 22.5 107.9 21.9Q107.3 21.3 107 20.1Q106.6 21 106 21.6Q105.3 22.2 104.5 22.4Q103.7 22.6 102.9 22.6ZM104.1 21.1Q104.9 21.1 105.5 20.7Q106.1 20.4 106.4 19.7Q106.7 19.2 106.6 18.5L106.9 15.9Q105.5 15.8 104.4 16.1Q103.3 16.3 102.7 16.9Q102.2 17.5 102.4 18.7Q102.4 20 102.9 20.6Q103.2 21.2 104.1 21.1Z', // a
  'M119.1 22.1Q117 22.2 115.6 21.5Q114.5 20.7 113.5 19Q112.5 17.5 112.6 15.5Q112.6 13.4 113.6 11.6Q114.3 9.8 115.6 9.1Q117 8.3 119.1 8.3Q120.7 8.1 121.8 8.6Q122.7 9.2 123.2 10.4Q123.8 11.5 123.9 13Q124 13.4 124.1 13.9Q124.1 14.3 124 14.7L115.5 15Q115.8 16.8 116.2 17.9Q116.5 19 117.3 19.5Q118.3 20 119.7 20.2Q120.8 20.3 121.8 20Q122.8 19.6 123.6 18.5L124.1 19Q123 20.7 121.8 21.4Q120.7 22.1 119.1 22.1ZM115.4 14L121.1 13.8Q121.2 13.5 121.2 13.2Q121.2 13 121.2 12.7Q121.2 10.8 120.7 9.9Q120.2 9.1 118.8 9.3Q117.7 9.3 116.9 9.7Q116.3 10 116 11Q115.6 12 115.4 14Z', // e
];
const OUTLINE = 0.25; // pen width around the letters
// The dot of the i is a small sun: center, radius, and rays above it.
const DOT = [37.3, 4.5];
const DOT_SIZE = 2.1;
const RAYS = 8;
const RAYS_ABOVE = 5; // the other rays grow while the sun runs
const rayAngle = (i: number) => -2.75 + i * 0.6;
const DOT_RAYS = Array.from({ length: RAYS_ABOVE }, (_, i) => {
  const [x, y] = [Math.cos(rayAngle(i)), Math.sin(rayAngle(i))];
  const point = (reach: number) =>
    `${(DOT[0] + x * reach).toFixed(2)} ${(DOT[1] + y * reach).toFixed(2)}`;
  return `M${point(DOT_SIZE * 1.75)}L${point(DOT_SIZE * 2.5)}`;
}).join('');
// A second, lighter line that does not quite follow the first one.
const LOOSE_SHIFT = [0.8, -0.7];
const LOOSE_ALPHA = 0.55;
const LOOSE_ALPHA_NAME = 0.3;

// Milliseconds. The two pauses fall where the sun is back at the crossing.
const OPENING = 1400;
const TO_LOOP = 900;
const DEV_LAP = 1000;
const DEV_PAUSE = 120;
const OPS_LAP = 900;
const OPS_PAUSE = 330;
const TO_NAME = 850;
const REPLAY_COOLDOWN = 600;

const PAD = 38; // room around the name for the sun and stray doodles
const LINE = 2.5; // thickness of the ink on the loop
const THIN = 0.8; // thickness of the loose line and of the pencil
const SPACING = 0.8; // distance between points on a letter
const TRAIL = 0.3; // share of the loop lit behind the sun
const REDRAWS = 3; // versions of each line, swapped to look redrawn by hand
const REDRAW_TIME = 150; // milliseconds

// Small doodles, drawn in a box from -1 to 1, that pop up behind the sun.
const PLUS = 'M0 -1C.1 -.3 -.1 .4 0 1M-1 .1C-.3 -.1 .4 .1 1 0';
const RING = 'M.2 -.9C-.8 -1 -1.1 .5 -.2 .9C.8 1.1 1.2 -.4 .1 -.9';
const WAVE =
  'M-1.4 .2C-1 -.8 -.6 -.8 -.3 .1C0 .9 .5 .8 .7 0C.8 -.5 1.1 -.6 1.4 -.3';
const STAR = 'M0 -1.2L0 1.2M-1.05 -.6L1.05 .6M1.05 -.6L-1.05 .6';
const DOODLES: [number, string][] = [
  [0.12, PLUS],
  [0.2, RING],
  [0.3, STAR],
  [0.4, WAVE],
  [0.6, RING],
  [0.7, PLUS],
  [0.8, WAVE],
  [0.89, STAR],
];
// Hand lettering, about 18 pixels wide. No single pen line is longer than 24.
const DEV =
  'M5 5.2C3 4 .8 5.4 1 7.6C1.2 10 4.2 10 5.2 7.4M5.6 .6C5.2 4 5.2 7 5.9 9.6M8 7C9.6 7.2 11.6 6.4 11 5.2C10.2 3.8 7.8 5 7.9 7.3C8 9.8 10.6 9.9 12 8.6M13.6 4.8C14.2 6.6 14.8 8 15.4 9.4C16 7.8 16.8 6.2 17.6 4.4';
const OPS =
  'M4.2 4.8C2 4.2 .6 6 .9 7.8C1.3 10 4.6 10 5 7.4C5.2 5.8 4.4 4.6 3 4.9M7.4 4.8C7.6 7.6 7.6 10.4 7.4 13.2M7.5 6.4C8.6 4.2 11.6 4.4 11.5 7C11.4 9.6 8.8 10 7.6 8.6M17 5.2C15.6 4.2 13.8 4.6 14 5.9C14.2 7.2 17 7 16.9 8.5C16.8 10 14.6 10 13.6 9';
const LONGEST = 24;

type RGB = [number, number, number];
type Line = number[][];

interface Palette {
  accent: RGB;
  glow: RGB;
  pencil: RGB;
  looseInk: RGB;
  looseName: RGB;
}

interface Stroke {
  points: { x: number; y: number; u: number }[];
  index: number;
  bend: number;
  delay: number;
}

interface DoodleShape {
  u: number;
  drawing: Path2D;
  x: number;
  y: number;
  angle: number;
}

interface CachedGeometry {
  width: number;
  height: number;
  ratio: number;
  scale: number;
  firm: Line[];
  loose: Line[];
  strokes: Stroke[];
  letterGroups: Stroke[][];
  doodles: DoodleShape[];
}

let staticPaths: {
  dev: Path2D;
  ops: Path2D;
  doodles: Path2D[];
} | null = null;

function getStaticPaths() {
  if (!staticPaths) {
    staticPaths = {
      dev: new Path2D(DEV),
      ops: new Path2D(OPS),
      doodles: DOODLES.map(([, drawing]) => new Path2D(drawing)),
    };
  }
  return staticPaths;
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};
const mix = (from: number, to: number, t: number) => from + (to - from) * t;
const blend = (from: RGB, to: RGB, t: number): RGB => [
  mix(from[0], to[0], t),
  mix(from[1], to[1], t),
  mix(from[2], to[2], t),
];
const paint = (color: RGB) => `rgb(${color.map(Math.round).join(',')})`;
const toRgb = (hex: string): RGB => {
  const value = parseInt(hex.trim().slice(1), 16);
  return [value >> 16, (value >> 8) & 255, value & 255];
};

function readPalette(element: HTMLElement): Palette {
  const theme = getComputedStyle(element);
  const paper = toRgb(theme.getPropertyValue('--paper'));
  const accent = toRgb(theme.getPropertyValue('--accent'));
  const glow = toRgb(theme.getPropertyValue('--spark'));
  return {
    accent,
    glow,
    pencil: blend(paper, toRgb(theme.getPropertyValue('--muted')), 0.45),
    looseInk: blend(paper, accent, LOOSE_ALPHA),
    looseName: blend(paper, accent, LOOSE_ALPHA_NAME),
  };
}

/** Grow past full size, then settle. */
const pop = (value: number) => {
  const t = clamp(value) - 1;
  return 1 + 2.7 * t * t * t + 1.7 * t * t;
};

/** Points of a figure eight at equal distances, starting at the crossing. */
function traceLoop(width: number, height: number) {
  const raw = Array.from({ length: 721 }, (_, i) => {
    const t = Math.PI / 2 + (i / 720) * Math.PI * 2;
    return [
      width / 2 + (width / 2 - 2) * Math.cos(t),
      height / 2 - (height / 2) * Math.sin(2 * t),
    ];
  });
  const lengths = [0];
  for (let i = 1; i < raw.length; i++) {
    const [x, y] = raw[i];
    const [px, py] = raw[i - 1];
    lengths.push(lengths[i - 1] + Math.hypot(x - px, y - py));
  }
  const total = lengths[lengths.length - 1];
  let j = 0;
  return Array.from({ length: 361 }, (_, i) => {
    const target = (i / 360) * total;
    while (j < 719 && lengths[j + 1] < target) j++;
    const part = clamp(
      (target - lengths[j]) / (lengths[j + 1] - lengths[j] || 1),
    );
    return [
      mix(raw[j][0], raw[j + 1][0], part),
      mix(raw[j][1], raw[j + 1][1], part),
    ];
  });
}

/** The same loop drawn by an unsteady hand. Offsets repeat, so ends still meet. */
function redraw(path: Line, seed: number, wobble: number, shake: number) {
  const wave = (turn: number, phase: number) =>
    Math.sin(turn * 2 + phase) +
    0.6 * Math.sin(turn * 5 + phase * 2.3) +
    0.4 * Math.sin(turn * 11 + phase * 4.1);
  return Array.from({ length: REDRAWS }, (_, version) =>
    path.map(([x, y], i) => {
      const [ax, ay] = path[i === 0 ? 359 : i - 1];
      const [bx, by] = path[i === 360 ? 1 : i + 1];
      const run = Math.hypot(bx - ax, by - ay) || 1;
      const turn = (i / 360) * Math.PI * 2;
      const push =
        wobble * wave(turn, seed) + shake * wave(turn, seed + version * 2 + 1);
      return [x - ((by - ay) / run) * push, y + ((bx - ax) / run) * push];
    }),
  );
}

/** The point at a share of the loop, from 0 to 1. */
function at(line: Line, u: number) {
  const place = clamp(u) * 360;
  const index = Math.min(359, Math.floor(place));
  const [x, y] = line[index];
  const [nextX, nextY] = line[index + 1];
  return [mix(x, nextX, place - index), mix(y, nextY, place - index)];
}

/** Points along each outline of the name, and its share of the loop. */
function traceName(scale: number): Stroke[] {
  const outlines = NAME.flatMap((letter, index) =>
    letter.split(/(?=M)/).map(outline => {
      const path = document.createElementNS(
        'http://www.w3.org/2000/svg',
        'path',
      );
      path.setAttribute('d', outline);
      return { path, index, length: path.getTotalLength() };
    }),
  );
  const total = outlines.reduce((sum, { length }) => sum + length, 0);
  let before = 0;
  return outlines.map(({ path, index, length }) => {
    const count = Math.ceil(length / SPACING);
    const points = Array.from({ length: count + 1 }, (_, i) => {
      const along = (i / count) * length;
      const { x, y } = path.getPointAtLength(along);
      return { x: x * scale, y: y * scale, u: (before + along) / total };
    });
    before += length;
    // Keep all subpaths of a letter (outer body + inner counter) bending together.
    return {
      points,
      index,
      bend: (index % 2 ? 5.5 : -5.5) * scale,
      delay: index / (NAME.length - 1),
    };
  });
}

function buildGeometry(
  width: number,
  height: number,
  ratio: number,
): CachedGeometry {
  const scale = width / NAME_WIDTH;
  const loopHeight = height + 10 * scale;
  const loop = traceLoop(width, loopHeight).map(([x, y]) => [
    x,
    y + (height - loopHeight) / 2,
  ]);
  const firm = redraw(loop, 1.7, 0.55 * scale, 0.2 * scale);
  const loose = redraw(loop, 8.2, 1.3 * scale, 0.3 * scale);
  const strokes = traceName(scale);
  const letterGroups = NAME.map((_, letter) =>
    strokes.filter(({ index }) => index === letter),
  );
  const { doodles: doodlePaths } = getStaticPaths();
  const sideOffset = 7.5 * scale;
  const doodles = DOODLES.map(([u], i) => {
    const [x, y] = at(loop, u);
    const [nextX, nextY] = at(loop, u + 0.004);
    const run = Math.hypot(nextX - x, nextY - y) || 1;
    // Outside the loop, clear of the labels.
    const side = y > height / 2 === nextX > x ? sideOffset : -sideOffset;
    return {
      u,
      drawing: doodlePaths[i],
      x: x - ((nextY - y) / run) * side,
      y: y + ((nextX - x) / run) * side,
      angle: Math.sin(i * 5) * 0.5,
    };
  });

  return {
    width,
    height,
    ratio,
    scale,
    firm,
    loose,
    strokes,
    letterGroups,
    doodles,
  };
}

export default function KaizenWordmark() {
  const root = useRef<HTMLSpanElement>(null);
  const name = useRef<SVGSVGElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const rootEl = root.current;
    const label = name.current;
    const canvasEl = canvas.current;
    const context = canvasEl?.getContext('2d');
    if (!rootEl || !label || !canvasEl || !context) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let timer = 0;
    let stopped = false;
    let running = false;
    let visible = true;
    let playedInitial = false;
    let waitingForVisible = false;
    let lastFinishedAt = -Infinity;
    let geometry: CachedGeometry | null = null;
    let palette = readPalette(rootEl);

    const resetVisual = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      running = false;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvasEl.width, canvasEl.height);
      label.style.opacity = '';
    };

    const ensureGeometry = () => {
      const { width, height } = rootEl.getBoundingClientRect();
      const ratio = Math.min(3, window.devicePixelRatio || 1);
      if (width <= 0 || height <= 0) return null;
      if (
        !geometry ||
        Math.abs(geometry.width - width) > 0.5 ||
        Math.abs(geometry.height - height) > 0.5 ||
        geometry.ratio !== ratio
      ) {
        geometry = buildGeometry(width, height, ratio);
        canvasEl.width = Math.round((width + PAD * 2) * ratio);
        canvasEl.height = Math.round((height + PAD * 2) * ratio);
      }
      return geometry;
    };

    const runLap = () => {
      if (
        stopped ||
        running ||
        still.matches ||
        document.visibilityState === 'hidden'
      ) {
        return;
      }

      const geo = ensureGeometry();
      if (!geo) return;

      running = true;
      playedInitial = true;
      palette = readPalette(rootEl);
      const { dev, ops } = getStaticPaths();
      const {
        width,
        height,
        ratio,
        scale,
        firm,
        loose,
        strokes,
        letterGroups,
        doodles,
      } = geo;

      const start = performance.now();
      const draw = (now: number) => {
        if (stopped || !running) return;
        let t = Math.max(0, now - start);
        const version = Math.floor(t / REDRAW_TIME) % REDRAWS;

        // How much of the loop has formed, and where the sun is on it.
        let formed = 1;
        let runner = 0;
        let finished = false;
        let returning = false;
        let embers = 1; // the trail cools once the lap is complete
        if (t < TO_LOOP) {
          formed = t / TO_LOOP;
        } else if ((t -= TO_LOOP) < DEV_LAP) {
          runner = 0.5 * ease(t / DEV_LAP);
        } else if ((t -= DEV_LAP) < DEV_PAUSE) {
          runner = 0.5;
        } else if ((t -= DEV_PAUSE) < OPS_LAP) {
          runner = 0.5 + 0.5 * ease(t / OPS_LAP);
        } else if ((t -= OPS_LAP) < OPS_PAUSE) {
          runner = 1;
          embers = 1 - ease(t / OPS_PAUSE);
        } else {
          runner = 1;
          embers = 0;
          returning = true;
          formed = 1 - (t - OPS_PAUSE) / TO_NAME;
          finished = formed <= 0;
        }

        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        context.clearRect(0, 0, width + PAD * 2, height + PAD * 2);
        if (finished) {
          label.style.opacity = '';
          running = false;
          frame = 0;
          lastFinishedAt = performance.now();
          return;
        }

        const { accent, glow, pencil, looseInk, looseName } = palette;

        // The canvas starts and ends with the same drawing as the SVG.
        label.style.opacity = '0';
        context.translate(PAD, PAD);
        context.lineCap = 'round';
        context.lineJoin = 'round';

        const progressOf = (delay: number) => {
          const stagger = returning ? 1 - delay : delay;
          return ease(formed * 1.45 - stagger * 0.45);
        };

        // The ink inside each letter dries up as its outline starts to move.
        letterGroups.forEach(parts => {
          const progress = progressOf(parts[0].delay);
          const solid = 1 - ease(progress / 0.16);
          if (!solid) return;
          context.beginPath();
          parts.forEach(({ points, bend }) => {
            const arc = Math.sin(progress * Math.PI) * bend;
            points.forEach(({ x, y, u }, i) => {
              const [loopX, loopY] = at(firm[version], u);
              const spotX = mix(x, loopX, progress);
              const spotY = mix(y, loopY, progress) + arc;
              if (i) context.lineTo(spotX, spotY);
              else context.moveTo(spotX, spotY);
            });
            context.closePath();
          });
          context.globalAlpha = solid;
          context.fillStyle = paint(accent);
          context.fill('evenodd');
          context.globalAlpha = 1;
        });

        // Every outline of the name opens into its own part of the loop.
        const drawLines = (line: Line, isFirm: boolean) => {
          strokes.forEach(({ points, bend, delay }) => {
            const progress = progressOf(delay);
            const arc = Math.sin(progress * Math.PI) * bend;
            let last: number[] | null = null;
            let activeStyle = '';
            let activeWidth = -1;
            let hasOpenPath = false;

            const flush = () => {
              if (!hasOpenPath) return;
              context.stroke();
              hasOpenPath = false;
            };

            points.forEach(point => {
              const [loopX, loopY] = at(line, point.u);
              const shift = isFirm ? 0 : scale;
              const spot = [
                mix(point.x + LOOSE_SHIFT[0] * shift, loopX, progress),
                mix(point.y + LOOSE_SHIFT[1] * shift, loopY, progress) + arc,
              ];
              if (last) {
                const inked = runner > 0 && point.u <= runner + 1e-6;
                const near = inked
                  ? clamp(1 - (runner - point.u) / TRAIL) * embers
                  : 0;
                const drawn = isFirm
                  ? accent
                  : blend(looseName, looseInk, progress);
                const nextStyle = paint(
                  inked
                    ? blend(drawn, glow, near)
                    : blend(drawn, pencil, progress),
                );
                // The pen presses harder in some parts of the loop.
                const press =
                  1 +
                  0.28 *
                    progress *
                    Math.sin(point.u * 31) *
                    Math.sin(point.u * 13 + 1);
                const rawWidth = isFirm
                  ? inked
                    ? mix(OUTLINE * scale, LINE * scale * press, progress)
                    : mix(OUTLINE * scale, THIN * scale, progress)
                  : mix(OUTLINE * scale, THIN * scale, progress);
                const nextWidth = Math.round(rawWidth * 20) / 20;

                if (
                  !hasOpenPath ||
                  nextStyle !== activeStyle ||
                  nextWidth !== activeWidth
                ) {
                  flush();
                  activeStyle = nextStyle;
                  activeWidth = nextWidth;
                  context.strokeStyle = activeStyle;
                  context.lineWidth = activeWidth;
                  context.beginPath();
                  context.moveTo(last[0], last[1]);
                  hasOpenPath = true;
                }
                context.lineTo(spot[0], spot[1]);
              }
              last = spot;
            });
            flush();
          });
        };
        drawLines(loose[version], false);
        drawLines(firm[version], true);

        // Stroke a small drawing at a point, with a constant pen width.
        const sketch = (
          drawing: Path2D,
          x: number,
          y: number,
          size: number,
          angle: number,
          pen: number,
        ) => {
          context.save();
          context.translate(x, y);
          context.rotate(angle);
          context.scale(size, size);
          context.lineWidth = pen / size;
          context.stroke(drawing);
          context.restore();
        };

        const settled = ease((formed - 0.55) / 0.45);
        doodles.forEach(({ u, drawing, x, y, angle }) => {
          const size = pop((runner - u) / 0.07) * settled;
          if (runner <= u || size < 0.05) return;
          const heat = clamp(1 - (runner - u) / TRAIL) * embers;
          context.strokeStyle = paint(blend(accent, glow, heat));
          sketch(
            drawing,
            x,
            y,
            2.15 * scale * size,
            angle + (version - 1) * 0.12,
            1 * scale,
          );
        });

        // The labels are written while the sun runs around them.
        const write = (word: Path2D, x: number, y: number, from: number) => {
          const written = clamp((runner - from) / 0.3);
          if (!written || !settled) return;
          context.save();
          context.globalAlpha = settled;
          context.setLineDash([LONGEST * written, LONGEST * 4]);
          context.strokeStyle = paint(
            blend(glow, accent, ease((runner - from - 0.25) / 0.12)),
          );
          context.translate(x, height / 2);
          context.rotate((version - 1) * 0.03);
          sketch(word, -9.2 * scale, y * scale, scale, 0, 1.35 * scale);
          context.restore();
        };
        write(dev, width * 0.21, -6, 0.08);
        write(ops, width * 0.79, -7.5, 0.58);

        // The sun hops off the i, runs two exact rotations, and lands back cleanly.
        const hop = ease(formed);
        const [trackX, trackY] = at(firm[version], runner);
        const sunX = mix(DOT[0] * scale, trackX, hop);
        const sunY =
          mix(DOT[1] * scale, trackY, hop) -
          Math.sin(hop * Math.PI) * 12 * scale;
        const sunSize = mix(DOT_SIZE * scale, 4.1 * scale, hop);
        // runner = 1 completes 4π (2 full turns), so on return no reverse unwind is needed.
        const spin = returning
          ? hop * (version * 0.12)
          : hop * (runner * Math.PI * 4 + version * 0.12);
        context.fillStyle = paint(glow);
        context.strokeStyle = paint(glow);
        context.beginPath();
        context.arc(sunX, sunY, sunSize, 0, Math.PI * 2);
        context.fill();
        context.lineWidth = mix(1 * scale, 1.35 * scale, hop);
        context.beginPath();
        for (let i = 0; i < RAYS; i++) {
          const long = i < RAYS_ABOVE ? 1 : hop;
          if (long < 0.05) continue;
          // Five rays above the dot open into a full circle.
          const angle =
            mix(rayAngle(i), -2.75 + (i / RAYS) * Math.PI * 2, hop) + spin;
          const inner = sunSize * 1.75;
          const outer = inner + sunSize * 0.75 * long;
          context.moveTo(
            sunX + Math.cos(angle) * inner,
            sunY + Math.sin(angle) * inner,
          );
          context.lineTo(
            sunX + Math.cos(angle) * outer,
            sunY + Math.sin(angle) * outer,
          );
        }
        context.stroke();

        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    };

    const scheduleInitial = (delay: number) => {
      if (playedInitial || still.matches) return;
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (visible && document.visibilityState === 'visible') runLap();
        else waitingForVisible = true;
      }, delay);
    };

    const triggerInteractive = () => {
      if (running || still.matches) return;
      if (performance.now() - lastFinishedAt < REPLAY_COOLDOWN) return;
      clearTimeout(timer);
      waitingForVisible = false;
      runLap();
    };

    const triggerEl = rootEl.closest('a') || rootEl;
    triggerEl.addEventListener('pointerenter', triggerInteractive);
    triggerEl.addEventListener('focus', triggerInteractive);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && waitingForVisible && !playedInitial) {
        waitingForVisible = false;
        scheduleInitial(500);
      }
    });
    observer.observe(rootEl);

    const resizeObserver = new ResizeObserver(() => {
      geometry = null;
      if (running) resetVisual();
    });
    resizeObserver.observe(rootEl);

    const themeObserver = new MutationObserver(() => {
      palette = readPalette(rootEl);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        clearTimeout(timer);
        if (!playedInitial) waitingForVisible = true;
        if (running) resetVisual();
      } else if (waitingForVisible && visible && !playedInitial) {
        waitingForVisible = false;
        scheduleInitial(500);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        clearTimeout(timer);
        waitingForVisible = false;
        resetVisual();
      }
    };
    still.addEventListener('change', onMotionChange);

    scheduleInitial(OPENING);

    return () => {
      stopped = true;
      clearTimeout(timer);
      resetVisual();
      observer.disconnect();
      resizeObserver.disconnect();
      themeObserver.disconnect();
      triggerEl.removeEventListener('pointerenter', triggerInteractive);
      triggerEl.removeEventListener('focus', triggerInteractive);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      still.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <span ref={root} className='kaizen-wordmark' aria-hidden='true'>
      <svg ref={name} viewBox={`0 0 ${NAME_WIDTH} ${NAME_HEIGHT}`}>
        <path
          d={NAME.join('')}
          transform={`translate(${LOOSE_SHIFT.join(' ')})`}
          strokeWidth={OUTLINE}
          opacity={LOOSE_ALPHA_NAME}
        />
        {/* One path per letter, so an overlap never cuts a hole. */}
        <g className='kaizen-ink' strokeWidth={OUTLINE}>
          {NAME.map((letter, i) => (
            <path key={i} d={letter} />
          ))}
        </g>
        <g className='kaizen-sun'>
          <circle cx={DOT[0]} cy={DOT[1]} r={DOT_SIZE} />
          <path d={DOT_RAYS} />
        </g>
      </svg>
      <canvas ref={canvas} />
    </span>
  );
}
