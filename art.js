// All artwork is illustrative. Coordinates are in a fixed drawing space.
const { sin, cos, exp, PI } = Math;
let seed = 41;
function random() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
function context(id, bg) {
  const ctx = document.getElementById(id).getContext("2d");
  ctx.scale(2, 2);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 800, 560);
  return ctx;
}
function line(c, points, color, width = 1, fill) {
  c.beginPath();
  for (const p of points) c.lineTo(...p);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function circle(c, x, y, r, color, fill, width = 1) {
  c.beginPath();
  c.arc(x, y, r, 0, 2 * PI);
  if (fill) {
    c.fillStyle = fill;
    c.fill();
  }
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function plane(c, x, y, size, angle, color) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(size, size);
  c.fillStyle = color;
  c.fill(
    new Path2D(
      "M0 -27 Q4 -26 4 -15 L4 -7 25 7 25 11 4 5 3 18 10 23 10 26 0 24 -10 26 -10 23 -3 18 -4 5 -25 11 -25 7 -4 -7 -4 -15 Q-4 -26 0 -27",
    ),
  );
  c.restore();
}
function grid(c, color, w, h, step) {
  for (let x = 0; x < w; x += step)
    for (let y = 0; y < h; y += step) {
      c.fillStyle = color;
      c.fillRect(x, y, 1.5, 1.5);
    }
}
function airlift() {
  const c = context("air", "#102b42");
  grid(c, "#69899788", 420, 225, 14);
  for (let i = 0; i < 45; i++) circle(c, 209, 113, 52 + i * 4, "#78b8c013");
  for (const [x, y] of [
    [30, 161],
    [136, 53],
    [304, 179],
    [369, 52],
    [70, 205],
    [260, 22],
    [397, 136],
  ]) {
    for (const p of [
      [136, 53],
      [304, 179],
      [369, 52],
      [30, 161],
    ])
      line(c, [[x, y], p], "#58bfc25e", 0.7);
    circle(c, x, y, 8, "#65ddda88");
    circle(c, x, y, 3, "#93f4ed", "#93f4ed");
  }
  c.setLineDash([5, 5]);
  line(
    c,
    [
      [30, 161],
      [369, 52],
    ],
    "#92f9e8",
    1.6,
  );
  plane(c, 210, 108, 1.72, 1.03, "#ecfaf9");
}
function fire() {
  const c = context("fire", "#ebede5");
  const pos = (x, y) => [210 + (x - y) * 23, -110 + (x + y) * 12];
  for (let i = 0; i < 32; i++)
    for (let j = 0; j <= i; j++) {
      const [x, y] = pos(j, i - j);
      const heat =
        exp(-(((x - 215) / 83) ** 2 + ((y - 134) / 44) ** 2)) * 1.35 +
        random() * 0.32;
      const color =
        heat > 1
          ? "#f35f29"
          : heat > 0.74
            ? "#ffab54"
            : heat > 0.55
              ? "#ffca7d"
              : ["#8aa99c", "#b3c8b7", "#d5dfca", "#aec1ac"][
                  Math.floor(random() * 4)
                ];
      const h = heat > 0.55 ? heat ** 2 * 22 : random() * 6;
      const top = [
        [x - 23, y - h],
        [x, y - h - 12],
        [x + 23, y - h],
        [x, y - h + 12],
        [x - 23, y - h],
      ];
      line(
        c,
        [
          [x - 23, y - h],
          [x - 23, y + 10],
          [x, y + 22],
          [x + 23, y + 10],
          [x + 23, y - h],
        ],
        "#ffffff77",
        0.6,
        heat > 0.55 ? "#bd4828" : "#749087",
      );
      line(c, top, "#fff9", 0.7, color);
    }
  c.translate(204, 53);
  for (const x of [-30, 30])
    for (const y of [-11, 11]) {
      line(
        c,
        [
          [0, 0],
          [x, y],
        ],
        "#162d39",
        5,
      );
      c.fillStyle = "#132e3c";
      c.fillRect(x - 2, y - 7, 5, 10);
      c.beginPath();
      c.ellipse(x, y - 7, 18, 4, 0, 0, PI * 2);
      c.fill();
    }
  c.fillRect(-13, -7, 26, 18);
  c.fillStyle = "#f2f4e9";
  c.fillRect(-10, -7, 20, 6);
}
function map() {
  const c = context("map", "#133d47");
  c.translate(210, 112);
  c.rotate(-0.42);
  for (let k = 0; k < 34; k++) {
    c.save();
    c.translate(random() * 510 - 265, random() * 390 - 190);
    c.rotate(random() * 0.9);
    for (let i = -5; i <= 5; i++) {
      line(
        c,
        [
          [i * 9, -55],
          [i * 9, 55],
        ],
        "#9dc7bd55",
        0.6,
      );
      line(
        c,
        [
          [-45, i * 11],
          [45, i * 11],
        ],
        "#9dc7bd55",
        0.6,
      );
    }
    c.restore();
  }
  const river = new Path2D("M-300 -10 Q-140 -90 -48 -33 T100 -8 T300 -14");
  c.strokeStyle = "#669da1";
  c.lineWidth = 10;
  c.stroke(river);
  for (let i = 0; i < 230; i++) {
    const x = (random() + random() + random() - 1.5) * 155,
      y = (random() + random() - 1) * 94 + sin(x * 0.04) * 25;
    circle(c, x, y, 6, "transparent", "#ffbd4920");
    circle(
      c,
      x,
      y,
      random() * 2 + 0.6,
      "transparent",
      i % 4 ? "#ffd080" : "#ff8358",
    );
  }
}
// Illustrative clusters inspired by the notebook's Gaussian mixture model.
function clusters() {
  const c = context("clusters", "#e8f1ef");
  grid(c, "#92b6b5", 420, 225, 15);
  for (const [x, y, tilt, color] of [
    [110, 137, -0.55, "#007d77"],
    [218, 74, 0.35, "#28496c"],
    [307, 149, -0.35, "#dc652e"],
  ]) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    c.fillStyle = color;
    c.strokeStyle = color;
    for (const scale of [1, 2]) {
      c.beginPath();
      c.ellipse(0, 0, 46 * scale, 22 * scale, 0, 0, 2 * PI);
      c.stroke();
    }
    c.globalAlpha = 0.68;
    for (let i = 0; i < 250; i++) {
      const angle = random() * 2 * PI;
      const radius = Math.sqrt(-2 * Math.log(1 - random()));
      c.beginPath();
      c.arc(46 * radius * cos(angle), 22 * radius * sin(angle), 1.8, 0, 2 * PI);
      c.fill();
    }
    c.restore();
  }
}

function orchestrator() {
  const c = context("orchestrator", "#192334");
  grid(c, "#66799c66", 420, 225, 14);
  const mint = "#86e5c4",
    amber = "#ffc17a";
  c.lineCap = "round";
  c.lineJoin = "round";
  for (const y of [48, 112, 176]) {
    const color = y === 112 ? amber : mint;
    c.strokeStyle = color;
    c.lineWidth = 1.5;
    c.stroke(
      new Path2D(`M65 ${y} H120 C165 ${y} 155 112 200 112
      H220 C265 112 255 ${y} 300 ${y} H354`),
    );
    circle(c, 64, y, 21, "#7892b0", "#253c54");
    line(
      c,
      [
        [59, y - 8],
        [59, y + 8],
      ],
      "#d9eaff",
      2,
    );
    line(
      c,
      [
        [59, y + 3],
        [69, y - 2],
        [69, y - 8],
      ],
      "#d9eaff",
      2,
    );
    for (const [x, dy] of [
      [59, -8],
      [59, 8],
      [69, -8],
    ])
      circle(c, x, y + dy, 2.5, "#d9eaff", "#253c54", 1.5);
    circle(c, 354, y, 14, color, "#192334", 2);
    if (y === 112) {
      line(
        c,
        [
          [354, y - 6],
          [354, y + 1],
        ],
        color,
        3,
      );
      circle(c, 354, y + 6, 1, color, color);
    } else
      line(
        c,
        [
          [348, y],
          [352, y + 4],
          [360, y - 5],
        ],
        color,
        2.5,
      );
  }
  circle(c, 210, 112, 37, "#86e5c455", "#192334");
  circle(c, 210, 112, 29, mint, "#243d48", 2);
  line(
    c,
    [
      [189, 112],
      [199, 112],
      [205, 98],
      [214, 126],
      [220, 112],
      [231, 112],
    ],
    mint,
    2.5,
  );
}

orchestrator();
airlift();
fire();
map();
clusters();
