ART.techo = {
  look: "marker",
  name: "手帳のページ",
  title: "Happy New Year",
  slots: frame(
    [
      [150, 470, 430, 390],
      [640, 500, 430, 390],
      [150, 960, 430, 390],
      [640, 990, 430, 390],
    ],
    [
      [160, 90, 430, 450],
      [640, 110, 370, 390],
      [160, 640, 430, 450],
      [640, 600, 370, 450],
    ],
  ),
  draw(c, marks) {
    const L = land(),
      R = this.slots();
    paperBg(c, "grid", "#fbf7ec");
    for (let i = 0, n = L ? 11 : 16; i < n; i++) {
      const yy = ((i + 0.5) * H) / n;
      dot(c, 48, yy, 17, "#cfc4ae");
      pen(c, "#6f665a", 9, () => {
        c.beginPath();
        c.moveTo(48, yy);
        c.quadraticCurveTo(0, yy - 26, -20, yy + 4);
        c.stroke();
      });
    }
    R.forEach((r, i) => {
      polaroid(c, i, r, [-0.025, 0.03, 0.02, -0.03][i], marks, { b: 14, foot: 14 });
      tape(
        c,
        r[0] + r[2] / 2,
        r[1] - 10,
        170,
        [0.06, -0.08, -0.05, 0.07][i],
        [CORAL, SUN, LEAF, AQUA][i],
        ["stripe", "dot", "check", "plain"][i],
        46,
      );
    });
    if (L) {
      titleBlock(c, 1070, 190, 620, 180, INK);
      messageBlock(c, 1070, 590, 620, 420, INK);
      eto(c, 1560, 1070, 1, INK);
    } else {
      titleBlock(c, 110, isLatinTitle() ? 170 : 190, 961, isLatinTitle() ? 185 : 145, INK);
      messageBlock(c, 130, 1450, 921, 260, INK);
      eto(c, 960, 100, 0.9, INK);
    }
    hanko(c, L ? 1620 : 1050, L ? 120 : 400, 150, 0.12, sealMark("寿", RED, true));
  },
};
