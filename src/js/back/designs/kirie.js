ART.kirie = {
  look: "arc",
  name: "切り紙の色面",
  title: "Happy New Year",
  slots: frame([[200, 330, 780, 850]], [[140, 170, 760, 840]]),
  draw(c, marks) {
    const L = land(),
      r = this.slots()[0],
      [x, y, w, h] = r;
    paperBg(c, "paper", "#f4eee0");
    blobShape(c, L ? 140 : 110, L ? 130 : 170, L ? 330 : 360, L ? 250 : 300, CORAL, 3);
    blobShape(c, L ? 900 : 1100, L ? 1130 : 1130, 330, 270, AQUA, 8);
    blobShape(c, L ? 1640 : 1060, L ? 90 : 250, 250, 230, SUN, 5);
    blobShape(c, L ? 120 : 80, L ? 1140 : 1180, 230, 210, LEAF, 12);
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
    c.fillStyle = "#fffaf0";
    arch(18);
    c.fill();
    c.restore();
    photo(c, 0, ...r, marks, () => arch(0));
    branch(c, x - 70, y + h + 10, -1.15, 300, LEAF);
    branch(c, x + w + 80, y + 120, 1.9, 240, "#8a9a6a", CORAL);
    if (L) {
      titleBlock(c, 1010, 230, 650, 200, INK);
      messageBlock(c, 1000, 640, 680, 390, INK);
      eto(c, 1010, 1070, 1.05, INK, 0, "#fffaf0");
    } else {
      titleBlock(c, 80, 1250, 1021, isLatinTitle() ? 170 : 140, INK);
      messageBlock(c, 120, 1440, 941, 270, INK);
      eto(c, 960, 140, 0.95, INK, 0.05, "#fffaf0");
    }
  },
};
