ART.kokuban = {
  look: "doodle",
  name: "黒板",
  title: "Happy New Year",
  slots: () =>
    land()
      ? [
          [680, 100, 560, 640],
          [1180, 560, 470, 500],
        ]
      : S.backSender
        ? [
            [100, 740, 560, 490],
            [560, 1190, 520, 430],
          ]
        : [
            [100, 520, 600, 560],
            [560, 1010, 520, 460],
          ],
  draw(c, marks) {
    const L = land(),
      R = this.slots(),
      chalk = "#f3f1e7";
    paperBg(c, "chalk", "#2d3b36");
    polaroid(c, 0, R[0], -0.05, marks, { foot: 24, b: 16 });
    polaroid(c, 1, R[1], 0.045, marks, { foot: 24, b: 16 });
    tape(c, R[0][0] + R[0][2] / 2, R[0][1] - 14, 200, -0.05, "#e7d9b5");
    tape(c, R[1][0] + R[1][2] / 2, R[1][1] - 14, 180, 0.08, "#e7d9b5");
    if (L) titleAndMessage(c, 60, 130, 560, 920, { col: chalk, two: true });
    else {
      titleAndMessage(c, 60, 50, 1061, S.backSender ? 620 : 420, {
        col: chalk,
        two: false,
        size: 185,
      });
    }
    const P = L
      ? [
          ["star", 640, 90, 1.1, YELLOW],
          ["heart", 1680, 130, 1, "#f0a79a"],
          ["eto", 920, 900, 1.7, chalk],
          ["spark", 1100, 860, 0.9, YELLOW],
          ["loop", 330, 1110, 1, chalk],
          ["flower", 1350, 460, 0.9, "#a9d3c2"],
        ]
      : [
          ["eto", 920, S.backSender ? 850 : 650, 1.8, chalk],
          ["heart", 860, 880, 1, "#f0a79a"],
          ["star", 1080, 470, 0.9, YELLOW],
          ["flower", 150, 1230, 1.2, "#a9d3c2"],
          ["loop", 290, 1390, 1.1, chalk],
          ["spark", 430, 1570, 1, YELLOW],
          ["star", 170, 1680, 0.8, chalk],
          ["heart", 1040, 1650, 0.9, "#f0a79a"],
        ];
    if (!L && S.backSender)
      P.splice(
        0,
        P.length,
        ["eto", 920, 900, 1.6, chalk],
        ["heart", 860, 1070, 0.9, "#f0a79a"],
        ["flower", 150, 1420, 1.1, "#a9d3c2"],
        ["loop", 290, 1560, 1.1, chalk],
        ["spark", 430, 1685, 0.8, YELLOW],
        ["star", 1080, 720, 0.8, YELLOW],
      );
    c.save();
    c.globalAlpha = 0.92;
    P.forEach(([n, x, y, s, col]) => doodle(c, n, x, y, s, col, ((x % 5) - 2) * 0.07));
    c.restore();
  },
};
