// Height-to-width ratio of the pinned product artwork (viewBox 100 x 66).
export const JAR_R = 66 / 100;
export const HAND_R = 262 / 858;
export type Point = [number, number, number];
export type Ease = (t: number) => number;

export function bezier(x1: number, y1: number, x2: number, y2: number): Ease {
  const sample = (t: number, a: number, b: number) =>
    3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t * t * b + t ** 3;
  return (x) => {
    if (x <= 0 || x >= 1) return x;
    let low = 0,
      high = 1;
    for (let i = 0; i < 20; i++) {
      const mid = (low + high) / 2;
      if (sample(mid, x1, x2) < x) low = mid;
      else high = mid;
    }
    return sample((low + high) / 2, y1, y2);
  };
}
export const EJ = bezier(0.3, 0, 0.05, 1);
export const EP = bezier(0.3, 0, 0.15, 1);
export const EF = bezier(0.25, 0.1, 0.25, 1);
export const EY = bezier(0.5, 0, 0.1, 1);
export const INTRO = bezier(0.5, 0, 0, 1);

export class Channel {
  value: number;
  private from: number;
  private to: number;
  private start = 0;
  private duration = 0;
  private ease: Ease = EJ;
  constructor(value: number) {
    this.value = this.from = this.to = value;
  }
  move(to: number, now: number, duration = 0, ease: Ease = EJ, delay = 0) {
    this.tick(now);
    this.from = this.value;
    this.to = to;
    this.start = now + delay;
    this.duration = duration;
    this.ease = ease;
    if (!duration && !delay) this.value = to;
  }
  tick(now: number) {
    const t = this.duration
      ? Math.max(0, Math.min(1, (now - this.start) / this.duration))
      : Number(now >= this.start);
    this.value = this.from + (this.to - this.from) * this.ease(t);
    return this.value;
  }
}

export function sceneIndex(n: number) {
  return Math.max(0, Math.min(3, Math.round(n)));
}
export class WheelGesture {
  private lastTime = -Infinity;
  private lastDelta = 0;
  private total = 0;
  private fired = false;
  private lockUntil = 0;
  push(delta: number, now: number): number {
    const fresh = now - this.lastTime > 160 || Math.abs(delta) > 1.6 * Math.abs(this.lastDelta) + 4;
    this.lastTime = now;
    this.lastDelta = delta;
    if (fresh) {
      this.total = 0;
      this.fired = false;
    }
    if (now < this.lockUntil || this.fired) return 0;
    this.total += delta;
    if (Math.abs(this.total) <= 24) return 0;
    this.fired = true;
    this.lockUntil = now + 1000;
    return Math.sign(this.total);
  }
}

export function layout(vw: number, vh: number, navBottom: number) {
  const s = Math.max(vw / 1440, vh / 900),
    c = Math.min(vw / 1440, vh / 900);
  const fl = (vw - 1440 * s) / 2,
    ft = (vh - 900 * s) / 2;
  const ul = (vw - 1440 * c) / 2,
    ut = (vh - 900 * c) / 2;
  const F = (x: number, y: number, w: number): Point => [fl + x * s, ft + y * s, w * s];
  const U = (x: number, y: number, w: number): Point => [ul + x * c, ut + y * c, w * c];
  const portrait = vw / vh < 0.9;
  let chip = Math.max(44, 116 * c),
    cn = Math.max(12, 21 * c),
    cs = Math.max(11, 17.5 * c);
  const dy = Math.max(0, navBottom + 6 - (ut + 196 * c - chip / 2));
  const kx = Math.max(c, (0.96 * vw) / 1440);
  let chips = [
    [230, 421],
    [454, 268],
    [720, 196],
    [988, 278],
    [1212, 439],
  ].map(([x = 0, y = 0]) => [vw / 2 + (x - 720) * kx, ut + y * c + dy]);
  const K0 = F(720, 490, 290),
    K1 = U(720, 1012, 466),
    K2 = U(465, 640, 300),
    K4 = F(720, 697, 183);
  K1[1] += dy;
  let hw = K2[2] * 3.05,
    hx = K2[0] - 0.56 * hw;
  K2[0] = hx + 0.63 * hw;
  let rt = Math.max(48, 96 * c),
    rh = Math.max(14, 25 * c),
    rp = Math.max(11, 16.5 * c),
    rg = Math.max(14, 40 * c),
    rw = Math.max(200, 330 * c);
  let rowsLeft = ul + 915 * c,
    rowsTop = vh / 2;
  let th = Math.max(17, 34 * c),
    tf = Math.max(12, 16 * c),
    tb = Math.max(16, 30 * c),
    ctaTop = ut + 150 * c;
  if (portrait) {
    K0[2] = Math.min(K0[2], 0.48 * vw);
    chip = Math.min(Math.max(58, 0.17 * vw), 96);
    cn = Math.min(Math.max(12, 0.034 * vw), 17);
    cs = Math.min(Math.max(11, 0.029 * vw), 15);
    const top = Math.max(64, 0.06 * vh) + chip / 2 + 8;
    const row2 = top + chip + Math.max(84, 0.1 * vh);
    chips = [
      [0.25 * vw, row2 + 0.55 * chip],
      [0.2 * vw, top + 0.9 * chip],
      [0.5 * vw, top + 0.55 * chip],
      [0.8 * vw, top + 0.9 * chip],
      [0.75 * vw, row2 + 0.55 * chip],
    ];
    const lowest = row2 + 0.55 * chip + chip / 2 + 0.2 * chip + cn * 1.2 + 4 + cs * 1.3;
    K1[2] = Math.min(0.72 * vw, 0.42 * vh);
    K1[0] = vw / 2;
    K1[1] = Math.max(vh + 0.16 * K1[2] * JAR_R, lowest + 10 + K1[2] * JAR_R);
    K2[2] = Math.min(0.4 * vw, 0.22 * vh);
    K2[0] = vw / 2;
    K2[1] = 0.8 * vh;
    hw = 3.2 * K2[2];
    hx = K2[0] - 0.63 * hw;
    rt = Math.min(Math.max(48, 0.13 * vw), 76);
    rh = Math.min(Math.max(15, 0.042 * vw), 22);
    rp = Math.min(Math.max(12, 0.033 * vw), 16);
    rg = Math.min(Math.max(12, 0.022 * vh), 26);
    rowsLeft = Math.max(18, 0.06 * vw);
    rowsTop = Math.max(64, 0.07 * vh) + 10;
    rw = vw - 2 * rowsLeft - rt * 1.28;
    th = Math.min(Math.max(16, 0.052 * vw), 34);
    tf = 14;
    tb = 20;
    ctaTop = Math.max(84, 0.13 * vh);
  } else {
    // Keep the exact contain layout, while allowing narrow landscape text to wrap safely.
    rw = Math.min(rw, vw - rowsLeft - rt * 1.28 - 18);
  }
  const handTop = K2[1] + 0.13 * (K2[2] * JAR_R) - 0.3 * (hw * HAND_R);
  return {
    s,
    c,
    fl,
    ft,
    portrait,
    chip,
    cn,
    cs,
    chips,
    keys: [K0, K1, K2, K4],
    hw,
    hx,
    handTop,
    rt,
    rh,
    rp,
    rg,
    rw,
    rowsLeft,
    rowsTop,
    th,
    tf,
    tb,
    ctaTop,
  };
}
