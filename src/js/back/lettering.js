/* ---------- あいさつ・本文・日付の組み方と、デザインごとの文字の表情 ---------- */
function senderLines() {
  const z = zipDigits(S.zip);
  return [
    (z.length === 7 ? "〒" + z.slice(0, 3) + "-" + z.slice(3) + "　" : "") +
      (S.a1 || "") +
      (S.a2 || ""),
    [S.name, ...(S.joint || "").split("\n")].filter((s) => s && s.trim()).join("　"),
  ].filter(Boolean);
}
const bodyLines = () =>
  (S.msg || "")
    .split("\n")
    .slice(0, 7)
    .concat(S.backSender ? [""].concat(senderLines()) : []);
/* 日付は入力欄に合わせる。初期値のままなら数字で表示 */
const dateText = () => (AUTODATE.test(S.date) ? `${YEAR}.1.1` : S.date);
/* 題字と本文をまとめて置く（紙の上・地の上） */
function titleAndMessage(c, x, y, w, h, { col = INK, two, hl, size } = {}) {
  const lat = isLatin(S.title),
    split = two ?? w < 700,
    L = split
      ? lat
        ? S.title.replace(/^(\S+)\s+/, "$1\n").split("\n")
        : lines2(S.title)
      : [S.title],
    cx = x + w / 2;
  const s = size || Math.min(split ? w * 0.34 : w * 0.17, h * (split ? 0.24 : 0.36)),
    step = s * (lat ? 0.92 : 0.74);
  const lines = bodyLines(),
    units = lines.reduce((a, t) => a + (t ? 1 : 0.45), 0) || 1,
    head = s * 0.82 + (L.length - 1) * step + s * 0.22;
  const lh = Math.min(68, (h - head - 44 - 70) / units),
    total = head + 44 + 70 + lh * units,
    y0 = y + Math.max(0, (h - total) / 2);
  titleLines(c, L, cx, y0 + s * 0.82, step, lat ? s : s * 0.62, w, col);
  const dy = y0 + head + 56;
  fitText(c, dateMark(), cx, dy, 44, w, col, bodyFont(), 400, 4);
  let cy = dy + 40;
  lines.forEach((t) => {
    if (t)
      textLine(c, t, cx, cy + lh / 2, Math.min(44, lh * 0.76), w, col, bodyFont(), "center", 1);
    cy += lh * (t ? 1 : 0.45);
  });
}
const latinLines = () =>
  isLatin(S.title) ? S.title.replace(/^(\S+)\s+/, "$1\n").split("\n") : lines2(S.title);
function messageBlock(c, x, y, w, h, col, { date = true, size = 40 } = {}) {
  const L = bodyLines().concat(date ? ["", dateMark()] : []),
    u = L.reduce((a, t) => a + (t ? 1 : 0.45), 0) || 1,
    lh = Math.min(size * 1.6, h / u);
  let cy = y + (h - lh * u) / 2;
  L.forEach((t) => {
    if (t)
      textLine(
        c,
        t,
        x + w / 2,
        cy + lh / 2,
        Math.min(size, lh * 0.74),
        w,
        col,
        bodyFont(),
        "center",
        1,
      );
    cy += lh * (t ? 1 : 0.45);
  });
}
function titleBlock(c, x, y, w, size, col, { align = "center", track } = {}) {
  const lat = isLatin(S.title),
    L = w >= (lat ? 665 : 900) ? [S.title] : latinLines(),
    s = lat ? size : size * 0.6,
    st = lat ? size * 0.9 : size * 0.78,
    ax = align === "left" ? x : x + w / 2;
  const z = titleLines(c, L, ax, y + s * 0.8, lat ? st : s * 1.02, s, w, col, align, track);
  return lat ? s + (L.length - 1) * st : z * 1.55 + (L.length - 1) * z * 1.5;
}
const isLatinTitle = () => isLatin(S.title);
/* ================= デザインごとの文字の表情 ================= */
let LOOK = "pen";
const POP = ["#c0533f", "#d99a2b", "#4f7a62", "#40678a", "#b5604a"];
/* ja/lat：書体、w：太さ、k：大きさ、t：字間、up：大文字、body：本文の書体 */
const LOOKS = {
  pen: { ja: PEN, lat: HAND, jw: 400, lw: 700, kj: 1, kl: 1, tj: 1, tl: 1, body: PEN },
  brush: {
    ja: BRUSH,
    lat: EN,
    jw: 400,
    lw: 600,
    kj: 1.15,
    kl: 0.9,
    tj: 4,
    tl: 2,
    body: MIN,
    ink: "#a5382a",
  },
  serif: {
    ja: MIN,
    lat: EN,
    jw: 500,
    lw: 600,
    kj: 0.92,
    kl: 0.72,
    tj: 8,
    tl: 9,
    up: true,
    body: MIN,
    deco: "diamond",
  },
  classic: {
    ja: MIN,
    lat: EN,
    jw: 500,
    lw: 600,
    kj: 0.95,
    kl: 0.92,
    tj: 4,
    tl: 2,
    body: MIN,
    deco: "double",
  },
  caps: {
    ja: MARU,
    lat: JOST,
    jw: 500,
    lw: 600,
    kj: 0.9,
    kl: 0.64,
    tj: 9,
    tl: 12,
    up: true,
    body: MARU,
    deco: "bar",
  },
  pop: {
    ja: MARU,
    lat: JOST,
    jw: 500,
    lw: 600,
    kj: 1,
    kl: 0.86,
    tj: 5,
    tl: 4,
    body: MARU,
    deco: "pop",
  },
  marker: {
    ja: PEN,
    lat: HAND,
    jw: 400,
    lw: 700,
    kj: 1,
    kl: 1,
    tj: 1,
    tl: 1,
    body: PEN,
    deco: "marker",
  },
  arc: {
    ja: MARU,
    lat: JOST,
    jw: 500,
    lw: 600,
    kj: 0.92,
    kl: 0.66,
    tj: 6,
    tl: 10,
    up: true,
    body: MARU,
    deco: "arc",
  },
  stitch: {
    ja: MARU,
    lat: HAND,
    jw: 500,
    lw: 700,
    kj: 0.96,
    kl: 1,
    tj: 4,
    tl: 1,
    body: MARU,
    deco: "stitch",
  },
  doodle: {
    ja: PEN,
    lat: HAND,
    jw: 400,
    lw: 700,
    kj: 1,
    kl: 1,
    tj: 2,
    tl: 2,
    body: PEN,
    deco: "shadow",
  },
  wave: {
    ja: PEN,
    lat: HAND,
    jw: 400,
    lw: 700,
    kj: 1,
    kl: 1,
    tj: 2,
    tl: 1,
    body: PEN,
    deco: "wave",
  },
};
const darkInk = (col) => {
  const n = parseInt(String(col).slice(1), 16);
  return (((n >> 16) & 255) * 3 + ((n >> 8) & 255) * 6 + (n & 255)) / 10 < 140;
};
/* 題字を1行以上描く。y0は1行目のベースライン */
function titleLines(c, L, ax, y0, step, s, w, col0, align = "center", track) {
  const k = LOOKS[LOOK],
    lat = isLatin(S.title),
    fam = lat ? k.lat : k.ja,
    fw = lat ? k.lw : k.jw,
    tr = (lat ? k.tl : k.tj) * (track != null && LOOK === "pen" ? track : 1);
  const T = k.up && lat ? L.map((t) => t.toUpperCase()) : L,
    base = s * (lat ? k.kl : k.kj),
    accent = darkInk(col0) ? "#c2604a" : "#e8c987";
  c.save();
  c.font = `${fw} ${base}px ${fam}`;
  c.letterSpacing = tr + "px";
  const z = Math.min(base, ...T.map((t) => (base * w * 0.93) / c.measureText(t).width));
  c.font = `${fw} ${z}px ${fam}`;
  const W_ = T.map((t) => c.measureText(t).width);
  c.restore();
  if (!lat) step = Math.min(step, z * 1.5); /* 日本語は実際の字の大きさで行を送る */
  T.forEach((t, i) => {
    let col = col0;
    const y = y0 + i * step,
      tw = W_[i],
      x0 = align === "left" ? ax : ax - tw / 2,
      mid = x0 + tw / 2,
      last = i === T.length - 1;
    col = k.ink && darkInk(col) ? k.ink : col;
    const put = (dx, dy, color) => fitText(c, t, ax + dx, y + dy, z, w, color, fam, fw, tr, align);
    c.save();
    if (k.deco === "marker") {
      c.globalAlpha = 0.5;
      c.fillStyle = darkInk(col) ? "#efc75a" : "#8c6a2c";
      c.translate(mid, y - z * 0.16);
      c.rotate(-0.014);
      c.fillRect(-tw / 2 - 16, -z * 0.1, tw + 32, z * 0.3);
      c.restore();
      c.save();
    }
    if (k.deco === "shadow") put(6, 6, accent);
    if (k.deco === "pop" || k.deco === "arc") {
      const ch = [...t];
      c.font = `${fw} ${z}px ${fam}`;
      c.textAlign = "center";
      c.textBaseline = "alphabetic";
      const ws = ch.map((g) => c.measureText(g).width + tr),
        all = ws.reduce((a, b) => a + b, 0) - tr;
      let px = align === "left" ? ax : ax - all / 2,
        n = 0;
      ch.forEach((g, j) => {
        const cx = px + ws[j] / 2 - tr / 2,
          u = all ? (cx - (align === "left" ? ax + all / 2 : ax)) / (all / 2) : 0;
        c.save();
        if (k.deco === "arc") {
          const lift = T.length > 1 && i ? 0 : z * 0.34;
          c.translate(cx, y + u * u * lift - lift * 0.5);
          c.rotate(Math.atan((2 * u * lift) / (all / 2 || 1)));
          c.fillStyle = col;
        } else {
          c.translate(cx, y + (n % 2 ? z * 0.05 : -z * 0.03));
          c.rotate((n % 2 ? 1 : -1) * 0.07);
          c.fillStyle = g.trim() ? POP[n % POP.length] : col;
        }
        c.fillText(g, 0, 0);
        c.restore();
        px += ws[j];
        if (g.trim()) n++;
      });
    } else put(0, 0, col);
    c.restore();
    if (!last) return;
    c.save();
    c.strokeStyle = c.fillStyle = accent;
    c.lineWidth = 5;
    c.lineCap = "round";
    const by = y + z * (lat ? 0.34 : 0.42),
      line = (a, b, yy) => {
        c.beginPath();
        c.moveTo(a, yy);
        c.lineTo(b, yy);
        c.stroke();
      };
    if (k.deco === "rule") line(mid - 60, mid + 60, by);
    if (k.deco === "bar") {
      c.fillRect(mid - 44, by - 4, 88, 11);
    }
    if (k.deco === "diamond") {
      c.lineWidth = 3;
      line(mid - tw * 0.3, mid - 26, by);
      line(mid + 26, mid + tw * 0.3, by);
      c.translate(mid, by);
      c.rotate(0.785);
      c.fillRect(-8, -8, 16, 16);
    }
    if (k.deco === "double") {
      c.lineWidth = 3;
      line(x0, x0 + tw, by - 4);
      line(x0, x0 + tw, by + 9);
    }
    if (k.deco === "stitch") {
      c.setLineDash([20, 14]);
      line(x0, x0 + tw, by);
    }
    if (k.deco === "wave") {
      c.beginPath();
      for (let px = x0; px <= x0 + tw; px += 6) {
        const yy = by + Math.sin((px - x0) / 22) * 9;
        px === x0 ? c.moveTo(px, yy) : c.lineTo(px, yy);
      }
      c.stroke();
    }
    c.restore();
  });
  return z;
}
const bodyFont = () => LOOKS[LOOK].body;
/* 日付は表情に合わせて飾る */
const dateMark = () =>
  LOOK === "serif" || LOOK === "classic"
    ? `―  ${dateText()}  ―`
    : LOOK === "pop" || LOOK === "stitch"
      ? `・ ${dateText()} ・`
      : dateText();
