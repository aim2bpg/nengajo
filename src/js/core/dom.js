"use strict";
/* ---------- 画面の小道具 ---------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
function download(blob, name) {
  const a = el("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
/* 確認は画面の中に出す（ブラウザの確認窓は、開き方によって出ないことがあるため） */
function ask(title, warns = [], ok = "OK", cancel = "戻る") {
  return new Promise((resolve) => {
    const dialog = $("#ask"),
      list = dialog.querySelector("ul");
    dialog.querySelector("h3").textContent = title;
    list.textContent = "";
    warns.forEach((w) => list.append(el("li", null, w)));
    const [no, yes] = dialog.querySelectorAll("button");
    yes.textContent = ok;
    no.textContent = cancel;
    no.hidden = !cancel;
    const done = (answer) => {
      dialog.close();
      resolve(answer);
    };
    yes.onclick = () => done(true);
    no.onclick = () => done(false);
    dialog.oncancel = (e) => {
      e.preventDefault();
      done(false);
    };
    dialog.showModal();
  });
}
