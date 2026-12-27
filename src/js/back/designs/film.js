ART.film = {
  look: "caps",
  name: "フィルム",
  title: "Happy New Year",
  slots: () =>
    land()
      ? [140, 640, 1140].map((x) => (S.backSender ? [x, 360, 460, 380] : [x, 430, 460, 420]))
      : [150, 570, 990].map((y) => [215, y, 520, 390]),
  draw(c, marks) {
    const L = land(),
      R = this.slots();
    paperBg(c, "kraft", "#cbb18b");
    const strip = (bx, by, bw, bh, a) =>
      turn(c, bx + bw / 2, by + bh / 2, a, () => {
        c.save();
        shade(c);
        c.fillStyle = "#2a2521";
        c.fillRect(bx, by, bw, bh);
        c.restore();
        c.fillStyle = "#e9dfcc";
        if (L)
          for (let px = bx + 20; px < bx + bw - 30; px += 62) {
            c.fillRect(px, by + 22, 30, 38);
            c.fillRect(px, by + bh - 60, 30, 38);
          }
        else
          for (let py = by + 20; py < by + bh - 30; py += 62) {
            c.fillRect(bx + 20, py, 38, 30);
            c.fillRect(bx + bw - 58, py, 38, 30);
          }
        R.forEach((r, i) => photo(c, i, ...r, marks));
      });
    if (L) {
      const sb = S.backSender;
      strip(-30, sb ? 290 : 340, W + 60, sb ? 520 : 600, 0);
      tape(c, 220, sb ? 295 : 345, 250, -0.12, "#e8ddbf", "stripe");
      tape(c, 1520, sb ? 805 : 935, 250, -0.1, "#a9bfae", "dot");
      const n = [100, sb ? 35 : 50, 1060, sb ? 225 : 250];
      torn(c, ...n, PAPER, 51, -0.01);
      titleBlock(
        c,
        140,
        isLatin(S.title) ? (sb ? 55 : 75) : sb ? 80 : 110,
        980,
        isLatin(S.title) ? (sb ? 120 : 135) : 130,
        INK,
      );
      messageBlock(c, 330, sb ? 825 : 965, 1090, sb ? 345 : 180, INK, { size: 36 });
      eto(c, 1490, 190, 1.6, INK, 0.06);
      doodle(c, "arrow", 1270, 220, 1, CLAY, 0.5);
    } else {
      strip(125, 110, 700, 1300, -0.025);
      tape(c, 470, 115, 260, -0.06, "#e8ddbf", "stripe");
      const lat = isLatin(S.title),
        ch = lat ? ["HAPPY", "NEW", "YEAR"] : latinLines();
      c.save();
      c.translate(1000, 850);
      c.rotate(Math.PI / 2);
      fitText(
        c,
        lat ? S.title : S.title,
        0,
        0,
        lat ? 150 : 92,
        1100,
        INK,
        lat ? HAND : PEN,
        lat ? 700 : 400,
        2,
      );
      c.restore();
      const n = [90, 1420, 1000, 290];
      torn(c, ...n, PAPER, 51, 0.008);
      messageBlock(c, 130, 1440, 920, 250, INK, { size: 38 });
      eto(c, 995, 175, 1.15, INK, 0.1);
    }
  },
};
