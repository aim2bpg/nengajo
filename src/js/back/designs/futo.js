ART.futo = {
  look: "classic",
  name: "封筒から写真",
  title: "Happy New Year",
  slots: frame([[170, 150, 841, 900]], [[120, 120, 860, 920]]),
  draw(c, marks) {
    const L = land(),
      r = this.slots()[0];
    paperBg(c, "paper", "#e7ddc9");
    branch(c, L ? 1010 : 40, L ? 210 : 220, L ? -0.5 : -1.0, L ? 300 : 260, LEAF, CORAL);
    polaroid(c, 0, r, L ? -0.03 : -0.025, marks, { b: 22, foot: L ? 22 : 60 });
    const x = L ? 1040 : 0,
      y = L ? 0 : 1100,
      w = L ? W - 1040 : W,
      h = L ? H : H - 1100;
    c.save();
    shade(c);
    c.fillStyle = "#c59a6a";
    c.beginPath();
    if (L) {
      c.moveTo(x, 0);
      c.lineTo(W, 0);
      c.lineTo(W, H);
      c.lineTo(x, H);
      c.lineTo(x - 90, H / 2);
    } else {
      c.moveTo(0, y);
      c.lineTo(W / 2, y + 110);
      c.lineTo(W, y);
      c.lineTo(W, H);
      c.lineTo(0, H);
    }
    c.closePath();
    c.fill();
    shade(c, false);
    c.clip();
    c.globalAlpha = 0.55;
    c.fillStyle = c.createPattern(paperTile, "repeat");
    c.fillRect(0, 0, W, H);
    c.restore();
    const n = L ? [1070, 250, 610, 850] : [110, 1270, 961, 420];
    sheet0(c, ...n, PAPER, L ? 0.02 : -0.012);
    const used = titleBlock(
      c,
      n[0] + 30,
      n[1] + (L ? 70 : 30),
      n[2] - 60,
      isLatinTitle() ? (L ? 170 : 165) : 130,
      INK,
    );
    messageBlock(
      c,
      n[0] + 30,
      n[1] + (L ? 100 : 40) + used,
      n[2] - 60,
      n[3] - used - (L ? 140 : 60),
      INK,
      { size: 36 },
    );
    hanko(c, L ? 1540 : 930, L ? 170 : 1220, 190, 0.1, etoMark(RED));
  },
};
