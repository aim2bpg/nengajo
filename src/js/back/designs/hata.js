ART.hata = {
  look: "arc",
  name: "ガーランド",
  title: "Happy New Year",
  slots: frame([[190, 400, 800, 850]], [[110, 260, 800, 830]]),
  draw(c, marks) {
    const L = land(),
      r = this.slots()[0],
      [x, y, w, h] = r;
    paperBg(c, "paper", "#f3ecdd");
    const arch = (d) => {
      c.beginPath();
      c.moveTo(x - d, y + h + d);
      c.lineTo(x - d, y + w / 2);
      c.arc(x + w / 2, y + w / 2, w / 2 + d, Math.PI, 0);
      c.lineTo(x + w + d, y + h + d);
      c.closePath();
    };
    c.save();
    shade(c);
    c.fillStyle = "#fffdf7";
    arch(20);
    c.fill();
    c.restore();
    photo(c, 0, ...r, marks, () => arch(0));
    pen(c, CLAY, 5, () => {
      arch(46);
      c.stroke();
    });
    bunting(c, -20, W + 20, 30, L ? 70 : 80, L ? 11 : 8);
    if (L) {
      titleBlock(c, 1010, 300, 660, 185, INK);
      messageBlock(c, 1010, 660, 660, 400, INK);
      eto(c, 1610, 1085, 0.85, INK);
    } else {
      titleBlock(c, 80, 1290, 1021, isLatin(S.title) ? 160 : 150, INK);
      messageBlock(c, 100, 1440, 981, 280, INK, { size: 36 });
      eto(c, 1050, 310, 1, INK);
    }
    doodle(c, "spark", L ? 1620 : 110, L ? 240 : 420, 0.9, CLAY);
  },
};
