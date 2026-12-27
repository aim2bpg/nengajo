/* ---------- 宛名面を組み立てる（寸法は mm） ---------- */
const FONTS = {
  mincho: '"Yu Mincho","游明朝","Hiragino Mincho ProN","MS Mincho","Noto Serif CJK JP","NengaMincho",serif',
  kyokasho:
    '"UD Digi Kyokasho N-R","UD デジタル 教科書体 N-R","YuKyokasho","游教科書体","Klee","Yu Mincho","NengaMincho",serif',
  gyosho: '"HGP行書体","HG行書体","HGGyoshotai","AR行書体","Yu Mincho","NengaMincho",serif',
  maru: '"HG丸ｺﾞｼｯｸM-PRO","HGMaruGothicMPRO","Hiragino Maru Gothic ProN","BIZ UDPGothic","NengaMaru",sans-serif',
  gothic: '"Yu Gothic","游ゴシック","Hiragino Sans",Meiryo,"Noto Sans CJK JP","NengaMaru",sans-serif',
};
function addr(s) {
  s = (s || "").normalize("NFKC");
  if (S.kanji) s = s.replace(/\d/g, (d) => "〇一二三四五六七八九"[d]);
  else s = s.replace(/\d/g, (d) => String.fromCharCode(0xff10 + +d));
  return s
    .replace(/[-‐‑‒–—―−－]|(?<![ぁ-ゖァ-ヺー])ー/g, "―")
    .replace(/[A-Za-z]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xfee0))
    .replace(/ /g, "　");
}
/* 縦書き1列。x=列の中心(mm) */
function vline(card, parts, x, top, height, size, min, align) {
  const d = el("div", "v");
  parts.forEach((p) => {
    const s = el("span");
    p.t.split(/(―)/).forEach((x) => {
      if (x) s.append(x === "―" ? el("i", "dash") : x);
    });
    if (p.hide) s.style.visibility = "hidden";
    if (p.len) s.style.minHeight = p.len + "em";
    d.append(s);
  });
  Object.assign(d.style, {
    top: top + "mm",
    height: height + "mm",
    justifyContent: align || "flex-start",
  });
  card.append(d);
  d.dataset.x = x;
  d.dataset.size = size;
  d.dataset.min = min;
  return d;
}
/* 枠に収まるまで文字を小さくする。同じ group は同じ大きさ */
function fit(card) {
  const lines = [...card.querySelectorAll(".v")],
    groups = {};
  lines.forEach((d, i) => (groups[d.dataset.g || i] ||= []).push(d));
  Object.values(groups).forEach((g) => {
    let z = +g[0].dataset.size;
    const min = +g[0].dataset.min;
    const set = () => g.forEach((d) => (d.style.fontSize = z + "mm"));
    const over = () =>
      g.some((d) => {
        const h = [...d.children].reduce((a, s) => a + s.getBoundingClientRect().height, 0);
        return h > d.getBoundingClientRect().height + 0.5;
      });
    set();
    while (over() && z > min) {
      z -= 0.2;
      set();
    }
    g.forEach((d) => {
      d.style.width = z * 1.1 + "mm";
      d.style.left = +d.dataset.x - z * 0.55 + "mm";
    });
    if (over()) card.dataset.over = "1";
  });
}
function zipBoxes(card, digits, xs, top, w, h, font, dx, dy, guide) {
  xs.forEach((x, i) => {
    const b = el("div", "z", digits[i] || "");
    Object.assign(b.style, {
      left: x + dx + "mm",
      top: top + dy + "mm",
      width: w + "mm",
      height: h + "mm",
      lineHeight: h + "mm",
      fontSize: font + "mm",
    });
    card.append(b);
    if (guide) {
      const g = el("div", "guide");
      Object.assign(g.style, {
        left: x + dx + "mm",
        top: top + dy + "mm",
        width: w + "mm",
        height: h + "mm",
      });
      card.append(g);
    }
  });
}
function makeFront(r) {
  const card = el("div", "card"),
    body = el("div");
  card.style.fontFamily = FONTS[S.ffont];
  card.style.color = S.fcolor;
  const n = (k) => parseFloat(S[k]) || 0,
    ox = n("ox"),
    oy = n("oy");
  body.style.cssText = `position:absolute;left:${ox}mm;top:${oy}mm;width:100mm;height:148mm`;
  card.append(body);
  /* 宛先郵便番号枠 */
  zipBoxes(
    body,
    zipDigits(r.zip),
    [44.3, 51.3, 58.3, 65.9, 72.7, 79.5, 86.3],
    12,
    5.7,
    8,
    6,
    n("zx"),
    n("zy"),
    S.guide,
  );
  /* 宛先住所 */
  const a1 = addr(r.a1 + (r.a2 && r.a3 ? r.a2 : "")),
    a2 = addr(r.a2 && r.a3 ? r.a3 : r.a2 || r.a3);
  if (a1) {
    const d = vline(body, [{ t: a1 }], 87, 26, 94, 6, 3);
    d.dataset.g = "addr";
  }
  if (a2) {
    const d = vline(body, [{ t: a2 }], 79, 34, 86, 6, 3, "flex-end");
    d.dataset.g = "addr";
  }
  /* 会社・部署 */
  const hasName = r.sei || r.mei;
  if (r.co && hasName) vline(body, [{ t: addr(r.co) }], 70, 32, 86, 4.8, 2.8);
  const dp = [r.dept, r.post].filter(Boolean).join("　");
  if (dp && hasName) vline(body, [{ t: addr(dp) }], 64, 38, 80, 4, 2.5);
  /* 宛名・連名 */
  const t = r.title || "様";
  let people = hasName ? [{ m: r.mei, t }] : [{ m: "", t: r.title || "御中" }];
  if (r.j1) people.push({ m: r.j1, t: r.j1t || t });
  if (r.j2) people.push({ m: r.j2, t: r.j2t || t });
  const sei = hasName ? r.sei : r.co,
    len = Math.max(...people.map((p) => [...p.m].length));
  const gap = 13,
    cx = r.co && hasName ? 47 : 50;
  people.forEach((p, i) => {
    const parts = [{ t: sei, hide: i > 0 }, { t: "　" }, { t: p.m, len }, { t: "　" }, { t: p.t }];
    if (!len) parts.splice(2, 2);
    const d = vline(
      body,
      parts,
      cx + ((people.length - 1) * gap) / 2 - i * gap,
      34,
      84,
      people.length > 2 ? 9 : 10.5,
      4.5,
    );
    d.dataset.g = "name";
  });
  /* 差出人。左上は料額印面と絵柄があるので、上端を 64mm より下にする */
  if (S.showSender) {
    const sn = (S.name || "").trim().split(/[\s　]+/),
      ssei = sn.length > 1 ? sn[0] : "",
      smei = sn.length > 1 ? sn.slice(1).join("") : sn[0];
    const mem = [
      smei,
      ...(S.joint || "")
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    ].slice(0, 5);
    const ml = Math.max(...mem.map((m) => [...m].length)),
      step = mem.length > 3 ? 4.6 : 5.5;
    let x = 8;
    if (S.name)
      [...mem].reverse().forEach((m, ri) => {
        const i = mem.length - 1 - ri;
        const d = vline(
          body,
          [{ t: ssei, hide: i > 0 }, { t: "　" }, { t: m, len: ml }],
          x + ri * step,
          68,
          50,
          4.6,
          2.2,
          "flex-end",
        );
        d.dataset.g = "sname";
      });
    x += (S.name ? mem.length * step : 0) + 1;
    if (S.a2) {
      const d = vline(body, [{ t: addr(S.a2) }], x, 68, 50, 3.2, 2, "flex-end");
      d.dataset.g = "saddr";
      x += 4.5;
    }
    if (S.a1) {
      const d = vline(body, [{ t: addr(S.a1) }], x, 64, 54, 3.2, 2);
      d.dataset.g = "saddr";
    }
    zipBoxes(
      body,
      zipDigits(S.zip),
      [5.5, 9.6, 13.7, 18.4, 22.5, 26.6, 30.7],
      122.5,
      4,
      6.5,
      3.8,
      n("sx"),
      n("sy"),
      S.guide,
    );
  }
  return card;
}
/* 画面だけの目安（印刷されない） */
function mock(c) {
  const add = (css, t) => {
    const m = el("div", "mock", t);
    m.style.cssText = css;
    c.append(m);
  };
  add("left:7mm;top:4mm;width:19mm;font-size:3mm", "郵便はがき");
  add(
    "left:5mm;top:10mm;width:22.5mm;height:25mm;border:.3mm dashed #c8362c;font-size:3.5mm;line-height:25mm",
    "切手",
  );
  add(
    "left:5mm;top:37mm;width:22.5mm;height:23mm;border:.3mm dashed #c8362c;font-size:6mm;line-height:23mm",
    "年賀",
  );
  add(
    "left:4mm;right:4mm;top:132mm;height:12mm;border:.3mm dashed #c8362c;font-size:3mm;line-height:12mm",
    "お年玉くじの位置",
  );
}
function showFront() {
  const box = $("#fprev");
  box.textContent = "";
  const sel = selected();
  cur = Math.max(0, Math.min(cur, sel.length - 1));
  const r = sel.length
    ? rec(sel[cur])
    : {
        sei: "見本",
        mei: "太郎",
        zip: "1000001",
        a1: "東京都千代田区千代田1-1",
        a2: "見本マンション101号室",
        a3: "",
        j1: "花子",
        co: "",
        title: "",
      };
  /* 画面では郵便番号枠を必ず見せる */
  const guide = S.guide;
  S.guide = true;
  const card = makeFront(r);
  S.guide = guide;
  card.querySelectorAll(".guide").forEach((x) => (x.style.borderColor = "#e58a80"));
  card.classList.add("screen");
  box.append(card);
  mock(card);
  fit(card);
  $("#pos").textContent = sel.length
    ? `${cur + 1} / ${sel.length}`
    : "（住所録が未読込のため見本を表示）";
  $("#fwarn").textContent = [
    sel.length ? problems(r) : "",
    card.dataset.over ? "文字が長く、枠に収まりきりません" : "",
  ]
    .filter(Boolean)
    .join("・");
  noteSample();
  drawSheet();
}
