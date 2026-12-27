/* ---------- 起動 ---------- */
/* 表示中の面を描き直す */
function update() {
  if ($("#front").classList.contains("on")) showFront();
  else {
    drawBack();
    later();
  }
}
function initNavigation() {
  /* おもて面・うら面 */
  $$("#nav button").forEach(
    (b) =>
      (b.onclick = () => {
        $$("#nav button").forEach((x) => x.classList.toggle("on", x === b));
        $$(".page").forEach((p) => p.classList.toggle("on", p.id === b.dataset.t));
        update();
      }),
  );
  /* 右側のタブ */
  $$(".tabs button").forEach(
    (b) =>
      (b.onclick = () => {
        const steps = b.closest(".steps");
        steps.querySelectorAll(".tabs button").forEach((x) => x.classList.toggle("on", x === b));
        steps
          .querySelectorAll(".pane")
          .forEach((p) => p.classList.toggle("on", p.id === b.dataset.p));
        if (steps.closest("#front")) drawSheet();
      }),
  );
  /* 目上への注意は、該当するあいさつのときだけ */
  const keigo = () => {
    $("#keigo").hidden = !/賀正|迎春/.test(S.title);
  };
  ["click", "input"].forEach((e) => document.addEventListener(e, () => setTimeout(keigo)));
  keigo();
  /* 理由の吹き出しは、外を押すか Esc で閉じる */
  const privacy = $("#privacy");
  document.addEventListener("click", (e) => {
    if (!privacy.contains(e.target)) privacy.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") privacy.open = false;
  });
  /* 公開ページ（http）で開いたときだけ、この1ファイルを持ち帰るボタンを出す */
  if (/^https?:$/.test(location.protocol)) {
    const a = $("#getfile");
    a.href = location.pathname;
    a.hidden = false;
  }
}

bindSettings();
initPhotos();
initGallery();
initSender();
initAddressBook();
initPrint();
initNavigation();
if (S.zip) setValue("zip", fmtZip(S.zip));
initYear();
showFront();
/* 埋め込みフォントが読めてから描き直す */
Promise.all(
  [
    "40px NengaBrush",
    "40px NengaMincho",
    "40px NengaEn",
    "700 40px NengaHand",
    "500 40px NengaJost",
    "600 40px NengaJost",
    "500 40px NengaMaru",
    "40px NengaPen",
  ].map((f) => document.fonts.load(f, "あ謹A")),
).then(() => {
  drawBack();
  thumbsDraw();
});
document.fonts.ready.then(() => showFront());
