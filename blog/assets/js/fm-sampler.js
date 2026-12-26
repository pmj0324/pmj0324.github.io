// Figure of the flow matching post: sampling in two dimensions. The source is
// N(0, I) and the target is eight Gaussians on a circle, so the marginal
// velocity u_t(x) has a closed form for any affine path
// X_t = alpha_t X_1 + sigma_t X_0. The reader picks the scheduler and the
// number of Euler steps, and moves t to watch the particles travel.
(function () {
  "use strict";

  var root = document.getElementById("fm-sampler");
  if (!root) return;

  var MODES = 8, RADIUS = 2.3, SPREAD = 0.2, COUNT = 700, TRACED = 48, FINE = 200, HALF = 3.6;
  var NFE = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 64];
  var CENTRE = [];
  for (var k = 0; k < MODES; k++) CENTRE.push([RADIUS * Math.cos(2 * Math.PI * k / MODES), RADIUS * Math.sin(2 * Math.PI * k / MODES)]);

  var SCHEDULE = {
    condot: function (t) { return [t, 1 - t, 1, -1]; },
    cosine: function (t) { var a = Math.PI / 2; return [Math.sin(a * t), Math.cos(a * t), a * Math.cos(a * t), -a * Math.sin(a * t)]; }
  };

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
  var uniform = random(7), START = new Float64Array(COUNT * 2);
  for (var i = 0; i < COUNT * 2; i += 2) {
    var a = Math.max(uniform(), 1e-12), b = uniform(), length = Math.sqrt(-2 * Math.log(a));
    START[i] = length * Math.cos(2 * Math.PI * b);
    START[i + 1] = length * Math.sin(2 * Math.PI * b);
  }

  // The marginal velocity at (x, y) and time t, written into out[0], out[1].
  // Given the component, X_t is Gaussian with mean alpha c and variance
  // alpha^2 s^2 + sigma^2, and its own velocity is linear in x; the marginal
  // velocity is their average under the posterior of the component.
  var out = [0, 0], logs = new Float64Array(MODES);
  function velocity(x, y, t, name) {
    var q = SCHEDULE[name](t), alpha = q[0], sigma = q[1], dAlpha = q[2], dSigma = q[3];
    var variance = alpha * alpha * SPREAD * SPREAD + sigma * sigma;
    var gain = (alpha * dAlpha * SPREAD * SPREAD + sigma * dSigma) / variance;
    var most = -Infinity, k;
    for (k = 0; k < MODES; k++) {
      var dx = x - alpha * CENTRE[k][0], dy = y - alpha * CENTRE[k][1];
      logs[k] = -(dx * dx + dy * dy) / (2 * variance);
      if (logs[k] > most) most = logs[k];
    }
    var total = 0, vx = 0, vy = 0;
    for (k = 0; k < MODES; k++) {
      var share = Math.exp(logs[k] - most);
      total += share;
      vx += share * (gain * (x - alpha * CENTRE[k][0]) + dAlpha * CENTRE[k][0]);
      vy += share * (gain * (y - alpha * CENTRE[k][1]) + dAlpha * CENTRE[k][1]);
    }
    out[0] = vx / total; out[1] = vy / total;
  }
  // Positions at the nodes of an n-step Euler solve: nodes[j] holds x, y of every particle.
  function euler(name, steps) {
    var nodes = [START.slice()], h = 1 / steps;
    for (var n = 0; n < steps; n++) {
      var from = nodes[n], to = new Float64Array(COUNT * 2);
      for (var i = 0; i < COUNT * 2; i += 2) {
        velocity(from[i], from[i + 1], n * h, name);
        to[i] = from[i] + h * out[0];
        to[i + 1] = from[i + 1] + h * out[1];
      }
      nodes.push(to);
    }
    return nodes;
  }
  // An accurate solve (midpoint rule, many steps) for comparison, with the
  // length of every trajectory.
  function accurate(name) {
    var now = START.slice(), travelled = new Float64Array(COUNT), h = 1 / FINE;
    for (var n = 0; n < FINE; n++) {
      for (var i = 0; i < COUNT * 2; i += 2) {
        velocity(now[i], now[i + 1], n * h, name);
        var mx = now[i] + h / 2 * out[0], my = now[i + 1] + h / 2 * out[1];
        velocity(mx, my, (n + 0.5) * h, name);
        travelled[i / 2] += h * Math.sqrt(out[0] * out[0] + out[1] * out[1]);
        now[i] += h * out[0];
        now[i + 1] += h * out[1];
      }
    }
    var bend = 0;
    for (var j = 0; j < COUNT; j++) {
      var dx = now[2 * j] - START[2 * j], dy = now[2 * j + 1] - START[2 * j + 1];
      bend += travelled[j] / Math.sqrt(dx * dx + dy * dy);
    }
    return { end: now, bend: bend / COUNT };
  }

  var plot = root.querySelector(".lab-plot");
  var stepsIn = root.querySelector('[data-in="N"]'), stepsOut = root.querySelector('[data-out="N"]');
  var timeIn = root.querySelector('[data-in="t"]'), timeOut = root.querySelector('[data-out="t"]');
  var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-schedule]"));
  var facts = {}, glosses = {};
  Array.prototype.forEach.call(root.querySelectorAll("[data-fact]"), function (el) { facts[el.getAttribute("data-fact")] = el; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-gloss]"), function (el) { glosses[el.getAttribute("data-gloss")] = el; });
  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.display = "block";
  plot.appendChild(canvas);
  var schedule = "condot", solved = {}, exact = {}, side = 0;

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
  function steps() { return NFE[+stepsIn.value]; }
  function time() { return +timeIn.value / +timeIn.max; }
  function nodes() {
    var key = schedule + steps();
    if (!solved[key]) solved[key] = euler(schedule, steps());
    return solved[key];
  }
  function reference() {
    if (!exact[schedule]) exact[schedule] = accurate(schedule);
    return exact[schedule];
  }

  function draw() {
    side = Math.round(Math.min(plot.clientWidth, 480));
    var ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(side * ratio);
    canvas.height = Math.round(side * ratio);
    canvas.style.width = side + "px";
    canvas.style.height = side + "px";
    canvas.style.margin = "0 auto";
    var ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, side, side);
    var ink = colour("--ink") || "#111", blue = colour("--plot") || "#1f4dff", soft = colour("--soft") || "#888";
    function px(x) { return (x + HALF) / (2 * HALF) * side; }
    function py(y) { return (HALF - y) / (2 * HALF) * side; }
    ctx.strokeStyle = colour("--line") || "#ddd";
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, side - 1, side - 1);

    // Where the data sits: a circle of three standard deviations around each mode.
    ctx.strokeStyle = soft;
    for (var k = 0; k < MODES; k++) {
      ctx.beginPath(); ctx.arc(px(CENTRE[k][0]), py(CENTRE[k][1]), 3 * SPREAD / (2 * HALF) * side, 0, 2 * Math.PI); ctx.stroke();
    }

    var all = nodes(), n = steps(), t = time(), at = Math.min(n - 1, Math.floor(t * n)), part = t * n - at;
    if (t >= 1) { at = n - 1; part = 1; }
    // The Euler paths of a few particles, up to the present time.
    ctx.strokeStyle = blue;
    ctx.globalAlpha = 0.5;
    for (var i = 0; i < TRACED; i++) {
      ctx.beginPath();
      ctx.moveTo(px(all[0][2 * i]), py(all[0][2 * i + 1]));
      for (var j = 1; j <= at; j++) ctx.lineTo(px(all[j][2 * i]), py(all[j][2 * i + 1]));
      ctx.lineTo(px(all[at][2 * i] + part * (all[at + 1][2 * i] - all[at][2 * i])), py(all[at][2 * i + 1] + part * (all[at + 1][2 * i + 1] - all[at][2 * i + 1])));
      ctx.stroke();
    }
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = ink;
    var dot = side < 400 ? 1.6 : 2;
    for (i = 0; i < COUNT; i++) {
      var x = all[at][2 * i] + part * (all[at + 1][2 * i] - all[at][2 * i]);
      var y = all[at][2 * i + 1] + part * (all[at + 1][2 * i + 1] - all[at][2 * i + 1]);
      ctx.fillRect(px(x) - dot / 2, py(y) - dot / 2, dot, dot);
    }
    ctx.globalAlpha = 1;
  }

  function describe() {
    var all = nodes(), n = steps(), last = all[n], ref = reference(), miss = 0, home = 0, said = [];
    for (var i = 0; i < COUNT; i++) {
      var dx = last[2 * i] - ref.end[2 * i], dy = last[2 * i + 1] - ref.end[2 * i + 1];
      miss += Math.sqrt(dx * dx + dy * dy);
      for (var k = 0; k < MODES; k++) {
        var ex = last[2 * i] - CENTRE[k][0], ey = last[2 * i + 1] - CENTRE[k][1];
        if (ex * ex + ey * ey < 9 * SPREAD * SPREAD) { home++; break; }
      }
    }
    function say(name, tex, plain, gloss) {
      math(facts[name], tex, plain);
      glosses[name].textContent = gloss;
      said.push(plain + " (" + gloss + ")");
    }
    stepsOut.textContent = String(n);
    timeOut.textContent = time().toFixed(2);
    stepsIn.style.setProperty("--at", +stepsIn.value / +stepsIn.max);
    timeIn.style.setProperty("--at", time());
    say("miss", (miss / COUNT).toFixed(3), (miss / COUNT).toFixed(3), "Euler의 끝점과 정확한 끝점 사이의 평균 거리");
    say("home", (home / COUNT * 100).toFixed(0) + "\\%", (home / COUNT * 100).toFixed(0) + "%", "mode의 3σ 안에 도착한 입자");
    say("bend", ref.bend.toFixed(3), ref.bend.toFixed(3), "정확한 trajectory의 길이 / 직선 거리");
    say("step", "h = 1/" + n, "h = 1/" + n, "Euler step의 크기");
    plot.setAttribute("aria-label", "N(0, I)에서 여덟 개의 Gaussian으로 가는 입자 " + COUNT + "개. scheduler는 " + schedule + ", Euler step은 " + n + "개, t = " + time().toFixed(2) + ". " + said.join(", ") + ".");
  }

  function show() { draw(); describe(); }
  function pick(name) {
    schedule = name;
    buttons.forEach(function (button) { button.setAttribute("aria-pressed", String(button.getAttribute("data-schedule") === name)); });
    show();
  }

  stepsIn.addEventListener("input", show);
  timeIn.addEventListener("input", show);
  buttons.forEach(function (button) {
    button.addEventListener("click", function () { pick(button.getAttribute("data-schedule")); });
  });
  if (window.ResizeObserver) new ResizeObserver(function () { if (Math.round(Math.min(plot.clientWidth, 480)) !== side) show(); }).observe(plot);
  else window.addEventListener("resize", show);
  // The page's light and dark switch changes the colours the canvas was drawn in.
  new MutationObserver(function () { show(); setTimeout(show, 400); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });

  stepsIn.style.setProperty("--ours", NFE.indexOf(8) / (NFE.length - 1));
  timeIn.style.setProperty("--ours", 1);
  pick("condot");
  root.classList.add("is-ready");
})();
