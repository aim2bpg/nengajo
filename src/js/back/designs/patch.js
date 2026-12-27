ART.patch = {
  look: "pop",
  name: "布の継ぎはぎ",
  title: "Happy New Year",
  slots: frame(
    [
      [0, 0, 590, 620],
      [591, 620, 590, 620],
    ],
    [
      [0, 0, 583, 590],
      [1165, 591, 583, 590],
    ],
  ),
  draw(c, marks) {
    const L = land(),
      R = this.slots();
    paperBg(c, "paper", PAPER);
    R.forEach((r, i) => photo(c, i, ...r, marks));
    if (L) {
      fabric(c, 583, 0, 582, 590, "#c8604c", "dot");
      fabric(c, 1165, 0, 583, 590, "#e8c25a", "check");
      fabric(c, 0, 590, 583, 591, "#5d7d9a", "stripe");
      fabric(c, 583, 590, 582, 591, "#7f9a76", "check");
    } else {
      fabric(c, 590, 0, 591, 620, "#c8604c", "dot");
      fabric(c, 0, 620, 590, 620, "#5d7d9a", "check");
      fabric(c, 0, 1240, 590, 508, "#e8c25a", "stripe");
      fabric(c, 590, 1240, 591, 508, "#7f9a76", "dot");
    }
    const n = L ? [604, 250, 540, 690] : [110, 1150, 961, 520];
    c.save();
    shade(c);
    c.fillStyle = "#fbf6ea";
    c.beginPath();
    c.roundRect(...n, 34);
    c.fill();
    c.restore();
    stitch(c, () => c.roundRect(n[0] + 18, n[1] + 18, n[2] - 36, n[3] - 36, 22), CLAY, 5);
    const used = titleBlock(
      c,
      n[0] + 40,
      n[1] + (L ? 70 : 40),
      n[2] - 80,
      isLatinTitle() ? (L ? 150 : 170) : 130,
      INK,
    );
    messageBlock(
      c,
      n[0] + 40,
      n[1] + (L ? 90 : 50) + used,
      n[2] - 80,
      n[3] - used - (L ? 130 : 80),
      INK,
      { size: 36 },
    );
    eto(c, L ? 875 : 885, L ? 135 : 310, 1.35, "#fffaf0");
    eto(c, L ? 290 : 295, L ? 885 : 930, 1.35, "#fffaf0");
  },
};
