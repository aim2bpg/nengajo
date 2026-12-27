ART.rakugaki = {
  look: "doodle",
  name: "写真に白ペン",
  title: "Happy New Year",
  slots: () => [[0, 0, W, H]],
  draw(c, marks) {
    const L = land();
    photo(c, 0, 0, 0, W, H, marks);
    const g = c.createLinearGradient(0, 0, 0, L ? 500 : 620);
    g.addColorStop(0, "rgba(30,22,16,.45)");
    g.addColorStop(1, "rgba(30,22,16,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, W, L ? 500 : 620);
    c.save();
    c.shadowColor = "rgba(0,0,0,.45)";
    c.shadowBlur = 14;
    const lat = isLatin(S.title),
      T = lat ? S.title.replace(/^(\S+)\s+/, "$1\n").split("\n") : lines2(S.title),
      s = L ? 190 : 235,
      cx = W / 2;
    turn(c, cx, 230, -0.055, () =>
      T.forEach((t, i) =>
        fitText(
          c,
          t,
          cx + (T.length > 1 ? (i ? 60 : -60) : 0),
          (L ? 180 : 240) + i * s * (lat ? 0.82 : 0.6),
          lat ? s : s * 0.55,
          W - 260,
          "#fff",
          lat ? HAND : PEN,
          lat ? 700 : 400,
        ),
      ),
    );
    [
      ["heart", 110, L ? 110 : 120, 1.2, -0.3],
      ["star", W - 120, L ? 150 : 130, 1.3, 0.2],
      ["spark", W - 190, L ? 330 : 420, 1, 0],
      ["loop", W / 2, L ? 430 : 540, 1.1, -0.06],
      ["eto", L ? 150 : 160, L ? 420 : 560, 1.5, -0.08],
      ["flower", W - 110, L ? 600 : 700, 1, 0],
    ].forEach(([n, x, y, z, a]) => doodle(c, n, x, y, z, "#fff", a, 7));
    c.restore();
    const n = L ? [800, 860, 890, 260] : [80, 1350, 1021, 350];
    torn(c, ...n, PAPER, 23, -0.008);
    const lines = bodyLines().concat("", dateText()),
      units = lines.reduce((a, t) => a + (t ? 1 : 0.45), 0),
      lh = Math.min(60, (n[3] - 36) / units);
    let cy = n[1] + (n[3] - lh * units) / 2;
    lines.forEach((t) => {
      if (t)
        textLine(
          c,
          t,
          n[0] + n[2] / 2,
          cy + lh / 2,
          Math.min(34, lh * 0.74),
          n[2] - 80,
          INK,
          PEN,
          "center",
          1,
        );
      cy += lh * (t ? 1 : 0.45);
    });
    tape(c, n[0] + 40, n[1] + 6, 220, -0.62, "#e79a8b", "stripe");
    tape(c, n[0] + n[2] - 20, n[1] + 8, 200, 0.6, "#8fb4a8", "check");
  },
};
