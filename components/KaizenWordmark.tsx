import { useEffect, useRef } from 'react';

// Kaizendae = kaizen + daemon: a DevOps loop that never stops running.
// Characters leave the name, run one lap of dev and ops, then spell it again.
const NAME = 'Kaizendae';

// Milliseconds. The two pauses fall where the runner is back at the crossing.
const OPENING = 1600;
const TO_LOOP = 1100;
const DEV_LAP = 1500;
const DEV_PAUSE = 400;
const OPS_LAP = 1350;
const OPS_PAUSE = 800;
const TO_NAME = 1150;
const REST = 4500;

const PAD = 38; // room around the name for glow and stray characters
const CORE = 46; // characters that draw the loop
const DUST = 260; // characters that drift beside it
const LINE = 3; // thickness of the loop
const TRAIL = 0.3; // share of the loop lit behind the runner
const DUST_GLYPHS = ['.', '·', '/', '+', '0', '1', '<', '>'];
const MONO = "'Fira Code', ui-monospace, monospace";

type RGB = [number, number, number];
interface Particle {
  u: number;
  lane: number;
  glyph: string | null; // null: a dot on the track, until the line covers it
  x: number;
  y: number;
  delay: number;
  swirl: number;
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
const paint = (color: RGB, alpha: number) =>
  `rgba(${color.map(Math.round).join(',')},${alpha})`;
const toRgb = (hex: string): RGB => {
  const value = parseInt(hex.trim().slice(1), 16);
  return [value >> 16, (value >> 8) & 255, value & 255];
};
// Repeatable scatter, so every lap looks the same.
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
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

/** Pick spots inside the rendered letters for the characters to land on. */
function sampleName(element: HTMLElement, width: number, height: number) {
  const scale = 3;
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width * scale);
  canvas.height = Math.ceil(height * scale);
  const context = canvas.getContext('2d');
  const box = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  context.scale(scale, scale);
  context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const ascent = context.measureText(NAME).fontBoundingBoxAscent;
  const range = document.createRange();
  Array.from(NAME).forEach((letter, i) => {
    range.setStart(element.firstChild, i);
    range.setEnd(element.firstChild, i + 1);
    const rect = range.getBoundingClientRect();
    context.fillText(letter, rect.left - box.left, rect.top - box.top + ascent);
  });
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
  const spots: [number, number][] = [];
  for (let y = 0; y < canvas.height; y += 2)
    for (let x = 0; x < canvas.width; x += 2)
      if (data[(y * canvas.width + x) * 4 + 3] > 140)
        spots.push([x / scale, y / scale]);
  return spots;
}

export default function KaizenWordmark() {
  const root = useRef<HTMLSpanElement>(null);
  const name = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const label = name.current;
    const context = canvas.current.getContext('2d');
    if (still.matches || !context) return;

    let frame = 0;
    let timer = 0;
    let stopped = false;
    let visible = true;
    let waiting = false;

    const runLap = () => {
      const { width, height } = root.current.getBoundingClientRect();
      const ratio = Math.min(3, window.devicePixelRatio || 1);
      const loopHeight = height + 12;
      canvas.current.width = Math.round((width + PAD * 2) * ratio);
      canvas.current.height = Math.round((height + PAD * 2) * ratio);

      const theme = getComputedStyle(root.current);
      const accent = toRgb(theme.getPropertyValue('--accent'));
      const glow = toRgb(theme.getPropertyValue('--spark'));
      const ink = toRgb(theme.getPropertyValue('--ink'));
      const muted = toRgb(theme.getPropertyValue('--muted'));

      const path = traceLoop(width, loopHeight);
      const spots = sampleName(label, width, height);
      if (!spots.length) return;
      const at = (u: number) => {
        const place = (u === 1 ? 1 : ((u % 1) + 1) % 1) * 360;
        const index = Math.min(359, Math.floor(place));
        const [x, y] = path[index];
        const [nextX, nextY] = path[index + 1];
        return [mix(x, nextX, place - index), mix(y, nextY, place - index)];
      };

      const particles: Particle[] = Array.from(
        { length: CORE + DUST },
        (_, i) => {
          const core = i < CORE;
          const [x, y] = spots[Math.floor(noise(i + 1) * spots.length)];
          return {
            u: core ? i / CORE : noise(i + 500),
            lane: core ? 0 : (noise(i + 900) - 0.5) * 13,
            glyph: core
              ? null
              : DUST_GLYPHS[Math.floor(noise(i + 40) * DUST_GLYPHS.length)],
            x,
            y,
            delay: x / width,
            swirl: (noise(i + 70) - 0.5) * 26,
          };
        },
      );

      const start = performance.now();
      const draw = (now: number) => {
        if (stopped) return;
        let t = Math.max(0, now - start);
        const elapsed = t / 1000;

        // How much of the loop has formed, and where the runner is on it.
        let formed = 1;
        let runner = 0;
        let finished = false;
        let embers = 1; // the trail cools once the lap is complete
        if (t < TO_LOOP) formed = t / TO_LOOP;
        else if ((t -= TO_LOOP) < DEV_LAP) runner = 0.5 * ease(t / DEV_LAP);
        else if ((t -= DEV_LAP) < DEV_PAUSE) runner = 0.5;
        else if ((t -= DEV_PAUSE) < OPS_LAP)
          runner = 0.5 + 0.5 * ease(t / OPS_LAP);
        else if ((t -= OPS_LAP) < OPS_PAUSE) {
          runner = 1;
          embers = 1 - ease(t / (OPS_PAUSE * 0.7));
        } else {
          runner = 1;
          embers = 0;
          formed = 1 - (t - OPS_PAUSE) / TO_NAME;
          finished = formed <= 0;
        }

        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        context.clearRect(0, 0, width + PAD * 2, height + PAD * 2);

        if (finished) {
          label.style.opacity = '';
          schedule(REST);
          return;
        }

        label.style.opacity = String(1 - ease(formed / 0.22));
        context.translate(PAD, PAD);
        const loopTop = (height - loopHeight) / 2;
        const ribbon = ease((formed - 0.6) / 0.4);

        // Both ends are exact points on the loop, not the nearest stored point.
        const stroke = (from: number, to: number) => {
          const [startX, startY] = at(from);
          const [endX, endY] = at(to);
          context.beginPath();
          context.moveTo(startX, startY + loopTop);
          for (let i = Math.floor(from * 360) + 1; i < to * 360; i++)
            context.lineTo(path[i][0], path[i][1] + loopTop);
          context.lineTo(endX, endY + loopTop);
          if (from === 0 && to === 1) context.closePath();
          context.stroke();
        };

        // The ribbon: a quiet track, then one line with a pointed start at the
        // crossing and a round head at the runner.
        context.lineCap = 'round';
        context.lineJoin = 'round';
        context.lineWidth = LINE;
        context.strokeStyle = paint(muted, 0.22 * ribbon);
        stroke(0, 1);
        if (runner === 1 && embers === 0) {
          context.strokeStyle = paint(accent, ribbon);
          stroke(0, 1);
        } else if (runner > 0) {
          // The point fills in by the time the runner is back at the crossing.
          const point = 0.09 * (1 - ease((runner - 0.3) / 0.2));
          const pieces = Math.ceil(runner * 180);
          for (let i = 0; i < pieces; i++) {
            const from = (i / pieces) * runner;
            const to = ((i + 1) / pieces) * runner;
            const near = clamp(1 - (runner - to) / TRAIL) * embers;
            const taper = point > 0 ? clamp(to / point) : 1;
            context.lineWidth = (LINE + 2 * near * near) * mix(0.15, 1, taper);
            context.strokeStyle = paint(blend(accent, glow, near), 1);
            stroke(from, to);
          }

          const [headX, headY] = at(runner);
          const head = ease(runner / 0.04) * embers;
          const halo = context.createRadialGradient(
            headX,
            headY + loopTop,
            0,
            headX,
            headY + loopTop,
            12,
          );
          halo.addColorStop(0, paint(glow, 0.5 * head));
          halo.addColorStop(1, paint(glow, 0));
          context.fillStyle = halo;
          context.fillRect(headX - 12, headY + loopTop - 12, 24, 24);
          context.beginPath();
          context.arc(headX, headY + loopTop, 4.2 * head, 0, Math.PI * 2);
          context.fillStyle = paint(glow, 1);
          context.fill();
        }

        context.textAlign = 'center';
        context.textBaseline = 'middle';
        particles.forEach(particle => {
          const u = (particle.u + elapsed * 0.012) % 1;
          const [lx, ly] = at(u);
          const [nx, ny] = at(u + 0.006);
          const run = Math.hypot(nx - lx, ny - ly) || 1;
          const laneX = lx - ((ny - ly) / run) * particle.lane;
          const laneY = ly + loopTop + ((nx - lx) / run) * particle.lane;

          const progress = ease(formed * 1.6 - particle.delay * 0.6);
          const arc = Math.sin(progress * Math.PI) * particle.swirl;
          const x = mix(particle.x, laneX, progress) + arc * 0.35;
          const y = mix(particle.y, laneY, progress) + arc * 0.5;

          const behind = runner - u;
          const done = runner > 0 && behind >= 0;
          const heat = done ? clamp(1 - behind / TRAIL) * embers : 0;
          const core = particle.glyph === null;
          const glyph = particle.glyph ?? '·';

          const rest = done ? accent : muted;
          const color = blend(ink, blend(rest, glow, heat), progress);
          const onLoop = core
            ? done
              ? 0
              : 0.6
            : mix(done ? 0.2 : 0.1, 0.8, heat);
          const alpha = mix(0.9, onLoop, progress) * ease(formed / 0.12);
          const size = mix(3.2, core ? 7 : 4.5 + heat * 2, progress);

          context.font = `600 ${size}px ${MONO}`;
          context.fillStyle = paint(color, alpha);
          context.fillText(glyph, x, y);
        });

        // Each half lights up when its lap is complete.
        context.font = `600 8px ${MONO}`;
        const middle = height / 2 + 0.5;
        const devLit = ease((runner - 0.44) / 0.06);
        const opsLit = ease((runner - 0.94) / 0.06);
        context.fillStyle = paint(
          blend(muted, accent, devLit),
          mix(0.45, 1, devLit) * ribbon,
        );
        context.fillText('dev', width * 0.21, middle);
        context.fillStyle = paint(
          blend(muted, accent, opsLit),
          mix(0.45, 1, opsLit) * ribbon,
        );
        context.fillText('ops', width * 0.79, middle);

        frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    };

    const schedule = (delay: number) => {
      timer = window.setTimeout(() => {
        // Do no work while the header is scrolled out of view.
        if (visible) runLap();
        else waiting = true;
      }, delay);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && waiting) {
        waiting = false;
        schedule(600);
      }
    });
    observer.observe(root.current);

    document.fonts.ready.then(() => {
      if (!stopped) schedule(OPENING);
    });

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      observer.disconnect();
      label.style.opacity = '';
    };
  }, []);

  return (
    <span ref={root} className='kaizen-wordmark' aria-hidden='true'>
      <span ref={name}>{NAME}</span>
      <canvas ref={canvas} />
    </span>
  );
}
