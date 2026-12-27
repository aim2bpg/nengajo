/* ---------- うら面の写真と下絵 ---------- */
let photos = []; /* 読み込んだ写真 */
let order = []; /* 枠ごとに選んだ写真の番号 */
let active = 0; /* 操作中の枠 */
let drag = null;
const slots = Array.from({ length: 6 }, () => ({
  img: null,
  z: 1,
  px: 0.5,
  py: 0.4,
})); /* z=拡大、px/py=位置(0〜1) */
const art = () => ART[S.art];

/* 枠より写真が少ないときは、順にくり返して入れる */
function assign(reset) {
  slots.forEach((s, i) => {
    const p = photos.length ? photos[order[i] ?? i % photos.length] : null;
    if (reset || s.img !== p) Object.assign(s, { img: p, z: 1, px: 0.5, py: 0.4 });
  });
}
function render(c, marks) {
  setSize();
  c.save();
  c.imageSmoothingQuality = "high";
  art().draw(c, marks);
  c.restore();
  const R = art().slots();
  if (marks && R.length > 1 && photos.length && R[active]) {
    c.strokeStyle = "#1677ff";
    c.lineWidth = 6;
    c.setLineDash([18, 12]);
    c.strokeRect(...R[active]);
    c.setLineDash([]);
  }
}
function drawBack() {
  setSize();
  const preview = $("#bprev"),
    k = devicePixelRatio > 1 ? 1 : 0.75;
  preview.width = W * k * 0.8;
  preview.height = H * k * 0.8;
  const g = preview.getContext("2d");
  g.setTransform(preview.width / W, 0, 0, preview.height / H, 0, 0);
  render(g, true);
  const n = art().slots().length;
  if (active >= n) active = 0;
  $("#adjust").hidden = !(n && photos.length);
  $("#blabel").textContent = n && !photos.length ? "見本" : "";
  preview.style.setProperty("--ar", preview.width / preview.height);
  if (n) $("#zoom").value = slots[active].z;
  $("#swapNote").hidden = !(n > 1 && photos.length);
}
/* 印刷・保存に使う原寸（300dpi）の画像 */
function fullImage() {
  setSize();
  const c = el("canvas");
  c.width = W;
  c.height = H;
  render(c.getContext("2d"), false);
  return c;
}

async function addPhotos(files) {
  for (const f of files) {
    try {
      let bitmap = await createImageBitmap(f, { imageOrientation: "from-image" });
      const k = 2400 / Math.max(bitmap.width, bitmap.height);
      if (k < 1)
        bitmap = await createImageBitmap(bitmap, {
          resizeWidth: Math.round(bitmap.width * k),
          resizeHeight: Math.round(bitmap.height * k),
          resizeQuality: "high",
        });
      const i = photos.push(bitmap) - 1,
        thumb = el("img");
      thumb.src = URL.createObjectURL(f);
      thumb.title = f.name;
      thumb.onclick = () => {
        if (!art().slots().length) return;
        order[active] = i;
        assign();
        drawBack();
        later();
      };
      $("#thumbs").append(thumb);
    } catch (_) {
      alert(
        f.name +
          " は読み込めませんでした。JPEGかPNGにしてください（iPhoneのHEICは変換が必要です）。",
      );
    }
  }
  /* 写真のないデザインを選んでいたら、写真を使うものに切り替える */
  if (photos.length && !art().slots().length) choose("kraft");
  order = [];
  assign(true);
  drawBack();
  thumbsDraw();
}
function initPhotos() {
  $("#photos").onchange = (e) => addPhotos([...e.target.files]);
  const drop = $("#drop");
  ["dragover", "dragenter"].forEach((n) =>
    drop.addEventListener(n, (e) => {
      e.preventDefault();
      drop.classList.add("over");
    }),
  );
  ["dragleave", "drop"].forEach((n) =>
    drop.addEventListener(n, (e) => {
      e.preventDefault();
      drop.classList.remove("over");
    }),
  );
  drop.addEventListener("drop", (e) =>
    addPhotos([...e.dataTransfer.files].filter((f) => f.type.startsWith("image/"))),
  );
  addEventListener("dragover", (e) => e.preventDefault());
  addEventListener("drop", (e) => e.preventDefault());

  /* 下絵の上で写真をつかんで動かす */
  const preview = $("#bprev");
  const pointAt = (e) => {
    const r = preview.getBoundingClientRect();
    return [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height];
  };
  preview.onpointerdown = (e) => {
    const [x, y] = pointAt(e),
      i = art()
        .slots()
        .map(([a, b, w, h]) => x >= a && x < a + w && y >= b && y < b + h)
        .lastIndexOf(true);
    if (i < 0) return;
    active = i;
    drag = [x, y];
    preview.setPointerCapture(e.pointerId);
    drawBack();
  };
  preview.onpointermove = (e) => {
    if (!drag) return;
    const s = slots[active];
    if (!s.img) return;
    const [x, y] = pointAt(e),
      [, , w, h] = art().slots()[active],
      c = crop(s, w, h);
    const fx = (s.img.width - c.sw) * c.k,
      fy = (s.img.height - c.sh) * c.k,
      clamp = (v) => Math.max(0, Math.min(1, v));
    if (fx > 1) s.px = clamp(s.px - (x - drag[0]) / fx);
    if (fy > 1) s.py = clamp(s.py - (y - drag[1]) / fy);
    drag = [x, y];
    drawBack();
  };
  preview.onpointerup = preview.onpointercancel = () => (drag = null);
  $("#zoom").oninput = (e) => {
    slots[active].z = +e.target.value;
    drawBack();
  };
}
