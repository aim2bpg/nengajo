/* ---------- 郵便番号から住所（データは内蔵。通信しない） ---------- */
const PREFS =
  "北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県".split(
    " ",
  );
let zipTable = null;

function zipDigits(z) {
  return (z || "").normalize("NFKC").replace(/\D/g, "");
}
/* 郵便番号は、どう入れてもハイフンありにそろえる */
const fmtZip = (v) => {
  const d = zipDigits(v || "");
  return d.length === 7 ? d.slice(0, 3) + "-" + d.slice(3) : v;
};

/* gzip で圧縮した表を、最初に使うときに展開する */
function loadZip() {
  return (zipTable ||= (async () => {
    const bin = Uint8Array.from(atob($("#zipdata").textContent.trim()), (c) => c.charCodeAt(0));
    const text = await new Response(
      new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip")),
    ).text();
    const table = new Map();
    let prefix = "",
      n = 0;
    text.split("\n").forEach((line) => {
      const [a, b = ""] = line.split("\t");
      if (a[0] === "*") prefix = PREFS[+a.slice(1) - 1] + b;
      else {
        n += +a;
        table.set(String(n).padStart(7, "0"), prefix + b);
      }
    });
    return table;
  })());
}
/* 住所欄が空か、自動で入れたままのときだけ書き換える。自分で入れた住所は上書きしない */
function autoAddress(zipInput, addrInput, note) {
  let last = "";
  zipInput.addEventListener("input", async () => {
    const d = zipDigits(zipInput.value);
    if (d.length !== 7) return;
    let a;
    try {
      a = (await loadZip()).get(d);
    } catch (_) {
      note("このブラウザでは郵便番号からの入力が使えません");
      return;
    }
    if (zipDigits(zipInput.value) !== d) return;
    if (!a) {
      note("この郵便番号は見つかりません");
      return;
    }
    const now = addrInput.value.trim();
    if (!now || now === last || now === addrInput.dataset.auto) {
      addrInput.value = last = addrInput.dataset.auto = a;
      addrInput.dispatchEvent(new Event("input", { bubbles: true }));
      note("住所を入れました。番地を続けて入力してください");
    } else if (!now.startsWith(a))
      note(`郵便番号の住所は「${a}」です（入力済みの住所はそのままです）`);
  });
}
/* 入力欄の郵便番号をハイフンありに直す */
function formatZipInput(input) {
  ["input", "change", "blur"].forEach((type) =>
    input.addEventListener(type, (e) => {
      if (e.isComposing) return;
      const f = fmtZip(input.value);
      if (f !== input.value) {
        input.value = f;
        if (input.dataset.s) {
          S.zip = f;
          save();
          showFront();
        }
      }
    }),
  );
}
