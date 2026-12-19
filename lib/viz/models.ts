/* eslint-disable */
// Particle models ported verbatim from the owner's supplied HTML files (meter, chip,
// capacitor, led, crystal, board). Geometry is untouched; colors are semantic tokens
// (A=amber, I=ink/white, C=copper, G=signal) resolved by the active theme, and the
// voltmeter "V" stamp is sampled with IBM Plex Sans Condensed instead of Inter.
import { TAU, rand, pickColor, mkPush, fit, sampleCanvas, AMBER } from './core';
import type { RawPoint } from './core';

/* The ported model builders use loosely typed helpers; keep them tamed here. */
/* eslint-disable @typescript-eslint/no-explicit-any */
type AnyFn = (...args: any[]) => any;
const mkPushAny = mkPush as AnyFn;
/* Radiation rays around the LED die are yellow — the one place the palette's yellow leads. */
const RAY_YELLOW = 'C';
const randAny = rand as AnyFn;
void randAny;

export function genMeter(): RawPoint[] {
  const P: RawPoint[] = [];
  const push = mkPushAny(P), pc = pickColor;
  /* face */
  const FY = -70, R = 205;
  const pivX = 0, pivY = FY + 116 * .9, arcR = 175;
  const ring = (cx: number, cy: number, r: number, z: number, step: number, s0: number, s1: number, gw?: number, col?: string) => {
    for (let a = 0; a < TAU; a += step)
      push(cx + Math.cos(a) * r + rand(-.8, .8), cy + Math.sin(a) * r + rand(-.8, .8),
        z + rand(-1, 1), col || pc(), rand(s0, s1), Math.random() < (gw || .06));
  };
  ring(0, FY, R, 12, .035, 4.2, 7, .12);
  ring(0, FY, R - 13, 7, .04, 3.6, 6, .08);
  ring(0, FY, R - 30, 6, .045, 3.4, 5.6, .07);
  ring(0, FY, R, -10, .05, 3.2, 5.4, .05);
  const a0 = 200 * Math.PI / 180, a1 = 340 * Math.PI / 180;
  for (let i = 0; i <= 90; i++) {
    const a = a0 + (a1 - a0) * (i / 90);
    push(pivX + Math.cos(a) * arcR + rand(-.7, .7), pivY + Math.sin(a) * arcR + rand(-.7, .7),
      5, pc(), rand(3.4, 5.4), Math.random() < .07);
    push(pivX + Math.cos(a) * (arcR - 44) + rand(-.7, .7), pivY + Math.sin(a) * (arcR - 44) + rand(-.7, .7),
      5, pc(), rand(3, 5), Math.random() < .05);
  }
  const NT = 16;
  for (let i = 0; i <= NT; i++) {
    const u = i / NT;
    const a = a0 + (a1 - a0) * u;
    const major = i % 4 === 0;
    const len = major ? 40 : 15;
    const n = Math.max(3, Math.round(len / 4));
    for (let j = 0; j <= n; j++) {
      const t = j / n;
      const r = arcR - 4 - (len - 4) * t;
      push(pivX + Math.cos(a) * r + rand(-.7, .7), pivY + Math.sin(a) * r + rand(-.7, .7),
        5.5, pc(), major ? rand(3.8, 6) : rand(3, 4.8), Math.random() < (major ? .1 : .05));
    }
  }
  /* V */
  const Sv = 300;
  const vPts = sampleCanvas(Sv, 3, (g) => {
    g.fillStyle = '#fff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 150px "IBM Plex Sans Condensed", sans-serif';
    g.fillText('V', Sv / 2, Sv / 2);
  });
  for (const p of fit(vPts, 430))
    push(p.x - Sv / 2, FY + 62 * .9 + (p.y - Sv / 2) * .92, 6, pc(), rand(3.6, 6), Math.random() < .1);
  /* needle (amber) */
  const na = 307 * Math.PI / 180, nLen = arcR - 14;
  const n = Math.round(nLen / 4);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    push(pivX + Math.cos(na) * nLen * t, pivY + Math.sin(na) * nLen * t, 24,
      AMBER, rand(3.8, 6.6) * (1 - t * .3), Math.random() < .2);
  }
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    push(pivX - Math.cos(na) * 30 * t, pivY - Math.sin(na) * 30 * t, 24, AMBER, rand(3.8, 5.6), Math.random() < .12);
  }
  ring(pivX, pivY, 11, 26, .5, 4, 6.4, .25, AMBER);
  ring(pivX, pivY, 5, 27, .8, 3.8, 5.6, .3, AMBER);
  /* banana jacks on lower bezel */
  const jL = { x: -87, y: FY + 186 }, jR = { x: 87, y: FY + 186 };
  for (const j of [jL, jR]) {
    ring(j.x, j.y, 16, 8, .3, 3.6, 5.6, .1);
    ring(j.x, j.y, 9, 10, .45, 3.4, 5.2, .12);
    ring(j.x, j.y, 4, 12, .7, 3.4, 5, .15, AMBER);
  }
  /* --- extra face detail: inner bezel, screws, scale numbers, jack marks, glare --- */
  const wl = (x1: number, y1: number, x2: number, y2: number, z: number, s0: number, s1: number) => {
    const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 4.5));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      push(x1 + (x2 - x1) * t + rand(-.6, .6), y1 + (y2 - y1) * t + rand(-.6, .6),
        z, ['G', 'A', 'C', 'K'][Math.floor(Math.random() * 4)], rand(s0, s1), Math.random() < .15);
    }
  };
  /* 4 bezel screws with slots */
  for (const sa of [.25, .75, 1.25, 1.75]) {
    const bx = Math.cos(sa * Math.PI) * (R - 15), by = FY + Math.sin(sa * Math.PI) * (R - 15);
    ring(bx, by, 6.5, 12.5, .5, 3.4, 5.4, .12);
    wl(bx - 3.5, by, bx + 3.5, by, 13, 3.4, 5.2);
  }
  /* jack polarity marks: + and − */
  wl(-136, 116, -112, 116, 9, 4.4, 6.2);
  wl(-124, 104, -124, 128, 9, 4.4, 6.2);              /* + by left jack */
  wl(112, 116, 136, 116, 9, 4.4, 6.2);                /* − by right jack */
  /* --- probes: cables draping down + handles with tips --- */
  function bezier(p0: any, p1: any, p2: any, p3: any, t: number) {
    const u = 1 - t;
    return {
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y
    };
  }
  function probe(jack: any, c1: any, c2: any, end: any, dir: any) {
    /* cable: two offset rails along the bezier */
    const STEPS = 46;
    for (let i = 0; i <= STEPS; i++) {
      const t = i / STEPS;
      const pt = bezier(jack, c1, c2, end, t);
      const pt2 = bezier(jack, c1, c2, end, Math.min(1, t + .02));
      const dx = pt2.x - pt.x, dy = pt2.y - pt.y;
      const dl = Math.hypot(dx, dy) || 1;
      const px = -dy / dl * 3.5, py = dx / dl * 3.5;
      push(pt.x + px + rand(-1, 1), pt.y + py + rand(-1, 1), rand(-2, 2), pc(), rand(3.6, 5.8), Math.random() < .06);
      push(pt.x - px + rand(-1, 1), pt.y - py + rand(-1, 1), rand(-2, 2), pc(), rand(3.6, 5.8), Math.random() < .06);
    }
    /* handle: grip cylinder along dir, then tapered tip */
    const dl = Math.hypot(dir.x, dir.y);
    const ux = dir.x / dl, uy = dir.y / dl;
    const perp = { x: -uy, y: ux };
    const gripLen = 95, tipLen = 55, rG = 12;
    /* rails */
    for (let s = 0; s <= gripLen; s += 5) {
      const bx = end.x + ux * s, by = end.y + uy * s;
      push(bx + perp.x * rG + rand(-1, 1), by + perp.y * rG + rand(-1, 1), rand(-2, 2), pc(), rand(3.8, 6), Math.random() < .07);
      push(bx - perp.x * rG + rand(-1, 1), by - perp.y * rG + rand(-1, 1), rand(-2, 2), pc(), rand(3.8, 6), Math.random() < .07);
    }
    /* grip rings */
    for (const s of [8, 26, 48, 70, 88]) {
      const bx = end.x + ux * s, by = end.y + uy * s;
      for (let a = 0; a < TAU; a += .55)
        push(bx + Math.cos(a) * rG, by + Math.sin(a) * rG, 0, pc(), rand(3.6, 5.6), Math.random() < .08);
    }
    /* collar where cable meets handle */
    for (let a = 0; a < TAU; a += .45)
      push(end.x + Math.cos(a) * 15, end.y + Math.sin(a) * 15, 0, pc(), rand(3.6, 5.6), Math.random() < .1);
    /* tapered metal tip */
    for (let s = gripLen; s <= gripLen + tipLen; s += 6) {
      const t = (s - gripLen) / tipLen;
      const rr = rG * (1 - t * .92);
      const bx = end.x + ux * s, by = end.y + uy * s;
      push(bx + perp.x * rr, by + perp.y * rr, 0, pc(), rand(3.4, 5.4), Math.random() < .07);
      push(bx - perp.x * rr, by - perp.y * rr, 0, pc(), rand(3.4, 5.4), Math.random() < .07);
    }
    const tx = end.x + ux * (gripLen + tipLen), ty = end.y + uy * (gripLen + tipLen);
    push(tx, ty, 0, AMBER, rand(4.4, 6.6), true);
  }
  /* long cables: sweep wide and hang far below the face */
  probe(jL, { x: -215, y: 150 }, { x: -150, y: 340 }, { x: -195, y: 400 }, { x: -0.72, y: 0.69 });
  probe(jR, { x: 215, y: 150 }, { x: 150, y: 340 }, { x: 195, y: 400 }, { x: 0.72, y: 0.69 });
  /* big bounding box (hanging cables) shrinks fitS — compensate */
  for (const p of P) { p.s *= 1.9; p.a = Math.min(1, p.a * 1.25); }
  return fit(P, 1150);
}

export function genChip(): RawPoint[] {
  const P: RawPoint[] = [];
  const push = mkPushAny(P), pc = pickColor;
  const BW = 310, BH = 120, hz = 24, hw = BW / 2, hh = BH / 2;
  const S = 360;
  const topPts = sampleCanvas(S, 5, (g) => {
    const cx = S / 2, cy = S / 2, w = BW, h = BH, nr = 17;
    g.fillStyle = '#fff';
    g.beginPath();
    g.moveTo(cx - w / 2, cy - h / 2);
    g.lineTo(cx + w / 2, cy - h / 2);
    g.lineTo(cx + w / 2, cy + h / 2);
    g.lineTo(cx - w / 2, cy + h / 2);
    g.lineTo(cx - w / 2, cy + nr);
    g.arc(cx - w / 2, cy, nr, Math.PI / 2, -Math.PI / 2, true);
    g.closePath();
    g.fill();
  });
  const edge: { x: number; y: number }[] = [], inner: { x: number; y: number }[] = [];
  for (const p of topPts) {
    const x = p.x - S / 2, y = p.y - S / 2;
    const onEdge = Math.abs(Math.abs(x) - hw) < 11 || Math.abs(Math.abs(y) - hh) < 11 ||
      (x < -hw + 24 && Math.abs(y) < 26);
    (onEdge ? edge : inner).push(p);
  }
  for (const p of edge) push(p.x - S / 2, p.y - S / 2, hz, pc(), rand(4.2, 6.8), Math.random() < .12);
  for (const p of fit(inner, 300)) push(p.x - S / 2, p.y - S / 2, hz + rand(-1, 1), pc(), rand(3.6, 5.8), Math.random() < .07);
  const line2 = (x1: number, y1: number, x2: number, y2: number, z: number, s0: number, s1: number, gw?: number) => {
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(len / 5));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      push(x1 + (x2 - x1) * t + rand(-1, 1), y1 + (y2 - y1) * t + rand(-1, 1),
        z + rand(-1.2, 1.2), pc(), rand(s0, s1), Math.random() < (gw || .06));
    }
  };
  line2(-hw, -hh, hw, -hh, -hz, 3.6, 5.8, .07);
  line2(-hw, hh, hw, hh, -hz, 3.6, 5.8, .07);
  line2(-hw, -hh, -hw, hh, -hz, 3.6, 5.8, .07);
  line2(hw, -hh, hw, hh, -hz, 3.6, 5.8, .07);
  const wall = (x1: number, y1: number, x2: number, y2: number) => {
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(len / 7));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
      const m = Math.max(2, Math.round((2 * hz) / 7));
      for (let j = 0; j <= m; j++)
        push(x + rand(-1, 1), y + rand(-1, 1), -hz + 2 * hz * (j / m) + rand(-1, 1),
          pc(), rand(3.2, 5.2), Math.random() < .05);
    }
  };
  wall(-hw, -hh, hw, -hh); wall(-hw, hh, hw, hh);
  wall(-hw, -hh, -hw, hh); wall(hw, -hh, hw, hh);
  [[-hw,-hh],[hw,-hh],[hw,hh],[-hw,hh]].forEach(([vx, vy]: number[]) => {
    for (let i = 0; i <= 7; i++)
      push(vx + rand(-1, 1), vy + rand(-1, 1), -hz + 2 * hz * (i / 7), pc(), rand(4, 6.4), Math.random() < .12);
  });
  /* laser-etch detail lines on top */
  for (const ey of [-34, -26])
    for (let x = -30; x <= 55; x += 5)
      push(x, ey, hz + 1.2, pc(), rand(3.2, 5), Math.random() < .06);
  /* pin-1 dot + notch mark */
  for (let a = 0; a < TAU; a += .4)
    push(-hw + 34 + Math.cos(a) * 9, hh - 30 + Math.sin(a) * 9, hz + 1.5, AMBER, rand(4, 6), Math.random() < .3);
  for (let a = -1.1; a <= 1.1; a += .22)
    push(-hw + 6 + Math.cos(a) * 12, Math.sin(a) * 12, hz + 1, pc(), rand(3.4, 5.2), Math.random() < .08);
  /* legs */
  for (const side of [1, -1]) {
    for (let i = 0; i < 7; i++) {
      const lx = -126 + i * 42;
      const yEdge = side * hh;
      const yOut = side * (hh + 44);
      for (let j = 0; j <= 11; j++) {
        const t = j / 11;
        push(lx + rand(-2.5, 2.5), yEdge + (yOut - yEdge) * t, 9 - 6 * t + rand(-1, 1),
          pc(), rand(3.4, 5.6), Math.random() < .09);
      }
      for (let j = 0; j <= 15; j++) {
        const t = j / 15;
        push(lx + rand(-2.5, 2.5), yOut + side * 5 * t, 3 - 62 * t + rand(-1, 1),
          pc(), rand(3.4, 5.6), Math.random() < .08);
      }
      line2(lx - 8, yOut + side * 5, lx + 8, yOut + side * 5, -59, 3.4, 5.4, .07);
      /* leg striations */
      for (let k = 1; k <= 3; k++)
        push(lx, yEdge + (yOut - yEdge) * (k / 4), 6 - 4 * (k / 4), pc(), rand(3.2, 5), Math.random() < .1);
    }
  }
  return fit(P, 850);
}

export function genCapacitor(): RawPoint[] {
  const P: RawPoint[] = [];
  const push = mkPushAny(P), pc = pickColor;
  const r = 56, y0 = -72, y1 = 72;
  for (let y = y0; y <= y1; y += 5)
    for (let a = 0; a < TAU; a += .26)
      push(Math.cos(a) * r + rand(-.8, .8), y + rand(-.8, .8), Math.sin(a) * r + rand(-.8, .8),
        pc(), rand(4, 6.6), Math.random() < .06);
  for (let a = 0; a < TAU; a += .28)
    push(Math.cos(a) * r, y0, Math.sin(a) * r, pc(), rand(4.2, 6.6), Math.random() < .09);
  for (let a = 0; a < TAU; a += .35)
    push(Math.cos(a) * 46, y0, Math.sin(a) * 46, pc(), rand(3.8, 6), Math.random() < .08);
  for (let t = -36; t <= 36; t += 6) {
    push(t, y0, t, pc(), rand(3.8, 6), Math.random() < .08);
    push(t, y0, -t, pc(), rand(3.8, 6), Math.random() < .08);
  }
  for (let a = 0; a < TAU; a += .6)
    push(Math.cos(a) * 7, y0, Math.sin(a) * 7, pc(), rand(3.6, 5.4), Math.random() < .1);
  /* sleeve crimp rings */
  for (const cy of [y0 + 8, y1 - 8])
    for (let a = 0; a < TAU; a += .24)
      push(Math.cos(a) * (r + .6), cy, Math.sin(a) * (r + .6), pc(), rand(3.6, 5.6), Math.random() < .07);
  for (let a = 0; a < TAU; a += .28)
    push(Math.cos(a) * r, y1, Math.sin(a) * r, pc(), rand(4, 6.4), Math.random() < .07);
  /* rubber seal detail on bottom */
  for (let a = 0; a < TAU; a += .4)
    push(Math.cos(a) * 30, y1 + 2, Math.sin(a) * 30, pc(), rand(3.4, 5.2), Math.random() < .08);
  /* negative stripe */
  const sc = pc();
  for (let y = y0 + 6; y <= y1 - 6; y += 5)
    for (let a = Math.PI - .22; a <= Math.PI + .22; a += .11)
      push(Math.cos(a) * (r + .8), y, Math.sin(a) * (r + .8), sc, rand(4, 6.4), Math.random() < .1);
  /* stripe dashes (the “−” marks) */
  for (let y = y0 + 16; y <= y1 - 16; y += 18)
    for (let a = Math.PI - .13; a <= Math.PI + .13; a += .13)
      push(Math.cos(a) * (r + 1.6), y, Math.sin(a) * (r + 1.6), pc(), rand(3.6, 5.4), Math.random() < .1);
  /* label rings + text dashes */
  for (const ly of [-24, 34])
    for (let a = 0; a < TAU; a += .2)
      push(Math.cos(a) * (r + .6), ly, Math.sin(a) * (r + .6), pc(), rand(3.6, 5.6), Math.random() < .06);
  for (let y = -14; y <= 26; y += 8)
    for (let a = Math.PI / 2 - .5; a <= Math.PI / 2 + .5; a += .17)
      push(Math.cos(a) * (r + .6), y, Math.sin(a) * (r + .6), pc(), rand(3.4, 5.4), Math.random() < .06);
  /* polarity dot */
  for (let a = 0; a < TAU; a += .5)
    push(Math.cos(Math.PI / 2 - .72) * (r + 1), -46 + Math.sin(a) * 5, Math.sin(Math.PI / 2 - .72) * (r + 1), AMBER, rand(3.6, 5.4), Math.random() < .2);
  /* leads */
  for (const lx of [-13, 13]) {
    for (let y = y1; y <= 138; y += 4) {
      push(lx + rand(-.5, .5), y, 1.5 + rand(-.6, .6), pc(), rand(3.6, 5.6), Math.random() < .06);
      push(lx + rand(-.5, .5), y, -1.5 + rand(-.6, .6), pc(), rand(3.6, 5.6), Math.random() < .06);
    }
    for (let a = 0; a < TAU; a += .6)
      push(lx + Math.cos(a) * 3.5, 138, Math.sin(a) * 3.5, pc(), rand(3.4, 5.2), Math.random() < .08);
  }
  return fit(P, 700);
}

export function genLED(): RawPoint[] {
  const P: RawPoint[] = [];
  const push = mkPushAny(P), pc = pickColor;
  const rf = 32, rb = 26, yc = -30;
  for (const fy of [0, -6])
    for (let a = 0; a < TAU; a += .2)
      push(Math.cos(a) * rf, fy, Math.sin(a) * rf, pc(), rand(4, 6.6), Math.random() < .08);
  for (let y = 0; y >= -6; y -= 2)
    for (let a = 0; a < TAU; a += .25)
      push(Math.cos(a) * rf, y, Math.sin(a) * rf, pc(), rand(3.8, 6.2), Math.random() < .06);
  /* cathode flat + rim marks */
  for (let y = -4; y >= -6; y -= 2)
    for (let x = -14; x <= 14; x += 4)
      push(x, y, -Math.sqrt(Math.max(0, rf * rf - x * x)) * .98, pc(), rand(3.4, 5.4), Math.random() < .07);
  for (let y = -6; y >= -30; y -= 3)
    for (let a = 0; a < TAU; a += .22)
      push(Math.cos(a) * rb, y, Math.sin(a) * rb, pc(), rand(4, 6.6), Math.random() < .06);
  for (let th = .1; th <= Math.PI / 2 + .001; th += .12)
    for (let a = 0; a < TAU; a += .2)
      push(Math.cos(a) * rb * Math.sin(th), yc - rb * Math.cos(th), Math.sin(a) * rb * Math.sin(th),
        pc(), rand(4, 6.6), Math.random() < .07);
  push(0, yc - rb, 0, pc(), rand(5, 7.4), true);
  /* inner post + die + bond wire */
  for (let a = 0; a < TAU; a += .4)
    push(Math.cos(a) * 11, -1, Math.sin(a) * 11, pc(), rand(3.6, 5.6), Math.random() < .08);
  for (let t = -6; t <= 6; t += 3) {
    push(t, -2, -6, pc(), rand(3.4, 5.4), Math.random() < .07);
    push(t, -2, 6, pc(), rand(3.4, 5.4), Math.random() < .07);
    push(-6, -2, t, pc(), rand(3.4, 5.4), Math.random() < .07);
    push(6, -2, t, pc(), rand(3.4, 5.4), Math.random() < .07);
  }
  for (let t = 0; t <= 1; t += .16)
    push(11 - 5 * t, -2 - 4 * Math.sin(t * Math.PI), 6 * (1 - t), pc(), rand(3.2, 5), Math.random() < .06);
  for (const [lx, len] of [[-9, 88], [9, 98]]) {
    for (let y = 0; y <= len; y += 3) {
      push(lx + rand(-.5, .5), y, 1.5 + rand(-.6, .6), pc(), rand(3.6, 5.8), Math.random() < .06);
      push(lx + rand(-.5, .5), y, -1.5 + rand(-.6, .6), pc(), rand(3.6, 5.8), Math.random() < .06);
    }
    for (let y = len; y <= len + 6; y += 3)
      push(lx, y, 0, pc(), rand(3.6, 5.6), Math.random() < .06);
    for (let x = lx - 5; x <= lx + 5; x += 2.5)
      push(x, len + 6, 0, pc(), rand(3.6, 5.4), Math.random() < .06);
  }
  /* light rays — yellow radiation halo around the dome (20% denser than the base set) */
  const RAY_STEPS = 5;
  const rayOriginY = yc - rb - 4;
  for (let k = 0; k < 9; k++) {
    const ang = -Math.PI * 1.12 + (k / 8) * Math.PI * 1.24;   /* fan over the dome */
    const ax = Math.cos(ang), ay = Math.sin(ang);
    for (let i = 0; i < RAY_STEPS; i++) {
      const d = 34 + i * 13;
      push(ax * d + rand(-1.4, 1.4), rayOriginY + ay * d * .92 + rand(-1.4, 1.4), 0,
        RAY_YELLOW, rand(4.8, 7.6), true);
    }
  }
  /* two side rays so the burst reads on the silhouette edges too */
  for (const dir of [-1, 1])
    for (let i = 0; i < RAY_STEPS; i++) {
      const d = 44 + i * 14;
      push(dir * d, yc + 6 + rand(-2, 2), 0, RAY_YELLOW, rand(4.4, 7), true);
    }
  return fit(P, 780);
}

export function genCrystal(): RawPoint[] {
  const P: RawPoint[] = [];
  const push = mkPushAny(P), pc = pickColor;
  const L = 60, r = 40, zf = 24;
  const per = [];
  for (let x = -L; x <= L; x += 4) per.push([x, -r]);
  for (let phi = -Math.PI / 2; phi <= Math.PI / 2; phi += .25) per.push([L + Math.cos(phi) * r, Math.sin(phi) * r]);
  for (let x = L; x >= -L; x -= 4) per.push([x, r]);
  for (let phi = Math.PI / 2; phi <= Math.PI * 1.5; phi += .25) per.push([-L + Math.cos(phi) * r, Math.sin(phi) * r]);
  for (const z of [zf, -zf])
    for (const [px, py] of per)
      push(px + rand(-.8, .8), py + rand(-.8, .8), z + rand(-.8, .8), pc(), rand(4, 6.6), Math.random() < .08);
  for (const [px, py] of per)
    for (let z = -zf; z <= zf; z += 6)
      push(px + rand(-.9, .9), py + rand(-.9, .9), z + rand(-.9, .9), pc(), rand(3.6, 5.8), Math.random() < .05);
  for (const [px, py] of per)
    if (Math.random() < .8)
      push(px + rand(-.7, .7), py + rand(-.7, .7), rand(-1, 1), pc(), rand(3.8, 6), Math.random() < .08);
  /* crimp bumps at4 corners */
  for (const [bx, by] of [[L, -r], [L, r], [-L, -r], [-L, r]])
    for (let a = 0; a < TAU; a += .5)
      push(bx + Math.cos(a) * 7, by + Math.sin(a) * 7, 0, pc(), rand(3.6, 5.6), Math.random() < .12);
  /* frequency stamp */
  for (const sy of [-16, -4, 8])
    for (let x = -28; x <= 28; x += 4)
      push(x, sy, zf + 1, pc(), rand(3.4, 5.4), Math.random() < .06);
  /* second stamp row (smaller) */
  for (let x = -20; x <= 20; x += 4)
    push(x, 20, zf + 1, pc(), rand(3.2, 5), Math.random() < .06);
  for (const lx of [-35, 35]) {
    for (let y = r; y <= 100; y += 4) {
      push(lx + rand(-.5, .5), y, 1.5 + rand(-.6, .6), pc(), rand(3.6, 5.8), Math.random() < .06);
      push(lx + rand(-.5, .5), y, -1.5 + rand(-.6, .6), pc(), rand(3.6, 5.8), Math.random() < .06);
    }
    for (let x = lx - 5; x <= lx + 5; x += 2.5)
      push(x, 100, 0, pc(), rand(3.6, 5.4), Math.random() < .06);
  }
  return fit(P, 700);
}

export function genBoard(): RawPoint[] {
  const P: RawPoint[] = [];
  const push = mkPushAny(P), pc = pickColor;
  const W = 560, H = 360, hw = W / 2, hh = H / 2, rad = 18;
  const line = (x1: number, y1: number, x2: number, y2: number, z: number, s0: number, s1: number, gw?: number, st?: number) => {
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(len / (st || 6)));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      push(x1 + (x2 - x1) * t + rand(-1, 1), y1 + (y2 - y1) * t + rand(-1, 1),
        z + rand(-1.4, 1.4), pc(), rand(s0, s1), Math.random() < (gw || .06));
    }
  };
  const arc = (cx: number, cy: number, r: number, a0: number, a1: number, z: number, step: number, s0: number, s1: number, gw?: number, col?: string) => {
    for (let a = a0; a <= a1; a += step)
      push(cx + Math.cos(a) * r + rand(-.8, .8), cy + Math.sin(a) * r + rand(-.8, .8),
        z + rand(-1.2, 1.2), col || pc(), rand(s0, s1), Math.random() < (gw || .06));
  };
  /* white silkscreen strokes (palette white) */
  /* Silkscreen strokes: picked from the four-colour palette (never white). */
  const silk = ['G', 'A', 'C', 'K'][Math.floor(Math.random() * 4)];
  const stroke = (x1: number, y1: number, x2: number, y2: number, z: number, s0: number, s1: number, step: number) => {
    const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / step));
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      push(x1 + (x2 - x1) * t + rand(-.7, .7), y1 + (y2 - y1) * t + rand(-.7, .7),
        z, silk, rand(s0, s1), Math.random() < .14);
    }
  };
  const wline = (x1: number, y1: number, x2: number, y2: number, z: number, s0: number, s1: number) =>
    stroke(x1, y1, x2, y2, z, s0, s1, 5);
  /* + / − marks: 20% more particles than the base stroke density */
  const wlinePM = (x1: number, y1: number, x2: number, y2: number, z: number, s0: number, s1: number) =>
    stroke(x1, y1, x2, y2, z, s0, s1, 5 / 1.2);
  /* --- board outline: coarse, silhouette only --- */
  line(-hw + rad, -hh, hw - rad, -hh, 0, 4.4, 6.8, .12, 12);
  line(-hw + rad,  hh, hw - rad,  hh, 0, 4.4, 6.8, .12, 12);
  line(-hw, -hh + rad, -hw, hh - rad, 0, 4.4, 6.8, .12, 12);
  line( hw, -hh + rad,  hw, hh - rad, 0, 4.4, 6.8, .12, 12);
  arc(-hw + rad, -hh + rad, rad, Math.PI, Math.PI * 1.5, 0, .14, 4.4, 6.8, .12);
  arc( hw - rad, -hh + rad, rad, Math.PI * 1.5, TAU, 0, .14, 4.4, 6.8, .12);
  arc( hw - rad,  hh - rad, rad, 0, Math.PI * .5, 0, .14, 4.4, 6.8, .12);
  arc(-hw + rad,  hh - rad, rad, Math.PI * .5, Math.PI, 0, .14, 4.4, 6.8, .12);
  /* --- 4 mounting holes --- */
  [[-hw + 34, -hh + 34], [hw - 34, -hh + 34], [hw - 34, hh - 34], [-hw + 34, hh - 34]]
    .forEach(([hx, hy]: number[]) => {
      arc(hx, hy, 13, 0, TAU, 1, .3, 3.6, 5.8, .12);
      arc(hx, hy, 21, 0, TAU, .6, .42, 3, 4.6, .05);
    });
  /* --- main QFP chip --- */
  const qx = -105, qy = -15, qs = 52, qh = 24;
  for (let ix = -qs + 11; ix <= qs - 11; ix += 11)
    for (let iy = -qs + 11; iy <= qs - 11; iy += 11)
      push(qx + ix + rand(-2, 2), qy + iy + rand(-2, 2), qh + rand(-1, 1),
        pc(), rand(4.4, 7), Math.random() < .16);
  for (const z of [qh, 2]) {
    line(qx - qs, qy - qs, qx + qs, qy - qs, z, 4.4, 7, .14, 8);
    line(qx - qs, qy + qs, qx + qs, qy + qs, z, 4.4, 7, .14, 8);
    line(qx - qs, qy - qs, qx - qs, qy + qs, z, 4.4, 7, .14, 8);
    line(qx + qs, qy - qs, qx + qs, qy + qs, z, 4.4, 7, .14, 8);
  }
  [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]: number[]) => {
    for (let z = 2; z <= qh; z += 6)
      push(qx + sx * qs + rand(-1, 1), qy + sy * qs + rand(-1, 1), z, pc(), rand(3.4, 5.6), Math.random() < .08);
  });
  for (let i = 0; i < 7; i++) {
    const t = -qs + 12 + i * (2 * qs - 24) / 6;
    line(qx + t, qy - qs - 12, qx + t, qy - qs - 3, 1.5, 3.2, 5, .05, 5);
    line(qx + t, qy + qs + 3, qx + t, qy + qs + 12, 1.5, 3.2, 5, .05, 5);
    line(qx - qs - 12, qy + t, qx - qs - 3, qy + t, 1.5, 3.2, 5, .05, 5);
    line(qx + qs + 3, qy + t, qx + qs + 12, qy + t, 1.5, 3.2, 5, .05, 5);
  }
  /* pin-1 marked with + */
  {
    const tx = qx - qs + 15, ty = qy - qs + 16, s = 10;
    wlinePM(tx - s, ty, tx + s, ty, qh + 1, 4.4, 6.4);
    wlinePM(tx, ty - s, tx, ty + s, qh + 1, 4.4, 6.4);
  }
  /* --- SOIC-8 --- */
  const sx0 = 135, sy0 = -100, sw = 40, sh = 24, shz = 13;
  for (const z of [shz, 2]) {
    line(sx0 - sw, sy0 - sh, sx0 + sw, sy0 - sh, z, 3.8, 6, .1, 7);
    line(sx0 - sw, sy0 + sh, sx0 + sw, sy0 + sh, z, 3.8, 6, .1, 7);
    line(sx0 - sw, sy0 - sh, sx0 - sw, sy0 + sh, z, 3.8, 6, .1, 7);
    line(sx0 + sw, sy0 - sh, sx0 + sw, sy0 + sh, z, 3.8, 6, .1, 7);
  }
  for (let i = 0; i < 4; i++) {
    const t = sy0 - 15 + i * 10;
    line(sx0 - sw - 10, t, sx0 - sw - 3, t, 1.5, 3.2, 5, .05, 5);
    line(sx0 + sw + 3, t, sx0 + sw + 10, t, 1.5, 3.2, 5, .05, 5);
  }
  arc(sx0 - sw + 8, sy0 - sh + 8, 4.5, 0, TAU, shz + 1, .4, 3.6, 5.4, .28, AMBER);
  /* --- clean routed traces: designed paths, not noise --- */
  const routes = [
    [[-53, -40], [-15, -40], [15, -70], [75, -70], [95, -95]],
    [[-53, -18], [25, -18], [55, -48], [100, -76]],
    [[-105, 37], [-105, 85], [-78, 110], [-58, 124]],
    [[-78, 37], [-78, 92], [-40, 112], [-40, 126]],
    [[44, 132], [110, 132], [170, 100], [225, 65], [256, 45]],
    [[-105, -67], [-105, -118], [-140, -142], [-195, -142]],
    [[-196, 96], [-196, 42], [-175, 20], [-158, 8]],
    [[196, -44], [196, -70], [152, -76]],
    [[196, -44], [228, -44], [254, -58]],
    [[175, -100], [220, -100], [254, -84]]
  ];
  for (const r of routes)
    for (let i = 0; i < r.length - 1; i++)
      line(r[i][0], r[i][1], r[i + 1][0], r[i + 1][1], 1.5, 3.2, 5.4, .05, 9);
  /* one via on the main route */
  arc(-15, -40, 6, 0, TAU, 2.5, .5, 3.2, 5, .08);
  push(-15, -40, 2.5, pc(), rand(4.4, 6.6), Math.random() < .25);
  /* endpoint pad on the long trace */
  arc(-195, -142, 7, 0, TAU, 1.5, .4, 3.4, 5.4, .1);
  /* --- 2×5 header --- */
  for (let r = 0; r < 2; r++)
    for (let c = 0; c < 5; c++) {
      const px = -58 + c * 26, py = 132 + r * 26;
      line(px - 7, py - 7, px + 7, py - 7, 1.5, 3.4, 5.4, .08, 4);
      line(px - 7, py + 7, px + 7, py + 7, 1.5, 3.4, 5.4, .08, 4);
      line(px - 7, py - 7, px - 7, py + 7, 1.5, 3.4, 5.4, .08, 4);
      line(px + 7, py - 7, px + 7, py + 7, 1.5, 3.4, 5.4, .08, 4);
    }
  /* --- edge connector fingers (right) --- */
  for (let i = 0; i < 7; i++) {
    const fy = -84 + i * 26;
    line(hw - 24, fy, hw - 10, fy, 1.5, 3.6, 5.6, .06, 5);
    line(hw - 24, fy + 15, hw - 10, fy + 15, 1.5, 3.6, 5.6, .06, 5);
    line(hw - 24, fy, hw - 24, fy + 15, 1.5, 3.6, 5.6, .06, 5);
    line(hw - 10, fy, hw - 10, fy + 15, 1.5, 3.6, 5.6, .06, 5);
  }
  /* --- power pads with + and − (white silkscreen) --- */
  arc(-196, 96, 14, 0, TAU, 1.5, .3, 3.8, 5.8, .1);
  arc(-156, 96, 14, 0, TAU, 1.5, .3, 3.8, 5.8, .1);
  wlinePM(-205, 96, -187, 96, 2, 4.6, 6.6);        /* + horizontal */
  wlinePM(-196, 87, -196, 105, 2, 4.6, 6.6);       /* + vertical */
  wlinePM(-165, 96, -147, 96, 2, 4.6, 6.6);        /* − */
  /* --- polarity test points: + and − rings (white) --- */
  {
    const dy0 = 62;
    arc(134, dy0, 12, 0, TAU, 2, .34, 3.6, 5.6, .1);
    wlinePM(127, dy0, 141, dy0, 2, 4.4, 6.4);
    wlinePM(134, dy0 - 7, 134, dy0 + 7, 2, 4.4, 6.4);
    arc(172, dy0, 12, 0, TAU, 2, .34, 3.6, 5.6, .1);
    wlinePM(165, dy0, 179, dy0, 2, 4.4, 6.4);
  }
  /* --- electrolytic cap footprint with polarity + --- */
  arc(196, -44, 24, 0, TAU, 1.5, .3, 3.4, 5.4, .07);
  line(174, -44, 218, -44, 1.5, 3, 4.6, .04, 6);
  wlinePM(174, -76, 188, -76, 2, 4.2, 6);          /* + near positive leg */
  wlinePM(181, -83, 181, -69, 2, 4.2, 6);
  /* --- one SMD part --- */
  {
    const mx = 62, my = 116, L = 16, Wd = 8;
    line(mx - L, my - Wd, mx + L, my - Wd, 7, 3.2, 5, .06, 5);
    line(mx - L, my + Wd, mx + L, my + Wd, 7, 3.2, 5, .06, 5);
    line(mx - L, my - Wd, mx - L, my + Wd, 7, 3.2, 5, .06, 5);
    line(mx + L, my - Wd, mx + L, my + Wd, 7, 3.2, 5, .06, 5);
    line(mx - L - 6, my - Wd, mx - L - 6, my + Wd, 2, 3.2, 5, .06, 4);
    line(mx + L + 6, my - Wd, mx + L + 6, my + Wd, 2, 3.2, 5, .06, 4);
  }
  /* --- extra + / − detail: around 20% more marks than rev 4 --- */
  /* header pin 1 pair */
  wlinePM(-64, 132, -52, 132, 3, 4.2, 6);
  wlinePM(-58, 126, -58, 138, 3, 4.2, 6);
  /* header row: − on the last pin */
  wlinePM(42, 158, 53, 158, 3, 4.2, 6);
  /* SMD part pads: + left, − right */
  wlinePM(40, 116, 48, 116, 8, 3.8, 5.6);
  wlinePM(40, 111, 40, 121, 8, 3.8, 5.6);
  wlinePM(79, 116, 87, 116, 8, 3.8, 5.6);
  /* SOIC-8 pin 1: tiny + on the package corner */
  wlinePM(88, -70, 96, -70, 14, 3.6, 5.4);
  wlinePM(92, -74, 92, -66, 14, 3.6, 5.4);
  /* free test points: + top-right, + centre-right, − bottom-left */
  arc(226, 120, 11, 0, TAU, 2, .34, 3.4, 5.2, .08);
  wlinePM(220, 120, 232, 120, 2, 4, 5.8);
  wlinePM(226, 114, 226, 126, 2, 4, 5.8);
  arc(96, 26, 10, 0, TAU, 2, .36, 3.4, 5.2, .08);
  wlinePM(90, 26, 102, 26, 2, 4, 5.8);
  wlinePM(96, 20, 96, 32, 2, 4, 5.8);
  arc(-226, 120, 10, 0, TAU, 2, .36, 3.4, 5.2, .08);
  wlinePM(-232, 120, -220, 120, 2, 4, 5.8);
  /* crystal footprint: + on top pad */
  wlinePM(-20, -140, -8, -140, 2, 3.8, 5.6);
  wlinePM(-14, -146, -14, -134, 2, 3.8, 5.6);

  /* lift the top face — it faces the light */
  for (const p of P) if (p.z > 3) p.a = Math.min(1, p.a + .3);
  return fit(P, 1050);
}

/* Objects never spin a full 360°: they rock between −60° and +60° and back again,
   forever (rev 6).  swingPeriod = seconds for one there-and-back cycle. */
const SWING = Math.PI / 3;   /* ±60° */
const CFG_RAW = {
  meter: { mode: 'swing', swingRad: SWING, swingPeriod: 8, oscX: .13, baseRx: -.12, wob: .05 },
  chip: { mode: 'swing', swingRad: SWING, swingPeriod: 7, baseRx: -.10, wob: .07, oscX: .06 },
  capacitor: { mode: 'swing', swingRad: SWING, swingPeriod: 6.5, baseRx: -.10, wob: .06, oscX: .05 },
  led: { mode: 'swing', swingRad: SWING, swingPeriod: 6.5, baseRx: -.10, wob: .06, oscX: .05 },
  crystal: { mode: 'swing', swingRad: SWING, swingPeriod: 6.5, baseRx: -.12, wob: .07, oscX: .05 },
  board: { mode: 'swing', swingRad: SWING, swingPeriod: 9, oscX: .12, baseRx: -.30, wob: .04 },
};

export type ModelKey = keyof typeof CFG_RAW;
export const MODEL_CFG: Record<ModelKey, any> = CFG_RAW;

/* Lighter models: keep ~55% of each model's particles (stride sampling preserves the
   silhouette while roughly halving the per-frame work). Geometry itself is untouched. */
const LIGHT = 0.72;
function lighter(fn: () => RawPoint[]): () => RawPoint[] {
  return () => {
    const all = fn();
    const out: RawPoint[] = [];
    const step = 1 / LIGHT;
    for (let i = 0; i < all.length; i++) if (Math.floor(i % step) === 0) out.push(all[i]);
    return out;
  };
}

export const MODELS: Record<ModelKey, () => RawPoint[]> = {
  meter: lighter(genMeter),
  chip: lighter(genChip),
  capacitor: lighter(genCapacitor),
  led: lighter(genLED),
  crystal: lighter(genCrystal),
  board: lighter(genBoard),
};
