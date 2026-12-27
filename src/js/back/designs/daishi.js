ART.daishi = {
  look: "brush",
  name: "台紙アルバム",
  title: "Happy New Year",
  slots: () => {
    const R = [];
    for (let j = 0; j < 2; j++)
      for (let i = 0; i < 2; i++)
        R.push(
          land()
            ? [90 + i * 525, 100 + j * 505, 455, 430]
            : [110 + i * 505, 110 + j * 505, 455, 440],
        );
    return R;
  },
  draw(c, marks) {
    const L = land(),
      R = this.slots();
    paperBg(c, "paper", "#35503f");
    R.forEach((r, i) => {
      const [x, y, w, h] = r,
        a = [-0.012, 0.014, 0.01, -0.016][i];
      turn(c, x + w / 2, y + h / 2, a, () => {
        c.save();
        shade(c);
        c.fillStyle = "#fffdf6";
        c.fillRect(x - 14, y - 14, w + 28, h + 28);
        c.restore();
        photo(c, i, ...r, marks);
        c.fillStyle = "#d9b56a";
        [
          [x - 22, y - 22, 1, 1],
          [x + w + 22, y - 22, -1, 1],
          [x - 22, y + h + 22, 1, -1],
          [x + w + 22, y + h + 22, -1, -1],
        ].forEach(([px, py, sx, sy]) => {
          c.beginPath();
          c.moveTo(px, py);
          c.lineTo(px + sx * 76, py);
          c.lineTo(px, py + sy * 76);
          c.fill();
        });
      });
    });
    const n = L ? [1150, 90, 540, 985] : [130, 1140, 921, 540];
    torn(c, ...n, PAPER, 13, 0.006);
    titleAndMessage(c, n[0] + 36, n[1] + (L ? 60 : 20), n[2] - 72, n[3] - (L ? 100 : 44));
    tape(c, n[0] + n[2] / 2, n[1] + 2, 240, L ? 0.03 : -0.02, "#c9674f", "dot");
  },
};
