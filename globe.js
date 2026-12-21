(() => {
  const canvas = document.querySelector("#earth");
  const ctx = canvas.getContext("2d");
  const { sin, cos, PI } = Math,
    rad = PI / 180,
    r = 292;
  const longitude = -39;
  const tilt = 29 * rad;
  const dots = [];
  coastlines.forEach((row, i) => {
    const lat = i - 89.5;
    const step = 1.03 / cos(lat * rad);
    for (let j = 0; j < row.length - 1; j += 2) {
      for (let x = Math.ceil(row[j] / step) * step; x < row[j + 1]; x += step)
        dots.push([x, lat]);
    }
  });
  // Orthographic projection. The third component controls horizon clipping.
  function project(lon, lat) {
    const a = (lon - longitude) * rad,
      b = lat * rad,
      d = cos(b) * cos(a);
    return [
      r * cos(b) * sin(a),
      r * (sin(tilt) * d - cos(tilt) * sin(b)),
      sin(tilt) * sin(b) + cos(tilt) * d,
    ];
  }
  function ring(x, y, radius, color, fill) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * PI);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  const hubs = [
    [-74, 40.7],
    [-118, 34],
    [-80, 26],
    [-46, -23],
    [-0.1, 51.5],
    [18, 59],
    [31, 30],
    [3, 6],
    [55, 25],
    [103, 1],
    [140, 36],
    [151, -34],
    [77, 28],
    [-123, 49],
    [18, -34],
    [-99, 19],
  ];
  const routes = [
    [0, 1],
    [0, 4],
    [0, 3],
    [0, 6],
    [0, 5],
    [1, 2],
    [2, 3],
    [4, 7],
    [4, 6],
    [3, 7],
    [6, 8],
    [5, 8],
    [7, 14],
    [8, 12],
    [9, 11],
    [9, 10],
    [10, 13],
    [11, 10],
    [12, 9],
    [1, 13],
    [15, 2],
    [3, 15],
    [8, 9],
  ];
  function draw() {
    ctx.shadowBlur = 0;
    ctx.setTransform(2, 0, 0, 2, 800, 700);
    ctx.clearRect(-400, -350, 800, 700);
    ctx.lineWidth = 0.65;
    const sea = ctx.createRadialGradient(-148, -145, 8, 0, 0, r);
    sea.addColorStop(0, "#20433e");
    sea.addColorStop(0.78, "#102827");
    sea.addColorStop(1, "#122322");
    ring(0, 0, r, "#97b5a2", sea);
    ctx.strokeStyle = "#95b9ac44";
    ctx.beginPath();
    function gridLine(points) {
      let visible = false;
      for (const [x, y, z] of points) {
        if (z > 0 && visible) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
        visible = z > 0;
      }
    }
    for (let lon = -180; lon < 180; lon += 15) {
      gridLine(Array.from({ length: 91 }, (_, j) => project(lon, j * 2 - 90)));
    }
    for (let lat = -75; lat <= 75; lat += 15) {
      gridLine(
        Array.from({ length: 181 }, (_, j) =>
          project(longitude + j * 2 - 180, lat),
        ),
      );
    }
    ctx.stroke();
    ctx.beginPath();
    for (const [lon, lat] of dots) {
      const [x, y, z] = project(lon, lat);
      if (z > 0.01) {
        const size = 0.7 + 0.92 * z;
        ctx.moveTo(x + size, y);
        ctx.arc(x, y, size, 0, 2 * PI);
      }
    }
    const land = ctx.createLinearGradient(-120, -245, 135, 270);
    land.addColorStop(0, "#b1d5b8");
    land.addColorStop(0.55, "#6eaa98");
    land.addColorStop(1, "#335954");
    ctx.fillStyle = land;
    ctx.fill();
    const ports = hubs.map((h) => project(...h));
    for (const [a, b] of routes) {
      const [x, y, z] = ports[a],
        [u, v, w] = ports[b];
      if (z <= 0 || w <= 0) continue;
      const length = Math.hypot(x - u, y - v);
      ctx.strokeStyle = "#ffb960ee";
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        (x + u) * 0.61,
        (y + v) * 0.61 - length * 0.25,
        u,
        v,
      );
      ctx.stroke();
    }
    for (const [x, y, z] of ports)
      if (z > 0) {
        ctx.shadowBlur = 5;
        ctx.shadowColor = "#ff8d23";
        ring(x, y, 8, "#ffb66088", "#f7993333");
        ring(x, y, 3, "#ffc37d", "#ffda94");
      }
  }
  draw();
})();
