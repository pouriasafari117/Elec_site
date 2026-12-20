/* Schematic-token particle engine — ported from the owner's supplied visualisations.
   Colors are resolved through `window.__dalaVizColor(token)` so the same particles
   follow the active light/dark theme. */

export const TAU = Math.PI * 2;
export const rand = (a: number, b: number) => a + Math.random() * (b - a);
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* G = blue (signal), A = green (live), C = yellow (warn), K = red (err), I = ink */
export type Tok = 'A' | 'G' | 'I' | 'C' | 'K';

export interface RawPoint {
  x: number;
  y: number;
  z: number;
  c: Tok;
  s: number;
  g: boolean;
  a: number;
}

/* Balanced body colours: only the four signals, 25% each — no white / black ink
   in the objects.  Objects read as saturated drawings rather than confetti. */
export function pickColor(): Tok {
  const r = Math.random();
  if (r < 0.25) return 'G';   /* blue */
  if (r < 0.50) return 'A';   /* green */
  if (r < 0.75) return 'C';   /* yellow */
  return 'K';                 /* red */
}

export const AMBER: Tok = 'A';

export function mkPush(P: RawPoint[]) {
  return (x: number, y: number, z: number, c: string, s: number, g?: boolean) => {
    const tok: Tok = c === 'A' || c === 'G' || c === 'I' || c === 'C' || c === 'K' ? (c as Tok) : 'G';
    P.push({
      x, y, z,
      c: tok,
      s,
      g: !!g,
      a: g ? rand(0.85, 1) : rand(0.62, 0.98),
    });
  };
}

interface Pt { x: number; y: number }

export function sampleCanvas(
  S: number,
  step: number,
  painter: (g: CanvasRenderingContext2D, S: number) => void
): Pt[] {
  S = Math.max(2, Math.floor(S));
  const off = document.createElement('canvas');
  off.width = off.height = S;
  const g = off.getContext('2d', { willReadFrequently: true })!;
  painter(g, S);
  const W = off.width, H = off.height;
  const d = g.getImageData(0, 0, W, H).data;
  const pts: Pt[] = [];
  for (let y = 0; y < H; y += step)
    for (let x = 0; x < W; x += step)
      if (d[(y * W + x) * 4 + 3] > 140) pts.push({ x, y });
  for (let i = pts.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  return pts;
}

export function fit<T extends { x: number; y: number }>(pts: T[], N: number): T[] {
  const a = pts.slice();
  if (a.length > N) {
    const out: T[] = [];
    const stride = a.length / N;
    for (let i = 0; i < N; i++) out.push(a[Math.floor(i * stride)]);
    return out;
  }
  const out = a.slice() as T[];
  while (out.length < N) {
    const p = a[out.length % a.length] || ({ x: 0, y: 0 } as T);
    out.push({ ...(p as T), x: p.x + rand(-3, 3), y: p.y + rand(-3, 3) });
  }
  return out;
}

/* ---------- palette resolution against the active theme ---------- */
const TOKEN_VAR: Record<Tok, string> = {
  A: '--viz-live',          /* green */
  G: '--viz-signal',        /* blue */
  I: '--viz-ink',           /* ink structure */
  C: '--viz-warn',          /* yellow */
  K: '--viz-err',           /* red */
};
const FALLBACK: Record<'light' | 'dark', Record<Tok, string>> = {
  light: { A: '#0b8f62', G: '#1a5fd0', I: '#1a5fd0', C: '#a86d00', K: '#c0392b' },
  dark: { A: '#34d399', G: '#5b95ff', I: '#5b95ff', C: '#f2c14b', K: '#f0786a' },
};
export function resolveColor(tok: Tok, theme: 'light' | 'dark', root?: Element | null): string {
  if (typeof window !== 'undefined') {
    const el = root ?? document.documentElement;
    const v = getComputedStyle(el).getPropertyValue(TOKEN_VAR[tok]).trim();
    if (v) return v;
  }
  return FALLBACK[theme][tok];
}

/* Pre-rendered plus / minus sprites (from the source visualisations). */
const spriteCache = new Map<string, HTMLCanvasElement>();

export function sprite(color: string, size: number, glow: boolean, minus: boolean): HTMLCanvasElement {
  const key = color + '|' + size + '|' + glow + '|' + (minus ? 'm' : 'p');
  const hit = spriteCache.get(key);
  if (hit) return hit;
  const r = size / 2;
  const pad = glow ? 7 : 3;
  const c = document.createElement('canvas');
  const side = Math.ceil(size + pad * 2);
  c.width = c.height = side;
  const g = c.getContext('2d')!;
  g.translate(side / 2, side / 2);
  if (glow) { g.shadowColor = color; g.shadowBlur = pad * 1.3; }
  g.beginPath();
  g.moveTo(-r, 0); g.lineTo(r, 0);
  if (!minus) { g.moveTo(0, -r); g.lineTo(0, r); }
  g.lineWidth = Math.max(1.6, size * 0.24);
  g.lineCap = 'round';
  g.strokeStyle = color;
  g.stroke();
  spriteCache.set(key, c);
  return c;
}

export function clearSpriteCache() {
  spriteCache.clear();
}

/* ---------- 3D particle object renderer ---------- */
export interface VizCfg {
  mode: 'spin' | 'osc' | 'swing';
  autoY?: number;
  oscY?: number;
  oscX?: number;
  baseRx?: number;
  wob?: number;
  phase0?: number;
  /** 'swing' mode: amplitude in radians (default ±60°). */
  swingRad?: number;
  /** 'swing' mode: seconds for one full there-and-back cycle (default 7s). */
  swingPeriod?: number;
}

interface Particle {
  bx: number; by: number; bz: number;
  x: number; y: number; z: number;
  vx: number; vy: number; vz: number; k: number;
  s: number; g: boolean; a: number;
  spr: HTMLCanvasElement; tok: Tok; hw2: number; minus: boolean;
  jx: number; jy: number; cj: number; sj: number;
  wx: number; wy: number; ct: number; st: number;
  crot: number; srot: number; cvr: number; svr: number;
  ox: number; oy: number; ovx: number; ovy: number;
  sx: number; sy: number; z2: number; sa: number; sc: number;
}

const SIZE_MUL = 1.35;
const BN = 64;
const sortCnt = new Int32Array(BN);

export interface VizHandle {
  canvas: HTMLCanvasElement;
  draw: (now: number, dt: number) => void;
  resize: () => void;
  rebuild: (theme: 'light' | 'dark') => void;
  active: boolean;
  destroy: () => void;
}

export interface VizOptions {
  reducedMotion: boolean;
  theme: 'light' | 'dark';
  dprCap?: number;
  /** Horizontal anchor of the object inside its canvas: center (default), end (right in LTR), start. */
  align?: 'center' | 'end' | 'start';
  /** Fraction of the model's particles to keep (0–1]. */
  density?: number;
  /** Slightly soften particles so a model can sit behind copy. */
  lighten?: boolean;
  /** Size of the object relative to the old fit (1 = old, 1.4 = 40% larger). */
  scale?: number;
}

export function createViz(canvas: HTMLCanvasElement, model: RawPoint[], opts: VizCfg, o: VizOptions): VizHandle {
  const ctx = canvas.getContext('2d')!;
  const RM = o.reducedMotion;
  const objScale = o.scale && o.scale > 0 ? o.scale : 1;
  const swingRad = opts.swingRad != null ? opts.swingRad : Math.PI / 3;   /* ±60° */
  const swingPeriod = opts.swingPeriod && opts.swingPeriod > 0 ? opts.swingPeriod : 7;
  const DPR = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1, o.dprCap ?? 1.5);
  let w = 0, h = 0, cx = 0, cy = 0;
  let currentTheme = o.theme;
  const fovScale = 3.6;

  const density = clamp(o.density ?? 1, 0.08, 1);
  if (density < 1) {
    const stride = 1 / density;
    const thin: RawPoint[] = [];
    for (let i = 0; i < model.length; i++) {
      if (Math.floor(i % stride) === 0) thin.push(model[i]);
    }
    model = thin;
  }

  let R = 1;
  for (const p of model) R = Math.max(R, Math.abs(p.x), Math.abs(p.y), Math.abs(p.z));
  const fov = R * fovScale;

  /* Measured worst-case projected radius over the swing/tilt envelope, in world units.
     Used as a ceiling so no model is ever cut by its frame. */
  let Mworst = 0;
  for (let a = -1.047; a <= 1.047; a += 0.15) {
    const cY = Math.cos(a), sY = Math.sin(a);
    for (let b = -0.3; b <= 0.3; b += 0.15) {
      const cX = Math.cos(b), sX = Math.sin(b);
      for (const p of model) {
        const y1 = p.y * cX - p.z * sX, z1 = p.y * sX + p.z * cX;
        const x2 = p.x * cY + z1 * sY, z2 = -p.x * sY + z1 * cY;
        const pe = fov / (fov - z2);
        const r = Math.hypot(x2 * pe, y1 * pe);
        if (r > Mworst) Mworst = r;
      }
    }
  }
  if (Mworst <= 0) Mworst = R;

  const n = model.length;
  const P: Particle[] = new Array(n);
  const order: number[] = new Array(n);
  const binOf = new Int32Array(n);

  for (let i = 0; i < n; i++) {
    const m = model[i];
    const sm = m.s * SIZE_MUL;
    const th = rand(0, TAU), ph = Math.acos(rand(-1, 1)), rr = R * rand(1.5, 2.3);
    const rot0 = rand(0, TAU), vr = rand(-0.012, 0.012);
    const jw = rand(0.006, 0.018), jp = rand(0, TAU), ja = RM ? 0 : rand(2.4, 6);
    const tw = rand(0.02, 0.07);
    const minus = Math.random() < 0.5;
    const spr = sprite(resolveColor(m.c, currentTheme), Math.round(sm), m.g, minus);
    P[i] = {
      bx: m.x, by: m.y, bz: m.z,
      x: RM ? m.x : Math.sin(ph) * Math.cos(th) * rr,
      y: RM ? m.y : Math.cos(ph) * rr,
      z: RM ? m.z : Math.sin(ph) * Math.sin(th) * rr,
      vx: 0, vy: 0, vz: 0, k: rand(0.035, 0.065),
      s: sm, g: m.g, a: m.a, spr, tok: m.c, hw2: spr.width / 2, minus,
      jx: Math.sin(jp) * ja, jy: Math.cos(jp) * ja,
      cj: Math.cos(jw), sj: Math.sin(jw),
      wx: 1, wy: 0, ct: Math.cos(tw), st: Math.sin(tw),
      crot: Math.cos(rot0), srot: Math.sin(rot0),
      cvr: Math.cos(vr), svr: Math.sin(vr),
      ox: 0, oy: 0, ovx: 0, ovy: 0,
      sx: 0, sy: 0, z2: 0, sa: 0, sc: 1,
    };
    order[i] = i;
  }

  if (o.lighten) {
    /* Lighter = fewer, calmer particles — not blurrier ones. Keep the sprite size crisp;
       only ease the depth alpha so the model reads as texture behind the copy. */
    for (let i = 0; i < n; i++) P[i].a = Math.min(1, P[i].a * 1.06);
  }

  const mode = opts.mode || 'spin';
  const autoY = RM ? 0 : (opts.autoY || 0.27);
  const oscY = RM ? 0 : (opts.oscY || 0);
  const oscX = RM ? 0 : (opts.oscX || 0);
  const baseRx = opts.baseRx != null ? opts.baseRx : -0.14;
  const wob = RM ? 0 : (opts.wob != null ? opts.wob : 0.06);
  let phase = opts.phase0 || 0;
  let sRx = 0, sRy = 0;
  let active = false;
  const align = o.align ?? 'center';
  const mouse = { x: -1e4, y: -1e4, on: false };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10) return;
    w = rect.width; h = rect.height;
    canvas.width = Math.round(w * DPR);
    canvas.height = Math.round(h * DPR);
    /* keep the whole object inside the canvas while hugging the requested edge:
       projected radius = min(w,h)/2.62 × objScale × max perspective (1.385), capped at 48% of the width */
    const objR = Math.min(Math.min(w, h) * 0.529 * objScale, w * 0.48);
    cx = align === 'end' ? w - objR : align === 'start' ? objR : w / 2;
    cy = h / 2;
  }

  function draw(now: number, dt: number) {
    if (!w) resize();
    if (!w) return;
    const t = now * 0.001;

    const mRy = mouse.on ? ((mouse.x - w / 2) / w) * 0.8 : 0;
    const mRx = mouse.on ? ((mouse.y - h / 2) / h) * 0.55 : 0;
    sRy += (mRy - sRy) * 0.05;
    sRx += (mRx - sRx) * 0.05;
    if (mode === 'spin') phase += dt * autoY;
    /* 'swing' mode: rock between −60° and +60° and back, forever (cosine: 0 → −A → 0 → +A → 0) */
    const ry = (RM ? 0 : mode === 'swing'
      ? Math.cos(t * (TAU / swingPeriod)) * swingRad
      : mode === 'spin' ? phase : Math.sin(t * 0.42) * oscY) + sRy;
    const rx = baseRx + Math.sin(t * 0.55) * wob +
      (mode === 'osc' ? Math.sin(t * 0.5) * oscX : Math.sin(t * 0.33) * (oscX || 0.05)) + sRx;

    const cosY = Math.cos(ry), sinY = Math.sin(ry);
    const cosX = Math.cos(rx), sinX = Math.sin(rx);
    /* rev 10 — frame-aware sizing.
       The object keeps its design scale ls = min(w,h)/2.62 × objScale (the frame is what
       got bigger, not the object). A measured ceiling (Mworst: worst projected radius over
       the swing envelope) only kicks in when it would pass the frame edge, so no model is
       ever cut — models that already fit are untouched. */
    const ls = (Math.min(w, h) / (2.62 * R)) * objScale;
    /* measurements are taken with 0.9 sampling of the envelope; pad the ceiling by 1.06
       so the actual extreme never kisses the frame (sprites + glow included) */
    const pad = Math.min(w, h) * 0.015 + 10;
    const safe = (Math.min(w, h) / 2 - pad) / (Mworst * 1.06);
    const fitS = Math.min(ls, safe);
    const breath = 1 + Math.sin(t * 0.7) * 0.014;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < n; i++) {
      const p = P[i];
      p.vx += (p.bx - p.x) * p.k; p.vy += (p.by - p.y) * p.k; p.vz += (p.bz - p.z) * p.k;
      p.vx *= 0.86; p.vy *= 0.86; p.vz *= 0.86;
      p.x += p.vx; p.y += p.vy; p.z += p.vz;

      const jx = p.jx * p.cj - p.jy * p.sj;
      p.jy = p.jx * p.sj + p.jy * p.cj;
      p.jx = jx;
      const mx = p.x + p.jx, my = p.y + p.jy, mz = p.z + p.jy * 0.6;

      const y1 = my * cosX - mz * sinX;
      const z1 = my * sinX + mz * cosX;
      const x2 = mx * cosY + z1 * sinY;
      const z2 = -mx * sinY + z1 * cosY;

      const persp = fov / (fov - z2);
      let sx = cx + x2 * persp * fitS * breath;
      let sy = cy + y1 * persp * fitS * breath;

      if (mouse.on) {
        const dx = sx - mouse.x, dy = sy - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 115 * 115) {
          const d = Math.sqrt(d2) || 1;
          const f = 1 - d / 115;
          p.ovx += dx / d * f * f * 2.6;
          p.ovy += dy / d * f * f * 2.6;
        }
      }
      p.ovx += -p.ox * 0.16; p.ovy += -p.oy * 0.16;
      p.ovx *= 0.82; p.ovy *= 0.82;
      p.ox += p.ovx; p.oy += p.ovy;
      sx += p.ox; sy += p.oy;

      const twx = p.wx * p.ct - p.wy * p.st;
      p.wy = p.wx * p.st + p.wy * p.ct;
      p.wx = twx;

      const depth = clamp((z2 + R) / (2 * R), 0, 1);
      p.sx = sx; p.sy = sy; p.z2 = z2;
      p.sa = clamp(p.a * (0.42 + 0.58 * depth) * (0.86 + 0.14 * p.wy), 0, 1);
      p.sc = persp * fitS;
      let b = (depth * BN) | 0; if (b >= BN) b = BN - 1;
      binOf[i] = b;
    }

    sortCnt.fill(0);
    for (let i = 0; i < n; i++) sortCnt[binOf[i]]++;
    let acc = 0;
    for (let b = 0; b < BN; b++) { const c = sortCnt[b]; sortCnt[b] = acc; acc += c; }
    for (let i = 0; i < n; i++) order[sortCnt[binOf[i]]++] = i;

    for (let q = 0; q < n; q++) {
      const p = P[order[q]];
      const d = p.hw2 * 2 * p.sc * DPR;
      ctx.globalAlpha = p.sa;
      ctx.drawImage(p.spr, p.sx * DPR - d / 2, p.sy * DPR - d / 2, d, d);
    }
    ctx.globalAlpha = 1;
  }

  let releaseTimer: ReturnType<typeof setTimeout> | null = null;
  let lastTouch = -1e6;
  function setPtr(clientX: number, clientY: number) {
    const r = canvas.getBoundingClientRect();
    mouse.x = clientX - r.left;
    mouse.y = clientY - r.top;
    mouse.on = true;
  }
  function scheduleRelease() {
    if (releaseTimer) clearTimeout(releaseTimer);
    releaseTimer = setTimeout(() => { mouse.on = false; mouse.x = -1e4; mouse.y = -1e4; }, 1800);
  }
  const onMove = (e: MouseEvent) => {
    if (performance.now() - lastTouch < 700) return;
    if (releaseTimer) clearTimeout(releaseTimer);
    setPtr(e.clientX, e.clientY);
  };
  const onLeave = () => { mouse.on = false; mouse.x = -1e4; mouse.y = -1e4; };
  const onTouchStart = (e: TouchEvent) => {
    lastTouch = performance.now();
    if (releaseTimer) clearTimeout(releaseTimer);
    const t = e.touches[0]; if (t) setPtr(t.clientX, t.clientY);
  };
  const onTouchMove = (e: TouchEvent) => {
    lastTouch = performance.now();
    const t = e.touches[0]; if (t) { if (releaseTimer) clearTimeout(releaseTimer); setPtr(t.clientX, t.clientY); }
  };
  canvas.addEventListener('mousemove', onMove);
  canvas.addEventListener('mouseleave', onLeave);
  canvas.addEventListener('touchstart', onTouchStart, { passive: true });
  canvas.addEventListener('touchmove', onTouchMove, { passive: true });
  canvas.addEventListener('touchend', scheduleRelease, { passive: true });
  canvas.addEventListener('touchcancel', scheduleRelease, { passive: true });

  let rebuildRaf = 0;
  function rebuild(next: 'light' | 'dark') {
    if (next === currentTheme) return;
    currentTheme = next;
    /* Chunked: recolor ~90 sprites per frame so the reveal stays 60fps even with 1000+ particles. */
    if (rebuildRaf) cancelAnimationFrame(rebuildRaf);
    const colors: Record<Tok, string> = {
      A: resolveColor('A', currentTheme), G: resolveColor('G', currentTheme),
      I: resolveColor('I', currentTheme), C: resolveColor('C', currentTheme),
      K: resolveColor('K', currentTheme),
    };
    let i = 0;
    const step = () => {
      const end = Math.min(n, i + 90);
      for (; i < end; i++) {
        const p = P[i];
        const spr = sprite(colors[p.tok], Math.round(p.s), p.g, p.minus);
        p.spr = spr;
        p.hw2 = spr.width / 2;
      }
      rebuildRaf = i < n ? requestAnimationFrame(step) : 0;
    };
    step();
  }

  function destroy() {
    if (releaseTimer) clearTimeout(releaseTimer);
    if (rebuildRaf) cancelAnimationFrame(rebuildRaf);
    canvas.removeEventListener('mousemove', onMove);
    canvas.removeEventListener('mouseleave', onLeave);
    canvas.removeEventListener('touchstart', onTouchStart);
    canvas.removeEventListener('touchmove', onTouchMove);
    canvas.removeEventListener('touchend', scheduleRelease);
    canvas.removeEventListener('touchcancel', scheduleRelease);
  }

  resize();

  return {
    canvas, draw, resize, rebuild, destroy,
    get active() { return active; },
    set active(v: boolean) { active = v; },
  };
}
