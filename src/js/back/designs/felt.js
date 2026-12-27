ART.felt = {
  look: "stitch",
  name: "フェルトと刺繍",
  title: "Happy New Year",
  slots: frame([[150, 150, 881, 820]], [[140, 140, 880, 901]]),
  draw(c, marks) {
    const L = land(),
      r = this.slots()[0],
      [x, y, w, h] = r;
    paperBg(c, "kraft", "#8f3f36");
    stitch(c, () => c.roundRect(48, 48, W - 96, H - 96, 34), "#f3e3c4");
    c.save();
    shade(c);
    c.fillStyle = "#f6eedc";
    c.beginPath();
    c.roundRect(x - 34, y - 34, w + 68, h + 68, 56);
    c.fill();
    c.restore();
    roundedPhoto(c, 0, x, y, w, h, 30, marks);
    stitch(c, () => c.roundRect(x - 17, y - 17, w + 34, h + 34, 44), CLAY, 5);
    const cream = "#f8efdc",
      bx = L ? 1100 : 90,
      bw = L ? 570 : 1001;
    titleBlock(c, bx, L ? 370 : 1140, bw, isLatin(S.title) ? (L ? 185 : 165) : 150, cream);
    stitch(
      c,
      () => {
        const yy = L ? 720 : isLatin(S.title) ? 1360 : 1300;
        c.moveTo(bx + bw * 0.25, yy);
        c.lineTo(bx + bw * 0.75, yy);
      },
      "#e2b04e",
      5,
    );
    messageBlock(
      c,
      bx,
      L ? 760 : isLatin(S.title) ? 1420 : 1330,
      bw,
      L ? 330 : isLatin(S.title) ? 280 : 370,
      cream,
      { size: 36 },
    );
    eto(c, L ? 1390 : 590, L ? 230 : 1070, L ? 1.4 : 0.85, "#f8efdc");
    doodle(c, "flower", L ? 1110 : 170, L ? 180 : 1090, 0.9, "#e2b04e");
  },
};
