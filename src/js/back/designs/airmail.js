ART.airmail = {
  look: "serif",
  name: "エアメール",
  title: "Happy New Year",
  slots: frame([[130, 140, 921, 880]], [[120, 120, 900, 941]]),
  draw(c, marks) {
    const L = land(),
      r = this.slots()[0];
    paperBg(c, "paper", "#f6f0e1");
    c.save();
    c.beginPath();
    c.rect(0, 0, W, H);
    c.rect(48, 48, W - 96, H - 96);
    c.clip("evenodd");
    for (let i = -H; i < W + H; i += 150)
      [
        [0, "#c4503e"],
        [75, "#35618c"],
      ].forEach(([o, col]) => {
        c.fillStyle = col;
        c.beginPath();
        c.moveTo(i + o, 0);
        c.lineTo(i + o + 45, 0);
        c.lineTo(i + o + 45 - H, H);
        c.lineTo(i + o - H, H);
        c.fill();
      });
    c.restore();
    polaroid(c, 0, r, 0.012, marks, { b: 18, foot: 18 });
    tape(c, r[0] + 70, r[1], 220, -0.65, "#d9ccae");
    tape(c, r[0] + r[2] - 60, r[1] + r[3], 220, -0.65, "#d9ccae");
    const n = L ? [1110, 330, 540, 720] : [110, 1100, 961, 560];
    titleAndMessage(c, ...n, { col: BLUE });
    postage(c, L ? 1420 : 880, L ? 100 : 920, 0.08, "#f6f0e1");
    postmark(c, L ? 1290 : 760, L ? 230 : 1050, BLUE);
  },
};
