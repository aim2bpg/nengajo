ART.kon = {
  look: "serif",
  name: "紺に金ペン",
  title: "Happy New Year",
  slots: frame(
    [
      [130, 140, 560, 600],
      [500, 780, 540, 470],
    ],
    [
      [100, 130, 520, 640],
      [570, 480, 480, 560],
    ],
  ),
  draw(c, marks) {
    const L = land(),
      R = this.slots();
    paperBg(c, "chalk", INKNAVY);
    const g = "#e8c987";
    R.forEach((r, i) =>
      turn(c, r[0] + r[2] / 2, r[1] + r[3] / 2, i ? 0.035 : -0.035, () => {
        const [x, y, w, h] = r;
        pen(c, g, 6, () => {
          c.strokeRect(x - 26, y - 26, w + 52, h + 52);
        });
        photo(c, i, x, y, w, h, marks);
      }),
    );
    if (L) {
      titleBlock(c, 1110, 200, 580, 180, g);
      messageBlock(c, 1110, 600, 580, 420, "#f6efdc");
      eto(c, 830, 240, 1.3, "#f6efdc");
    } else {
      titleBlock(c, 80, 1320, 1021, isLatinTitle() ? 170 : 120, g);
      messageBlock(c, 120, 1500, 941, 210, "#f6efdc", { size: 34 });
      eto(c, 900, 330, 1.35, "#f6efdc");
      branch(c, 110, 1150, -0.9, 280, g);
    }
    [
      ["spark", L ? 720 : 1060, L ? 90 : 90, 0.9],
      ["star", L ? 1680 : 760, L ? 90 : 620, 0.9],
      ["heart", L ? 660 : 370, L ? 1100 : 1010, 0.8],
      ["loop", L ? 1380 : 330, L ? 1100 : 920, 0.8],
    ].forEach(([n, x, y, s]) => doodle(c, n, x, y, s, g));
  },
};
