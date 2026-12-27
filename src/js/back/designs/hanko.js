ART.hanko = {
  look: "brush",
  name: "消しゴムはんこ",
  title: "Happy New Year",
  slots: frame([[130, 330, 921, 780]], [[110, 110, 940, 960]]),
  draw(c, marks) {
    const L = land(),
      r = this.slots()[0],
      [x, y, w, h] = r;
    paperBg(c, "kraft", "#efe6d3");
    c.save();
    shade(c);
    c.fillStyle = "#fffdf6";
    tornPath(c, x - 22, y - 22, w + 44, h + 44, 31, 9);
    c.fill();
    c.restore();
    photo(c, 0, ...r, marks);
    if (L) {
      titleAndMessage(c, 1140, 300, 540, 600, { two: true });
      hanko(c, 1500, 200, 230, 0.1, sealMark("寿", RED));
      hanko(c, 1250, 180, 250, -0.08, etoMark(INK));
      hanko(c, 1560, 960, 150, -0.15, sealMark(ETO_KANJI[etoIndex()], GREEN, true));
      hanko(c, 1230, 980, 230, 0.05, etoMark(RED));
    } else {
      hanko(c, 230, 180, 270, -0.08, etoMark(INK));
      hanko(c, 480, 200, 190, 0.06, etoMark(RED));
      hanko(c, 945, 170, 250, 0.09, sealMark("寿", RED));
      titleAndMessage(c, 90, 1170, 1001, 540, { two: false });
      hanko(c, 1030, 1140, 170, -0.14, sealMark(ETO_KANJI[etoIndex()], GREEN, true));
    }
  },
};
