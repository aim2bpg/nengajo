ART.cork = {
  look: "marker",
  name: "コルクボード",
  title: "Happy New Year",
  slots: frame(
    [
      [110, 110, 620, 520],
      [640, 560, 450, 420],
      [110, 700, 450, 390],
    ],
    [
      [90, 110, 560, 640],
      [720, 90, 400, 360],
      [700, 540, 420, 340],
    ],
  ),
  draw(c, marks) {
    const L = land(),
      R = this.slots(),
      A = [-0.04, 0.05, 0.03];
    corkBg(c);
    R.forEach((r, i) => polaroid(c, i, r, A[i], marks, { b: 18, foot: 44 }));
    R.forEach((r, i) => pin(c, r[0] + r[2] / 2, r[1] - 6, [CORAL, AQUA, SUN][i]));
    const t = L ? [1210, 90, 450, 400] : [90, 1180, 1000, 230],
      m = L ? [1190, 540, 500, 540] : [140, 1430, 900, 270];
    sheet0(c, ...t, "#fdf6e3", L ? 0.03 : -0.02);
    pin(c, t[0] + t[2] / 2, t[1] + 22, LEAF);
    titleBlock(
      c,
      t[0] + 30,
      t[1] + (L ? (isLatinTitle() ? 80 : 110) : isLatinTitle() ? 20 : 70),
      t[2] - 60,
      isLatinTitle() ? (L ? 140 : 170) : 130,
      INK,
    );
    sheet0(c, ...m, "#fffdf7", L ? -0.02 : 0.012);
    tape(c, m[0] + m[2] / 2, m[1], 220, 0.03, "#c9d6c4", "dot");
    messageBlock(c, m[0] + 25, m[1] + 25, m[2] - 50, m[3] - 45, INK, { size: 36 });
    eto(c, L ? 920 : 830, L ? 1040 : 1120, L ? 1.15 : 0.95, INK, 0.05, "#fdf6e3");
  },
};
