ART.nifuda = {
  look: "classic",
  name: "荷札と麻ひも",
  title: "Happy New Year",
  slots: frame([[130, 130, 921, 920]], [[110, 110, 1000, 961]]),
  draw(c, marks) {
    const L = land(),
      r = this.slots()[0];
    paperBg(c, "kraft", "#ded2bd");
    polaroid(c, 0, r, L ? -0.012 : 0.012, marks, { b: 22, foot: 22 });
    tape(c, r[0] + r[2] / 2, r[1] - 16, 260, -0.03, "#c9b48a");
    const tx = L ? 1190 : 175,
      ty = L ? 290 : 1190,
      tw = L ? 470 : 830,
      th = L ? 800 : 470;
    pen(c, "#8a6b46", 5, () => {
      c.beginPath();
      L ? c.moveTo(tx + tw / 2, ty + 70) : c.moveTo(tx + 70, ty + th / 2);
      L
        ? c.bezierCurveTo(tx + 100, 150, tx + 380, 60, W + 20, 90)
        : c.bezierCurveTo(60, 1330, 60, 1180, -20, 1120);
      c.stroke();
    });
    turn(c, tx + tw / 2, ty + th / 2, L ? 0.03 : -0.025, () => {
      c.save();
      shade(c);
      c.fillStyle = "#fbf6ea";
      const k = 110;
      c.beginPath();
      if (L) {
        c.moveTo(tx, ty + k);
        c.lineTo(tx + k, ty);
        c.lineTo(tx + tw - k, ty);
        c.lineTo(tx + tw, ty + k);
        c.lineTo(tx + tw, ty + th);
        c.lineTo(tx, ty + th);
      } else {
        c.moveTo(tx + k, ty);
        c.lineTo(tx + tw, ty);
        c.lineTo(tx + tw, ty + th);
        c.lineTo(tx + k, ty + th);
        c.lineTo(tx, ty + th - k);
        c.lineTo(tx, ty + k);
      }
      c.closePath();
      c.fill();
      c.restore();
      const hx = L ? tx + tw / 2 : tx + 70,
        hy = L ? ty + 70 : ty + th / 2;
      dot(c, hx, hy, 30, "#c9a97c");
      dot(c, hx, hy, 14, "#8b7457");
      if (L) {
        titleBlock(c, tx + 30, ty + 150, tw - 60, 130, INK);
        messageBlock(c, tx + 25, ty + 430, tw - 50, 320, INK, { size: 34 });
      } else {
        const used = titleBlock(c, tx + 130, ty + 30, tw - 160, isLatin(S.title) ? 130 : 125, INK);
        messageBlock(c, tx + 130, ty + 40 + used + 20, tw - 160, th - used - 80, INK, { size: 36 });
      }
    });
    eto(c, L ? 1500 : 1010, L ? 125 : 1125, L ? 1 : 0.85, INK, 0.1);
  },
};
