ART.ookiji = {
  look: "pen",
  name: "大きな赤い手書き",
  title: "Happy New Year",
  slots: frame([[100, 830, 981, 820]], [[900, 100, 750, 981]]),
  draw(c, marks) {
    const L = land(),
      r = this.slots()[0];
    paperBg(c, "paper", "#f5efe2");
    photo(c, 0, ...r, marks);
    tape(c, r[0] + 70, r[1], 210, -0.7, "#d8c79c");
    tape(c, r[0] + r[2] - 70, r[1], 210, 0.7, "#d8c79c");
    const lat = isLatinTitle(),
      T = lat ? S.title.split(/\s+/) : lines2(S.title),
      x = L ? 80 : 100,
      w = L ? 740 : 981,
      hh = L ? 600 : S.backSender ? 430 : 520,
      my = L ? 730 : !lat ? 540 : 110 + hh + 10;
    const fam = lat ? HAND : PEN,
      fw = lat ? 700 : 400;
    c.save();
    c.font = `${fw} 100px ${fam}`;
    const z = Math.min(
      hh / (T.length * (lat ? 0.82 : 1.15)),
      ...T.map((t) => (100 * w) / c.measureText(t).width),
    );
    c.restore();
    turn(c, x + w / 2, 80 + hh / 2, -0.04, () =>
      T.forEach((t, i) =>
        fitText(
          c,
          t,
          x,
          90 + z * (lat ? 0.78 : 0.95) + i * z * (lat ? 0.82 : 1.15),
          z,
          w,
          RED,
          fam,
          fw,
          1,
          "left",
        ),
      ),
    );
    messageBlock(c, L ? 80 : 110, my, L ? 740 : 961, L ? 360 : 800 - my, INK, {
      size: 34,
      date: L || !lat || !S.backSender,
    });
    eto(
      c,
      L ? 800 : lat ? 880 : 940,
      L ? 90 : lat ? 330 : 480,
      L ? 0.95 : lat ? 1.5 : 1,
      INK,
      0.05,
      "#f5efe2",
    );
  },
};
