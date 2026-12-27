/* ---------- はがきの大きさ・書体・色 ---------- */
let W = 1181;
let H = 1748;
/* 100×148mm / 300dpi */
const land = () => S.orient === "l";
function setSize() {
  [W, H] = land() ? [1748, 1181] : [1181, 1748];
}
/* ================= 作品デザイン ================= */
const BRUSH = '"NengaBrush","Yu Mincho",serif';
const MIN = '"NengaMincho","Yu Mincho",serif';
const EN = '"NengaEn",Georgia,serif';
const isLatin = (t) => /^[\x20-\x7e]+$/.test(t);
function rng(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
/* 和紙の質感 */
const paperTile = (() => {
  const k = document.createElement("canvas");
  k.width = k.height = 400;
  const g = k.getContext("2d"),
    r = rng(7);
  for (let i = 0; i < 5200; i++) {
    g.fillStyle = r() < 0.5 ? "rgba(120,95,60,.07)" : "rgba(255,255,255,.35)";
    g.fillRect(r() * 400, r() * 400, 1 + r() * 2, 1 + r() * 2);
  }
  for (let i = 0; i < 150; i++) {
    const x = r() * 400,
      y = r() * 400,
      a = r() * 6.3,
      l = 8 + r() * 26;
    g.strokeStyle = "rgba(140,110,70,.11)";
    g.lineWidth = 0.8;
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(
      x + Math.cos(a) * l * 0.5 + 4,
      y + Math.sin(a) * l * 0.5 - 4,
      x + Math.cos(a) * l,
      y + Math.sin(a) * l,
    );
    g.stroke();
  }
  return k;
})();
/* ================= 絵の部品（すべてこのツール用の描き起こし） ================= */
const TAU = 6.2832;
/* ================= いまどきのデザイン（手書き欧文・丸ゴシック） ================= */
const HAND = '"NengaHand","NengaMaru",cursive';
const JOST = '"NengaJost","NengaMaru",sans-serif';
const MARU = '"NengaJost","NengaMaru",sans-serif';
/* ================= DIY（紙もの・手づくり）デザイン ================= */
const PEN = '"NengaPen","NengaMaru",cursive';
const INK = "#3b332c";
const RED = "#b8432f";
const GREEN = "#4f6b52";
const BLUE = "#2f4a6d";
const YELLOW = "#e6b445";
const PAPER = "#fbf7ee";
/* 紙の地 */
const tex = {};
/* ================= DIY 第2弾 ================= */
const CLAY = "#b5604a";
const MOSS = "#7a7b4f";
const CREAM = "#f6f1e6";
/* ================= DIY 第3弾：色と素材の違いを広げる ================= */
const INKNAVY = "#1f2c47";
const CORAL = "#d9786a";
const LEAF = "#5f7f63";
const AQUA = "#7ea3b8";
const SUN = "#e3a63c";
