/* ---------- デザイン一覧・向き・文例 ---------- */
let filter = "all";
let page = 0;
let pages = 1;
let timer = 0;
const narrow = matchMedia("(max-width:860px),(max-height:520px)");
const TITLES = [
  "謹賀新年",
  "恭賀新年",
  "あけましておめでとうございます",
  "迎春",
  "賀正",
  "HAPPY NEW YEAR",
];
const MESSAGES = [
  ["一般", "旧年中は大変お世話になりました\n本年もどうぞよろしくお願いいたします"],
  [
    "目上の方",
    "旧年中は格別のご指導を賜り\n厚く御礼申し上げます\n本年も変わらぬご指導のほど\nお願い申し上げます",
  ],
  ["友人", "昨年はたくさん遊んでくれてありがとう\n今年もよろしくね"],
  ["親戚", "昨年は温かいお心遣いをありがとうございました\n皆様のご健康とご多幸をお祈りいたします"],
  ["家族の近況", "おかげさまで家族みんな元気に過ごしています\n今年もどうぞよろしくお願いします"],
  ["引越し", "昨年 新しい住まいに引越しました\nお近くにお越しの際はぜひお立ち寄りください"],
];
const matches = (f, n) =>
  f === "all" || (f === "1" && n === 1) || (f === "m" && n > 1) || (f === "0" && n === 0);
/* そのデザインの写真の枠数（縦向きで数える） */
function count(k) {
  const o = S.orient;
  S.orient = "p";
  setSize();
  const n = ART[k].slots().length;
  S.orient = o;
  setSize();
  return n;
}
/* 一覧の見本。自分の写真と文面がそのまま入る */
function thumbsDraw() {
  const keep = S.art,
    title = S.title,
    saved = slots.map((s) => ({ ...s })),
    keptOrder = order;
  order = [];
  $$("#arts button").forEach((b) => {
    S.art = b.dataset.k;
    S.title = title;
    setSize();
    assign(true);
    const canvas = b.querySelector("canvas");
    canvas.width = W / 4;
    canvas.height = H / 4;
    const g = canvas.getContext("2d");
    g.scale(canvas.width / W, canvas.height / H);
    g.save();
    ART[S.art].draw(g, false);
    g.restore();
  });
  S.art = keep;
  S.title = title;
  order = keptOrder;
  setSize();
  saved.forEach((s, i) => Object.assign(slots[i], s));
}
const later = () => {
  clearTimeout(timer);
  timer = setTimeout(thumbsDraw, 400);
};
const changed = () => {
  save();
  drawBack();
  later();
};
function choose(k) {
  /* あいさつを自分で変えていなければ、デザインに合うものにする */
  if (S.title === art().title) setValue("title", ART[k].title);
  S.art = k;
  save();
  order = [];
  active = 0;
  setSize();
  assign(true);
  markArts();
  drawBack();
}
/* 一覧は画面に入る数だけ並べ、残りは次のページに送る */
function markArts() {
  const box = $("#arts"),
    all = $$("#arts button"),
    list = all.filter((b) => matches(filter, +b.dataset.n));
  let per = list.length;
  if (!narrow.matches && box.clientWidth) {
    const c = Math.max(2, Math.floor((box.clientWidth + 8) / ((land() ? 158 : 112) + 8))),
      r = Math.max(1, Math.floor((box.clientHeight + 8) / ((land() ? 132 : 176) + 8)));
    box.style.setProperty("--c", c);
    box.style.setProperty("--r", r);
    per = c * r;
  }
  pages = Math.max(1, Math.ceil(list.length / per));
  page = Math.min(page, pages - 1);
  all.forEach((b) => {
    const i = list.indexOf(b);
    b.classList.toggle("on", b.dataset.k === S.art);
    b.hidden = i < 0 || Math.floor(i / per) !== page;
  });
  const [prev, next] = $$("#pager button");
  $("#pager").hidden = pages < 2;
  $("#pager span").textContent = `${page + 1} / ${pages}`;
  prev.disabled = !page;
  next.disabled = page === pages - 1;
  $$("#orient button").forEach((b) => b.classList.toggle("on", b.dataset.v === S.orient));
  $$("#filters button").forEach((b) => b.classList.toggle("on", b.dataset.f === filter));
}
const designLabel = (k) => {
  const n = count(k);
  return ART[k].name + (n > 1 ? `（${n}枚）` : "");
};
function chip(box, label, fn) {
  const b = el("button", null, label);
  b.type = "button";
  b.onclick = fn;
  $(box).append(b);
  return b;
}

function initGallery() {
  TITLES.forEach((t) =>
    chip("#titles", t, () => {
      setValue("title", t);
      changed();
    }),
  );
  MESSAGES.forEach(([name, text]) =>
    chip("#msgs", name, () => {
      setValue("msg", text);
      changed();
    }),
  );
  /* 保存してあるデザインが今の一覧に無ければ、最初のものにする */
  if (S.look !== 6 || !GALLERY.includes(S.art)) {
    S.look = 6;
    S.art = "kraft";
    S.title = ART.kraft.title;
    const input = $("[data-s=title]");
    if (input) input.value = S.title;
  }
  if (S.orient !== "l") S.orient = "p";
  [
    ["all", "すべて"],
    ["1", "写真1枚"],
    ["m", "写真2枚以上"],
    ["0", "写真なし"],
  ].forEach(([f, label]) => {
    chip("#filters", label, () => {
      filter = f;
      page = 0;
      markArts();
    }).dataset.f = f;
  });
  GALLERY.forEach((k) => {
    const b = chip("#arts", "", () => choose(k));
    b.dataset.k = k;
    b.dataset.n = count(k);
    b.append(el("canvas"), el("span", null, designLabel(k)));
  });
  $$("#orient button").forEach(
    (b) =>
      (b.onclick = () => {
        S.orient = b.dataset.v;
        save();
        setSize();
        assign(true);
        markArts();
        drawBack();
        thumbsDraw();
      }),
  );
  setSize();
  markArts();
  new ResizeObserver(markArts).observe($("#arts"));
  $$("#pager button").forEach(
    (b) =>
      (b.onclick = () => {
        page += +b.dataset.d;
        markArts();
      }),
  );
  $$("#filters button").forEach((b) =>
    b.append(
      el("em", null, $$("#arts button").filter((a) => matches(b.dataset.f, +a.dataset.n)).length),
    ),
  );
}
