ART.chigiri = {
  look: "pen",
  name: "ちぎり紙の文字",
  title: "Happy New Year",
  slots: frame(
    [
      [130, 590, 500, 620],
      [590, 680, 460, 600],
    ],
    [
      [770, 110, 440, 620],
      [1225, 330, 430, 610],
    ],
  ),
  draw(c, marks) {
    const L = land(),
      R = this.slots();
    paperBg(c, "kraft", "#e9dfcc");
    const cols = ["#c4503e", "#e6b445", "#4f6b52", "#35618c", "#e79a8b", "#3b332c"];
    const tiles = (t, x, y, w, s, seed) => {
      const ch = [...t],
        q = rng(seed),
        cw = Math.min(s * 1.02, w / ch.length),
        ox = x + (w - cw * ch.length) / 2;
      ch.forEach((v, i) => {
        if (v === " ") return;
        const bg = cols[(i + seed) % 6],
          a = (q() - 0.5) * 0.22,
          px = ox + i * cw,
          py = y + (q() - 0.5) * s * 0.14;
        torn(c, px + cw * 0.05, py, cw * 0.9, s * 1.1, bg, seed + i, a);
        turn(c, px + cw / 2, py + s * 0.55, a, () =>
          fitText(
            c,
            v,
            px + cw / 2,
            py + s * 0.84,
            s * 0.8,
            cw * 0.8,
            bg === "#e6b445" || bg === "#e79a8b" ? INK : PAPER,
            isLatin(v) ? JOST : PEN,
            isLatin(v) ? 600 : 400,
          ),
        );
      });
    };
    const lat = isLatin(S.title),
      T = lat ? S.title.toUpperCase().split(/\s+/).slice(0, 3) : lines2(S.title);
    polaroid(c, 0, R[0], -0.05, marks, { foot: 40, b: 20 });
    polaroid(c, 1, R[1], 0.055, marks, { foot: 40, b: 20 });
    tape(c, R[0][0] + R[0][2] / 2, R[0][1] - 16, 200, -0.1, "#d9ccae", "stripe");
    tape(c, R[1][0] + R[1][2] / 2, R[1][1] - 16, 190, 0.12, "#a9bfae", "dot");
    T.forEach((t, i) =>
      tiles(
        t,
        L ? 45 : 60,
        (L ? 120 : 80) + i * (L ? 178 : 165),
        L ? 675 : 1061,
        lat ? (L ? 135 : 140) : L ? 100 : 105,
        i * 3 + 1,
      ),
    );
    const n = L ? [60, 740, 1070, 380] : [80, 1350, 1021, 360];
    torn(c, ...n, PAPER, 41, 0.006);
    const lines = bodyLines().concat("", dateText()),
      units = lines.reduce((a, t) => a + (t ? 1 : 0.45), 0),
      lh = Math.min(62, (n[3] - 44) / units);
    let cy = n[1] + (n[3] - lh * units) / 2;
    lines.forEach((t) => {
      if (t)
        textLine(
          c,
          t,
          n[0] + n[2] / 2,
          cy + lh / 2,
          Math.min(35, lh * 0.74),
          n[2] - 80,
          INK,
          PEN,
          "center",
          1,
        );
      cy += lh * (t ? 1 : 0.45);
    });
    doodle(c, "eto", L ? 1530 : 1010, L ? 1050 : 520, 1.4, INK, 0.05);
    doodle(c, "spark", L ? 1300 : 110, L ? 1070 : 540, 1, RED);
  },
};
