// Figure of the flow matching post: the push-forward of a Gaussian by a map.
// X ~ N(mu, 1) is drawn on the upper line and Y = f(X) on the lower one, both
// on the same number line. Evenly spread samples of X are carried down to
// where f sends them, so the lower density is seen to be nothing but the upper
// one with every point moved. A small interval around a chosen x is followed
// too: the probability it holds is the same before and after, and the density
// changes because the interval is stretched (by |f'|) and, when f is not
// one-to-one, because several intervals land on the same place.
(function () {
  "use strict";

  var root = document.getElementById("fm-pushforward");
  if (!root) return;

  var A_MIN = -5.5, A_MAX = 10.5, HALF = 0.15, SAMPLES = 41, FULL = 0.62, TRAVEL = 1500;
  var SQRT2PI = Math.sqrt(2 * Math.PI);

  // Each map: its value and slope, the points that land on y, and the
  // intervals that land on [lo, hi].
  var MAPS = {
    square: {
      tex: "x^2", plain: "x²",
      f: function (x) { return x * x; },
      slope: function (x) { return 2 * x; },
      sources: function (y) { return y > 0 ? [-Math.sqrt(y), Math.sqrt(y)] : []; },
      bands: function (lo, hi) { lo = Math.max(lo, 0); return [[-Math.sqrt(hi), -Math.sqrt(lo)], [Math.sqrt(lo), Math.sqrt(hi)]]; },
      range: function (a, b) { var low = a < 0 && b > 0 ? 0 : Math.min(a * a, b * b); return [low, Math.max(a * a, b * b)]; }
    },
    line: {
      tex: "2x + 1", plain: "2x + 1",
      f: function (x) { return 2 * x + 1; },
      slope: function () { return 2; },
      sources: function (y) { return [(y - 1) / 2]; },
      bands: function (lo, hi) { return [[(lo - 1) / 2, (hi - 1) / 2]]; },
      range: function (a, b) { return [2 * a + 1, 2 * b + 1]; }
    },
    exp: {
      tex: "e^x", plain: "eˣ",
      f: function (x) { return Math.exp(x); },
      slope: function (x) { return Math.exp(x); },
      sources: function (y) { return y > 0 ? [Math.log(y)] : []; },
      bands: function (lo, hi) { return [[Math.log(lo), Math.log(hi)]]; },
      range: function (a, b) { return [Math.exp(a), Math.exp(b)]; }
    }
  };

  function normal(x, mean) { return Math.exp(-(x - mean) * (x - mean) / 2) / SQRT2PI; }
  // The standard normal distribution function (Abramowitz and Stegun 26.2.17).
  function below(z) {
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var tail = normal(z, 0) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? 1 - tail : tail;
  }
  // The inverse of the standard normal distribution function (Acklam's rational fit).
  function probit(u) {
    var a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
    var b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    var c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    var d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    var q, r;
    if (u < 0.02425) { q = Math.sqrt(-2 * Math.log(u)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (u > 1 - 0.02425) return -probit(1 - u);
    q = u - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  var QUANTILE = [];
  for (var i = 0; i < SAMPLES; i++) QUANTILE.push(probit((i + 0.5) / SAMPLES));

  // The density of Y at y: every point that lands there gives p_X / |f'|.
  // `only` keeps the points on one side of zero, for the share of one branch.
  function pushed(map, y, mean, only) {
    var total = 0;
    map.sources(y).forEach(function (x) {
      if (only && x * only <= 0) return;
      var slope = Math.abs(map.slope(x));
      if (slope > 0) total += normal(x, mean) / slope;
    });
    return total;
  }

  var plot = root.querySelector(".lab-plot");
  var inputs = {}, outputs = {}, facts = {}, glosses = {};
  Array.prototype.forEach.call(root.querySelectorAll("[data-in]"), function (el) { inputs[el.getAttribute("data-in")] = el; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-out]"), function (el) { outputs[el.getAttribute("data-out")] = el; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-fact]"), function (el) { facts[el.getAttribute("data-fact")] = el; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-gloss]"), function (el) { glosses[el.getAttribute("data-gloss")] = el; });
  var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-map]"));
  var again = root.querySelector("[data-again]");
  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.display = "block";
  plot.appendChild(canvas);
  var layer = document.createElement("canvas");
  // `arrived` runs from 0 (every sample still on the upper line) to 1.
  var chosen = "square", wide = 0, frame = null, arrived = 1, moving = 0, settle = 0;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");

  function math(el, tex, plain) {
    if (el.getAttribute("data-shown") === tex) return;
    el.setAttribute("data-shown", tex);
    if (window.katex) {
      try { window.katex.render(tex, el, { throwOnError: false }); return; } catch (error) {}
    }
    el.textContent = plain;
  }
  Array.prototype.forEach.call(root.querySelectorAll("[data-tex]"), function (el) {
    if (window.katex) math(el, el.getAttribute("data-tex"), el.textContent);
  });
  function colour(name) { return getComputedStyle(root).getPropertyValue(name).trim(); }
  function minus(value, digits) { var text = Math.abs(value).toFixed(digits); return (value < 0 && +text !== 0 ? "\u2212" : "") + text; }

  function state() {
    var map = MAPS[chosen], mean = +inputs.mean.value, x = +inputs.at.value;
    var span = map.range(x - HALF, x + HALF);
    var bands = map.bands(span[0], span[1]), mass = 0;
    bands.forEach(function (band) { mass += below(band[1] - mean) - below(band[0] - mean); });
    return { map: map, mean: mean, x: x, y: map.f(x), span: span, bands: bands, mass: mass };
  }

  function draw(now) {
    var map = now.map, mean = now.mean;
    wide = Math.round(Math.min(plot.clientWidth, 720));
    var narrow = wide < 480;
    var hill = narrow ? 58 : 80, fall = narrow ? 118 : 150, gap = 12, under = 30, head = 6;
    var high = head + hill + fall + gap + hill + under;
    var ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(wide * ratio);
    canvas.height = Math.round(high * ratio);
    canvas.style.width = wide + "px";
    canvas.style.height = high + "px";
    var ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, wide, high);

    // Three levels: the line X starts from, the line its samples land on, and
    // the ground the density of Y stands on.
    var left = 10, boxW = wide - 20;
    var start = head + hill, land = start + fall, ground = land + gap + hill;
    function px(value) { return left + (value - A_MIN) / (A_MAX - A_MIN) * boxW; }
    function rise(density) { return Math.min(density / FULL, 1) * (hill - 6); }
    frame = { left: left, width: boxW };
    var ink = colour("--ink") || "#111", blue = colour("--plot") || "#1f4dff", soft = colour("--soft") || "#666";
    var chip = colour("--chip") || "rgba(0,0,0,.06)", paper = colour("--bg") || "#fff", line = colour("--line") || "rgba(0,0,0,.1)";
    var ease = arrived < 0.5 ? 2 * arrived * arrived : 1 - Math.pow(-2 * arrived + 2, 2) / 2;

    // The same numbers on both lines, so a faint rule at each one.
    var marks = narrow ? [-4, 0, 4, 8] : [-4, -2, 0, 2, 4, 6, 8, 10];
    ctx.strokeStyle = line; ctx.lineWidth = 1;
    ctx.beginPath();
    marks.forEach(function (value) { var x = Math.round(px(value)) + 0.5; ctx.moveTo(x, start); ctx.lineTo(x, ground); });
    ctx.stroke();

    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, wide, ground); ctx.clip();

    // The interval being followed, as a ribbon from where it starts to where
    // it lands. It is painted solid on a layer of its own and laid down once,
    // so pieces that overlap are not darker than the rest.
    layer.width = canvas.width; layer.height = canvas.height;
    var flat = layer.getContext("2d");
    flat.setTransform(ratio, 0, 0, ratio, 0, 0);
    flat.fillStyle = blue;
    now.bands.forEach(function (band) {
      if (!(band[1] > band[0])) return;
      flat.beginPath();
      flat.moveTo(px(band[0]), start); flat.lineTo(px(band[1]), start);
      flat.lineTo(px(map.f(band[1])), land); flat.lineTo(px(map.f(band[0])), land);
      flat.closePath(); flat.fill();
    });
    ctx.globalAlpha = 0.17; ctx.drawImage(layer, 0, 0, wide, high); ctx.globalAlpha = 1;

    // Every sample's way down.
    ctx.strokeStyle = soft; ctx.lineWidth = 1; ctx.globalAlpha = 0.3;
    ctx.beginPath();
    QUANTILE.forEach(function (z) { ctx.moveTo(px(mean + z), start); ctx.lineTo(px(map.f(mean + z)), land); });
    ctx.stroke();
    ctx.globalAlpha = 1;

    // The density of X on the upper line and of Y on the ground. What is
    // taller than its strip is cut off.
    function trace(density, from, to, base, close) {
      var count = Math.max(8, Math.round((px(to) - px(from)) / 1.5));
      ctx.beginPath();
      if (close) ctx.moveTo(px(from), base);
      for (var n = 0; n <= count; n++) {
        var value = from + (to - from) * n / count, y = base - rise(density(value));
        if (n || close) ctx.lineTo(px(value), y); else ctx.moveTo(px(value), y);
      }
      if (close) { ctx.lineTo(px(to), base); ctx.closePath(); }
    }
    function source(value) { return normal(value, mean); }
    // A hair above zero, where x squared piles up without bound.
    function target(value) { return pushed(map, Math.abs(value) < 1e-6 ? 1e-6 : value, mean, 0); }
    function share(value) { return pushed(map, Math.abs(value) < 1e-6 ? 1e-6 : value, mean, 1); }

    trace(source, A_MIN, A_MAX, start, true); ctx.fillStyle = chip; ctx.fill();
    trace(target, A_MIN, A_MAX, ground, true); ctx.fillStyle = chip; ctx.fill();
    ctx.fillStyle = blue; ctx.globalAlpha = 0.62;
    now.bands.forEach(function (band) { if (band[1] > band[0]) { trace(source, band[0], band[1], start, true); ctx.fill(); } });
    if (now.span[1] > now.span[0]) { trace(target, Math.max(now.span[0], A_MIN), Math.min(now.span[1], A_MAX), ground, true); ctx.fill(); }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = ink; ctx.lineWidth = 1.25; ctx.lineJoin = "round";
    trace(source, A_MIN, A_MAX, start, false); ctx.stroke();
    trace(target, A_MIN, A_MAX, ground, false); ctx.stroke();
    if (map.sources(1).length > 1) {
      // The share that comes from the points to the right of zero.
      ctx.setLineDash([3, 3]); ctx.strokeStyle = soft; ctx.lineWidth = 1;
      trace(share, 0, A_MAX, ground, false); ctx.stroke(); ctx.setLineDash([]);
    }

    // The three lines themselves.
    ctx.strokeStyle = soft; ctx.lineWidth = 1;
    ctx.beginPath();
    [start, ground].forEach(function (y) { ctx.moveTo(left, y + 0.5); ctx.lineTo(left + boxW, y + 0.5); });
    ctx.stroke();
    ctx.strokeStyle = line;
    ctx.beginPath(); ctx.moveTo(left, land + 0.5); ctx.lineTo(left + boxW, land + 0.5); ctx.stroke();

    // The chosen point's own way down, and that of any point sharing its image.
    var partners = map.sources(now.y).filter(function (x) { return Math.abs(x - now.x) > 1e-6; });
    function arrow(from, dashed) {
      var x1 = px(from), x2 = px(now.y), angle = Math.atan2(land - start, x2 - x1);
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5;
      if (dashed) ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(x1, start); ctx.lineTo(x2 - 7 * Math.cos(angle), land - 7 * Math.sin(angle)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.moveTo(x2, land);
      ctx.lineTo(x2 - 9 * Math.cos(angle - 0.36), land - 9 * Math.sin(angle - 0.36));
      ctx.lineTo(x2 - 9 * Math.cos(angle + 0.36), land - 9 * Math.sin(angle + 0.36));
      ctx.closePath(); ctx.fill();
    }
    partners.forEach(function (x) { arrow(x, true); });
    arrow(now.x, false);

    // The samples, part of the way down.
    ctx.fillStyle = ink; ctx.globalAlpha = 0.78;
    QUANTILE.forEach(function (z) {
      var x1 = px(mean + z), x2 = px(map.f(mean + z));
      ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * ease, start + (land - start) * ease, narrow ? 1.9 : 2.3, 0, 2 * Math.PI); ctx.fill();
    });
    ctx.globalAlpha = 1;
    ctx.restore();

    // Where the chosen point starts, and its partner.
    partners.concat([now.x]).forEach(function (x) {
      var own = x === now.x;
      ctx.beginPath(); ctx.arc(px(x), start, 4.5, 0, 2 * Math.PI);
      ctx.fillStyle = own ? ink : paper; ctx.fill();
      ctx.lineWidth = own ? 2 : 1.5; ctx.strokeStyle = own ? paper : ink; ctx.stroke();
    });

    // Numbers along the ground and names at the right-hand end.
    ctx.fillStyle = soft;
    ctx.font = '13.5px KaTeX_Main, "Times New Roman", serif';
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    marks.forEach(function (value) { ctx.fillText(minus(value, 0), px(value), ground + 7); });
    ctx.fillStyle = ink;
    function name(letter, index, x, y) {
      ctx.font = 'italic 12px KaTeX_Math, "Times New Roman", serif';
      var tail = index ? ctx.measureText(index).width : 0;
      ctx.textAlign = "right"; ctx.textBaseline = "alphabetic";
      if (index) ctx.fillText(index, x, y + 4);
      ctx.font = 'italic 17px KaTeX_Math, "Times New Roman", serif';
      ctx.fillText(letter, x - tail - 0.5, y);
    }
    name("p", "X", left + boxW - 2, start - hill + 22);
    name("x", "", left + boxW - 2, start - 8);
    name("f", "", left + boxW - 2, start + fall / 2 + 5);
    name("y", "", left + boxW - 2, land - 6);
    name("p", "Y", left + boxW - 2, ground - hill + 22);
  }

  function describe(now) {
    var map = now.map, said = [];
    function say(key, tex, plain, gloss) {
      math(facts[key], tex, plain);
      glosses[key].textContent = gloss;
      said.push(plain + " (" + gloss + ")");
    }
    var x = now.x, slope = Math.abs(map.slope(x)), density = slope > 0 ? pushed(map, now.y, now.mean, 0) : Infinity;
    var count = map.sources(1).length;
    outputs.mean.textContent = minus(now.mean, 1);
    outputs.at.textContent = minus(x, 2);
    ["mean", "at"].forEach(function (key) {
      inputs[key].style.setProperty("--at", (+inputs[key].value - +inputs[key].min) / (+inputs[key].max - +inputs[key].min));
    });
    var at = (x < 0 ? "-" : "") + Math.abs(x).toFixed(2), image = (now.y < 0 ? "-" : "") + Math.abs(now.y).toFixed(2);
    say("image", "f(" + at + ") = " + image, "f(" + minus(x, 2) + ") = " + minus(now.y, 2), "고른 점이 가는 곳");
    say("slope", "\\lvert f'(" + at + ") \\rvert = " + slope.toFixed(2), "|f′(" + minus(x, 2) + ")| = " + slope.toFixed(2), "길이가 늘어나는 배율");
    say("density", "p_Y(" + image + ") = " + (isFinite(density) ? density.toFixed(3) : "\\infty"), "p_Y(" + minus(now.y, 2) + ") = " + (isFinite(density) ? density.toFixed(3) : "∞"),
      count > 1 ? "두 점에서 온 몫을 더한 값" : "오는 점이 하나뿐이다");
    say("mass", now.mass.toFixed(3), now.mass.toFixed(3), "파란 부분의 확률, 앞뒤로 같다");
    plot.setAttribute("aria-label", "위쪽 줄의 X의 density에서 고르게 뽑은 sample " + SAMPLES + "개가 Y = " + map.plain + "을 따라 아래쪽 줄로 옮겨 가고, 그 아래에 Y의 density가 있다. X의 평균은 " + minus(now.mean, 1) + ". " + said.join(", ") + ".");
  }

  function show() { var now = state(); draw(now); describe(now); }

  // Carry the samples down once.
  function push() {
    cancelAnimationFrame(moving); clearTimeout(settle);
    if (still && still.matches) { arrived = 1; show(); return; }
    var began = 0;
    arrived = 0; show();
    function step(time) {
      if (!began) began = time;
      arrived = Math.min((time - began) / TRAVEL, 1);
      draw(state());
      if (arrived < 1) moving = requestAnimationFrame(step);
    }
    moving = requestAnimationFrame(step);
    // A page that is not on screen gets no frames: finish anyway.
    settle = setTimeout(function () { if (arrived < 1) { cancelAnimationFrame(moving); arrived = 1; show(); } }, TRAVEL + 700);
  }
  function pick(key, quiet) {
    chosen = key;
    buttons.forEach(function (button) { button.setAttribute("aria-pressed", String(button.getAttribute("data-map") === key)); });
    if (quiet) show(); else push();
  }

  inputs.mean.addEventListener("input", show);
  inputs.at.addEventListener("input", show);
  buttons.forEach(function (button) {
    if (window.katex) math(button, "f(x) = " + MAPS[button.getAttribute("data-map")].tex, button.textContent);
    button.addEventListener("click", function () { pick(button.getAttribute("data-map")); });
  });
  if (again) again.addEventListener("click", push);

  // Pointing at the picture, or dragging across it, moves the chosen x.
  function follow(event) {
    if (!frame) return;
    var box = canvas.getBoundingClientRect();
    var x = A_MIN + (event.clientX - box.left - frame.left) / frame.width * (A_MAX - A_MIN);
    var low = +inputs.at.min, high = +inputs.at.max, step = +inputs.at.step;
    if (x < low - 0.5 || x > high + 0.5) return;
    x = Math.max(low, Math.min(high, Math.round(x / step) * step));
    if (+inputs.at.value === x) return;
    inputs.at.value = x;
    show();
  }
  canvas.addEventListener("pointermove", function (event) { if (event.pointerType === "mouse" || event.buttons) follow(event); });
  canvas.addEventListener("pointerdown", follow);

  if (window.ResizeObserver) new ResizeObserver(function () { if (Math.round(Math.min(plot.clientWidth, 720)) !== wide) show(); }).observe(plot);
  else window.addEventListener("resize", show);
  // The page's light and dark switch changes the colours the canvas was drawn in.
  new MutationObserver(function () { show(); setTimeout(show, 400); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });

  pick("square", true);
  root.classList.add("is-ready");
  // The first push, when the picture comes into view.
  if (window.IntersectionObserver) {
    var seen = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      seen.disconnect();
      push();
    }, { threshold: 0.6 });
    seen.observe(plot);
  }
})();
