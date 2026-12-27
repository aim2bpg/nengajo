ART.namiwaku = {
  look: "wave",
  name: "手描きの波枠",
  title: "Happy New Year",
  slots: frame(
    [
      [130, 190, 540, 540],
      [490, 760, 540, 540],
    ],
    [
      [90, 330, 560, 560],
      [690, 170, 470, 470],
    ],
  ),
  draw(c, marks) {
    const L = land(),
      R = this.slots();
    paperBg(c, "paper", CREAM);
    scallop(c, 62, 62, W - 124, H - 124, CLAY, 8, 27);
    R.forEach((r, i) => roundPhoto(c, i, r[0] + r[2] / 2, r[1] + r[3] / 2, r[2] / 2, marks));
    if (L) {
      titleBlock(c, 1190, 250, 480, 180, INK);
      messageBlock(c, 1185, 640, 490, 390, INK, { size: 36 });
      eto(c, 870, 900, 1.75, INK);
      doodle(c, "heart", 180, 180, 0.9, CLAY, -0.2);
      doodle(c, "star", 640, 990, 1, "#c99a35");
      doodle(c, "loop", 340, 1040, 0.9, MOSS);
    } else {
      if (isLatin(S.title)) titleBlock(c, 770, 230, 330, 120, INK);
      else {
        const T = lines2(S.title),
          n = Math.max(...T.map((t) => [...t].length)),
          z = Math.min(78, 600 / n);
        T.forEach((t, i) =>
          [...t].forEach((ch, j) =>
            textLine(
              c,
              ch,
              T.length > 1 ? 1000 - i * z * 1.6 : 930,
              140 + i * z * 0.8 + j * z * 1.04,
              z,
              z * 1.2,
              INK,
              PEN,
            ),
          ),
        );
      }
      eto(c, 280, 960, 1.55, INK);
      doodle(c, "heart", 430, 800, 0.8, CLAY, 0.2);
      doodle(c, "star", 1040, 720, 1, "#c99a35", 0.2);
      doodle(c, "flower", 150, 800, 0.9, MOSS);
      messageBlock(c, 130, 1330, 921, 310, INK);
    }
  },
};
