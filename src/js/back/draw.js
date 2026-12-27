/* ---------- 写真・文字・図形を描く基本の関数 ---------- */
function crop(s, w, h) {
  const k = Math.max(w / s.img.width, h / s.img.height) * s.z,
    sw = w / k,
    sh = h / k;
  return { k, sw, sh, sx: (s.img.width - sw) * s.px, sy: (s.img.height - sh) * s.py };
}
/* 写真（枠の形はclipで指定） */
function photo(c, i, x, y, w, h, marks, clip) {
  c.save();
  c.beginPath();
  clip ? clip() : c.rect(x, y, w, h);
  c.clip();
  const s = slots[i];
  if (s.img) {
    const k = crop(s, w, h);
    c.drawImage(s.img, k.sx, k.sy, k.sw, k.sh, x, y, w, h);
  } else {
    const g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, "#d9d2c5");
    g.addColorStop(1, "#b9b1a3");
    c.fillStyle = g;
    c.fillRect(x, y, w, h);
    if (marks) {
      c.fillStyle = "#6d665a";
      c.font = `40px ${MIN}`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("写真 " + (i + 1), x + w / 2, y + h / 2);
    }
  }
  c.restore();
}
function fitFont(c, t, size, maxW, family) {
  c.font = `${size}px ${family}`;
  const w = c.measureText(t).width;
  if (w > maxW) {
    size *= maxW / w;
    c.font = `${size}px ${family}`;
  }
  return size;
}
function textLine(c, t, x, y, size, maxW, col, family, align = "center", track = 0) {
  c.save();
  c.letterSpacing = track + "px";
  c.textAlign = align;
  c.textBaseline = "middle";
  c.fillStyle = col;
  fitFont(c, t, size, maxW, family);
  c.fillText(t, x, y);
  c.restore();
}
function oval(c, x, y, rx, ry, col, rot = 0) {
  c.fillStyle = col;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, TAU);
  c.fill();
}
function fitText(c, t, x, y, size, maxW, col, fam, weight = 500, track = 0, align = "center") {
  c.save();
  c.letterSpacing = track + "px";
  c.textAlign = align;
  c.textBaseline = "alphabetic";
  c.fillStyle = col;
  c.font = `${weight} ${size}px ${fam}`;
  const w = c.measureText(t).width;
  if (w > maxW) {
    size *= maxW / w;
    c.font = `${weight} ${size}px ${fam}`;
  }
  c.fillText(t, x, y);
  c.restore();
  return size;
}
const cap = (t) => t.replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());
function lines2(t) {
  const w = t.split(/\s+/);
  if (!isLatin(t)) {
    const m = t.match(/^(あけまして|明けまして|新年|謹んで)(.{5,})$/);
    return m ? [m[1], m[2]] : [t];
  }
  if (w.length < 2) return [t];
  const k = Math.ceil(w.length / 2);
  return [w.slice(0, k).join(" "), w.slice(k).join(" ")];
}
function roundedPhoto(c, i, x, y, w, h, r, marks) {
  photo(c, i, x, y, w, h, marks, () => c.roundRect(x, y, w, h, r));
}
const small = (c, t, x, y, size, col, track = 8, align = "center", w = 600) =>
  fitText(c, t, x, y, size, 1600, col, JOST, w, track, align);
const fill = (c, col, x = 0, y = 0, w = W, h = H) => {
  c.fillStyle = col;
  c.fillRect(x, y, w, h);
};
const dot = (c, x, y, r, col) => {
  c.fillStyle = col;
  c.beginPath();
  c.arc(x, y, r, 0, 7);
  c.fill();
};
const shade = (c, on = true) => {
  c.shadowColor = on ? "rgba(45,30,15,.28)" : "transparent";
  c.shadowBlur = on ? 22 : 0;
  c.shadowOffsetX = on ? 5 : 0;
  c.shadowOffsetY = on ? 11 : 0;
};
function turn(c, x, y, a, fn) {
  c.save();
  c.translate(x, y);
  c.rotate(a);
  c.translate(-x, -y);
  fn();
  c.restore();
}
const frame = (p, l) => () => (land() ? l : p);
