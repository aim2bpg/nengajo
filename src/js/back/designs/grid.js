ART.grid = {
  look: "marker",
  name: "方眼ノート",
  title: "Happy New Year",
  slots: frame(
    [
      [110, 120, 610, 520],
      [650, 610, 430, 390],
      [110, 745, 430, 300],
    ],
    [
      [90, 100, 560, 640],
      [720, 90, 430, 360],
      [700, 570, 430, 330],
    ],
  ),
  draw(c, marks) {
    const L = land(),
      R = this.slots();
    paperBg(c, "grid", "#fbf9f2");
    polaroid(c, 0, R[0], -0.045, marks, { cap: "Good memories" });
    polaroid(c, 1, R[1], 0.055, marks, { cap: "smile!" });
    polaroid(c, 2, R[2], 0.028, marks, { cap: "thank you" });
    tape(c, R[0][0] + R[0][2] / 2, R[0][1] - 22, 230, -0.08, YELLOW, "check");
    tape(c, R[1][0] + R[1][2] / 2, R[1][1] - 22, 190, 0.12, "#e79a8b", "stripe");
    tape(c, R[2][0] + 40, R[2][1] - 14, 170, -0.6, "#8fb4a8", "dot");
    const n = L ? [1210, 110, 480, 900] : [90, 1170, 1001, 520];
    titleAndMessage(c, ...n, { hl: YELLOW });
    if (L) {
      doodle(c, "eto", 420, 1010, 1.5, INK);
      doodle(c, "arrow", 200, 1010, 1, RED, 0.1);
      doodle(c, "star", 1150, 1040, 1.2, YELLOW, 0.2);
      doodle(c, "heart", 675, 70, 0.9, RED, -0.2);
      doodle(c, "flower", 1640, 1080, 1, BLUE);
    } else {
      doodle(c, "eto", 930, 260, 1.55, INK, 0.06);
      doodle(c, "spark", 855, 450, 1, YELLOW);
      doodle(c, "heart", 620, 1100, 1, RED, 0.15);
      doodle(c, "star", 1090, 1130, 0.9, YELLOW, 0.3);
    }
  },
};
