// Figure of the flow matching post: the marginalization trick in one
// dimension. The source is N(0, 1) at t = 0 and the target is a mixture of two
// Gaussians at t = 1. With the path X_t = t X_1 + (1 - t) X_0 everything has a
// closed form: the marginal density p_t, the posterior of the component, and
// the marginal velocity u_t(x) = E[X_1 - X_0 | X_t = x]. The figure draws p_t
// over the (t, x) plane, the straight conditional paths that cross each other,
// and the trajectories of u_t, which cannot cross.
(function () {
  "use strict";

  var root = document.getElementById("fm-marginal");
  if (!root) return;

  var MEAN = [-2, 1.5], SPREAD = [0.3, 0.5];
  var X_MIN = -4, X_MAX = 4, PATHS = 36, STEPS = 160;

  // A small seeded generator (mulberry32) and Gaussian numbers from it.
  function random(seed) {
    var state = seed >>> 0;
    return function () {
      state = (state + 0x6D2B79F5) >>> 0;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function gaussians(uniform, n) {
    var out = [];
    while (out.length < n) {
      var a = Math.max(uniform(), 1e-12), b = uniform();
      out.push(Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b));
    }
    return out;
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
  // The same numbers for every setting, so only the weight moves the picture.
  // The starting points are the quantiles of N(0, 1), so that a share w of
  // them is carried to the left mode; the data sample each one is paired with
  // is chosen by evenly spread numbers in a shuffled order, independent of
  // where the path starts.
  var START = [], PICK = [], NOISE = gaussians(random(29), PATHS), shuffle = random(5);
  for (var i = 0; i < PATHS; i++) { START.push(probit((i + 0.5) / PATHS)); PICK.push((i + 0.5) / PATHS); }
  for (i = PATHS - 1; i > 0; i--) {
    var j = Math.floor(shuffle() * (i + 1)), held = PICK[i];
    PICK[i] = PICK[j]; PICK[j] = held;
  }

  function normal(x, mean, variance) { return Math.exp(-(x - mean) * (x - mean) / (2 * variance)) / Math.sqrt(2 * Math.PI * variance); }
  // p_t(x) and u_t(x) for the weight w of the left component.
  function density(x, t, w) {
    var total = 0;
    for (var k = 0; k < 2; k++) {
      var variance = t * t * SPREAD[k] * SPREAD[k] + (1 - t) * (1 - t);
      total += (k ? 1 - w : w) * normal(x, t * MEAN[k], variance);
    }
    return total;
  }
  function velocity(x, t, w) {
    var top = 0, bottom = 0;
    for (var k = 0; k < 2; k++) {
      var s2 = SPREAD[k] * SPREAD[k], variance = t * t * s2 + (1 - t) * (1 - t);
      var share = (k ? 1 - w : w) * normal(x, t * MEAN[k], variance);
      // The velocity of one component's own Gaussian path.
      var own = (t * s2 - (1 - t)) / variance * (x - t * MEAN[k]) + MEAN[k];
      top += share * own;
      bottom += share;
    }
    return bottom > 0 ? top / bottom : 0;
  }
  // One trajectory of dx/dt = u_t(x) by the classical Runge-Kutta rule.
  function trajectory(x, w) {
    var path = [x], h = 1 / STEPS;
    for (var n = 0; n < STEPS; n++) {
      var t = n * h;
      var k1 = velocity(x, t, w), k2 = velocity(x + h / 2 * k1, t + h / 2, w);
      var k3 = velocity(x + h / 2 * k2, t + h / 2, w), k4 = velocity(x + h * k3, t + h, w);
      x += h / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
      path.push(x);
    }
    return path;
  }
  function crossings(from, to) {
    var count = 0;
    for (var a = 0; a < from.length; a++) for (var b = a + 1; b < from.length; b++) if ((from[a] - from[b]) * (to[a] - to[b]) < 0) count++;
    return count;
  }

  var plot = root.querySelector(".lab-plot");
  var input = root.querySelector('[data-in="w"]'), output = root.querySelector('[data-out="w"]');
  var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-view]"));
  var facts = {}, glosses = {};
  Array.prototype.forEach.call(root.querySelectorAll("[data-fact]"), function (el) { facts[el.getAttribute("data-fact")] = el; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-gloss]"), function (el) { glosses[el.getAttribute("data-gloss")] = el; });
  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.display = "block";
  plot.appendChild(canvas);
  var heat = document.createElement("canvas"), view = "both", wide = 0;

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
  // The red, green and blue of a CSS colour, read back from a canvas.
  function channels(value) {
    var probe = document.createElement("canvas").getContext("2d");
    probe.fillStyle = value;
    probe.fillRect(0, 0, 1, 1);
    return probe.getImageData(0, 0, 1, 1).data;
  }
  function weight() { return +input.value / 100; }

  function draw() {
    var w = weight();
    wide = Math.round(Math.min(plot.clientWidth, 720));
    var high = Math.round(Math.max(240, Math.min(wide * 0.52, 360)));
    var ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(wide * ratio);
    canvas.height = Math.round(high * ratio);
    canvas.style.width = wide + "px";
    canvas.style.height = high + "px";
    var ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, wide, high);
    var left = 36, right = 14, top = 10, bottom = 30;
    var boxW = wide - left - right, boxH = high - top - bottom;
    function px(t) { return left + t * boxW; }
    function py(x) { return top + (X_MAX - x) / (X_MAX - X_MIN) * boxH; }
    var ink = colour("--ink") || "#111", blue = colour("--plot") || "#1f4dff", soft = colour("--soft") || "#888";

    // The density p_t(x) as a wash of the plot colour.
    var cols = 180, rows = 120, rgb = channels(blue);
    heat.width = cols; heat.height = rows;
    var hctx = heat.getContext("2d"), image = hctx.createImageData(cols, rows), peak = 0, values = new Float64Array(cols * rows);
    for (var c = 0; c < cols; c++) {
      for (var r = 0; r < rows; r++) {
        var value = density(X_MAX - (r + 0.5) / rows * (X_MAX - X_MIN), (c + 0.5) / cols, w);
        values[r * cols + c] = value;
        if (value > peak) peak = value;
      }
    }
    for (var n = 0; n < cols * rows; n++) {
      image.data[n * 4] = rgb[0]; image.data[n * 4 + 1] = rgb[1]; image.data[n * 4 + 2] = rgb[2];
      image.data[n * 4 + 3] = Math.round(150 * Math.pow(Math.min(1, values[n] / peak), 0.6));
    }
    hctx.putImageData(image, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(heat, left, top, boxW, boxH);

    // Conditional paths: straight lines from a source sample to a data sample.
    var ends = [], finals = [];
    ctx.lineWidth = 1;
    for (var i = 0; i < PATHS; i++) {
      var k = PICK[i] < w ? 0 : 1;
      ends.push(MEAN[k] + SPREAD[k] * NOISE[i]);
    }
    if (view !== "marginal") {
      ctx.strokeStyle = soft;
      ctx.globalAlpha = view === "both" ? 0.55 : 0.9;
      ctx.setLineDash(view === "both" ? [3, 3] : []);
      for (i = 0; i < PATHS; i++) {
        ctx.beginPath(); ctx.moveTo(px(0), py(START[i])); ctx.lineTo(px(1), py(ends[i])); ctx.stroke();
      }
      ctx.setLineDash([]);
    }
    // Trajectories of the marginal velocity from the same starting points.
    ctx.strokeStyle = ink;
    ctx.globalAlpha = 0.9;
    ctx.lineWidth = 1.25;
    for (i = 0; i < PATHS; i++) {
      var path = trajectory(START[i], w);
      finals.push(path[STEPS]);
      if (view === "conditional") continue;
      ctx.beginPath();
      for (var s = 0; s <= STEPS; s++) {
        if (s) ctx.lineTo(px(s / STEPS), py(path[s])); else ctx.moveTo(px(0), py(path[0]));
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Frame, ticks and axis names.
    ctx.strokeStyle = soft; ctx.lineWidth = 1;
    ctx.strokeRect(left + 0.5, top + 0.5, boxW - 1, boxH - 1);
    ctx.fillStyle = soft;
    ctx.font = '13.5px KaTeX_Main, "Times New Roman", serif';
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    [0, 0.5, 1].forEach(function (t) { ctx.fillText(t === 0.5 ? "0.5" : String(t), px(t), top + boxH + 6); });
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    [-4, -2, 0, 2, 4].forEach(function (x) { ctx.fillText((x < 0 ? "\u2212" : "") + Math.abs(x), left - 7, py(x)); });
    ctx.fillStyle = ink;
    ctx.font = 'italic 17px KaTeX_Math, "Times New Roman", serif';
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    ctx.fillText("t", px(0.75), top + boxH + 5);
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText("x", left - 9, py(3));

    return { conditional: crossings(START, ends), marginal: crossings(START, finals), arrived: finals.filter(function (x) { return x < -0.5; }).length };
  }

  function describe(found) {
    var w = weight(), pairs = PATHS * (PATHS - 1) / 2, mean = w * MEAN[0] + (1 - w) * MEAN[1], said = [];
    function say(name, tex, plain, gloss) {
      math(facts[name], tex, plain);
      glosses[name].textContent = gloss;
      said.push(plain + " (" + gloss + ")");
    }
    output.textContent = w.toFixed(2);
    input.style.setProperty("--at", (+input.value - +input.min) / (+input.max - +input.min));
    say("cross", found.conditional + "\\,/\\," + pairs, found.conditional + " / " + pairs, "서로 엇갈리는 conditional path의 쌍");
    say("flow", found.marginal + "\\,/\\," + pairs, found.marginal + " / " + pairs, "서로 엇갈리는 marginal trajectory의 쌍");
    say("mass", (found.arrived / PATHS).toFixed(2), (found.arrived / PATHS).toFixed(2), "왼쪽 mode에 도착한 trajectory의 비율");
    say("mean", "u_0(x) = " + mean.toFixed(2) + " - x", "u_0(x) = " + mean.toFixed(2) + " − x", "t = 0에서의 marginal velocity");
    plot.setAttribute("aria-label", "t와 x의 평면에 그린 marginal probability path와 그 위의 경로 " + PATHS + "개. 왼쪽 mode의 weight w = " + w.toFixed(2) + ". " + said.join(", ") + ".");
  }

  function show() { describe(draw()); }
  function pick(name) {
    view = name;
    buttons.forEach(function (button) { button.setAttribute("aria-pressed", String(button.getAttribute("data-view") === name)); });
    show();
  }

  input.addEventListener("input", show);
  buttons.forEach(function (button) {
    button.addEventListener("click", function () { pick(button.getAttribute("data-view")); });
  });
  if (window.ResizeObserver) new ResizeObserver(function () { if (Math.round(Math.min(plot.clientWidth, 720)) !== wide) show(); }).observe(plot);
  else window.addEventListener("resize", show);
  // The page's light and dark switch changes the colours the canvas was drawn in.
  new MutationObserver(function () { show(); setTimeout(show, 400); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });

  input.style.setProperty("--ours", (30 - +input.min) / (+input.max - +input.min));
  pick("both");
  root.classList.add("is-ready");
})();
