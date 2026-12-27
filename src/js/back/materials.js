/* ---------- 紙・テープ・はんこなどの素材 ---------- */
function paperBg(c, kind, col) {
  const key = kind + col + W + "x" + H;
  if (!tex[key]) {
    const k = document.createElement("canvas");
    k.width = W;
    k.height = H;
    const g = k.getContext("2d"),
      q = rng(29);
    g.fillStyle = col;
    g.fillRect(0, 0, W, H);
    /* むら */
    for (let i = 0; i < 150; i++) {
      const x = q() * W,
        y = q() * H,
        r = 60 + q() * 240,
        gr = g.createRadialGradient(x, y, 0, x, y, r),
        d = q() < 0.5;
      gr.addColorStop(0, d ? "rgba(60,40,20,.018)" : "rgba(255,255,255,.035)");
      gr.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = gr;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    /* 繊維と粒 */
    const n = kind === "kraft" ? 26000 : 13000;
    for (let i = 0; i < n; i++) {
      const x = q() * W,
        y = q() * H,
        a = q() * 6.3,
        l = 2 + q() * (kind === "kraft" ? 14 : 7);
      g.strokeStyle = q() < 0.55 ? "rgba(70,45,20,.17)" : "rgba(255,250,235,.22)";
      g.lineWidth = 0.6 + q() * 1.2;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      g.stroke();
    }
    if (kind === "grid") {
      g.strokeStyle = "rgba(90,130,170,.22)";
      g.lineWidth = 2;
      for (let x = 30; x < W; x += 46) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, H);
        g.stroke();
      }
      for (let y = 30; y < H; y += 46) {
        g.beginPath();
        g.moveTo(0, y);
        g.lineTo(W, y);
        g.stroke();
      }
    }
    if (kind === "chalk")
      for (let i = 0; i < 9000; i++) {
        g.fillStyle = "rgba(255,255,255," + q() * 0.07 + ")";
        g.fillRect(q() * W, q() * H, 1 + q() * 5, 1 + q() * 2);
      }
    tex[key] = k;
  }
  c.drawImage(tex[key], 0, 0);
}
/* ちぎった紙 */
function tornPath(c, x, y, w, h, seed, amp = 9) {
  const q = rng(seed),
    P = [],
    edge = (x0, y0, x1, y1, nx, ny) => {
      const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 17);
      for (let i = 0; i < n; i++) {
        const t = i / n,
          j = (q() - 0.5) * amp * 2;
        P.push([x0 + (x1 - x0) * t + nx * j, y0 + (y1 - y0) * t + ny * j]);
      }
    };
  edge(x, y, x + w, y, 0, 1);
  edge(x + w, y, x + w, y + h, 1, 0);
  edge(x + w, y + h, x, y + h, 0, 1);
  edge(x, y + h, x, y, 1, 0);
  c.beginPath();
  P.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)));
  c.closePath();
}
function torn(c, x, y, w, h, col, seed, a = 0) {
  turn(c, x + w / 2, y + h / 2, a, () => {
    c.save();
    shade(c);
    c.fillStyle = "#fffdf6";
    tornPath(c, x - 5, y - 5, w + 10, h + 10, seed + 1, 10);
    c.fill();
    shade(c, false);
    c.fillStyle = col;
    tornPath(c, x, y, w, h, seed);
    c.fill();
    c.clip();
    c.globalAlpha = 0.5;
    c.fillStyle = c.createPattern(paperTile, "repeat");
    c.fillRect(x - 20, y - 20, w + 40, h + 40);
    c.restore();
  });
}
/* マスキングテープ */
function tape(c, cx, cy, w, a, col, pat = "plain", h = 58) {
  c.save();
  c.translate(cx, cy);
  c.rotate(a);
  const q = rng(Math.round(cx + cy * 7) + 5),
    path = () => {
      c.beginPath();
      c.moveTo(-w / 2, -h / 2);
      c.lineTo(w / 2, -h / 2);
      for (let i = 1; i <= 6; i++) c.lineTo(w / 2 + (i % 2 ? -10 : 2) * q(), -h / 2 + (h * i) / 6);
      c.lineTo(-w / 2, h / 2);
      for (let i = 5; i >= 1; i--) c.lineTo(-w / 2 + (i % 2 ? 10 : -2) * q(), -h / 2 + (h * i) / 6);
      c.closePath();
    };
  path();
  c.globalAlpha = 0.86;
  c.fillStyle = col;
  c.fill();
  c.clip();
  c.globalAlpha = 0.55;
  c.fillStyle = "#fff";
  c.strokeStyle = "#fff";
  if (pat === "stripe") {
    c.lineWidth = 11;
    for (let x = -w; x < w; x += 30) {
      c.beginPath();
      c.moveTo(x, h);
      c.lineTo(x + h, -h);
      c.stroke();
    }
  }
  if (pat === "dot")
    for (let x = -w / 2; x < w / 2; x += 28)
      for (let y = -h / 2; y < h / 2; y += 26)
        dot(c, x + ((y / 26) % 2 ? 14 : 0), y + 12, 6, "#fff");
  if (pat === "check")
    for (let x = -w / 2; x < w / 2; x += 24) {
      c.globalAlpha = 0.3;
      c.fillRect(x, -h / 2, 12, h);
      c.fillRect(-w / 2, x / 3, w, 8);
    }
  c.restore();
}
/* インスタント写真 */
function polaroid(c, i, r, a, marks, { cap = "", b = 24, foot = 70, col = "#fffefa" } = {}) {
  const [x, y, w, h] = r;
  turn(c, x + w / 2, y + h / 2, a, () => {
    c.save();
    shade(c);
    c.fillStyle = col;
    c.fillRect(x - b, y - b, w + b * 2, h + b + foot);
    shade(c, false);
    c.restore();
    photo(c, i, x, y, w, h, marks);
    if (cap) fitText(c, cap, x + w / 2, y + h + foot * 0.68, foot * 0.62, w, INK, PEN, 400);
  });
}
/* ペンの落書き */
function pen(c, col, lw, fn) {
  c.save();
  c.strokeStyle = col;
  c.fillStyle = col;
  c.lineWidth = lw;
  c.lineCap = "round";
  c.lineJoin = "round";
  fn();
  c.restore();
}
const DOODLE = {
  heart(c) {
    c.beginPath();
    c.moveTo(0, 30);
    c.bezierCurveTo(-62, -8, -30, -56, 0, -20);
    c.bezierCurveTo(30, -56, 62, -8, 3, 31);
    c.stroke();
  },
  star(c) {
    c.beginPath();
    for (let i = 0; i <= 10; i++) {
      const a = -1.57 + i * 0.628,
        r = i % 2 ? 18 : 42;
      c[i ? "lineTo" : "moveTo"](Math.cos(a) * r + (i === 10 ? 3 : 0), Math.sin(a) * r);
    }
    c.stroke();
  },
  spark(c) {
    for (let i = 0; i < 8; i++) {
      const a = i * 0.785,
        r = i % 2 ? 30 : 44;
      c.beginPath();
      c.moveTo(Math.cos(a) * 14, Math.sin(a) * 14);
      c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      c.stroke();
    }
  },
  flower(c) {
    for (let i = 0; i < 5; i++) {
      const a = i * 1.257;
      c.beginPath();
      c.ellipse(Math.cos(a) * 25, Math.sin(a) * 25, 21, 15, a, 0, 7);
      c.stroke();
    }
    c.beginPath();
    c.arc(0, 0, 8, 0, 7);
    c.stroke();
  },
  arrow(c) {
    c.beginPath();
    c.moveTo(-70, 20);
    c.bezierCurveTo(-30, -40, 10, 30, 55, -10);
    c.stroke();
    c.beginPath();
    c.moveTo(28, -16);
    c.lineTo(57, -12);
    c.lineTo(48, 16);
    c.stroke();
  },
  loop(c) {
    c.beginPath();
    for (let i = 0; i <= 80; i++) {
      const t = (i / 80) * 4 * 6.283,
        x = -90 + i * 2.25 + Math.sin(t) * 17,
        y = Math.cos(t) * 17;
      c[i ? "lineTo" : "moveTo"](x, y);
    }
    c.stroke();
  },
};
function doodle(c, name, x, y, s, col, a = 0, lw = 6) {
  if (name === "eto") {
    const white = col === "#fff" || col === "#f3f1e7";
    return eto(c, x, y, s, white ? col : INK, a);
  }
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(s, s);
  pen(c, col, lw, () => DOODLE[name](c));
  c.restore();
}
/* はんこ：かすれた印影 */
function hanko(c, x, y, size, a, draw) {
  const k = document.createElement("canvas");
  k.width = k.height = size;
  const g = k.getContext("2d"),
    q = rng(Math.round(x * 3 + y));
  g.save();
  g.translate(size / 2, size / 2);
  draw(g, size);
  g.restore();
  g.globalCompositeOperation = "destination-out";
  for (let i = 0; i < (size * size) / 90; i++) {
    g.fillStyle = "rgba(0,0,0," + (0.25 + q() * 0.6) + ")";
    const s = 1 + Math.pow(q(), 3) * 6;
    g.fillRect(q() * size, q() * size, s, s);
  }
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.globalAlpha = 0.93;
  c.drawImage(k, -size / 2, -size / 2);
  c.restore();
}
const sealMark = (t, col, round) => (g, s) => {
  const r = s * 0.46;
  g.fillStyle = col;
  g.beginPath();
  round ? g.arc(0, 0, r, 0, 7) : g.roundRect(-r, -r, r * 2, r * 2, s * 0.08);
  g.fill();
  g.fillStyle = "#fbf5ea";
  g.textAlign = "center";
  g.textBaseline = "middle";
  const ch = [...t],
    n = ch.length,
    fs = s * (n > 1 ? 0.36 : 0.55);
  g.font = `${fs}px ${PEN}`;
  ch.forEach((v, i) => g.fillText(v, 0, (i - (n - 1) / 2) * fs * 1.05));
};
/* 切手と消印 */
function postage(c, x, y, a, bg) {
  const w = 170,
    h = 210;
  turn(c, x + w / 2, y + h / 2, a, () => {
    c.save();
    shade(c);
    c.fillStyle = "#fffdf6";
    c.fillRect(x, y, w, h);
    shade(c, false);
    for (let i = 0; i <= w; i += 21) {
      dot(c, x + i, y, 7, bg);
      dot(c, x + i, y + h, 7, bg);
    }
    for (let j = 0; j <= h; j += 21) {
      dot(c, x, y + j, 7, bg);
      dot(c, x + w, y + j, 7, bg);
    }
    c.fillStyle = RED;
    c.fillRect(x + 18, y + 18, w - 36, h - 36);
    c.translate(x + w / 2, y + h / 2 - 8);
    eto(c, 0, 0, 0.66, "#fff6e6");
    c.restore();
    small(c, String(YEAR), x + w / 2, y + h - 30, 26, "#fff6e6", 4);
  });
}
function postmark(c, x, y, col) {
  pen(c, col, 4, () => {
    c.globalAlpha = 0.7;
    [78, 62].forEach((r) => {
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.stroke();
    });
    for (let k = -2; k <= 2; k++) {
      c.beginPath();
      for (let i = 0; i <= 30; i++) {
        const px = x + 80 + i * 6,
          py = y + k * 19 + Math.sin(i / 2.4) * 7;
        c[i ? "lineTo" : "moveTo"](px, py);
      }
      c.stroke();
    }
    small(c, String(YEAR), x, y + 2, 34, col, 2);
    small(c, "1.1", x, y + 38, 30, col, 2);
  });
}
/* 押し花ふうの小枝 */
function twig(c, x, y, a, len, stem, bloom, seed) {
  const q = rng(seed);
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.lineCap = "round";
  for (let b = 0; b < 9; b++) {
    const t = 0.28 + b * 0.085,
      sx = Math.sin(t * 2.4) * 18,
      sy = -len * t,
      s = b % 2 ? 1 : -1,
      ex = sx + s * (38 + q() * 64),
      ey = sy - 40 - q() * 60;
    c.strokeStyle = stem;
    c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(sx, sy);
    c.quadraticCurveTo(sx + s * 22, sy - 12, ex, ey);
    c.stroke();
    for (let i = 0; i < 7; i++)
      dot(c, ex + (q() - 0.5) * 44, ey + (q() - 0.5) * 40, 4 + q() * 7, i % 3 ? bloom : "#fffaf0");
  }
  c.strokeStyle = stem;
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(0, 20);
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    c.lineTo(Math.sin(t * 2.4) * 18, -len * t);
  }
  c.stroke();
  c.restore();
}
function roundPhoto(c, i, cx, cy, r, marks, ring = "#fffdf7") {
  c.save();
  shade(c);
  dot(c, cx, cy, r + 18, ring);
  c.restore();
  photo(c, i, cx - r, cy - r, r * 2, r * 2, marks, () => c.arc(cx, cy, r, 0, 7));
}
function scallop(c, x, y, w, h, col, lw, rad = 26) {
  pen(c, col, lw, () => {
    const side = (x0, y0, x1, y1, nx, ny) => {
      const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / (rad * 2));
      for (let i = 0; i < n; i++) {
        const ax = x0 + ((x1 - x0) * i) / n,
          ay = y0 + ((y1 - y0) * i) / n,
          bx = x0 + ((x1 - x0) * (i + 1)) / n,
          by = y0 + ((y1 - y0) * (i + 1)) / n;
        c.beginPath();
        c.moveTo(ax, ay);
        c.quadraticCurveTo((ax + bx) / 2 + nx * rad * 1.5, (ay + by) / 2 + ny * rad * 1.5, bx, by);
        c.stroke();
      }
    };
    side(x, y, x + w, y, 0, -1);
    side(x + w, y, x + w, y + h, 1, 0);
    side(x + w, y + h, x, y + h, 0, 1);
    side(x, y + h, x, y, -1, 0);
  });
}
function bunting(c, x0, x1, y, sag, n) {
  const cols = [CLAY, "#e2b04e", "#7f9a82", "#3f5d7d", "#dd9a8e"],
    at = (t) => [x0 + (x1 - x0) * t, y + Math.sin(t * Math.PI) * sag];
  pen(c, "#8a7458", 5, () => {
    c.beginPath();
    for (let i = 0; i <= 40; i++) {
      const p = at(i / 40);
      c[i ? "lineTo" : "moveTo"](...p);
    }
    c.stroke();
  });
  for (let i = 0; i < n; i++) {
    const [ax, ay] = at((i + 0.1) / n),
      [bx, by] = at((i + 0.9) / n),
      col = cols[i % 5];
    c.save();
    shade(c);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(ax, ay);
    c.lineTo(bx, by);
    c.lineTo((ax + bx) / 2, (ay + by) / 2 + (bx - ax) * 1.15);
    c.closePath();
    c.fill();
    shade(c, false);
    c.clip();
    c.globalAlpha = 0.4;
    c.fillStyle = "#fff";
    c.strokeStyle = "#fff";
    if (i % 3 === 0)
      for (let k = ax; k < bx; k += 26)
        for (let m = 0; m < 6; m++)
          dot(c, k + (m % 2) * 13, Math.min(ay, by) + 12 + m * 24, 6, "#fff");
    else if (i % 3 === 1) {
      c.lineWidth = 9;
      for (let k = ax - 200; k < bx; k += 28) {
        c.beginPath();
        c.moveTo(k, ay + 180);
        c.lineTo(k + 180, ay);
        c.stroke();
      }
    }
    c.restore();
  }
}
function stitch(c, path, col, lw = 6) {
  c.save();
  c.setLineDash([22, 16]);
  c.lineCap = "round";
  c.strokeStyle = col;
  c.lineWidth = lw;
  c.beginPath();
  path();
  c.stroke();
  c.restore();
}
function hills(c, y, amp, col, seed) {
  const q = rng(seed);
  c.save();
  shade(c);
  const P = [];
  for (let x = -30; x <= W + 30; x += 18)
    P.push([x, y + Math.sin((x / W) * 6.3 * 1.1 + seed) * amp + (q() - 0.5) * 10]);
  const path = (d) => {
    c.beginPath();
    P.forEach(([x, yy], i) => (i ? c.lineTo(x, yy + d) : c.moveTo(x, yy + d)));
    c.lineTo(W + 30, H + 30);
    c.lineTo(-30, H + 30);
    c.closePath();
  };
  c.fillStyle = "#fffaf0";
  path(-9);
  c.fill();
  shade(c, false);
  c.fillStyle = col;
  path(0);
  c.fill();
  c.restore();
}
function cutShape(c, pts, col, seed) {
  const q = rng(seed),
    P = [];
  pts.forEach((p, i) => {
    const o = pts[(i + 1) % pts.length],
      n = Math.ceil(Math.hypot(o[0] - p[0], o[1] - p[1]) / 16);
    for (let k = 0; k < n; k++) {
      const t = k / n;
      P.push([
        p[0] + (o[0] - p[0]) * t + (q() - 0.5) * 9,
        p[1] + (o[1] - p[1]) * t + (q() - 0.5) * 9,
      ]);
    }
  });
  const path = () => {
    c.beginPath();
    P.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p)));
    c.closePath();
  };
  c.save();
  shade(c);
  c.fillStyle = col;
  path();
  c.fill();
  shade(c, false);
  c.clip();
  c.globalAlpha = 0.55;
  c.fillStyle = c.createPattern(paperTile, "repeat");
  c.fillRect(0, 0, W, H);
  c.restore();
}
function pin(c, x, y, col) {
  c.save();
  shade(c);
  dot(c, x, y, 24, col);
  shade(c, false);
  dot(c, x - 7, y - 8, 7, "rgba(255,255,255,.65)");
  c.restore();
}
function sheet0(c, x, y, w, h, col, a) {
  turn(c, x + w / 2, y + h / 2, a, () => {
    c.save();
    shade(c);
    c.fillStyle = col;
    c.fillRect(x, y, w, h);
    c.restore();
  });
}
function blobShape(c, cx, cy, rx, ry, col, seed, wob = 0.13) {
  const q = rng(seed),
    n = 9,
    P = [...Array(n)].map((_, i) => {
      const a = (i / n) * 6.283,
        r = 1 + (q() - 0.5) * wob * 2;
      return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r];
    });
  c.fillStyle = col;
  c.beginPath();
  const m = (i) => [(P[i][0] + P[(i + 1) % n][0]) / 2, (P[i][1] + P[(i + 1) % n][1]) / 2];
  c.moveTo(...m(n - 1));
  P.forEach((p, i) => c.quadraticCurveTo(...p, ...m(i)));
  c.closePath();
  c.fill();
}
const washCache = {};
function wash(c, cx, cy, r, col, seed) {
  const key = [col, r, seed].join();
  let k = washCache[key];
  if (!k) {
    k = document.createElement("canvas");
    k.width = k.height = Math.round(r * 2.6);
    const g = k.getContext("2d"),
      m = k.width / 2,
      q = rng(seed);
    g.globalAlpha = 0.075;
    for (let i = 0; i < 14; i++)
      blobShape(
        g,
        m + (q() - 0.5) * r * 0.22,
        m + (q() - 0.5) * r * 0.22,
        r * (0.72 + q() * 0.33),
        r * (0.66 + q() * 0.33),
        col,
        seed * 31 + i,
        0.22,
      );
    g.globalAlpha = 0.1;
    for (let i = 0; i < 60; i++) {
      const a = q() * 6.3,
        d = q() * r * 1.1;
      dot(g, m + Math.cos(a) * d, m + Math.sin(a) * d, 2 + q() * 9, col);
    }
    washCache[key] = k;
  }
  c.drawImage(k, cx - k.width / 2, cy - k.height / 2);
}
function branch(c, x, y, a, len, col, berry) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.strokeStyle = col;
  c.fillStyle = col;
  c.lineWidth = 5;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.5, -len * 0.12, len, 0);
  c.stroke();
  for (let i = 1; i < 7; i++) {
    const t = i / 7,
      px = len * t,
      py = -len * 0.12 * 2 * t * (1 - t);
    [-1, 1].forEach((s) => {
      c.beginPath();
      c.ellipse(px + 18, py + s * 26, 30, 12, s * 0.75, 0, 7);
      c.fill();
    });
  }
  if (berry)
    [
      [len + 14, -6],
      [len + 2, 16],
      [len + 30, 14],
    ].forEach(([bx, by]) => dot(c, bx, by, 13, berry));
  c.restore();
}
function fabric(c, x, y, w, h, base, kind) {
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  c.fillStyle = base;
  c.fillRect(x, y, w, h);
  c.fillStyle = "#fffaf0";
  c.strokeStyle = "#fffaf0";
  if (kind === "check") {
    c.globalAlpha = 0.28;
    for (let i = x; i < x + w; i += 64) c.fillRect(i, y, 32, h);
    for (let j = y; j < y + h; j += 64) c.fillRect(x, j, w, 32);
  }
  if (kind === "dot") {
    c.globalAlpha = 0.75;
    for (let j = 0; j * 52 < h + 52; j++)
      for (let i = 0; i * 60 < w + 60; i++)
        dot(c, x + i * 60 + (j % 2) * 30, y + j * 52, 8, "#fffaf0");
  }
  if (kind === "stripe") {
    c.globalAlpha = 0.45;
    c.lineWidth = 12;
    for (let i = x - h; i < x + w; i += 44) {
      c.beginPath();
      c.moveTo(i, y + h);
      c.lineTo(i + h, y);
      c.stroke();
    }
  }
  c.globalAlpha = 0.35;
  c.fillStyle = c.createPattern(paperTile, "repeat");
  c.fillRect(x, y, w, h);
  c.restore();
  stitch(c, () => c.rect(x + 16, y + 16, w - 32, h - 32), "#fffaf0", 4);
}
function corkBg(c) {
  paperBg(c, "kraft", "#b98a58");
  const q = rng(77);
  for (let i = 0; i < 2600; i++) {
    const x = q() * W,
      y = q() * H;
    blobShape(
      c,
      x,
      y,
      4 + q() * 13,
      3 + q() * 9,
      q() < 0.5 ? "rgba(90,56,28,.28)" : "rgba(236,203,160,.32)",
      i + 1,
      0.35,
    );
  }
}
