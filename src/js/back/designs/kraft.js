ART.kraft = {
  look: "pen",
  name: "クラフト紙と切手",
  title: "Happy New Year",
  slots: frame([[190, 210, 800, 800]], [[120, 150, 800, 830]]),
  draw(c, marks) {
    const L = land(),
      bg = "#c4a176",
      r = this.slots()[0];
    paperBg(c, "kraft", bg);
    twig(c, L ? 110 : 120, L ? 1150 : 1180, -0.5, 420, "#6d6a3f", "#e9d9b8", 4);
    polaroid(c, 0, r, -0.035, marks, { cap: "with love", foot: 100, b: 30 });
    tape(c, r[0] + 40, r[1] - 18, 230, -0.55, "#d9ccae", "stripe");
    tape(c, r[0] + r[2] - 20, r[1] - 10, 220, 0.6, "#a9bfae", "dot");
    const n = L ? [1040, 200, 620, 880] : [90, 1180, 1001, 500];
    torn(c, ...n, PAPER, 7, L ? 0.012 : -0.008);
    titleAndMessage(c, n[0] + 40, n[1] + (L ? 70 : 12), n[2] - 80, n[3] - (L ? 110 : 28));
    postage(c, L ? 1500 : 900, L ? 40 : 70, 0.09, bg);
    postmark(c, L ? 1400 : 780, L ? 150 : 150, "#4a3a2a");
    doodle(c, "heart", L ? 1560 : 1070, L ? 1010 : 1110, 1.1, RED, 0.2);
  },
};
