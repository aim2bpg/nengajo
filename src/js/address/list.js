/* ---------- 住所録の一覧・読み込み・書き出し・編集 ---------- */
const KEYS = [
  "sei",
  "mei",
  "title",
  "zip",
  "a1",
  "a2",
  "a3",
  "j1",
  "j1t",
  "j2",
  "j2t",
  "co",
  "dept",
  "post",
];
let dirty = false; /* 保存していない変更がある */
let editing = -1; /* 編集中の行（-1 は新規） */

function setDirty(v) {
  dirty = v;
  if (v) $("#saved").hidden = true;
  $("#dirty").hidden = !v;
  $("#export").classList.toggle("hot", v);
}
function countSelected() {
  $("#count").textContent = `${rows.length}件中 ${use.filter(Boolean).length}件を印刷`;
}
function renderList() {
  const table = $("#tbl");
  table.textContent = "";
  const header = table.insertRow();
  ["印刷", "氏名", "連名", "郵便番号", "住所", "確認"].forEach((x) =>
    header.append(el("th", null, x)),
  );
  rows.forEach((_, i) => {
    const r = rec(i),
      tr = table.insertRow(),
      check = el("input");
    check.type = "checkbox";
    check.checked = use[i];
    check.onchange = () => {
      use[i] = check.checked;
      countSelected();
    };
    tr.insertCell().append(check);
    [fullName(r), [r.j1, r.j2].filter(Boolean).join("、"), r.zip, r.a1 + r.a2 + r.a3].forEach(
      (x) => (tr.insertCell().textContent = x),
    );
    const warn = tr.insertCell();
    warn.textContent = problems(r);
    warn.className = "warn";
  });
  countSelected();
  header.append(el("th", null, "操作"));
  [...table.rows].slice(1).forEach((tr, i) => {
    const td = tr.insertCell();
    td.className = "ops";
    [
      ["編集", () => openForm(i)],
      ["削除", () => removeRow(i)],
    ].forEach(([label, action]) => {
      const b = el("button", null, label);
      b.type = "button";
      b.onclick = action;
      td.append(b);
    });
  });
  $("#listbox").hidden = !rows.length;
}
/* CSV の列と項目の対応を直す欄 */
function buildMap() {
  const box = $("#map");
  box.textContent = "";
  FIELDS.forEach(([k, label]) => {
    const wrap = el("div");
    wrap.append(el("label", null, label));
    const select = el("select");
    select.append(new Option("（なし）", -1));
    head.forEach((x, i) => select.append(new Option(x, i)));
    select.value = map[k];
    select.onchange = () => {
      map[k] = +select.value;
      if (k === "flag") resetUse();
      renderList();
    };
    wrap.append(select);
    box.append(wrap);
  });
  $("#mapbox").hidden = false;
}
function loadText(text) {
  const all = parseCSV(text);
  if (all.length < 2) {
    alert("データが見つかりません。1行目は見出し、2行目以降が住所にしてください。");
    return;
  }
  head = all[0].map((s) => s.trim());
  rows = all.slice(1);
  map = {};
  const names = head.map(norm);
  FIELDS.forEach(([k, , aliases]) => {
    map[k] = -1;
    for (const a of aliases) {
      const i = names.indexOf(norm(a));
      if (i >= 0) {
        map[k] = i;
        break;
      }
    }
  });
  buildMap();
  resetUse();
  cur = 0;
  renderList();
  $("#oneform").hidden = true;
  editing = -1;
  setDirty(false);
}
async function pickFile(input) {
  const ok =
    !dirty ||
    (await ask("保存していない変更があります", ["読み込むと、いまの変更は消えます"], "読み込む"));
  const file = input.files[0];
  if (ok && file) {
    loadText(await readText(file));
    showFront();
  }
  input.value = "";
}
function exportCSV() {
  download(new Blob([toCSV()], { type: "text/csv" }), "住所録.csv");
  setDirty(false);
  buildMap();
  const note = $("#saved");
  note.textContent = "✓ 住所録.csv を保存しました。来年はこれを読み込みます";
  note.hidden = false;
}
function downloadTemplate() {
  const csv =
    "\ufeff姓,名,郵便番号,住所1,住所2,連名1\r\n山田,太郎,100-0001,東京都千代田区千代田1-1,見本マンション101号室,花子\r\n";
  download(new Blob([csv], { type: "text/csv" }), "住所録ひな形.csv");
}
/* ----- 1件ずつの入力フォーム ----- */
function closeForm() {
  editing = -1;
  $("#oneform").hidden = true;
  drawSheet();
}
function openForm(i) {
  const form = $("#oneform");
  editing = i;
  form.reset();
  $("#onemsg").textContent = "";
  /* 住所録が空のときだけ見本を入れる（本物の住所録に見本が混ざらないように） */
  const v =
    i >= 0
      ? rec(i)
      : rows.length
        ? {}
        : { sei: "見本", mei: "太郎", zip: "100-0001", a1: "東京都千代田区千代田1-1" };
  KEYS.forEach((k) => (form.elements[k].value = v[k] || ""));
  form.elements.a1.dataset.auto = i < 0 && !rows.length ? v.a1 : "";
  $("#onetitle").textContent = i >= 0 ? "宛名を編集" : "宛名を追加";
  $("#onesubmit").textContent = i >= 0 ? "変更を反映" : "追加する";
  if (i < 0 && !rows.length) $("#onemsg").textContent = "見本入りです。書き換えてください";
  $("#more").open = ["title", "j1t", "j2", "j2t", "co", "dept", "post", "a3"].some((k) => v[k]);
  form.hidden = false;
  form.elements.sei.select();
}
function submitForm(e) {
  e.preventDefault();
  const form = $("#oneform"),
    v = {};
  KEYS.forEach((k) => (v[k] = form.elements[k].value.trim()));
  if (!v.sei && !v.mei && !v.co) {
    $("#onemsg").textContent = "姓・名か会社名を入れてください";
    return;
  }
  if (!head.length) {
    const base = ["sei", "mei", "zip", "a1", "a2", "j1"];
    head = base.map(colName);
    FIELDS.forEach(([k]) => (map[k] = base.indexOf(k)));
  }
  const i = editing >= 0 ? editing : rows.length;
  if (editing < 0) {
    rows.push(head.map(() => ""));
    use.push(true);
  }
  const put = (k, x) => {
    if (map[k] < 0) {
      if (!x) return;
      map[k] = head.length;
      head.push(colName(k));
    }
    while (rows[i].length < head.length) rows[i].push("");
    rows[i][map[k]] = x;
  };
  /* 氏名が1列の住所録は、その列に書き戻す */
  if (map.sei < 0 && map.mei < 0 && map.full >= 0) {
    put("full", (v.sei + " " + v.mei).trim());
    KEYS.filter((k) => k !== "sei" && k !== "mei").forEach((k) => put(k, v[k]));
  } else KEYS.forEach((k) => put(k, v[k]));
  form.hidden = true;
  editing = -1;
  setDirty(true);
  buildMap();
  renderList();
  const n = selected().indexOf(i);
  if (n >= 0) cur = n;
  showFront();
}
async function removeRow(i) {
  if (!(await ask(`「${fullName(rec(i))}」を削除しますか？`, [], "削除する"))) return;
  rows.splice(i, 1);
  use.splice(i, 1);
  $("#oneform").hidden = true;
  editing = -1;
  setDirty(rows.length > 0);
  renderList();
  showFront();
}
function selectAll(value) {
  use = use.map(() => value);
  renderList();
  showFront();
  setDirty(true);
}

function initAddressBook() {
  const form = $("#oneform");
  $("#csv").onchange = (e) => pickFile(e.target);
  $("#tmpl").onclick = downloadTemplate;
  $("#export").onclick = exportCSV;
  $("#all").onclick = () => selectAll(true);
  $("#none").onclick = () => selectAll(false);
  $("#tbl").addEventListener("change", () => {
    showFront();
    setDirty(true);
  });
  $("#mapbox").addEventListener("change", () => showFront());
  $("#startone").onclick = $("#onebtn").onclick = () => openForm(-1);
  $("#oneclose").onclick = closeForm;
  $$("#oneform input").forEach((i) => (i.onfocus = () => i.select()));
  form.onsubmit = submitForm;
  ["#startcsv", "#reopen"].forEach(
    (id) =>
      ($(id).onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          $("#csv").click();
        }
      }),
  );
  /* 住所録はドラッグでも読み込める */
  $("#front").addEventListener("drop", (e) => {
    const file = [...e.dataTransfer.files].find((f) => /\.(csv|tsv|txt)$/i.test(f.name));
    if (file) pickFile({ files: [file] });
  });
  addEventListener("beforeunload", (e) => {
    if (dirty) {
      e.preventDefault();
      e.returnValue = "";
    }
  });
  autoAddress(form.elements.zip, form.elements.a1, (t) => ($("#onemsg").textContent = t));
  autoAddress($("[data-s=zip]"), $("[data-s=a1]"), (t) => ($("#zipnote").textContent = t));
  [form.elements.zip, $("[data-s=zip]")].forEach(formatZipInput);
  $("#prev").onclick = () => {
    cur--;
    showFront();
  };
  $("#next").onclick = () => {
    cur++;
    showFront();
  };
  /* 宛名のプレビューを画面の高さに合わせる（100×148mm = 378×559px） */
  new ResizeObserver(([e]) => {
    const { width: w, height: h } = e.contentRect;
    if (w && h)
      e.target.style.setProperty("--z", Math.min((w - 12) / 378, (h - 12) / 559).toFixed(3));
  }).observe($("#fview"));
  $$("#sheetpager button").forEach(
    (b) =>
      (b.onclick = () => {
        sheetPage += +b.dataset.d;
        drawSheet();
      }),
  );
  let timer = 0;
  new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(drawSheet, 80);
  }).observe($("#sheet"));
}
