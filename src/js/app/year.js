/* ---------- 年と干支の切り替え ---------- */
function applyYear(y) {
  YEAR = y;
  const def = `${kanjiYear()}年 元旦`;
  document.title = `年賀状印刷ツール ${y}（${ETO_KANJI[etoIndex()]}年）｜宛名と写真面を無料で印刷`;
  $("#etomark").textContent = ETO_KANJI[etoIndex()];
  $("#year").value = String(y);
  /* 前の年に書いた日付は持ち越さない */
  if (!S.date || AUTODATE.test(S.date) || (S.dateYear || 2027) !== y) {
    setValue("date", def);
    S.dateYear = y;
    save();
  } else setValue("date", S.date);
  /* 干支の名前が入るデザイン名を付け直す */
  $$("#arts button").forEach(
    (b) => (b.querySelector("span").textContent = designLabel(b.dataset.k)),
  );
  thumbsDraw();
  drawBack();
}
function initYear() {
  for (let y = autoYear() - 1; y <= autoYear() + 10; y++) {
    const o = el("option", null, kanjiYear(y));
    o.value = y;
    $("#year").append(o);
  }
  $("#year").onchange = (e) => applyYear(+e.target.value);
  $("[data-s=date]").addEventListener("input", () => {
    S.dateYear = YEAR;
    save();
  });
  applyYear(autoYear());
}
