/**
 * The 2027 sky: a canvas engine with no dependencies.
 * A comet leaves the visitor's thumbprint, bursts, and its sparks settle into
 * "2027" drawn in ridge lines, like the A&O fingerprint mark. After that,
 * every tap sends up a firework, and each burst lights the ridges below.
 */
type RGB = [number, number, number];

const GILT: RGB = [217, 186, 110];
const GOLD: RGB = [226, 170, 62];
const CREAM: RGB = [250, 236, 200];
const ICE: RGB = [160, 190, 232];
const EMBER: RGB = [226, 120, 66];
const SHELLS: [RGB, RGB][] = [
  [GILT, CREAM],
  [GOLD, EMBER],
  [ICE, CREAM],
  [EMBER, GILT],
  [CREAM, GOLD],
];
const css = (c: RGB, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const TAU = Math.PI * 2;

type Kind = "peony" | "rings" | "willow";
type Shell = {
  x: number; y: number; age: number; life: number; size: number;
  c1: RGB; c2: RGB; kind: Kind; n: number;
  p: Float32Array; // x, y, vx, vy per spark
};
type Rocket = { x0: number; y0: number; x: number; y: number; tx: number; ty: number; t: number; dur: number; hero: boolean };

const STRIDE = 7; // x, y, vx, vy, targetX, targetY, delay

export class NewYearSky {
  private ctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private raf = 0;
  private last = 0;
  private time = 0;
  private shells: Shell[] = [];
  private rockets: Rocket[] = [];
  private glow = new Map<RGB, HTMLCanvasElement>();
  private ridges = document.createElement("canvas");
  private light = document.createElement("canvas");
  private digits = new Float32Array(0);
  private tone = new Uint8Array(0);
  private digitAge = -1;
  private nextAuto = Infinity;
  private pointer = { x: -999, y: -999 };
  private formed = false;
  charge = 0;
  private spot = { x: 0, y: 0 };

  constructor(
    private canvas: HTMLCanvasElement,
    private still: boolean,
    private onFormed: () => void,
  ) {
    this.ctx = canvas.getContext("2d")!;
    for (const c of [GILT, GOLD, CREAM, ICE, EMBER]) this.glow.set(c, glowSprite(c));
    this.resize();
  }

  /* ---------------- lifecycle ---------------- */

  start() {
    this.last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.04, (now - this.last) / 1000);
      this.last = now;
      if (this.w) {
        this.step(dt);
        this.draw();
      }
      this.raf = requestAnimationFrame(loop);
    };
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    cancelAnimationFrame(this.raf);
  }

  resize() {
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    // Phone address bars change the height as they hide; ignore nothing-changes.
    if (!w || !h || (w === this.w && h === this.h)) return;
    this.w = w;
    this.h = h;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.drawRidges();
    if (this.digitAge >= 0) {
      this.buildDigits();
      this.settleDigits();
    }
  }

  /* ---------------- what the visitor does ---------------- */

  /** Where the print is, so its glow and the comet start there. */
  aim(x: number, y: number) {
    this.spot = { x, y };
  }

  move(x: number, y: number) {
    this.pointer = { x, y };
  }

  launch() {
    this.buildDigits();
    if (this.still) {
      this.digitAge = 0;
      this.settleDigits();
      this.formed = true;
      this.onFormed();
      return;
    }
    const c = this.centre();
    this.rockets.push({ x0: this.spot.x, y0: this.spot.y, x: this.spot.x, y: this.spot.y, tx: c.x, ty: c.y, t: 0, dur: 0.85, hero: true });
  }

  firework(x: number, y: number) {
    if (this.still || this.rockets.length > 8) return;
    const x0 = x + (this.w / 2 - x) * 0.25;
    this.rockets.push({ x0, y0: this.h, x: x0, y: this.h, tx: x, ty: y, t: 0, dur: 0.5 + (0.45 * (this.h - y)) / this.h, hero: false });
  }

  /* ---------------- simulation ---------------- */

  private step(dt: number) {
    this.time += dt;

    for (const r of this.rockets) {
      r.t = Math.min(1, r.t + dt / r.dur);
      const e = 1 - Math.pow(1 - r.t, 2.2);
      r.x = r.x0 + (r.tx - r.x0) * e + Math.sin(r.t * 9) * 3 * (1 - r.t);
      r.y = r.y0 + (r.ty - r.y0) * e;
      if (r.t >= 1) {
        if (r.hero) this.burstIntoDigits();
        else this.burst(r.x, r.y);
      }
    }
    this.rockets = this.rockets.filter((r) => r.t < 1);

    for (const s of this.shells) {
      s.age += dt;
      const drag = Math.exp(-(s.kind === "willow" ? 1.5 : 2.3) * dt);
      const g = (s.kind === "willow" ? 85 : 55) * dt;
      const p = s.p;
      for (let i = 0; i < p.length; i += 4) {
        p[i + 2] *= drag;
        p[i + 3] = p[i + 3] * drag + g;
        p[i] += p[i + 2] * dt;
        p[i + 1] += p[i + 3] * dt;
      }
    }
    this.shells = this.shells.filter((s) => s.age < s.life);

    if (this.digitAge >= 0 && !this.still) this.stepDigits(dt);

    if (this.time > this.nextAuto) {
      this.nextAuto = this.time + (this.digitAge < 7 ? 0.55 + Math.random() * 0.5 : 3 + Math.random() * 3);
      const side = Math.random() < 0.5 ? 0.06 + Math.random() * 0.24 : 0.7 + Math.random() * 0.24;
      this.firework(this.w * side, this.h * (0.08 + Math.random() * 0.34));
    }
  }

  private stepDigits(dt: number) {
    this.digitAge += dt;
    const d = this.digits;
    const { x: mx, y: my } = this.pointer;
    const reach = 58;
    for (let i = 0; i < d.length; i += STRIDE) {
      const pull = this.digitAge - d[i + 6];
      if (pull < 0) {
        const drag = Math.exp(-2.6 * dt);
        d[i + 2] *= drag;
        d[i + 3] = d[i + 3] * drag + 40 * dt;
      } else {
        const k = 10 + Math.min(1, pull) * 46;
        const damp = Math.exp(-1.75 * Math.sqrt(k) * dt);
        d[i + 2] = (d[i + 2] + (d[i + 4] - d[i]) * k * dt) * damp;
        d[i + 3] = (d[i + 3] + (d[i + 5] - d[i + 1]) * k * dt) * damp;
        const dx = d[i] - mx;
        const dy = d[i + 1] - my;
        const q = dx * dx + dy * dy;
        if (q < reach * reach && q > 0.01) {
          const len = Math.sqrt(q);
          const f = ((1 - len / reach) * 2600 * dt) / len;
          d[i + 2] += dx * f;
          d[i + 3] += dy * f;
        }
      }
      d[i] += d[i + 2] * dt;
      d[i + 1] += d[i + 3] * dt;
    }
    if (!this.formed && this.digitAge > 1.9) {
      this.formed = true;
      this.onFormed();
    }
  }

  private burst(x: number, y: number) {
    const [c1, c2] = SHELLS[Math.floor(Math.random() * SHELLS.length)];
    const kind: Kind = (["peony", "rings", "rings", "willow"] as const)[Math.floor(Math.random() * 4)];
    const size = Math.min(this.w, this.h, 900) * (0.3 + Math.random() * 0.14);
    const n = this.w < 700 ? 150 : 240;
    const p = new Float32Array(n * 4);
    const speed = size * (kind === "willow" ? 1.6 : 2.5);
    const tilt = Math.random() * Math.PI;
    for (let i = 0; i < n; i++) {
      let a = Math.random() * TAU;
      let v = Math.sqrt(Math.random());
      let squash = 1;
      if (kind === "rings") {
        // Four clean ridges, slightly oval like a fingertip.
        const ring = i % 4;
        a = ((Math.floor(i / 4) * 4 + ring * 0.9) / n) * TAU;
        v = 0.34 + ring * 0.22;
        squash = 0.78;
      }
      const vx = Math.cos(a) * v * squash;
      const vy = Math.sin(a) * v;
      p[i * 4] = x;
      p[i * 4 + 1] = y;
      p[i * 4 + 2] = (kind === "rings" ? vx * Math.cos(tilt) - vy * Math.sin(tilt) : vx) * speed;
      p[i * 4 + 3] = (kind === "rings" ? vx * Math.sin(tilt) + vy * Math.cos(tilt) : vy) * speed;
    }
    this.shells.push({ x, y, age: 0, life: kind === "willow" ? 2.4 : 1.7, size, c1, c2, kind, n, p });
    if (this.shells.length > 14) this.shells.shift();
  }

  private burstIntoDigits() {
    this.digitAge = 0;
    this.nextAuto = this.time + 0.9;
    const c = this.centre();
    const d = this.digits;
    const reach = Math.min(this.w, this.h) * 1.9;
    for (let i = 0; i < d.length; i += STRIDE) {
      const a = Math.random() * TAU;
      const v = Math.sqrt(Math.random()) * reach;
      d[i] = c.x;
      d[i + 1] = c.y;
      d[i + 2] = Math.cos(a) * v;
      d[i + 3] = Math.sin(a) * v;
      d[i + 6] = 0.55 + Math.random() * 0.5;
    }
    this.shells.push({ x: c.x, y: c.y, age: 0, life: 1.5, size: Math.min(this.w, this.h) * 0.7, c1: GOLD, c2: CREAM, kind: "peony", n: 0, p: new Float32Array(0) });
  }

  /* ---------------- the numbers ---------------- */

  private tall() {
    return this.w / this.h < 0.85;
  }

  private centre() {
    return { x: this.w / 2, y: this.h * (this.tall() ? 0.34 : 0.335) };
  }

  /** Draws "2027" off screen, measures how deep each pixel sits inside the
      strokes, and keeps the pixels on evenly spaced depths: ridge lines. */
  private buildDigits() {
    const { w, h } = this;
    const lines = this.tall() ? ["20", "27"] : ["2027"];
    const off = document.createElement("canvas");
    // Measured finer than the screen, so curves come out smooth.
    const fine = this.tall() ? 2 : 1.6;
    off.width = Math.ceil(w * fine);
    off.height = Math.ceil(h * 0.62 * fine); // the numbers never reach lower
    const o = off.getContext("2d", { willReadFrequently: true })!;
    o.scale(fine, fine);
    const font = (px: number) => `800 expanded ${px}px "Archivo Variable", Arial, sans-serif`;
    o.font = font(100);
    const widest = Math.max(...lines.map((l) => o.measureText(l).width));
    const boxW = Math.min(w * (this.tall() ? 0.8 : 0.78), 1040);
    const boxH = h * (this.tall() ? 0.46 : 0.42);
    const cap = 0.7; // digit height as a share of the font size
    const gap = 0.12;
    const px = Math.min((boxW / widest) * 100, boxH / (lines.length * cap + (lines.length - 1) * gap));
    o.font = font(px);
    o.textAlign = "center";
    o.textBaseline = "alphabetic";
    o.fillStyle = "#fff";
    const c = this.centre();
    const total = px * (lines.length * cap + (lines.length - 1) * gap);
    lines.forEach((l, i) => o.fillText(l, c.x, c.y - total / 2 + px * cap + i * px * (cap + gap)));

    const W = off.width;
    const H = off.height;
    const src = o.getImageData(0, 0, W, H).data;
    const depth = new Float32Array(W * H);
    for (let i = 0; i < depth.length; i++) depth[i] = src[i * 4 + 3] > 127 ? 1e6 : 0;
    const D = Math.SQRT2;
    for (let y = 1; y < H - 1; y++)
      for (let x = 1; x < W - 1; x++) {
        const i = y * W + x;
        if (depth[i]) depth[i] = Math.min(depth[i], depth[i - 1] + 1, depth[i - W] + 1, depth[i - W - 1] + D, depth[i - W + 1] + D);
      }
    let deepest = 0;
    for (let y = H - 2; y > 0; y--)
      for (let x = W - 2; x > 0; x--) {
        const i = y * W + x;
        if (!depth[i]) continue;
        depth[i] = Math.min(depth[i], depth[i + 1] + 1, depth[i + W] + 1, depth[i + W + 1] + D, depth[i + W - 1] + D);
        if (depth[i] > deepest) deepest = depth[i];
      }

    const rings = Math.max(2, Math.min(5, Math.round(deepest / fine / 5)));
    const space = deepest / rings;
    const apart = (this.tall() ? 2.5 : 2.9) * fine;
    const cols = Math.ceil(W / apart) + 2;
    const grid = new Int32Array(cols * (Math.ceil(H / apart) + 2)).fill(-1);
    // True when no kept point is closer than one bead's width.
    const free = (x: number, y: number, cx: number, cy: number) => {
      for (let v = cy - 1; v <= cy + 1; v++)
        for (let u = cx - 1; u <= cx + 1; u++) {
          const at = grid[v * cols + u];
          if (at >= 0 && (pts[at] - x) ** 2 + (pts[at + 1] - y) ** 2 < apart * apart) return false;
        }
      return true;
    };
    const pts: number[] = [];
    const tones: number[] = [];
    for (let y = 1; y < H - 1; y++)
      for (let x = 1; x < W - 1; x++) {
        const v = depth[y * W + x];
        if (!v) continue;
        const ring = Math.floor(v / space);
        if (ring >= rings || Math.abs(v - (ring * space + 1.4)) > 0.55) continue;
        const cx = Math.floor(x / apart) + 1;
        const cy = Math.floor(y / apart) + 1;
        if (!free(x, y, cx, cy)) continue;
        grid[cy * cols + cx] = pts.length;
        pts.push(x, y);
        tones.push(ring === 0 ? 0 : ring === 1 ? 1 : 2);
      }

    // Shuffle so a cap, if it ever applies, thins evenly.
    const n = pts.length / 2;
    const order = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const keep = order.slice(0, 7000).sort((a, b) => tones[a] - tones[b]);
    this.digits = new Float32Array(keep.length * STRIDE);
    this.tone = new Uint8Array(keep.length);
    keep.forEach((k, i) => {
      this.digits[i * STRIDE + 4] = pts[k * 2] / fine;
      this.digits[i * STRIDE + 5] = pts[k * 2 + 1] / fine;
      this.tone[i] = tones[k];
    });
  }

  private settleDigits() {
    const d = this.digits;
    for (let i = 0; i < d.length; i += STRIDE) {
      d[i] = d[i + 4];
      d[i + 1] = d[i + 5];
    }
  }

  /* ---------------- drawing ---------------- */

  private draw() {
    const { ctx, w, h, dpr } = this;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, w, h);

    this.drawLight();

    ctx.globalCompositeOperation = "lighter";
    if (this.charge > 0) {
      const s = Math.min(w, h) * (0.5 + this.charge * 0.7);
      ctx.globalAlpha = this.charge * 0.42;
      ctx.drawImage(this.glow.get(GOLD)!, this.spot.x - s / 2, this.spot.y - s / 2, s, s);
      ctx.globalAlpha = 1;
    }
    this.drawShells();
    this.drawRockets();
    if (this.digitAge >= 0) this.drawDigits();
  }

  private drawShells() {
    const { ctx } = this;
    ctx.lineCap = "round";
    for (const s of this.shells) {
      const t = s.age / s.life;
      const flash = Math.max(0, 1 - s.age / 0.5);
      if (flash > 0) {
        const g = s.size * 1.7;
        ctx.globalAlpha = flash * flash * 0.7;
        ctx.drawImage(this.glow.get(s.c1)!, s.x - g / 2, s.y - g / 2, g, g);
      }
      if (!s.n) continue;
      const fade = t < 0.45 ? 1 : 1 - (t - 0.45) / 0.55;
      const tail = s.kind === "willow" ? 0.2 : 0.1;
      for (let half = 0; half < 2; half++) {
        ctx.globalAlpha = fade;
        ctx.strokeStyle = css(half ? s.c2 : s.c1);
        ctx.lineWidth = half ? 1.5 : 2.2;
        ctx.beginPath();
        for (let i = half; i < s.n; i += 2) {
          if (t > 0.6 && Math.random() < 0.35) continue; // crackle out
          const k = i * 4;
          ctx.moveTo(s.p[k], s.p[k + 1]);
          ctx.lineTo(s.p[k] - s.p[k + 2] * tail - 0.1, s.p[k + 1] - s.p[k + 3] * tail);
        }
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  private drawRockets() {
    const { ctx } = this;
    for (const r of this.rockets) {
      const big = r.hero ? 1.8 : 1;
      const dx = r.tx - r.x0;
      const dy = r.ty - r.y0;
      const len = Math.hypot(dx, dy) || 1;
      const tail = (1 - r.t) * 120 * big + 14;
      const bx = r.x - (dx / len) * tail;
      const by = r.y - (dy / len) * tail;
      const g = ctx.createLinearGradient(r.x, r.y, bx, by);
      g.addColorStop(0, css(CREAM));
      g.addColorStop(0.3, css(GOLD, 0.6));
      g.addColorStop(1, css(GOLD, 0));
      ctx.strokeStyle = g;
      ctx.lineWidth = 2.2 * big;
      ctx.beginPath();
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(bx, by);
      ctx.stroke();
      const s = 46 * big;
      ctx.drawImage(this.glow.get(GILT)!, r.x - s / 2, r.y - s / 2, s, s);
    }
  }

  private drawDigits() {
    const { ctx, tone, digits: d } = this;
    const colours = [css(CREAM), css(GILT), css(GOLD, 0.92)];
    const moving = this.digitAge < 1.2;
    const size = this.w < 700 ? 1.75 : 2.15;
    let current = -1;
    for (let i = 0; i < tone.length; i++) {
      if (tone[i] !== current) {
        current = tone[i];
        ctx.fillStyle = colours[current];
      }
      const k = i * STRIDE;
      ctx.fillRect(d[k] - size / 2, d[k + 1] - size / 2, size, size);
      if (moving) ctx.fillRect(d[k] - d[k + 2] * 0.012, d[k + 1] - d[k + 3] * 0.012, size * 0.8, size * 0.8);
    }
    if (this.still) return;
    // A slow glint crosses the numbers every few seconds.
    const span = this.w + 500;
    const glint = ((this.time * 260) % (span * 1.8)) - 250;
    ctx.fillStyle = "rgba(255,255,255,.85)";
    for (let i = 0; i < tone.length; i++) {
      const k = i * STRIDE;
      const off = Math.abs(d[k] + d[k + 1] * 0.35 - glint);
      if (off < 46) ctx.fillRect(d[k] - 1.2, d[k + 1] - 1.2, 2.4, 2.4);
    }
  }

  /** The horizon is one huge fingertip. Drawn once per size. */
  private drawRidges() {
    const { w, h, ridges, light } = this;
    const k = Math.min(this.dpr, 1.5);
    for (const c of [ridges, light]) {
      c.width = Math.round(w * k);
      c.height = Math.round(h * k);
    }
    const r = ridges.getContext("2d")!;
    r.setTransform(k, 0, 0, k, 0, 0);
    const cx = w * 0.5;
    const top = h * (this.tall() ? 0.82 : 0.8);
    const rx = Math.max(w * 0.62, 420);
    const ry = h * 0.62;
    const cy = top + ry;
    const gap = this.tall() ? 11 : 14;
    r.lineCap = "round";
    r.lineWidth = this.tall() ? 3 : 4;
    r.strokeStyle = css(GILT);
    for (let i = 0; ry - i * gap > 20; i++) {
      const s = 1 - (i * gap) / ry;
      let pen = false;
      r.beginPath();
      for (let a = Math.PI; a <= TAU + 0.001; a += 0.006) {
        const wob = 1 + 0.022 * Math.sin(a * 5 + i * 0.34) + 0.012 * Math.sin(a * 11 - i * 0.5);
        const x = cx + Math.cos(a) * rx * s * wob;
        const y = cy + Math.sin(a) * ry * s * wob;
        // Real ridges stop and start; leave a few short breaks.
        const broken = Math.sin(a * 17 + i * 2.4) > 0.993;
        if (broken || y > h + 10) pen = false;
        else if (pen) r.lineTo(x, y);
        else {
          r.moveTo(x, y);
          pen = true;
        }
      }
      r.stroke();
    }
    r.globalCompositeOperation = "destination-in";
    const fade = r.createLinearGradient(0, top, 0, h);
    fade.addColorStop(0, "rgba(0,0,0,1)");
    fade.addColorStop(1, "rgba(0,0,0,.35)");
    r.fillStyle = fade;
    r.fillRect(0, 0, w, h);
    r.globalCompositeOperation = "source-over";
  }

  private drawLight() {
    const { ctx, w, h } = this;
    ctx.globalAlpha = 0.1;
    ctx.drawImage(this.ridges, 0, 0, w, h);
    const lit = this.shells.filter((s) => s.age < 1.1);
    if (!lit.length && this.charge <= 0 && !this.rockets.length) {
      ctx.globalAlpha = 1;
      return;
    }
    const l = this.light.getContext("2d")!;
    const k = this.light.width / w;
    l.setTransform(k, 0, 0, k, 0, 0);
    l.globalCompositeOperation = "source-over";
    l.clearRect(0, 0, w, h);
    l.globalCompositeOperation = "lighter";
    const cast = (c: RGB, x: number, y: number, size: number, a: number) => {
      l.globalAlpha = a;
      l.drawImage(this.glow.get(c)!, x - size / 2, y - size / 2, size, size);
    };
    const reach = Math.max(w * 1.1, h);
    for (const s of lit) cast(s.c1, s.x, h * 0.84, reach * (s.n ? 1 : 1.8), Math.pow(1 - s.age / 1.1, 1.6));
    if (this.charge > 0) cast(GOLD, this.spot.x, h * 0.86, reach * 1.2, this.charge * 0.7);
    l.globalAlpha = 1;
    l.globalCompositeOperation = "destination-in";
    l.drawImage(this.ridges, 0, 0, w, h);
    ctx.globalAlpha = 1;
    ctx.drawImage(this.light, 0, 0, w, h);
    ctx.globalAlpha = 1;
  }
}

function glowSprite(c: RGB) {
  const s = document.createElement("canvas");
  s.width = s.height = 256;
  const g = s.getContext("2d")!;
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, css(c, 0.95));
  r.addColorStop(0.18, css(c, 0.5));
  r.addColorStop(0.5, css(c, 0.13));
  r.addColorStop(1, css(c, 0));
  g.fillStyle = r;
  g.fillRect(0, 0, 256, 256);
  return s;
}
