/* 各デザインを描く間だけ、そのデザインの文字の表情に切り替える */
Object.values(ART).forEach((design) => {
  const draw = design.draw;
  design.draw = function (c, marks) {
    LOOK = design.look;
    try {
      return draw.call(this, c, marks);
    } finally {
      LOOK = "pen";
    }
  };
});
