/* ---------- 住所録のデータと CSV ---------- */
/* [内部の名前, 画面の表示, 見出しとして受け付ける名前] */
const FIELDS = [
  ["sei", "姓", ["姓", "苗字", "名字", "lastname", "familyname"]],
  ["mei", "名", ["名", "firstname", "givenname"]],
  ["full", "氏名（姓名が1列の場合）", ["氏名", "名前", "お名前", "姓名", "name"]],
  ["title", "敬称", ["敬称"]],
  ["zip", "郵便番号", ["郵便番号", "自宅郵便番号", "〒", "自宅〒", "zip"]],
  ["a1", "住所1", ["住所1", "自宅住所1", "住所", "自宅住所", "都道府県"]],
  ["a2", "住所2", ["住所2", "自宅住所2", "市区町村"]],
  ["a3", "住所3", ["住所3", "自宅住所3", "番地", "建物名"]],
  ["co", "会社名", ["会社名", "会社", "勤務先"]],
  ["dept", "部署", ["部署", "部署名", "部署名1"]],
  ["post", "役職", ["役職", "役職名"]],
  ["j1", "連名1（下の名前）", ["連名1", "連名", "連名1名"]],
  ["j1t", "連名1の敬称", ["連名1敬称", "敬称1", "連名敬称1", "連名敬称"]],
  ["j2", "連名2", ["連名2", "連名2名"]],
  ["j2t", "連名2の敬称", ["連名2敬称", "敬称2", "連名敬称2"]],
  ["flag", "印刷（×・喪中で除外）", ["印刷", "喪中", "年賀状", "出力"]],
];
let head = []; /* CSV の見出し */
let rows = []; /* CSV の各行 */
let map = {}; /* 項目名 → 列番号（-1 は該当なし） */
let use = []; /* 行ごとの「印刷する」 */
let cur = 0; /* 表示中の宛名（印刷対象の中で何番目か） */

const norm = (s) =>
  s
    .normalize("NFKC")
    .replace(/[\s_()（）\-:：]/g, "")
    .toLowerCase();
const excluded = /^(×|x|✕|0|喪中|しない|no|false)$|喪中/i;

function parseCSV(text) {
  const first = text.split(/\r?\n/)[0];
  const sep = first.split("\t").length > first.split(",").length ? "\t" : ",";
  const out = [];
  let row = [],
    field = "",
    quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else quoted = false;
      } else field += c;
    } else if (c === '"' && field === "") quoted = true;
    else if (c === sep) {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      out.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) {
    row.push(field);
    out.push(row);
  }
  return out.filter((r) => r.some((x) => x.trim()));
}
/* UTF-16 / UTF-8 / Shift_JIS を見分けて読む */
async function readText(file) {
  const buf = await file.arrayBuffer(),
    bytes = new Uint8Array(buf);
  if (bytes[0] === 255 && bytes[1] === 254) return new TextDecoder("utf-16le").decode(buf);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buf);
  } catch (_) {
    return new TextDecoder("shift_jis").decode(buf);
  }
}
/* i 行目を項目名で引ける形にする */
function rec(i) {
  const o = {};
  FIELDS.forEach(([k]) => (o[k] = map[k] >= 0 ? (rows[i][map[k]] || "").trim() : ""));
  if (!o.sei && !o.mei && o.full) {
    const p = o.full.split(/[\s　]+/);
    o.sei = p[0];
    o.mei = p.slice(1).join(" ");
  }
  o.zip = fmtZip(o.zip);
  return o;
}
const fullName = (r) => (r.sei + " " + r.mei).trim() || r.co;
const selected = () => rows.map((_, i) => i).filter((i) => use[i]);
const problems = (r) =>
  [
    !/^\d{7}$/.test(zipDigits(r.zip)) && "郵便番号を確認",
    !(r.a1 || r.a2) && "住所が空",
    !(r.sei || r.mei || r.co) && "氏名が空",
  ]
    .filter(Boolean)
    .join("・");
function resetUse() {
  use = rows.map((_, i) => !excluded.test(rec(i).flag));
}
/* 印刷のチェックも書き出して、次に読み込んだときに引き継ぐ */
function toCSV() {
  if (map.flag < 0 && use.some((x) => !x)) {
    map.flag = head.length;
    head.push(colName("flag"));
  }
  const out = rows.map((row, i) => {
    const r = head.map((_, c) => row[c] || "");
    if (map.flag >= 0) {
      const f = r[map.flag].trim();
      if (use[i]) {
        if (excluded.test(f)) r[map.flag] = "";
      } else if (!excluded.test(f)) r[map.flag] = "×";
    }
    /* 0で始まる郵便番号が表計算ソフトで欠けないようにする */
    if (map.zip >= 0) {
      const d = zipDigits(r[map.zip]);
      if (d.length === 7) r[map.zip] = d.slice(0, 3) + "-" + d.slice(3);
    }
    return r;
  });
  const quote = (x) => (/[",\r\n\t]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x);
  return "\ufeff" + [head, ...out].map((r) => r.map(quote).join(",")).join("\r\n") + "\r\n";
}
const colName = (k) => FIELDS.find((f) => f[0] === k)[2][0];
