ART.suisai = {
  look: "serif",
  name: "水彩のにじみ",
  title: "Happy New Year",
  slots: frame([[170, 190, 840, 940]], [[130, 130, 800, 920]]),
  draw(c, marks) {
    const L = land(),
      r = this.slots()[0],
      [x, y, w, h] = r;
    paperBg(c, "paper", "#fbf8f1");
    wash(c, x + 40, y + 80, 330, "#d97b6c", 4);
    wash(c, x + w - 30, y + h * 0.42, 300, "#6f9ab5", 9);
    wash(c, x + 160, y + h, 290, "#e0a840", 15);
    wash(c, L ? 1600 : 1040, L ? 1080 : 1640, 240, "#7a9a78", 21);
    const q = rng(6);
    c.save();
    tornPath(c, x, y, w, h, 44, 6);
    c.fillStyle = "#fff";
    c.fill();
    c.restore();
    photo(c, 0, x + 14, y + 14, w - 28, h - 28, marks, () =>
      tornPath(c, x + 14, y + 14, w - 28, h - 28, 45, 7),
    );
    if (L) {
      titleBlock(c, 1010, 280, 660, 185, INKNAVY);
      messageBlock(c, 1010, 650, 660, 390, INKNAVY);
      eto(c, 1540, 160, 1, INKNAVY);
    } else {
      titleBlock(c, 80, 1210, 1021, isLatinTitle() ? 175 : 145, INKNAVY);
      messageBlock(c, 120, 1420, 941, 280, INKNAVY);
      eto(c, 1030, 110, 0.8, INKNAVY);
    }
  },
};
