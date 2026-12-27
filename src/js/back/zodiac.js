/* ---------- 年と干支（開いた日の日付で決まる）と、その線画 ---------- */
/* ================= 年と干支（開いた日の日付で決まる） ================= */
/* 1月に開いたら今年の分、2月以降は次のお正月の分 */
const autoYear = (d = new Date()) => (d.getMonth() === 0 ? d.getFullYear() : d.getFullYear() + 1);
let YEAR = autoYear();
const etoIndex = (y = YEAR) => (((y - 4) % 12) + 12) % 12;
const ETO_KANJI = "子丑寅卯辰巳午未申酉戌亥";
const ETO_KANA = [
  "ねずみ",
  "うし",
  "とら",
  "うさぎ",
  "たつ",
  "へび",
  "うま",
  "ひつじ",
  "さる",
  "とり",
  "いぬ",
  "いのしし",
];
const kanjiYear = (y = YEAR) => String(y).replace(/\d/g, (d) => "〇一二三四五六七八九"[d]);
const AUTODATE = /^[〇一二三四五六七八九]{4}年 元旦$/;
/* 線画の道具：200×150、中心が(0,0)。顔はどれも右向き */
function etoKit(g, col, fill) {
  const path = (f) => {
    g.beginPath();
    f();
  };
  const K = {
    /* 中を塗れる輪郭。塗り色がなければ下の線を消して透かす */
    shape(f) {
      path(f);
      g.save();
      if (fill) g.fillStyle = fill;
      else g.globalCompositeOperation = "destination-out";
      g.fill();
      g.restore();
      g.stroke();
    },
    solid(f) {
      path(f);
      g.fill();
    },
    line(f, w) {
      g.save();
      if (w) g.lineWidth = w;
      path(f);
      g.stroke();
      g.restore();
    },
    hole(f) {
      g.save();
      g.globalCompositeOperation = "destination-out";
      path(f);
      g.fill();
      g.restore();
    },
    oval:
      (x, y, rx, ry, a = 0) =>
      () =>
        g.ellipse(x, y, rx, ry, a, 0, 7),
    poly:
      (...p) =>
      () => {
        g.moveTo(p[0], p[1]);
        for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]);
        g.closePath();
      },
    curve:
      (x, y, ...q) =>
      () => {
        g.moveTo(x, y);
        for (let i = 0; i < q.length; i += 4)
          g.quadraticCurveTo(q[i], q[i + 1], q[i + 2], q[i + 3]);
      },
    eyes(a, b, y, r = 4) {
      K.solid(K.oval(a, y, r, r));
      K.solid(K.oval(b, y, r, r));
    },
    legs(xs, y0 = 30, y1 = 57) {
      K.line(() =>
        xs.forEach((x) => {
          g.moveTo(x, y0);
          g.lineTo(x, y1);
        }),
      );
    },
  };
  return K;
}
const ETO_DRAW = [
  /* 子 */ (g, { shape, solid, line, oval, curve, eyes }) => {
    line(curve(-48, 28, -90, 34, -84, 0, -80, -22, -64, -16));
    shape(
      curve(
        -52,
        28,
        -50,
        -30,
        4,
        -30,
        34,
        -28,
        46,
        -8,
        60,
        2,
        72,
        18,
        62,
        34,
        30,
        38,
        -30,
        44,
        -52,
        28,
      ),
    );
    shape(oval(12, -30, 19, 19));
    shape(oval(46, -24, 16, 16));
    solid(oval(73, 18, 7, 7));
    eyes(36, 52, 4);
    line(() => {
      g.moveTo(58, 22);
      g.lineTo(84, 30);
      g.moveTo(56, 27);
      g.lineTo(76, 42);
    }, 3);
    line(curve(-24, 40, -20, 54, -6, 50), 6);
    line(curve(14, 40, 20, 54, 32, 50), 6);
  },
  /* 丑 */ (g, { shape, solid, line, hole, oval, curve, legs, eyes }) => {
    legs([-44, -24, 2, 20]);
    line(curve(-58, -14, -84, -6, -78, 26));
    solid(oval(-78, 32, 8, 11));
    shape(() => g.roundRect(-60, -28, 92, 62, 28));
    solid(oval(-30, -12, 17, 13, 0.4));
    solid(oval(-4, 16, 13, 10, -0.3));
    line(curve(18, -32, 6, -52, 18, -60));
    line(curve(62, -32, 74, -52, 62, -60));
    shape(oval(12, -26, 14, 8, 0.45));
    shape(oval(68, -26, 14, 8, -0.45));
    shape(curve(18, -24, 20, -40, 40, -40, 60, -40, 62, -24, 68, 20, 40, 22, 12, 20, 18, -24));
    line(oval(40, 9, 24, 15), 5);
    solid(oval(31, 9, 3.5, 5));
    solid(oval(49, 9, 3.5, 5));
    eyes(29, 51, -18, 4.5);
  },
  /* 寅 */ (g, { shape, solid, line, oval, curve, legs, eyes, poly }) => {
    line(curve(-52, 6, -94, 0, -82, -34, -76, -50, -62, -44), 12);
    legs([-34, -14, 6, 24]);
    shape(() => g.roundRect(-56, -16, 88, 52, 26));
    line(() => {
      [-38, -18, 2].forEach((x) => {
        g.moveTo(x, -15);
        g.lineTo(x + 4, 4);
      });
    }, 8);
    shape(oval(16, -42, 12, 12));
    shape(oval(66, -42, 12, 12));
    shape(oval(41, -12, 35, 32));
    line(() => {
      g.moveTo(41, -42);
      g.lineTo(41, -30);
      g.moveTo(29, -40);
      g.lineTo(32, -31);
      g.moveTo(53, -40);
      g.lineTo(50, -31);
    }, 5);
    line(() => {
      [
        [9, -12, 19, -9],
        [9, 0, 19, 0],
        [73, -12, 63, -9],
        [73, 0, 63, 0],
      ].forEach(([a, b, c, d]) => {
        g.moveTo(a, b);
        g.lineTo(c, d);
      });
    }, 4.5);
    eyes(29, 53, -16, 4.5);
    solid(poly(35, -5, 47, -5, 41, 3));
    line(curve(30, 6, 35, 13, 41, 5, 47, 13, 52, 6), 4);
  },
  /* 卯 */ (g, { shape, solid, line, oval, curve, eyes }) => {
    shape(oval(-52, 14, 14, 14));
    shape(curve(-44, 42, -60, -2, -14, -6, 30, -8, 40, 42, 0, 50, -44, 42));
    shape(oval(20, -48, 10, 28, -0.18));
    shape(oval(52, -48, 10, 28, 0.24));
    shape(oval(37, -8, 29, 27));
    eyes(28, 49, -12, 4.5);
    solid(oval(39, 0, 4.5, 3.5));
    line(curve(31, 7, 35, 12, 39, 4, 43, 12, 47, 7), 4);
    line(curve(8, 44, 10, 58, 26, 54), 6);
    line(curve(-28, 44, -30, 58, -12, 54), 6);
    line(curve(-30, 14, -12, 4, -4, 30), 5);
  },
  /* 辰 */ (g, { shape, solid, line, oval, curve, eyes, poly }) => {
    const body = curve(-84, 22, -68, 58, -40, 30, -18, 2, 2, 26, 22, 50, 32, 14, 36, -2, 34, -14);
    line(body, 27);
    g.save();
    g.globalCompositeOperation = "destination-out";
    line(body, 15);
    g.restore();
    if (g.__fill) line(body, 15);
    [
      [-62, 35, -0.5],
      [-19, 8, 0],
      [19, 28, 0.15],
    ].forEach(([x, y, a]) => {
      g.save();
      g.translate(x, y);
      g.rotate(a);
      solid(poly(-9, -10, 0, -27, 9, -10));
      g.restore();
    });
    solid(poly(-80, 20, -96, 2, -72, 10));
    line(curve(30, -44, 16, -54, 8, -70));
    line(curve(56, -46, 66, -58, 62, -72));
    line(() => {
      g.moveTo(18, -57);
      g.lineTo(5, -55);
      g.moveTo(63, -58);
      g.lineTo(75, -64);
    }, 5);
    shape(
      curve(
        20,
        -24,
        18,
        -50,
        44,
        -48,
        62,
        -48,
        66,
        -32,
        92,
        -30,
        90,
        -14,
        86,
        0,
        62,
        -4,
        34,
        4,
        20,
        -24,
      ),
    );
    eyes(40, 57, -32, 4.5);
    solid(oval(81, -20, 3.5, 3.5));
    line(curve(80, -8, 98, 4, 88, 22), 4);
    line(curve(48, 0, 52, 20, 68, 22), 4);
  },
  /* 巳 */ (g, { shape, solid, line, oval, curve, eyes }) => {
    const coil = (x, y, rx, ry) => {
      shape(oval(x, y, rx, ry));
    };
    coil(-6, 36, 62, 19);
    coil(-8, 15, 46, 17);
    const neck = curve(10, 10, 48, 0, 36, -22);
    line(neck, 27);
    g.save();
    g.globalCompositeOperation = "destination-out";
    line(neck, 15);
    g.restore();
    line(curve(52, 36, 80, 38, 86, 18));
    line(curve(62, -30, 76, -28, 82, -30), 4);
    line(() => {
      g.moveTo(82, -30);
      g.lineTo(92, -38);
      g.moveTo(82, -30);
      g.lineTo(93, -24);
    }, 4);
    shape(oval(40, -32, 26, 21, -0.08));
    eyes(36, 52, -38, 4.5);
    [
      [-34, 36],
      [-6, 40],
      [22, 36],
      [-24, 14],
    ].forEach(([x, y]) => solid(oval(x, y, 4, 4)));
  },
  /* 午 */ (g, { shape, solid, line, oval, curve, legs, eyes, poly }) => {
    solid(curve(-48, -4, -88, -8, -84, 40, -70, 22, -62, 26, -60, 4, -44, 10));
    legs([-36, -18, 4, 20], 24, 58);
    shape(poly(2, 8, 22, -42, 46, -34, 32, 16));
    shape(() => g.roundRect(-52, -6, 82, 42, 21));
    solid(curve(20, -52, -6, -42, 6, -22, -8, -10, 14, 4, 26, -20, 20, -52));
    solid(poly(26, -48, 28, -72, 40, -52));
    solid(poly(46, -52, 58, -70, 58, -44));
    shape(
      curve(
        24,
        -44,
        36,
        -60,
        54,
        -52,
        70,
        -36,
        88,
        -14,
        92,
        6,
        70,
        4,
        54,
        2,
        48,
        -16,
        24,
        -24,
        24,
        -44,
      ),
    );
    solid(oval(46, -36, 4.5, 4.5));
    solid(oval(79, -6, 3.5, 3.5));
  },
  /* 未：もとの線画（輪郭と一色の顔） */ (g, { line, solid, hole, oval, legs }, fill, col) => {
    legs([-28, -8, 14, 32], 36, 57);
    const B = [
      [-46, -18],
      [-16, -36],
      [20, -34],
      [48, -14],
      [46, 18],
      [18, 34],
      [-18, 34],
      [-48, 16],
    ];
    g.beginPath();
    g.moveTo(...B[7]);
    B.forEach((p, i) => {
      const o = B[(i + 7) % 8];
      g.quadraticCurveTo((o[0] + p[0]) * 0.775, (o[1] + p[1]) * 0.775, ...p);
    });
    if (fill) {
      g.fillStyle = fill;
      g.fill();
      g.fillStyle = col;
    }
    g.stroke();
    solid(oval(40, -16, 23, 27, 0.25));
    g.beginPath();
    g.ellipse(16, -26, 15, 7, 0.5, 0, 7);
    g.ellipse(64, -26, 15, 7, -0.5, 0, 7);
    g.fill();
    hole(oval(33, -20, 4, 4));
    hole(oval(49, -20, 4, 4));
  },
  /* 申 */ (g, { shape, solid, line, oval, curve, eyes }) => {
    line(curve(-34, 36, -84, 44, -78, 6, -74, -20, -54, -12, -42, -2, -58, 6));
    shape(curve(-36, 48, -48, -2, 0, -4, 46, -6, 40, 48, 4, 56, -36, 48));
    line(curve(-18, 20, -18, 44, 2, 46), 6);
    line(curve(24, 20, 24, 44, 6, 46), 6);
    shape(oval(-30, -30, 13, 13));
    shape(oval(38, -30, 13, 13));
    shape(oval(4, -28, 36, 33));
    line(
      curve(
        4,
        -40,
        -10,
        -54,
        -20,
        -38,
        -30,
        -22,
        -16,
        -12,
        -20,
        6,
        4,
        4,
        28,
        6,
        24,
        -12,
        38,
        -22,
        28,
        -38,
        18,
        -54,
        4,
        -40,
      ),
      4.5,
    );
    eyes(-8, 16, -28, 4.5);
    solid(oval(0, -15, 2.5, 2.5));
    solid(oval(8, -15, 2.5, 2.5));
    line(curve(-6, -7, 4, 1, 14, -7), 4);
  },
  /* 酉 */ (g, { shape, solid, line, oval, curve, poly }) => {
    [
      [-84, -30],
      [-90, -4],
      [-80, 18],
    ].forEach(([x, y]) => line(curve(-42, 8, -62, y - 6, x, y), 11));
    line(() => {
      [-12, 14].forEach((x) => {
        g.moveTo(x, 36);
        g.lineTo(x, 56);
        g.lineTo(x + 11, 58);
        g.moveTo(x, 56);
        g.lineTo(x - 7, 60);
      });
    }, 5.5);
    [
      [24, -50, 9],
      [39, -57, 11],
      [53, -48, 9],
    ].forEach(([x, y, r]) => solid(oval(x, y, r, r)));
    shape(
      curve(
        -48,
        4,
        -44,
        44,
        0,
        42,
        46,
        40,
        56,
        6,
        66,
        -20,
        62,
        -30,
        58,
        -48,
        38,
        -48,
        16,
        -46,
        16,
        -20,
        12,
        0,
        -48,
        4,
      ),
    );
    solid(poly(61, -32, 86, -24, 61, -16));
    solid(oval(58, -7, 7, 11, -0.2));
    solid(oval(44, -30, 4.5, 4.5));
    line(curve(-22, 14, -10, 36, 22, 18), 5);
  },
  /* 戌 */ (g, { shape, solid, line, oval, curve, legs, eyes }) => {
    line(curve(-48, -4, -80, -14, -68, -44), 12);
    legs([-34, -16, 4, 22]);
    shape(() => g.roundRect(-52, -8, 82, 44, 22));
    shape(
      curve(
        12,
        -22,
        12,
        -52,
        44,
        -52,
        70,
        -50,
        70,
        -28,
        92,
        -22,
        88,
        -6,
        82,
        8,
        58,
        6,
        16,
        12,
        12,
        -22,
      ),
    );
    solid(curve(22, -46, -2, -44, 2, -12, 6, 6, 20, -4, 30, -14, 30, -42));
    eyes(40, 58, -28, 4.5);
    solid(oval(85, -17, 7, 6));
    line(curve(66, -4, 74, 2, 82, -4), 4);
    solid(oval(-24, 8, 11, 9, 0.3));
  },
  /* 亥 */ (g, { shape, solid, line, hole, oval, curve, legs, eyes, poly }) => {
    line(curve(-56, 0, -82, -6, -74, 16), 6);
    legs([-36, -18, 6, 24], 30, 54);
    solid(
      curve(
        -48,
        -18,
        -44,
        -40,
        -30,
        -30,
        -22,
        -52,
        -8,
        -36,
        4,
        -58,
        16,
        -36,
        26,
        -52,
        30,
        -28,
        -4,
        -30,
        -48,
        -18,
      ),
    );
    shape(
      curve(
        -58,
        8,
        -52,
        -30,
        -4,
        -30,
        36,
        -34,
        58,
        -12,
        78,
        0,
        76,
        20,
        60,
        40,
        20,
        38,
        -54,
        44,
        -58,
        8,
      ),
    );
    solid(poly(24, -28, 30, -52, 44, -28));
    shape(oval(77, 10, 11, 17, 0.1));
    solid(oval(76, 4, 2.5, 4));
    solid(oval(79, 16, 2.5, 4));
    solid(oval(48, -8, 4.5, 4.5));
    line(curve(56, 26, 66, 28, 66, 14), 5);
    line(curve(-42, -6, -16, -16, 8, -10), 5);
    line(curve(-44, 10, -20, 2, 4, 8), 5);
  },
];
function etoArt(i, col, fill) {
  const k = document.createElement("canvas");
  k.width = 600;
  k.height = 450;
  const g = k.getContext("2d");
  g.scale(3, 3);
  g.translate(95, 75);
  g.strokeStyle = col;
  g.fillStyle = col;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.lineWidth = 6.5;
  g.__fill = false;
  ETO_DRAW[i](g, etoKit(g, col, fill), fill, col);
  return k;
}
/* 干支の絵（呼び名 eto はそのまま）。色ごとに一度だけ描く */
const etoCache = {};
function etoImage(col, fill) {
  const n = etoIndex(),
    key = n + col + (fill || "");
  return etoCache[key] || (etoCache[key] = etoArt(n, col, fill));
}
function eto(c, x, y, s, col = INK, a = 0, fill) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.scale(s * 1.08, s * 1.08);
  c.drawImage(etoImage(col, fill), -95, -75, 200, 150);
  c.restore();
}
const etoMark = (col) => (g, s) => {
  g.scale(s / 175, s / 175);
  eto(g, 0, 0, 1, col);
};
