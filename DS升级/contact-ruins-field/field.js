/*
 * Contact · 海底遗迹信号场
 * ---------------------------------------------------------------------------
 * 与旧版（CODEX升级/project-contact-ruins-signal-field.html）的差别：
 *   旧版 = 在 2D 画布上画一个剪影，再用等距网格点把它填满。
 *   本版 = 先在三维里搭一座废墟，再用透视投影把它"扫"成点阵。
 *
 * 每个点都带：世界坐标 / 法线 / 尺寸 / 基础透明度 / 材质 / 信号相位。
 * 深度、雾、视差、受光、材质语法全部由这些属性派生，而不是靠换一张遮罩图。
 */
(() => {
  'use strict';

  // ---------------------------------------------------------------------------
  // 0. 环境
  // ---------------------------------------------------------------------------
  const canvas = document.getElementById('ruins');
  const ctx = canvas.getContext('2d', { alpha: false });
  const statusEl = document.getElementById('status');
  const pauseBtn = document.getElementById('btn-pause');

  const MQ_REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = MQ_REDUCED.matches;
  // ?still=1：只画一帧，供截图与低性能环境使用
  const STILL = new URLSearchParams(location.search).has('still');
  const FRAMES = Number(new URLSearchParams(location.search).get('frames') || 0);
  const isStatic = () => reduced || STILL;

  let W = 0, H = 0, CX = 0, CY = 0, DPR = 1, FOCAL = 1;
  let running = true;
  let visible = true;
  let startedAt = 0;
  let lastFrame = 0;

  // ---------------------------------------------------------------------------
  // 1. 调色板：石 / 金属 / 铜 / 信号 / 暖微光 / 沉积 / 附生
  // ---------------------------------------------------------------------------
  const PAL = [
    [152, 170, 166], // 0 石灰青
    [112, 130, 127], // 1 暗石
    [100, 124, 112], // 2 旧金属绿
    [150, 102, 66],  // 3 暗铜（裸线 / 断口）
    [126, 238, 216], // 4 冷信号
    [255, 198, 140], // 5 暖微光
    [88, 106, 120],  // 6 沉积
    [96, 150, 132],  // 7 附生物
  ];
  const ALPHA_STEPS = 7;
  const NBINS = PAL.length * ALPHA_STEPS;
  const STYLES = [];
  for (let c = 0; c < PAL.length; c++) {
    for (let a = 0; a < ALPHA_STEPS; a++) {
      const al = (a + 0.55) / ALPHA_STEPS;
      STYLES.push(`rgba(${PAL[c][0]},${PAL[c][1]},${PAL[c][2]},${al.toFixed(3)})`);
    }
  }

  // ---------------------------------------------------------------------------
  // 2. 数学 / 噪声
  // ---------------------------------------------------------------------------
  let seed = 20261129;
  function rnd() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function rr(a, b) { return a + (b - a) * rnd(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(t) { return t * t * (3 - 2 * t); }

  function hash2(x, y) {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function noise2(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = smooth(xf), v = smooth(yf);
    return lerp(
      lerp(hash2(xi, yi), hash2(xi + 1, yi), u),
      lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), u),
      v
    );
  }

  // 相机
  const CAM = { x: 0, y: 0.9, z: 0, yaw: 0, pitch: -0.012, baseYaw: 0, basePitch: -0.012 };
  const ptr = { x: -9999, y: -9999, active: false };

  // ---------------------------------------------------------------------------
  // 3. 地形
  // ---------------------------------------------------------------------------
  function seabedY(x, z) {
    const base = -3.0 - 0.017 * (z - 8);
    const d =
      0.52 * Math.sin(x * 0.19 + 1.1) * Math.exp(-z * 0.012) +
      0.30 * Math.sin(x * 0.47 - z * 0.24) +
      0.14 * Math.sin(x * 1.15 + z * 0.55);
    const mound = 0.62 * Math.exp(-((x - 0.6) * (x - 0.6) / 110 + (z - 20) * (z - 20) / 120));
    const ridge = 2.6 * Math.exp(-((z - 56) * (z - 56)) / 130) * (0.55 + 0.45 * Math.sin(x * 0.11 + 0.7));
    const raw = base + d + mound + ridge;
    // 遗址脚下被压平的一块台地，让柱础 / 台基落在同一层
    const terrace = clamp(
      1.35 * Math.exp(-(((x - 0.6) / 11) * ((x - 0.6) / 11) + ((z - 19.5) / 9) * ((z - 19.5) / 9))),
      0, 1
    );
    return lerp(raw, -2.45, terrace);
  }

  // ---------------------------------------------------------------------------
  // 4. 点仓库
  // ---------------------------------------------------------------------------
  const A = {
    x: [], y: [], z: [],
    nx: [], ny: [], nz: [],
    s: [], a: [], c: [], ph: [],
  };

  const DOT = 0.058;

  function add(x, y, z, nx, ny, nz, size, alpha, color, phase) {
    A.x.push(x); A.y.push(y); A.z.push(z);
    A.nx.push(nx); A.ny.push(ny); A.nz.push(nz);
    A.s.push(size); A.a.push(alpha); A.c.push(color);
    A.ph.push(phase === undefined ? -1 : phase);
  }

  // 石质点：随机轻微缩小 / 变暗，避免机械的等距感
  function stone(x, y, z, nx, ny, nz, alpha, phase) {
    const n = noise2(x * 1.7 + 3.1, y * 1.7 + z * 0.4);
    if (n > 0.9) return;                        // 风化缺口
    let c = 0;
    if (n < 0.18) c = 1;                         // 暗石
    if (ny > 0.55 && rnd() < 0.1) c = 7;         // 顶面附生
    if (rnd() < 0.04) c = 3;                     // 锈蚀点
    add(x, y, z, nx, ny, nz,
      DOT * rr(0.72, 1.28),
      alpha * rr(0.62, 1.2) * 1.75,
      c, phase);
  }

  // ---------------------------------------------------------------------------
  // 5. 图元
  // ---------------------------------------------------------------------------

  /** 沿折线扫出管状表面（拱券、缆线、断壁都用它） */
  function tubeAlong(pts, radius, opt) {
    const alpha = opt.alpha;
    const stepL = opt.stepL || 0.16;
    const angStep = Math.max(0.18, 0.13 / Math.max(0.2, radius));
    const jitter = opt.jitter || 0.02;

    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
      const len = Math.hypot(dx, dy, dz);
      if (len < 1e-5) continue;
      const tx = dx / len, ty = dy / len, tz = dz / len;

      let ax = 0, ay = 1, az = 0;
      if (Math.abs(ty) > 0.9) { ax = 1; ay = 0; az = 0; }
      let ux = ty * az - tz * ay;
      let uy = tz * ax - tx * az;
      let uz = tx * ay - ty * ax;
      const ul = Math.hypot(ux, uy, uz) || 1;
      ux /= ul; uy /= ul; uz /= ul;
      const vx = ty * uz - tz * uy;
      const vy = tz * ux - tx * uz;
      const vz = tx * uy - ty * ux;

      const rings = Math.max(2, Math.ceil(len / stepL));
      for (let r = 0; r <= rings; r++) {
        const t = r / rings;
        const cx = a[0] + dx * t;
        const cy = a[1] + dy * t;
        const cz = a[2] + dz * t;
        const rc = radius * (1 - 0.5 * jitter);

        for (let ang = 0; ang < Math.PI * 2; ang += angStep) {
          const ca = Math.cos(ang), sa = Math.sin(ang);
          const nX = ux * ca + vx * sa;
          const nY = uy * ca + vy * sa;
          const nZ = uz * ca + vz * sa;
          if (nZ > 0.25) continue;                    // 背面剔除
          if (rnd() < 0.08) continue;

          stone(cx + nX * rc, cy + nY * rc, cz + nZ * rc, nX, nY, nZ,
            alpha * rr(0.55, 1.05), opt.phase);
        }
      }
    }
  }

  /** 砌石墙：按块抽样，砖缝留空，缺块由噪声决定 */
  function masonry(cx, cy, cz, w, h, opt) {
    const bw = opt.bw || 1.15;
    const bh = opt.bh || 0.62;
    const mortar = opt.mortar == null ? 0.085 : opt.mortar;
    const alpha = opt.alpha;
    const rows = Math.max(1, Math.round(h / bh));
    const rh = h / rows;
    const cols = Math.max(1, Math.round(w / bw));
    const cw = w / cols;

    for (let r = 0; r < rows; r++) {
      const y0 = cy - h / 2 + r * rh;
      const half = (r % 2) * 0.5;

      for (let c = -1; c <= cols; c++) {
        const x0 = cx - w / 2 + (c + half) * cw + mortar;
        const x1 = x0 + cw - mortar * 2;
        if (x1 < cx - w / 2 || x0 > cx + w / 2) continue;

        const blockNoise = noise2(c * 0.83 + 4.2, r * 1.37 + 0.5);
        if (blockNoise > (opt.missing || 0.9)) continue;
        const density = 0.72 + 0.28 * noise2(c * 0.31 + 9.1, r * 0.71);

        for (let y = y0 + mortar; y < y0 + rh - mortar * 0.8; y += 0.145) {
          for (let x = Math.max(x0, cx - w / 2); x < Math.min(x1, cx + w / 2); x += 0.145) {
            if (rnd() > density) continue;
            stone(x + rr(-0.012, 0.012), y + rr(-0.012, 0.012), cz + rr(-0.05, 0.05),
              0, 0, -1,
              alpha * (0.8 + 0.4 * noise2(x * 2.1, y * 2.1)), undefined);
          }
        }
      }
    }
  }

  /** 石鼓柱：分段圆面，可断顶 */
  function drumColumn(x, z, r, height, opt) {
    const y0 = seabedY(x, z) - (opt.bury || 0.35);
    const drums = Math.max(2, Math.round(height / 0.95));
    const dh = height / drums;
    const broken = opt.broken || 0;
    const alpha = opt.alpha;
    const lean = opt.lean || 0;
    const angStep = Math.max(0.09, 0.1 / r);

    for (let d = 0; d < drums; d++) {
      const yb = y0 + d * dh;
      if (broken && d > broken) continue;
      const isTop = d === drums - 1 || (broken && d === broken);
      const yt = yb + dh;

      for (let ang = Math.PI - 1.32; ang <= Math.PI + 1.32; ang += angStep) {
        const sa = Math.sin(ang), ca = Math.cos(ang);
        const px = x + r * sa + lean * (yb - y0) * 0.12;
        const pz = z + r * ca;

        let lim = yt - 0.05;
        if (isTop) {
          const jag = 0.55 + 0.45 * noise2(ang * 2.4, d * 3.1);
          lim = yb + dh * jag;
        }

        for (let y = yb + 0.07; y < lim; y += 0.1) {
          // 两处横向裂缝，代替太规则的每段接缝
          if (Math.abs(y - (y0 + height * 0.38)) < 0.06 && rnd() < 0.72) continue;
          if (Math.abs(y - (y0 + height * 0.71)) < 0.05 && rnd() < 0.6) continue;
          const aj = ang + rr(-0.012, 0.012);
          // 竖向凹槽：让柱身读起来像被打磨过的石头，而不是一根噪点柱
          const flute = 0.72 + 0.34 * Math.sin(ang * 3.1 + x * 0.7);
          stone(x + r * Math.sin(aj) + rr(-0.01, 0.01),
            y + rr(-0.014, 0.014),
            z + r * Math.cos(aj) + rr(-0.01, 0.01),
            Math.sin(aj), 0, Math.cos(aj),
            alpha * (0.82 + 0.34 * noise2(d * 1.7, x * 0.6)) * flute * rr(0.6, 1.1), undefined);
        }
      }
    }
  }

  /** 碎块堆 */
  function rubble(cx, cz, spread, count, alpha) {
    const baseY = seabedY(cx, cz);
    for (let i = 0; i < count; i++) {
      const r = rr(0.18, 0.62) * (1 - 0.45 * rnd());
      const ang = rnd() * Math.PI * 2;
      const rad = Math.sqrt(rnd()) * spread;
      const px = cx + Math.cos(ang) * rad;
      const pz = cz + Math.sin(ang) * rad * 0.7;
      const py = seabedY(px, pz) - 0.05;
      const sy = Math.sin(rnd() * Math.PI * 0.9);
      for (let k = 0; k < 26; k++) {
        const a2 = rnd() * Math.PI * 2;
        const b2 = rnd() * Math.PI * 0.5;
        const nx = Math.cos(a2) * Math.cos(b2);
        const ny = Math.sin(b2);
        const nz = Math.sin(a2) * Math.cos(b2);
        if (nz > 0.2) continue;
        stone(px + nx * r, py + ny * r * 0.7 + sy * 0.1, pz + nz * r,
          nx, ny, nz, alpha * rr(0.4, 1), undefined);
      }
    }
  }

  /** 悬垂缆线 */
  function cable(ax, ay, az, bx, by, bz, sag, alpha, color) {
    const pts = [];
    const n = 16;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      pts.push([
        lerp(ax, bx, t),
        lerp(ay, by, t) - Math.sin(Math.PI * t) * sag,
        lerp(az, bz, t),
      ]);
    }
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[i + 1];
      for (let k = 0; k < 7; k++) {
        const t = k / 7;
        const x = lerp(a[0], b[0], t);
        const y = lerp(a[1], b[1], t);
        const z = lerp(a[2], b[2], t);
        add(x, y, z, 0, 1, -0.4, DOT * rr(0.5, 0.95), alpha * rr(0.5, 1), color, -1);
        if (rnd() < 0.06) add(x, y, z, 0, 1, -0.4, DOT * 1.7, alpha * 1.4, color, -1);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 6. 场景
  // ---------------------------------------------------------------------------
  const RUIN = { cx: 0.6, cz: 19.5 };
  let FLOOR = -2.4;

  function buildFar() {
    // 远景巨构：分列拱门两侧，中间留出黑暗，让拱券真的"开"着
    const z = 50;
    const bands = [[-24, -7.5], [10.5, 25]];
    for (const band of bands) {
      for (let x = band[0]; x < band[1]; x += 0.5) {
        const edge = Math.min(x - band[0], band[1] - x);
        const top = 8.5 + 4.2 * noise2(x * 0.18 + 2.7, 1.3) + Math.min(1, edge / 3) * 3.5;
        for (let y = seabedY(x, z) - 0.5; y < top; y += 0.5) {
          if (rnd() > 0.38) continue;
          const strata = 0.5 + 0.5 * Math.sin(y * 1.5 + 3 * noise2(x * 0.12, y * 0.06));
          add(x + rr(-0.1, 0.1), y, z + rr(-1.4, 1.4),
            0, 0, -1, DOT * rr(1.8, 2.8), 0.2 * strata * rr(0.5, 1.1), 1, -1);
        }
      }
    }

    // 中景断墙：左侧塌掉的墙体，顶边由噪声决定
    const wz = 34;
    for (let x = -15.5; x < -2.2; x += 0.34) {
      const top = FLOOR + 1.2 + 4.6 * noise2(x * 0.33 + 1.1, 2.2) + 1.2 * noise2(x * 0.9, 5.5);
      for (let y = seabedY(x, wz) - 0.8; y < top; y += 0.34) {
        if (rnd() > 0.55) continue;
        if (noise2(x * 0.7 + 4.1, y * 0.7) > 0.88) continue;
        add(x + rr(-0.08, 0.08), y, wz + rr(-0.5, 0.5),
          0, 0, -1, DOT * rr(0.7, 1.2), 0.2 * rr(0.5, 1.1), 1, -1);
      }
    }
  }

  function buildPodium() {
    const steps = [
      { w: 11.0, h: 0.5, z: RUIN.cz + 1.2, y: FLOOR + 0.26 },
      { w: 8.6, h: 0.46, z: RUIN.cz + 0.55, y: FLOOR + 0.78 },
    ];
    for (const s of steps) {
      masonry(RUIN.cx, s.y, s.z, s.w, s.h,
        { alpha: 0.3, bw: 1.4, bh: s.h, mortar: 0.05, missing: 0.86 });
      for (let x = -s.w / 2; x < s.w / 2; x += 0.16) {
        for (let z = -0.55; z <= 0.05; z += 0.13) {
          if (rnd() > 0.42) continue;
          stone(RUIN.cx + x, s.y + s.h / 2 + rr(0, 0.06), s.z + z, 0, 1, 0, 0.2 * rr(0.5, 1), undefined);
        }
      }
    }
    // 台基边缘的塌块，打断那条太直的水平线
    for (let i = 0; i < 26; i++) {
      const x = rr(-6.6, 6.6);
      rubble(RUIN.cx + x, RUIN.cz + 1.4 + rr(-0.2, 0.5), 0.5, 1, 0.32);
    }
  }

  function buildArch() {
    const a = 0.46;
    const R = 4.2;
    const spring = FLOOR + 3.35;
    // 两条腿
    tubeAlong([[RUIN.cx - R, FLOOR - 0.6, RUIN.cz], [RUIN.cx - R, spring + 0.1, RUIN.cz]], 0.56,
      { alpha: a, stepL: 0.13, stepA: 0.32 });
    tubeAlong([[RUIN.cx + R, FLOOR - 0.6, RUIN.cz], [RUIN.cx + R, spring + 0.1, RUIN.cz]], 0.56,
      { alpha: a, stepL: 0.13, stepA: 0.32 });
    // 拱券：连续券面 + 券石缝 + 两块掉落的楔石
    const segments = [[0, 0.6], [0.78, 2.0], [2.18, Math.PI]];
    for (const seg of segments) {
      const pts = [];
      const n = Math.max(6, Math.ceil((seg[1] - seg[0]) / 0.02));
      for (let i = 0; i <= n; i++) {
        const phi = seg[0] + (seg[1] - seg[0]) * (i / n);
        const u = (phi / Math.PI) * 17;
        const joint = Math.abs(u - Math.round(u)) < 0.06 ? -0.055 : 0;
        const r = R + joint + 0.1 * (noise2(phi * 2.3, 1.7) - 0.5);
        pts.push([RUIN.cx + Math.cos(phi) * r, spring + Math.sin(phi) * r, RUIN.cz]);
      }
      tubeAlong(pts, 0.38, { alpha: 0.6, stepL: 0.09, stepA: 0.36 });
    }
    // 拱肩砌体
    for (let k = 0; k < 2; k++) {
      const sx = RUIN.cx + (k === 0 ? -1 : 1) * (R + 0.72);
      drumColumn(sx, RUIN.cz - 0.15, 0.42, 2.0 + k * 0.4, { alpha: 0.3, bury: 0.2 });
    }
  }

  function buildColumns() {
    drumColumn(-6.3, 17.6, 0.62, 6.4, { alpha: 0.46 });
    drumColumn(-2.55, 21.8, 0.55, 3.9, { alpha: 0.4, broken: 3 });
    drumColumn(6.5, 18.2, 0.6, 7.1, { alpha: 0.44 });
    drumColumn(8.6, 22.6, 0.5, 2.6, { alpha: 0.34, broken: 1 });

    // 柱头：只留右柱，左柱直接承梁（更像塌过的遗址）
    masonry(6.5, seabedY(6.5, 18.2) - 0.35 + 7.1 + 0.34, 18.2, 1.9, 0.76,
      { alpha: 0.45, bw: 1.0, bh: 0.76, mortar: 0.06, missing: 0.88 });
    rubble(6.5, 18.2, 0.8, 3, 0.34);
  }

  function buildBeams() {
    // 断掉的檐梁：正好压在左柱顶上，右端塌落
    const leftTop = seabedY(-6.3, 17.6) - 0.35 + 6.4;
    masonry(-4.85, leftTop - 0.82, 18.2, 3.2, 0.7,
      { alpha: 0.42, bw: 1.05, bh: 0.7, mortar: 0.05, missing: 0.8 });
    // 落到地上的那段
    const fallen = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      fallen.push([4.0 + t * 3.6, FLOOR + 0.55 - t * 0.12, 16.4 - t * 2.4]);
    }
    tubeAlong(fallen, 0.38, { alpha: 0.42, stepL: 0.16, stepA: 0.36, jitter: 0.03 });
    // 落在拱前的短梁
    masonry(-1.0, FLOOR + 0.75, 17.4, 2.6, 0.55, { alpha: 0.3, bw: 1.3, bh: 0.55, missing: 0.8 });
  }

  function buildRubble() {
    rubble(-6.6, 18.6, 1.6, 7, 0.36);
    rubble(-2.4, 21.0, 1.3, 5, 0.3);
    rubble(3.4, 17.2, 2.1, 8, 0.32);
    rubble(6.8, 19.4, 1.5, 6, 0.3);
    rubble(1.0, 15.6, 2.6, 6, 0.24);
  }

  function buildCables() {
    cable(-6.3, FLOOR + 6.15, 17.6, -2.55, FLOOR + 3.9, 21.8, 1.5, 0.5, 2);
    cable(-2.55, FLOOR + 3.9, 21.8, RUIN.cx - 3.6, FLOOR + 3.3, RUIN.cz, 0.9, 0.46, 3);
    cable(RUIN.cx + 4.2, FLOOR + 3.2, RUIN.cz, 6.5, FLOOR + 6.9, 18.2, 1.1, 0.4, 2);
    // 落到地面的缆线，通向中央终端
    const g = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      g.push([2.2 - t * 2.2, seabedY(1.0, 18.2) + 0.16 + Math.sin(t * 9) * 0.05, 18.2 - t * 1.2]);
    }
    for (let i = 0; i < g.length - 1; i++) {
      const a = g[i], b = g[i + 1];
      for (let k = 0; k < 6; k++) {
        const t = k / 6;
        add(lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t),
          0, 1, -0.3, DOT * 0.8, 0.5 * rr(0.5, 1), 3, -1);
      }
    }
  }

  function buildTotem() {
    const cx = RUIN.cx + 0.1;
    const cy = FLOOR + 3.15;
    const cz = RUIN.cz + 1.5;
    const tilt = -0.05;

    const rings = [
      { r: 1.98, step: 0.055, alpha: 0.9, gaps: [[0.42, 0.58]] },
      { r: 1.46, step: 0.05, alpha: 0.64, gaps: [[0.05, 0.16], [0.72, 0.82]] },
      { r: 0.98, step: 0.045, alpha: 0.76, gaps: [] },
    ];
    rings.forEach((ring, ri) => {
      for (let a = 0; a < Math.PI * 2; a += ring.step) {
        const u = a / (Math.PI * 2);
        let skip = false;
        for (const g of ring.gaps) if (u > g[0] && u < g[1]) skip = true;
        if (skip) continue;
        if (rnd() < 0.12) continue;
        const x = cx + Math.cos(a) * ring.r;
        const y = cy + Math.sin(a) * ring.r * (1 + tilt * Math.cos(a));
        add(x + rr(-0.02, 0.02), y + rr(-0.02, 0.02), cz + rr(-0.03, 0.03),
          0, 0, -1,
          DOT * rr(0.85, 1.5),
          ring.alpha * rr(0.55, 1),
          4, u + ri * 0.21);
      }
    });

    // 环外刻度
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + 0.1;
      if (rnd() < 0.25) continue;
      for (let k = 0; k < 3; k++) {
        const r = 2.2 + k * 0.12;
        add(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz,
          0, 0, -1, DOT * 0.8, 0.5, 4, (i / 16) + k * 0.02);
      }
    }

    // 核心
    for (let i = 0; i < 130; i++) {
      const a = rnd() * Math.PI * 2;
      const r = Math.sqrt(rnd()) * 0.46;
      add(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz + rr(-0.12, 0.12),
        0, 0, -1, DOT * rr(0.5, 1.2), rr(0.5, 1), i % 9 === 0 ? 5 : 4, rnd());
    }

    // 从核心垂下的信号
    for (let i = 0; i < 40; i++) {
      add(cx + rr(-0.18, 0.18), cy - rr(0.35, 1.5), cz + rr(-0.06, 0.06),
        0, 0, -1, DOT * rr(0.4, 0.9), rr(0.1, 0.42), 4, rnd());
    }

    window.__totem = { cx, cy, cz };
  }

  function buildForeground() {
    // 左前景：巨大的断壁，几乎只剩轮廓
    const z = 8.2, x = -5.6;
    tubeAlong([
      [x, seabedY(x, z) - 1.2, z],
      [x - 0.2, FLOOR + 3.0, z + 0.3],
      [x - 0.5, FLOOR + 7.5, z + 0.1],
      [x - 0.3, FLOOR + 11.0, z - 0.2],
    ], 1.55, { alpha: 0.34, stepL: 0.22, stepA: 0.55 });

    // 右前景：残壁被画框切掉一半
    const rx = 5.2, rz = 8.0;
    tubeAlong([
      [rx, seabedY(rx, rz) - 1.2, rz],
      [rx + 0.4, FLOOR + 2.8, rz + 0.2],
      [rx + 0.7, FLOOR + 7.0, rz + 0.1],
    ], 1.6, { alpha: 0.2, stepL: 0.26, stepA: 0.62 });

    // 底部沉积：把柱脚埋掉
    for (let i = 0; i < 900; i++) {
      const px = rr(-14, 12);
      const pz = rr(12, 26);
      const py = seabedY(px, pz) + rr(-0.05, 0.28);
      if (rnd() > 0.7) continue;
      add(px, py, pz, 0, 1, 0, DOT * rr(0.6, 1.4), 0.17 * rr(0.4, 1), 6, -1);
    }

    // 近景的乱石，给画面一个前层
    rubble(2.2, 11.5, 1.8, 6, 0.26);
    rubble(-2.6, 12.4, 1.5, 5, 0.22);

    // 一处还没彻底冷掉的断口
    for (let i = 0; i < 26; i++) {
      const a = rnd() * Math.PI * 2;
      const r = rr(0.1, 0.55);
      add(2.35 + Math.cos(a) * r, FLOOR + 0.52 + Math.sin(a) * r * 0.6, 20.2 + rr(-0.2, 0.2),
        0, 1, -0.4, DOT * rr(0.6, 1.2), rr(0.22, 0.62), 5, -1);
    }
  }

  function buildSeabed() {
    const step = 7;
    const yStart = Math.floor(H * 0.34);
    for (let sy = yStart; sy < H; sy += step) {
      const offset = (Math.round(sy / step) % 2) * step * 0.5;
      for (let sx = offset; sx < W; sx += step) {
        const rx = (sx - CX) / FOCAL;
        const ry = -(sy - CY) / FOCAL;
        const denom = ry - 0.017;
        if (denom >= -0.0005) continue;
        const t = (-2.6 - CAM.y) / denom;
        if (!(t > 1.8 && t < 95)) continue;
        const wx = CAM.x + rx * t;
        const wz = CAM.z + t;
        if (wz > 78) continue;
        const wy = seabedY(wx, wz);
        const ripple = 0.5 + 0.5 * Math.sin(wz * 1.5 + Math.sin(wx * 0.42) * 1.6);
        // 沉积波纹：沟里留空，避免整片像雪花
        if (ripple > 0.72 && rnd() < 0.55) continue;
        if (rnd() > 0.8) continue;
        add(wx + rr(-0.1, 0.1), wy + 0.02, wz + rr(-0.1, 0.1),
          0, 1, 0,
          DOT * rr(0.45, 0.95) * clamp(t / 26, 0.8, 1.5),
          (0.08 + 0.13 * ripple) * rr(0.6, 1.15) * clamp(1.9 - t / 30, 0.7, 1.6),
          rnd() < 0.06 ? 7 : 6,
          -1);
      }
    }
  }

  function build() {
    seed = 20261129;
    for (const k of Object.keys(A)) A[k].length = 0;
    window.__totem = null;

    FLOOR = seabedY(RUIN.cx, RUIN.cz);
    buildFar();
    buildSeabed();
    buildPodium();
    buildArch();
    buildColumns();
    buildBeams();
    buildRubble();
    buildCables();
    buildTotem();
    buildForeground();

    const n = A.x.length;
    P = {
      n,
      x: Float32Array.from(A.x), y: Float32Array.from(A.y), z: Float32Array.from(A.z),
      nx: Float32Array.from(A.nx), ny: Float32Array.from(A.ny), nz: Float32Array.from(A.nz),
      s: Float32Array.from(A.s), a: Float32Array.from(A.a), c: Uint8Array.from(A.c),
      ph: Float32Array.from(A.ph),
    };
    OFF = { x: new Float32Array(n), y: new Float32Array(n) };
    canvas.dataset.points = String(n);
  }

  // ---------------------------------------------------------------------------
  // 7. 运行状态
  // ---------------------------------------------------------------------------
  let P = { n: 0, x: new Float32Array(0), y: new Float32Array(0), z: new Float32Array(0), nx: new Float32Array(0), ny: new Float32Array(0), nz: new Float32Array(0), s: new Float32Array(0), a: new Float32Array(0), c: new Uint8Array(0), ph: new Float32Array(0) };
  let OFF = { x: new Float32Array(0), y: new Float32Array(0) };

  const snow = [];
  const echoes = [];
  let time = 0;
  let reveal = 0;
  let lastEchoAt = -99;
  let paused = false;
  let staticRaf = 0;
  // 自适应质量：连续掉帧就按比例抽稀点，保证滚动时不抢主线程
  let quality = 1;
  let frameAcc = 0;
  let frameCount = 0;

  function seedSnow() {
    snow.length = 0;
    const count = W < 700 ? 260 : 520;
    for (let i = 0; i < count; i++) {
      snow.push({
        x: rr(-22, 22), y: rr(-3.5, 13), z: rr(3, 46),
        v: rr(0.06, 0.26), a: rr(0.05, 0.4), s: rr(0.5, 1.5), ph: rr(0, 6.28),
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 8. 尺寸
  // ---------------------------------------------------------------------------
  function resize() {
    W = canvas.clientWidth || window.innerWidth;
    H = canvas.clientHeight || window.innerHeight;
    DPR = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    CX = W / 2;
    CY = H / 2;
    // 窄屏放宽视角，保证遗迹整体入画
    const fit = clamp((W / H) / 1.5, 0.5, 1);
    FOCAL = H * fit;
    build();
    seedSnow();
  }

  // ---------------------------------------------------------------------------
  // 9. 绘制
  // ---------------------------------------------------------------------------
  const bins = Array.from({ length: NBINS }, () => []);

  function drawBackdrop() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#04141d');
    g.addColorStop(0.42, '#051721');
    g.addColorStop(0.78, '#03101a');
    g.addColorStop(1, '#020a10');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    const t = window.__totem;
    if (t) {
      const sx = CX + (t.cx / t.cz) * FOCAL;
      const sy = CY - ((t.cy - CAM.y) / t.cz) * FOCAL;
      const r = FOCAL * 0.34;
      const rg = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
      rg.addColorStop(0, 'rgba(64,148,142,0.20)');
      rg.addColorStop(0.42, 'rgba(38,96,102,0.09)');
      rg.addColorStop(1, 'rgba(4,18,26,0)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, W, H);
    }

    // 海底的体量：一层极淡的沉积反光，免得地面只剩散点
    const fy = CY + ((CAM.y + 2.45) / 12) * FOCAL;
    const fg = ctx.createRadialGradient(CX, fy, 0, CX, fy, W * 0.62);
    fg.addColorStop(0, 'rgba(16,40,44,0.26)');
    fg.addColorStop(0.5, 'rgba(9,26,32,0.13)');
    fg.addColorStop(1, 'rgba(4,16,22,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(0, 0, W, H);
  }

  function drawShafts() {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const drift = Math.sin(time * 0.11) * 0.03;
    for (let i = 0; i < 3; i++) {
      const x0 = W * (0.18 + i * 0.21) + drift * W;
      const w0 = W * (0.05 + i * 0.014);
      const w1 = w0 * 2.6;
      const gg = ctx.createLinearGradient(x0, 0, x0 + w0 * 1.2, H * 0.95);
      gg.addColorStop(0, `rgba(126,196,196,${0.05 - i * 0.008})`);
      gg.addColorStop(0.45, `rgba(96,168,176,${0.022 - i * 0.004})`);
      gg.addColorStop(1, 'rgba(60,110,120,0)');
      ctx.fillStyle = gg;
      ctx.beginPath();
      ctx.moveTo(x0 - w0, -20);
      ctx.lineTo(x0 + w0, -20);
      ctx.lineTo(x0 + w0 + w1, H * 0.95);
      ctx.lineTo(x0 - w0 + w1 * 0.6, H * 0.95);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawPoints() {
    const n = P.n;
    if (!n) return;
    for (let i = 0; i < NBINS; i++) bins[i].length = 0;

    const cy = Math.cos(CAM.yaw), sy = Math.sin(CAM.yaw);
    const cp = Math.cos(CAM.pitch), sp = Math.sin(CAM.pitch);
    const focal = FOCAL;
    const camX = CAM.x, camY = CAM.y, camZ = CAM.z;
    const px = ptr.x, py = ptr.y;
    const ptrOn = ptr.active && px > -999;
    const R = 96, R2 = R * R;
    const echoCount = echoes.length;
    const sweepLine = isStatic() ? H + 80 : lerp(-60, H + 80, reveal);

    for (let i = 0; i < n; i++) {
      if (quality < 0.999 && ((Math.imul(i, 2654435761) >>> 8) % 1000) / 1000 > quality) continue;
      const vx = P.x[i] - camX;
      const vy = P.y[i] - camY;
      const vz = P.z[i] - camZ;

      const rx = vx * cy + vz * sy;
      const rz = -vx * sy + vz * cy;
      const ry2 = vy * cp - rz * sp;
      const rz2 = vy * sp + rz * cp;
      if (rz2 < 0.8) continue;

      const k = focal / rz2;
      const sx = CX + rx * k;
      const sy2 = CY - ry2 * k;
      if (sx < -30 || sx > W + 30 || sy2 < -30 || sy2 > H + 30) continue;

      let vis = 1;
      if (sy2 > sweepLine) {
        const d = sy2 - sweepLine;
        vis = d < 34 ? 1 - d / 34 : 0;
        if (vis <= 0.01) continue;
      }

      const lam = 0.42 + 0.58 * Math.max(0, P.nx[i] * -0.32 + P.ny[i] * 0.86 + P.nz[i] * -0.38);
      const fog = Math.exp(-Math.max(0, rz2 - 6) * 0.015);
      let alpha = P.a[i] * lam * fog * vis;

      const ph = P.ph[i];
      if (ph >= 0) {
        const act = clamp((time - 1.1) * 0.55, 0, 1);
        const live = ph < act ? 1 : 0.18;
        const wave = 0.62 + 0.38 * Math.sin(time * 1.9 - ph * 7.2);
        alpha *= live * wave;
      }

      let ox = OFF.x[i], oy = OFF.y[i];
      if (ptrOn) {
        const dx = sx - px, dy = sy2 - py;
        const d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1;
          const f = 1 - d / R;
          const push = f * f * 5.2;
          ox += (dx / d) * push;
          oy += (dy / d) * push;
          alpha *= 1 + f * 0.9;
        }
      }
      OFF.x[i] = ox * 0.855;
      OFF.y[i] = oy * 0.855;

      for (let e = 0; e < echoCount; e++) {
        const ec = echoes[e];
        const ex = sx - ec.sx, ey = sy2 - ec.sy;
        const d = Math.sqrt(ex * ex + ey * ey);
        const band = Math.abs(d - ec.r);
        if (band < 26) alpha += (1 - band / 26) * ec.power * 0.55;
      }

      if (alpha <= 0.006) continue;

      const size = clamp(P.s[i] * k, 0.55, 3.2);
      const ai = Math.min(ALPHA_STEPS - 1, (alpha * ALPHA_STEPS) | 0);
      bins[P.c[i] * ALPHA_STEPS + ai].push(sx + ox, sy2 + oy, size);
    }

    for (let b = 0; b < NBINS; b++) {
      const arr = bins[b];
      if (!arr.length) continue;
      ctx.fillStyle = STYLES[b];
      ctx.beginPath();
      for (let i = 0; i < arr.length; i += 3) {
        const s = arr[i + 2];
        ctx.rect(arr[i] - s * 0.5, arr[i + 1] - s * 0.5, s, s);
      }
      ctx.fill();
    }
  }

  function drawSnow() {
    const cy = Math.cos(CAM.yaw), sy = Math.sin(CAM.yaw);
    const cp = Math.cos(CAM.pitch), sp = Math.sin(CAM.pitch);
    for (let i = 0; i < snow.length; i++) {
      const s = snow[i];
      const vx = s.x - CAM.x, vy = s.y - CAM.y, vz = s.z - CAM.z;
      const rx = vx * cy + vz * sy;
      const rz = -vx * sy + vz * cy;
      const ry2 = vy * cp - rz * sp;
      const rz2 = vy * sp + rz * cp;
      if (rz2 < 0.9) continue;
      const k = FOCAL / rz2;
      const sx = CX + rx * k;
      const sy2 = CY - ry2 * k;
      if (sx < 0 || sx > W || sy2 < 0 || sy2 > H) continue;
      const a = s.a * clamp(1.4 - rz2 / 40, 0.25, 1.2);
      if (a <= 0.01) continue;
      ctx.fillStyle = `rgba(186,222,220,${a.toFixed(3)})`;
      const sz = clamp(s.s * k * 0.8, 0.5, 1.9);
      ctx.fillRect(sx, sy2, sz, sz);
    }
  }

  function drawEchoRings() {
    for (let e = 0; e < echoes.length; e++) {
      const ec = echoes[e];
      if (ec.power <= 0.01) continue;
      ctx.fillStyle = `rgba(126,238,216,${(ec.power * 0.5).toFixed(3)})`;
      const count = 96;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2;
        const dash = i % 3 === 0 ? 1.8 : 1;
        ctx.fillRect(ec.sx + Math.cos(ang) * ec.r, ec.sy + Math.sin(ang) * ec.r, dash, dash);
      }
    }
  }

  function drawPointer() {
    if (!ptr.active) return;
    const t = time;
    ctx.save();
    ctx.strokeStyle = 'rgba(150,226,214,0.30)';
    ctx.lineWidth = 1;
    const r = 34;
    for (let k = 0; k < 2; k++) {
      const start = t * (k ? -0.6 : 0.9) + k * 1.4;
      ctx.beginPath();
      ctx.arc(ptr.x, ptr.y, r - k * 7, start, start + 1.05);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(150,226,214,0.16)';
    ctx.beginPath();
    ctx.moveTo(ptr.x - 14, ptr.y); ctx.lineTo(ptr.x - 5, ptr.y);
    ctx.moveTo(ptr.x + 5, ptr.y); ctx.lineTo(ptr.x + 14, ptr.y);
    ctx.moveTo(ptr.x, ptr.y - 14); ctx.lineTo(ptr.x, ptr.y - 5);
    ctx.moveTo(ptr.x, ptr.y + 5); ctx.lineTo(ptr.x, ptr.y + 14);
    ctx.stroke();
    ctx.restore();
  }

  function updateEchoes(dt) {
    for (let i = echoes.length - 1; i >= 0; i--) {
      const e = echoes[i];
      e.r += e.speed * dt;
      e.power -= dt * 0.55;
      if (e.power <= 0) echoes.splice(i, 1);
    }
    // 自动回声：遗迹每隔一阵自己应答一次
    if (!isStatic() && time - lastEchoAt > 11 && time > 4) {
      spawnEchoAtTotem(0.85);
      lastEchoAt = time;
    }
  }

  function spawnEchoAtTotem(power) {
    const t = window.__totem;
    if (!t) return;
    const rz = t.cz - CAM.z;
    echoes.push({
      sx: CX + ((t.cx - CAM.x) / rz) * FOCAL,
      sy: CY - ((t.cy - CAM.y) / rz) * FOCAL,
      r: 6, speed: 190, power,
    });
  }

  function spawnEchoAtPointer() {
    echoes.push({ sx: ptr.x, sy: ptr.y, r: 4, speed: 240, power: 1 });
    if (echoes.length > 4) echoes.shift();
  }

  function drawTotemGlow() {
    const t = window.__totem;
    if (!t) return;
    const rz = t.cz - CAM.z;
    if (rz < 1) return;
    const sx = CX + ((t.cx - CAM.x) / rz) * FOCAL;
    const sy = CY - ((t.cy - CAM.y) / rz) * FOCAL;
    const r = FOCAL * 0.15;
    const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, r);
    g.addColorStop(0, 'rgba(158,255,238,0.20)');
    g.addColorStop(0.32, 'rgba(92,214,202,0.09)');
    g.addColorStop(1, 'rgba(60,150,150,0)');
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = g;
    ctx.fillRect(sx - r, sy - r, r * 2, r * 2);
    ctx.restore();
  }

  function render() {
    drawBackdrop();
    drawShafts();
    drawPoints();
    drawTotemGlow();
    drawSnow();
    drawEchoRings();
    drawPointer();
  }

  // ---------------------------------------------------------------------------
  // 10. 主循环
  // ---------------------------------------------------------------------------
  function tickFrame(now) {
    const t = (now - startedAt) / 1000;
    const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0.016);
    lastFrame = now;
    time = t;

    if (!isStatic()) {
      reveal = clamp((t - 0.15) / 1.5, 0, 1);
      CAM.yaw = CAM.baseYaw + Math.sin(t * 0.13) * 0.012 + (ptr.active ? (ptr.x - CX) / CX * 0.022 : 0);
      CAM.pitch = CAM.basePitch + Math.cos(t * 0.17) * 0.006 + (ptr.active ? (ptr.y - CY) / CY * 0.013 : 0);
      for (const s of snow) {
        s.y -= s.v * dt * 2.2;
        s.x += Math.sin(t * 0.5 + s.ph + s.y * 0.2) * dt * 0.28;
        if (s.y < -3.6) { s.y = 13; s.x = rr(-22, 22); s.z = rr(3, 46); }
      }
      updateEchoes(dt);

      frameAcc += dt;
      frameCount += 1;
      if (frameCount >= 80) {
        const avg = frameAcc / frameCount;
        if (avg > 0.026 && quality > 0.5) quality = Math.max(0.5, quality - 0.15);
        else if (avg < 0.019 && quality < 1) quality = Math.min(1, quality + 0.05);
        frameAcc = 0;
        frameCount = 0;
      }
    }

    render();
  }

  function tick(now) {
    if (!running) return;
    tickFrame(now);
    requestAnimationFrame(tick);
  }

  function drawStatic() {
    reveal = 1;
    time = 6.4;
    CAM.yaw = ptr.active ? (ptr.x - CX) / CX * 0.016 : 0;
    CAM.pitch = CAM.basePitch + (ptr.active ? (ptr.y - CY) / CY * 0.01 : 0);
    render();
  }

  // ---------------------------------------------------------------------------
  // 11. 交互
  // ---------------------------------------------------------------------------
  function onPointerMove(e) {
    const rect = canvas.getBoundingClientRect();
    ptr.x = e.clientX - rect.left;
    ptr.y = e.clientY - rect.top;
    ptr.active = true;
    if (isStatic()) requestStatic();
  }
  function onPointerLeave() {
    ptr.active = false;
    if (isStatic()) requestStatic();
  }
  function onPointerDown(e) {
    onPointerMove(e);
    spawnEchoAtPointer();
    flashStatus('回声已发出');
    if (isStatic()) requestStatic();
  }

  let statusTimer = 0;
  function flashStatus(msg) {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.classList.add('on');
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => statusEl.classList.remove('on'), 1400);
  }

  function requestStatic() {
    if (!isStatic()) return;
    cancelAnimationFrame(staticRaf);
    staticRaf = requestAnimationFrame(() => {
      drawStatic();
    });
  }

  // ---------------------------------------------------------------------------
  // 12. 启动
  // ---------------------------------------------------------------------------
  resize();
  startedAt = performance.now();
  lastFrame = startedAt;

  if (new URLSearchParams(location.search).has('debug') && statusEl) {
    statusEl.textContent = `${P.n} pts / ${isStatic() ? 'static' : 'animated'}`;
    statusEl.classList.add('on');
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointerleave', onPointerLeave);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      echoes.length = 0;
      flashStatus('信号已重聚');
      if (isStatic()) requestStatic();
    }
    if (e.key === 'Enter') {
      spawnEchoAtPointer();
      flashStatus('回声已发出');
      if (isStatic()) requestStatic();
    }
  });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      resize();
      if (isStatic()) requestStatic();
    }, 160);
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      running = false;
    } else if (!paused && !isStatic()) {
      running = true;
      startedAt = performance.now() - time * 1000;
      lastFrame = performance.now();
      requestAnimationFrame(tick);
    }
  });

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      paused = !paused;
      pauseBtn.setAttribute('aria-pressed', String(paused));
      pauseBtn.textContent = paused ? '继续' : '暂停';
      if (paused) {
        running = false;
      } else {
        running = true;
        startedAt = performance.now() - time * 1000;
        lastFrame = performance.now();
        requestAnimationFrame(tick);
      }
    });
  }

  const onReducedChange = () => {
    reduced = MQ_REDUCED.matches;
    if (reduced) {
      running = false;
      cancelAnimationFrame(staticRaf);
      drawStatic();
    } else {
      running = true;
      startedAt = performance.now() - time * 1000;
      lastFrame = performance.now();
      requestAnimationFrame(tick);
    }
  };
  if (MQ_REDUCED.addEventListener) MQ_REDUCED.addEventListener('change', onReducedChange);

  if (isStatic()) {
    drawStatic();
  } else if (FRAMES > 0) {
    // ?frames=N：只跑 N 帧，供无头截图验证动画路径
    let n = 0;
    const step = (now) => {
      tickFrame(now);
      n += 1;
      if (n < FRAMES) requestAnimationFrame(step);
      else {
        running = false;
        document.documentElement.dataset.frames = String(n);
      }
    };
    requestAnimationFrame(step);
  } else {
    requestAnimationFrame(tick);
  }

  window.__ruinsDebug = () => ({ points: P.n, echoes: echoes.length, running });
})();
