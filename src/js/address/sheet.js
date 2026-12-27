/* ---------- 宛名面の仕上がり一覧 ---------- */
let sheetPage = 0;
let sheetCur = -1;
function drawSheet() {
  const sel = selected(),
    steps = $("#front .steps"),
    box = $("#sheet");
  steps.classList.toggle("loaded", rows.length > 0);
  box.textContent = "";
  $("#sheethead").hidden = !rows.length;
  const W0 = 378,
    H0 = 559,
    gap = 10,
    w = box.clientWidth,
    h = box.clientHeight; /* はがき原寸(px)と余白 */
  if (!rows.length || !w || h < 110) return;
  const rowCount = narrow.matches ? 1 : Math.max(1, Math.floor((h + gap) / (230 + gap)));
  const cardH = Math.min(300, Math.floor((h - (rowCount - 1) * gap) / rowCount)) - 24,
    k = cardH / H0;
  const colCount = Math.max(1, Math.floor((w + gap) / (W0 * k + 12 + gap))),
    per = rowCount * colCount,
    total = Math.max(1, Math.ceil(sel.length / per));
  if (sheetCur !== cur) {
    sheetPage = Math.floor(cur / per);
    sheetCur = cur;
  }
  sheetPage = Math.max(0, Math.min(sheetPage, total - 1));
  box.style.setProperty("--c", colCount);
  sel.slice(sheetPage * per, (sheetPage + 1) * per).forEach((row, i) => {
    const n = sheetPage * per + i,
      r = rec(row),
      b = el("button");
    b.type = "button";
    b.classList.toggle("on", n === cur);
    /* 原寸で組んで文字の大きさを決めてから縮める */
    const card = makeFront(r),
      mini = el("div", "mini");
    mini.style.cssText = `width:${W0 * k}px;height:${cardH}px`;
    b.style.width = W0 * k + 12 + "px";
    mini.append(card);
    b.append(mini);
    box.append(b);
    mock(card);
    fit(card);
    card.style.transform = `scale(${k})`;
    const bad = problems(r) || (card.dataset.over ? "文字が長い" : "");
    b.append(el("span", bad ? "bad" : "", `${n + 1}. ${fullName(r)}`));
    b.title = bad;
    b.onclick = () => {
      cur = n;
      showFront();
    };
  });
  const [prev, next] = $$("#sheetpager button");
  $("#sheetpager").hidden = total < 2;
  $("#sheetpager span").textContent = `${sheetPage + 1} / ${total}`;
  prev.disabled = !sheetPage;
  next.disabled = sheetPage === total - 1;
}
