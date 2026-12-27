/* ---------- 印刷と画像の保存 ---------- */
let printed = false;
/* 印刷の画面が開かなかったときは、黙らずに知らせる */
const checkPrint = () =>
  setTimeout(() => {
    if (!printed)
      ask(
        "この画面からは印刷できません",
        ["このファイルを保存して、Chrome・Edge・Safariで開いてください"],
        "閉じる",
        "",
      );
  }, 700);

/* 宛名面。list は行番号の配列 */
async function printFronts(list) {
  const warns = S.showSender ? senderWarn() : [];
  if (list.length > 1 && dirty) warns.push("住所録をまだ保存していません");
  if (list.length > 1) warns.push("先に普通の紙で1枚ためすと安心です");
  if (
    (warns.length || list.length > 1) &&
    !(await ask(`${list.length}枚を印刷します`, warns, "印刷する"))
  )
    return;
  printed = false;
  const area = $("#print");
  area.textContent = "";
  list.forEach((i) => {
    const card = makeFront(rec(i));
    area.append(card);
    fit(card);
  });
  window.print();
  checkPrint();
}
const missingPhoto = async () =>
  art().slots().length &&
  !photos.length &&
  !(await ask("写真がまだ入っていません", [], "このまま続ける"));
async function printBack() {
  if (
    S.backSender &&
    senderWarn().length &&
    !(await ask("うら面を印刷します", senderWarn(), "印刷する"))
  )
    return;
  printed = false;
  if (await missingPhoto()) {
    if ($("#print").children.length) checkPrint();
    return;
  }
  await document.fonts.ready;
  let img = fullImage();
  /* 横向きは、はがきの向き（縦）に回して送る */
  if (land()) {
    const r = el("canvas");
    r.width = img.height;
    r.height = img.width;
    const g = r.getContext("2d");
    g.translate(r.width, 0);
    g.rotate(Math.PI / 2);
    g.drawImage(img, 0, 0);
    img = r;
  }
  const url = img.toDataURL("image/jpeg", 0.95),
    area = $("#print");
  area.textContent = "";
  const n = Math.max(1, Math.min(200, +$("#copies").value || 1)),
    all = [];
  for (let i = 0; i < n; i++) {
    const card = el("div", "card"),
      im = el("img");
    im.src = url;
    im.style.cssText = "width:100%;height:100%;display:block";
    card.append(im);
    area.append(card);
    all.push(im);
  }
  await Promise.all(all.map((i) => i.decode()));
  window.print();
  checkPrint();
}
async function saveBack() {
  if (await missingPhoto()) return;
  fullImage().toBlob((b) => download(b, "年賀状_うら面.jpg"), "image/jpeg", 0.95);
}
function initPrint() {
  addEventListener("beforeprint", () => (printed = true));
  $("#print1").onclick = () => {
    const s = selected();
    if (!s.length) return alert("先に住所録を読み込んでください");
    printFronts([s[cur]]);
  };
  $("#printAll").onclick = () => {
    const s = selected();
    if (s.length) printFronts(s);
  };
  $("#bprint").onclick = printBack;
  $("#bsave").onclick = saveBack;
  $$(".step button").forEach(
    (b) =>
      (b.onclick = () => {
        const i = $("#copies");
        i.value = Math.max(1, Math.min(200, (+i.value || 1) + +b.dataset.d));
      }),
  );
}
