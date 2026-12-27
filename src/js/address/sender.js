/* ---------- 差出人 ---------- */
/* 欄には最初から見本を入れておく。残ったまま印刷するときは確認する */
const SENDER_SAMPLE = {
  zip: "123-4567",
  a1: "東京都見本区見本町1-2-3",
  name: "差出 一郎",
  joint: "花子",
};
const SENDER_LABEL = { zip: "郵便番号", a1: "住所", name: "氏名", joint: "連名" };
const leftover = () =>
  Object.keys(SENDER_SAMPLE).filter((k) => (S[k] || "").trim() === SENDER_SAMPLE[k]);
const senderWarn = () => {
  const left = leftover();
  return left.length
    ? [`差出人の${left.map((k) => SENDER_LABEL[k]).join("・")}が見本のままです`]
    : [];
};
/* 差出人の氏名も住所も無いときは、空いている欄に見本を入れる */
function fillSender() {
  if ((S.name || "").trim() || (S.a1 || "").trim()) return;
  Object.entries(SENDER_SAMPLE).forEach(([k, v]) => {
    if (!(S[k] || "").trim()) setValue(k, v);
  });
}
/* 住所録がまだ無いときは、左を「できあがりの見本」として見せる */
function noteSample() {
  $("#samplenote").hidden = !(S.showSender && leftover().length);
  if (!rows.length) $("#pos").textContent = "見本";
}
function initSender() {
  fillSender();
  $("[data-s=a1]").dataset.auto = SENDER_SAMPLE.a1;
  Object.keys(SENDER_SAMPLE).forEach((k) => {
    const input = $(`[data-s=${k}]`);
    input.addEventListener("focus", () => {
      if (input.value === SENDER_SAMPLE[k]) input.select();
    });
  });
  $("#clear").onclick = () => {
    ["zip", "a1", "a2", "name", "joint"].forEach((k) => setValue(k, ""));
    fillSender();
    update();
  };
}
