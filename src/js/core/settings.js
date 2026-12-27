/* ---------- 設定（文面・差出人・書体など。このブラウザに保存する） ---------- */
const KEY = "nenga-settings";
let S = {};
try {
  S = JSON.parse(localStorage.getItem(KEY)) || {};
} catch (e) {}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
}
/* 設定と、対応する入力欄の両方を書き換える */
function setValue(k, v) {
  S[k] = v;
  const input = $(`[data-s=${k}]`);
  if (input) input.value = v;
  save();
}
/* data-s を持つ入力欄を、設定とつなぐ */
function bindSettings() {
  $$("[data-s]").forEach((input) => {
    const k = input.dataset.s,
      isCheck = input.type === "checkbox";
    if (k in S) {
      isCheck ? (input.checked = S[k]) : (input.value = S[k]);
    } else S[k] = isCheck ? input.checked : input.value;
    input.addEventListener("input", () => {
      S[k] = isCheck ? input.checked : input.value;
      save();
      if (k) update();
    });
  });
}
