export type HeroSnowController = {
  resize: () => void;
  start: () => void;
  stop: () => void;
  destroy: () => void;
};

/** Hero-scoped snowfall (adapted from the Christmas prototype). */
export function createHeroSnow(
  canvas: HTMLCanvasElement,
  container: HTMLElement,
): HeroSnowController {
  const context = canvas.getContext("2d");
  if (!context) {
    return {
      resize: () => {},
      start: () => {},
      stop: () => {},
      destroy: () => {},
    };
  }
  const ctx = context;

  let W = 0;
  let Hh = 0;
  let dpr = 1;
  let base = 0;
  let raf: number | null = null;
  let last = 0;
  let density = 0.75;
  const targetDensity = 0.85;
  let lights = 0;
  const targetLights = 0.52;
  let wind = 0;

  type Flake = {
    x: number;
    y: number;
    z: number;
    near: boolean;
    crystal: boolean;
    r: number;
    a: number;
    vy: number;
    ph: number;
    sw: number;
    vis: number;
    rot: number;
  };

  type Orb = {
    x: number;
    y: number;
    r: number;
    s: HTMLCanvasElement;
    a: number;
    vx: number;
    vy: number;
    ph: number;
  };

  const flakes: Flake[] = [];
  const orbs: Orb[] = [];

  const softSprite = (() => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const g = c.getContext("2d");
    if (!g) return c;
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, "rgba(255,255,255,1)");
    gr.addColorStop(0.35, "rgba(255,255,255,.88)");
    gr.addColorStop(0.6, "rgba(255,255,255,.22)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    return c;
  })();

  const crystalSprite = (() => {
    const c = document.createElement("canvas");
    const size = 48;
    c.width = size;
    c.height = size;
    const g = c.getContext("2d");
    if (!g) return c;
    const cx = size / 2;
    const cy = size / 2;
    const arms = 6;
    g.strokeStyle = "rgba(255,255,255,0.92)";
    g.lineCap = "round";
    for (let a = 0; a < arms; a++) {
      const ang = (a / arms) * Math.PI * 2;
      const len = 18;
      g.lineWidth = 1.1;
      g.beginPath();
      g.moveTo(cx, cy);
      g.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      g.stroke();
      const branch = len * 0.42;
      const bx = cx + Math.cos(ang) * branch;
      const by = cy + Math.sin(ang) * branch;
      const side = ang + Math.PI / 2;
      g.lineWidth = 0.75;
      g.beginPath();
      g.moveTo(bx, by);
      g.lineTo(bx + Math.cos(side) * 5, by + Math.sin(side) * 5);
      g.stroke();
      g.beginPath();
      g.moveTo(bx, by);
      g.lineTo(bx - Math.cos(side) * 5, by - Math.sin(side) * 5);
      g.stroke();
    }
    const gr = g.createRadialGradient(cx, cy, 0, cx, cy, 6);
    gr.addColorStop(0, "rgba(255,255,255,0.95)");
    gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr;
    g.beginPath();
    g.arc(cx, cy, 5, 0, Math.PI * 2);
    g.fill();
    return c;
  })();

  const orbSprite = (color: string) => {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const g = c.getContext("2d");
    if (!g) return c;
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, color.replace("A", ".9"));
    gr.addColorStop(0.55, color.replace("A", ".45"));
    gr.addColorStop(1, color.replace("A", "0"));
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    return c;
  };

  const ORBS = [
    "rgba(236,186,92,A)",
    "rgba(255,236,205,A)",
    "rgba(199,57,75,A)",
    "rgba(70,160,120,A)",
  ].map(orbSprite);

  function flake(anyY: boolean): Flake {
    const z = Math.random();
    const near = z > 0.9;
    const crystal = z > 0.55 && Math.random() > 0.35;
    return {
      x: Math.random() * W,
      y: anyY ? Math.random() * Hh : -12 - Math.random() * 60,
      z,
      near,
      crystal,
      r: near ? 5 + Math.random() * 8 : crystal ? 2.2 + z * 3.2 : 0.7 + z * 1.8,
      a: near ? 0.14 + Math.random() * 0.22 : crystal ? 0.35 + z * 0.45 : 0.38 + z * 0.48,
      vy: near ? 1.4 + Math.random() * 0.7 : 0.28 + z * 1.02,
      ph: Math.random() * 6.28,
      sw: 0.3 + Math.random() * 0.9,
      vis: 0,
      rot: Math.random() * 6.28,
    };
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    W = Math.max(1, rect.width);
    Hh = Math.max(1, rect.height);
    canvas.width = W * dpr;
    canvas.height = Hh * dpr;
    canvas.style.width = `${W}px`;
    canvas.style.height = `${Hh}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    base = Math.round((W * Hh) / 8200);
    const max = Math.round(base * 2.8);
    while (flakes.length < max) flakes.push(flake(true));
    flakes.length = max;
    if (!orbs.length) {
      for (let i = 0; i < 12; i++) {
        orbs.push({
          x: Math.random(),
          y: Math.random(),
          r: 22 + Math.random() * 70,
          s: ORBS[i % ORBS.length]!,
          a: 0.08 + Math.random() * 0.14,
          vx: (Math.random() - 0.5) * 0.00012,
          vy: -(0.00004 + Math.random() * 0.0001),
          ph: Math.random() * 6.28,
        });
      }
    }
  }

  function frame(t: number) {
    const dt = Math.min(3, (t - (last || t)) / 16.67 || 1);
    last = t;
    density += (targetDensity - density) * 0.035 * dt;
    lights += (targetLights - lights) * 0.03 * dt;
    wind *= Math.pow(0.93, dt);
    ctx.clearRect(0, 0, W, Hh);

    if (lights > 0.01) {
      ctx.globalCompositeOperation = "lighter";
      for (const o of orbs) {
        o.x += o.vx * dt;
        o.y += o.vy * dt;
        o.ph += 0.012 * dt;
        if (o.y < -0.1) o.y = 1.1;
        if (o.x < -0.1) o.x = 1.1;
        if (o.x > 1.1) o.x = -0.1;
        ctx.globalAlpha = o.a * lights * (0.75 + 0.25 * Math.sin(o.ph));
        const d = o.r * 2;
        ctx.drawImage(o.s, o.x * W + wind * 6 - o.r, o.y * Hh - o.r, d, d);
      }
      ctx.globalCompositeOperation = "source-over";
    }

    const active = Math.floor(base * density);
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i]!;
      f.vis += ((i < active ? 1 : 0) - f.vis) * 0.04 * dt;
      if (f.vis < 0.01) continue;
      f.ph += 0.011 * dt;
      f.y += f.vy * dt;
      f.x += (Math.sin(f.ph) * f.sw * 0.45 + wind * (0.25 + f.z * 1.1)) * dt;
      if (f.y > Hh + 12) {
        Object.assign(f, flake(false), { vis: f.vis });
      }
      if (f.x > W + 20) f.x = -20;
      else if (f.x < -20) f.x = W + 20;
      const s = f.r * (f.crystal ? 2.4 : 2.6);
      const stretch = f.crystal ? 0 : Math.min(60, Math.abs(wind) * (0.6 + f.z * 2.4));
      const img = f.crystal ? crystalSprite : softSprite;
      ctx.globalAlpha = f.a * f.vis;
      if (f.near) {
        ctx.filter = `blur(${1.2 + f.r * 0.15}px)`;
      } else {
        ctx.filter = "none";
      }
      if (f.crystal) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot + Math.sin(f.ph) * 0.08);
        ctx.drawImage(img, -s / 2, -s / 2, s, s);
        ctx.restore();
      } else {
        ctx.drawImage(
          img,
          f.x - s / 2 - (wind > 0 ? stretch : 0),
          f.y - s / 2,
          s + stretch,
          s,
        );
      }
      ctx.filter = "none";
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }

  resize();

  return {
    resize,
    start() {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    },
    stop() {
      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    },
    destroy() {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
    },
  };
}