ART.fuji = {
  look: "brush",
  name: "ちぎり絵の富士",
  title: "Happy New Year",
  slots: () => [],
  draw(c) {
    const L = land(),
      B = H;
    paperBg(c, "paper", "#f4ecdc");
    const sx = L ? 1290 : 935,
      sy = L ? 330 : 800;
    cutShape(
      c,
      Array.from({ length: 18 }, (_, i) => [
        sx + Math.cos((i / 18) * 6.283) * 185,
        sy + Math.sin((i / 18) * 6.283) * 185,
      ]),
      "#c4503e",
      3,
    );
    const fx = L ? 620 : W / 2,
      top = L ? 420 : 820,
      base = B + 40,
      hw = L ? 800 : 720;
    cutShape(
      c,
      [
        [fx - 110, top],
        [fx + 110, top],
        [fx + hw, base],
        [fx - hw, base],
      ],
      "#3f5d7d",
      5,
    );
    const k = (t, side) => [fx + side * (110 + (hw - 110) * t), top + (base - top) * t];
    cutShape(
      c,
      [
        [fx - 110, top],
        [fx + 110, top],
        k(0.27, 1),
        [fx + 150, top + (base - top) * 0.2],
        [fx + 70, top + (base - top) * 0.3],
        [fx - 10, top + (base - top) * 0.19],
        [fx - 90, top + (base - top) * 0.31],
        [fx - 165, top + (base - top) * 0.21],
        k(0.27, -1),
      ],
      "#fbf8ef",
      9,
    );
    hills(c, H - (L ? 185 : 250), 34, "#7f9a82", 2);
    hills(c, H - (L ? 95 : 130), 28, "#4f6b52", 5);
    eto(c, L ? 330 : 250, H - (L ? 215 : 300), L ? 1.3 : 1.35, INK, 0, "#fffaf0");
    eto(c, L ? 560 : 520, H - (L ? 150 : 200), L ? 0.9 : 0.95, INK, 0, "#fffaf0");
    eto(c, L ? 1460 : 930, H - (L ? 170 : 230), L ? 1.05 : 1.1, INK, 0, "#fffaf0");
    if (L) {
      titleBlock(c, 90, 60, 880, 150, INK, { align: "left" });
      const n = [1110, 590, 560, 330];
      torn(c, ...n, PAPER, 17, 0.008);
      messageBlock(c, 1135, 610, 510, 290, INK, { size: 34 });
    } else {
      small(c, String(YEAR), W / 2, 130, 50, CLAY, 18);
      titleBlock(c, 80, 160, 1021, isLatin(S.title) ? 190 : 160, INK);
      messageBlock(c, 120, isLatin(S.title) ? 390 : 350, 941, isLatin(S.title) ? 220 : 260, INK, {
        date: false,
      });
    }
  },
};
