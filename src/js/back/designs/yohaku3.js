ART.yohaku3 = {
  look: "caps",
  name: "余白とテープ",
  title: "Happy New Year",
  slots: frame(
    [
      [90, 500, 620, 480],
      [730, 500, 361, 480],
      [90, 1000, 361, 400],
      [471, 1000, 620, 400],
    ],
    [
      [90, 90, 500, 600],
      [610, 90, 420, 360],
      [610, 470, 420, 620],
      [90, 710, 500, 380],
    ],
  ),
  draw(c, marks) {
    const L = land(),
      R = this.slots();
    paperBg(c, "paper", "#fcfbf7");
    R.forEach((r, i) => photo(c, i, ...r, marks));
    tape(c, R[0][0] + 40, R[0][1] + 6, 190, -0.7, "#d8c79c");
    tape(c, R[1][0] + R[1][2] - 40, R[1][1] + 6, 190, 0.7, "#d8c79c");
    const T = isLatin(S.title) ? S.title.toUpperCase().split(/\s+/) : latinLines();
    if (L) {
      T.forEach((t, i) =>
        fitText(
          c,
          t,
          1400,
          220 + i * (isLatin(t) ? 115 : 110),
          isLatin(t) ? 110 : 70,
          560,
          INK,
          isLatin(t) ? JOST : MARU,
          500,
          isLatin(t) ? 22 : 8,
        ),
      );
      eto(c, 1400, 610, 1.3, INK);
      messageBlock(c, 1080, 720, 640, 370, INK, { size: 36 });
    } else {
      T.forEach((t, i) =>
        fitText(
          c,
          t,
          110,
          170 + i * (isLatin(t) ? 112 : 100),
          isLatin(t) ? 108 : 62,
          isLatin(S.title) ? 620 : 960,
          INK,
          isLatin(t) ? JOST : MARU,
          500,
          isLatin(t) ? 22 : 8,
          "left",
        ),
      );
      eto(c, 930, isLatin(S.title) ? 270 : 380, 1.35, INK);
      messageBlock(c, 100, 1430, 981, 270, INK);
    }
  },
};
