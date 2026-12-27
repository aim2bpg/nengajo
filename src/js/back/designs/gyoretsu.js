ART.gyoretsu = {
  look: "pop",
  get name() {
    return `${ETO_KANA[etoIndex()]}の行列`;
  },
  title: "Happy New Year",
  slots: frame(
    [
      [90, 560, 640, 640],
      [770, 560, 321, 305],
      [770, 895, 321, 305],
    ],
    [
      [90, 240, 520, 700],
      [640, 240, 330, 335],
      [640, 605, 330, 335],
    ],
  ),
  draw(c, marks) {
    const L = land();
    paperBg(c, "paper", "#fbf8f0");
    this.slots().forEach((r, i) => photo(c, i, ...r, marks));
    const n = L ? 9 : 6,
      row = (y, jump) => {
        for (let i = 0; i < n; i++) {
          const x = ((i + 0.5) * W) / n - 6,
            up = i === jump;
          eto(c, x, y - (up ? 34 : 0), L ? 0.72 : 0.74, INK, up ? -0.22 : 0);
          if (up)
            pen(c, INK, 5, () =>
              [
                [-70, -50, -92, -66],
                [-78, -20, -104, -22],
              ].forEach(([a, b, d, e]) => {
                c.beginPath();
                c.moveTo(x + a, y + b);
                c.lineTo(x + d, y + e);
                c.stroke();
              }),
            );
        }
      };
    row(L ? 120 : 140, -1);
    row(H - (L ? 100 : 125), 1);
    if (L) {
      titleBlock(c, 1040, 250, 620, 170, INK);
      messageBlock(c, 1030, 620, 640, 320, INK, { size: 38 });
    } else {
      small(c, String(YEAR), W / 2, 282, 48, CLAY, 18);
      titleBlock(c, 80, 300, 1021, isLatin(S.title) ? 170 : 150, INK);
      messageBlock(c, 100, 1230, 981, 290, INK, { date: false });
    }
  },
};
