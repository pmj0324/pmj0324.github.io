// The two figures of the Friedmann post. One shows how the density of matter,
// radiation and the cosmological constant falls as the universe grows. The
// other solves the Friedmann equations in the reader's browser: pick how much
// of each a universe holds, and see its scale factor a(t) from beginning to end.
(function () {
  "use strict";

  var HUBBLE_TIME = 977.8 / 67.4; // 1/H0 in Gyr, for H0 = 67.4 km/s/Mpc
  var OURS = [315, 0, 685];       // Planck 2018 in thousandths: matter, radiation, constant
  // Four solutions drawn for comparison, as in the textbook figure.
  var GUIDES = [
    { set: [315, 0, 685], name: "지금의 우주" },
    { set: [0, 0, 0], name: "empty" },
    { set: [1000, 0, 0], name: "matter만" },
    { set: [2000, 0, 0], name: "closed" }
  ];
  var T_FROM = -1.1, T_TO = 2.2;  // the plotted span of tau = H0 (t - t0)
  var A_TOP = 3.6;                // the plotted height

  // One universe. Amounts come in thousandths so that the curvature,
  // 1 - m - r - l, is exact. Solved as
  //   a'' = -r / a^3 - m / (2 a^2) + l a
  // from a = 1, a' = 1 at tau = 0. The second-order form passes smoothly
  // through the moment a universe stops and turns round, where a' = 0 and the
  // first-order form loses its sign.
  function history(mi, ri, li) {
    var m = mi / 1000, r = ri / 1000, l = li / 1000, k = (1000 - mi - ri - li) / 1000;

    function accel(a) { return -r / (a * a * a) - m / (2 * a * a) + l * a; }
    // (a a')^2: the expansion stops where this reaches zero.
    function reach(a) { return r + m * a + k * a * a + l * a * a * a * a; }

    // Will the expansion stop some day? Without a constant, curvature decides.
    // With one, look for the lowest point of reach() beyond today.
    var stops;
    if (l === 0) stops = k < 0;
    else {
      var best = 1, a;
      for (a = 1; a < 80; a *= 1.002) if (reach(a) < reach(best)) best = a;
      var low = best / 1.002, high = best * 1.002;
      for (var i = 0; i < 40; i++) {
        var one = low + (high - low) / 3, two = high - (high - low) / 3;
        if (reach(one) < reach(two)) high = two; else low = one;
      }
      stops = low > 1 && reach((low + high) / 2) < 0;
    }

    function run(direction) {
      var a = 1, v = 1, t = 0, points = [], end = null, turned = false, extreme = 1;
      for (var n = 0; n < 400000; n++) {
        var h = direction * Math.min(0.01 * Math.max(1, a), 0.04 * a / Math.max(Math.abs(v), 1e-9));
        var k1a = v, k1v = accel(a);
        var k2a = v + h / 2 * k1v, k2v = accel(a + h / 2 * k1a);
        var k3a = v + h / 2 * k2v, k3v = accel(a + h / 2 * k2a);
        var k4a = v + h * k3v, k4v = accel(a + h * k3a);
        a += h / 6 * (k1a + 2 * k2a + 2 * k3a + k4a);
        v += h / 6 * (k1v + 2 * k2v + 2 * k3v + k4v);
        t += h;
        if (v < 0) turned = true;
        if (direction > 0 ? a > extreme : a < extreme) extreme = a;
        if (!(a > 1e-3)) {
          // Size zero: a beginning, or an end. Only a universe of pure
          // constant shrinks towards zero for ever without reaching it.
          if (m === 0 && r === 0 && k === 0) break;
          // The last stretch follows a power of time set by whatever
          // dominates there: radiation 1/2, matter 2/3, curvature 1.
          var power = r / a > m && r / (a * a) > Math.abs(k) ? 1 / 2 : m / a > Math.abs(k) ? 2 / 3 : 1;
          end = t + direction * power * Math.max(a, 0) / Math.abs(v);
          points.push([end, 0]);
          break;
        }
        if (t > T_FROM - 0.15 && t < T_TO + 0.15) points.push([t, a]);
        if (direction > 0 && !stops && t > T_TO + 0.15) break;
        if (direction < 0 && turned && t < T_FROM - 0.15) break;
        if (direction < 0 && t < -60) break;
      }
      return { points: points, end: end, turned: turned, extreme: extreme };
    }

    var past = run(-1), future = run(1);
    return {
      m: m, r: r, l: l, k: k,
      points: past.points.reverse().concat([[0, 1]], future.points),
      bang: past.turned ? null : past.end,   // tau of a = 0, negative
      bounced: past.turned,                  // shrank, stopped and grew again: no beginning
      trough: past.extreme,                  // the smallest size of a universe that bounced
      endless: !past.turned && past.end === null && m === 0 && r === 0 && k === 0,
      stops: stops,
      peak: future.extreme,                  // the largest size of a universe that stops
      crunch: future.end                     // tau of the return to a = 0, or null
    };
  }

  // The size at a moment, read off the solved points; null outside the life
  // of that universe.
  function sizeAt(points, tau) {
    var low = 0, high = points.length - 1;
    if (tau < points[0][0] || tau > points[high][0]) return null;
    while (high - low > 1) {
      var mid = (low + high) >> 1;
      if (points[mid][0] <= tau) low = mid; else high = mid;
    }
    var p = points[low], q = points[high];
    return q[0] === p[0] ? p[1] : p[1] + (q[1] - p[1]) * (tau - p[0]) / (q[0] - p[0]);
  }

  if (typeof module === "object" && module.exports) module.exports = { history: history, sizeAt: sizeAt, HUBBLE_TIME: HUBBLE_TIME };
  if (typeof document === "undefined") return;

  var NS = "http://www.w3.org/2000/svg";

  // Figure 1: how the density of each ingredient falls as the universe grows.
  // On two logarithmic axes each is a straight line, and the slope is the
  // power of a.
  (function () {
    var figure = document.getElementById("friedmann-density");
    if (!figure) return;
    var plot = figure.querySelector(".lab-plot"), tip = figure.querySelector(".lab-tip");
    var matter = 0.315, radiation = 9.2e-5, constant = 1 - matter - radiation;
    var lines = [
      { name: "radiation", at: function (x) { return Math.log10(radiation) - 4 * x; } },
      { name: "matter", at: function (x) { return Math.log10(matter) - 3 * x; } },
      { name: "Λ", at: function () { return Math.log10(constant); } }
    ];
    // Where one ingredient hands over to the next.
    var turns = [Math.log10(radiation / matter), Math.log10(matter / constant) / 3];
    var X0 = -5, X1 = 1, Y0 = -8, Y1 = 18;  // powers of ten on both axes
    var size = { w: 0, h: 0 }, edge = { left: 46, right: 70, top: 14, bottom: 30 }, pointer = null;
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    plot.insertBefore(svg, plot.firstChild);

    function x(v) { return edge.left + (v - X0) / (X1 - X0) * (size.w - edge.left - edge.right); }
    function y(v) { return edge.top + (1 - (v - Y0) / (Y1 - Y0)) * (size.h - edge.top - edge.bottom); }
    function el(name, attrs, text) {
      var node = document.createElementNS(NS, name);
      for (var key in attrs) node.setAttribute(key, attrs[key]);
      if (text != null) node.textContent = text;
      svg.appendChild(node);
      return node;
    }
    // A power of ten as a tick: the exponent is raised.
    function power(n, attrs) {
      var text = el("text", attrs, "10");
      var up = document.createElementNS(NS, "tspan");
      up.setAttribute("dy", "-5");
      up.setAttribute("font-size", "10");
      up.textContent = String(n).replace("-", "\u2212");
      text.appendChild(up);
    }
    var RAISED = { "-": "\u207b", 0: "\u2070", 1: "\u00b9", 2: "\u00b2", 3: "\u00b3", 4: "\u2074", 5: "\u2075", 6: "\u2076", 7: "\u2077", 8: "\u2078", 9: "\u2079" };
    function figureOf(log) {
      if (log >= -2 && log < 3) return Number(Math.pow(10, log).toPrecision(2)).toString();
      var n = Math.floor(log), lead = Math.pow(10, log - n).toFixed(1);
      if (lead === "10.0") { lead = "1.0"; n += 1; }
      return lead + " \u00d7 10" + String(n).split("").map(function (ch) { return RAISED[ch]; }).join("");
    }

    function draw() {
      size.w = plot.clientWidth;
      size.h = Math.round(Math.max(230, Math.min(320, size.w * 0.44)));
      edge.right = size.w < 480 ? 58 : 70;
      svg.setAttribute("viewBox", "0 0 " + size.w + " " + size.h);
      svg.setAttribute("width", size.w);
      svg.setAttribute("height", size.h);
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var floor = y(Y0), right = size.w - edge.right, i;

      turns.forEach(function (turn) { el("line", { class: "lab-today", x1: x(turn), x2: x(turn), y1: edge.top, y2: floor }); });
      var eras = size.w < 480 ? ["radiation", "matter", "Λ"] : ["radiation era", "matter era", "Λ era"];
      [X0, turns[0], turns[1], X1].forEach(function (from, n, all) {
        if (n < 3) el("text", { class: "lab-label", x: (x(from) + x(all[n + 1])) / 2, y: edge.top + 11, "text-anchor": "middle" }, eras[n]);
      });

      el("path", { class: "lab-frame", d: "M" + edge.left + " " + edge.top + "V" + floor + "H" + right });
      for (i = Y0; i <= 16; i += 4) {
        el("line", { class: "lab-frame", x1: edge.left - 5, x2: edge.left, y1: y(i), y2: y(i) });
        if (i === 0) el("text", { class: "lab-tick", x: edge.left - 10, y: y(i) + 4.5, "text-anchor": "end" }, "1");
        else power(i, { class: "lab-tick", x: edge.left - 10, y: y(i) + 6, "text-anchor": "end" });
      }
      for (i = X0; i <= X1; i++) {
        el("line", { class: "lab-frame", x1: x(i), x2: x(i), y1: floor, y2: floor + 5 });
        if (i === 0) el("text", { class: "lab-tick", x: x(i), y: floor + 21, "text-anchor": "middle" }, "1");
        else power(i, { class: "lab-tick", x: x(i), y: floor + 23, "text-anchor": "middle" });
      }
      el("text", { class: "lab-axis", x: right + 24, y: floor + 22 }, "a");
      el("text", { class: "lab-axis", x: edge.left - 10, y: edge.top + 4, "text-anchor": "end" }, "\u03c1");

      lines.forEach(function (line) {
        // Each line runs from the left edge to where it leaves the plot.
        var end = X1;
        if (line.at(X1) < Y0) end = X1 - (Y0 - line.at(X1)) / (line.at(X1 - 1) - line.at(X1));
        el("line", { class: "lab-rule", x1: x(X0), y1: y(line.at(X0)), x2: x(end), y2: y(line.at(end)) });
        el("text", { class: "lab-label", x: right + 8, y: y(Math.max(line.at(X1), Y0)) + (line.at(X1) <= Y0 + 0.5 ? -2 : 4) }, line.name);
      });
      el("circle", { class: "lab-dot is-now", cx: x(turns[0]), cy: y(lines[0].at(turns[0])), r: 3.5 });
      el("circle", { class: "lab-dot is-now", cx: x(turns[1]), cy: y(lines[1].at(turns[1])), r: 3.5 });

      if (pointer !== null) {
        el("line", { class: "lab-cross", x1: x(pointer), x2: x(pointer), y1: edge.top, y2: floor });
        lines.forEach(function (line) {
          var v = line.at(pointer);
          if (v >= Y0) el("circle", { class: "lab-dot is-now", cx: x(pointer), cy: y(v), r: 3 });
        });
      }
    }

    function tell() {
      if (pointer === null) { tip.hidden = true; return; }
      while (tip.firstChild) tip.removeChild(tip.firstChild);
      var head = document.createElement("p");
      head.className = "lab-tip-head";
      head.textContent = "a = " + figureOf(pointer);
      tip.appendChild(head);
      lines.forEach(function (line) {
        var row = document.createElement("p");
        row.className = "lab-tip-when";
        row.textContent = line.name + " " + figureOf(line.at(pointer));
        tip.appendChild(row);
      });
      tip.hidden = false;
      // The lines fall to the right, so the corner above and to the right of
      // the hairline is empty, except near the right edge.
      var at = x(pointer), wide = tip.offsetWidth;
      var left = at + 12 + wide <= size.w - edge.right ? at + 12 : at - 12 - wide;
      var top = left > at ? edge.top + 22 : y(Y0) - tip.offsetHeight - 10;
      tip.style.left = Math.round(Math.max(0, left)) + "px";
      tip.style.top = Math.round(top) + "px";
    }

    function point(v) { pointer = v === null ? null : Math.max(X0, Math.min(X1, v)); draw(); tell(); }
    function follow(event) {
      var box = plot.getBoundingClientRect();
      point(X0 + (event.clientX - box.left - edge.left) / (size.w - edge.left - edge.right) * (X1 - X0));
    }
    plot.addEventListener("pointerdown", follow);
    plot.addEventListener("pointermove", follow);
    plot.addEventListener("pointerleave", function (event) {
      if (event.pointerType !== "touch" && document.activeElement !== plot) point(null);
    });
    document.addEventListener("pointerdown", function (event) {
      if (pointer !== null && !plot.contains(event.target) && document.activeElement !== plot) point(null);
    });
    plot.addEventListener("focus", function () { if (pointer === null) point(0); });
    plot.addEventListener("blur", function () { point(null); });
    plot.addEventListener("keydown", function (event) {
      var move = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
      if (!move) return;
      event.preventDefault();
      point((pointer === null ? 0 : pointer) + move * (event.shiftKey ? 0.5 : 0.1));
    });
    if (window.ResizeObserver) new ResizeObserver(function () { if (plot.clientWidth !== size.w) { draw(); tell(); } }).observe(plot);
    else window.addEventListener("resize", function () { draw(); tell(); });
    figure.classList.add("is-ready");
    draw();
  })();

  var root = document.getElementById("friedmann-lab");
  if (!root) return;

  var NAMES = ["m", "r", "l"];
  var plot = root.querySelector(".lab-plot");
  var tip = root.querySelector(".lab-tip");
  var inputs = NAMES.map(function (name) { return root.querySelector('[data-in="' + name + '"]'); });
  var outputs = NAMES.map(function (name) { return root.querySelector('[data-out="' + name + '"]'); });
  var facts = {}, glosses = {};
  Array.prototype.forEach.call(root.querySelectorAll("[data-fact]"), function (el) { facts[el.getAttribute("data-fact")] = el; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-gloss]"), function (el) { glosses[el.getAttribute("data-gloss")] = el; });
  var presets = root.querySelectorAll(".lab-presets button");
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Formulas are set by KaTeX when the page has it, and as plain text when not.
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

  var svg = document.createElementNS(NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  plot.insertBefore(svg, plot.firstChild);

  var ours = history(OURS[0], OURS[1], OURS[2]);
  GUIDES.forEach(function (guide) { guide.universe = history(guide.set[0], guide.set[1], guide.set[2]); });
  var state = OURS.slice();  // what is drawn now
  var aim = null;            // where a glide is heading
  var mine = ours;
  var size = { w: 0, h: 0 };
  var edge = { left: 30, right: 70, top: 16, bottom: 44 };
  var pointer = null;        // tau under the pointer, or null

  function x(tau) { return edge.left + (tau - T_FROM) / (T_TO - T_FROM) * (size.w - edge.left - edge.right); }
  function y(a) { return edge.top + (1 - a / A_TOP) * (size.h - edge.top - edge.bottom); }

  function el(name, attrs, text) {
    var node = document.createElementNS(NS, name);
    for (var key in attrs) node.setAttribute(key, attrs[key]);
    if (text != null) node.textContent = text;
    svg.appendChild(node);
    return node;
  }

  function path(points) {
    var d = "", pen = false, stride = Math.max(1, Math.floor(points.length / 900));
    for (var i = 0; i < points.length; i++) {
      var p = points[i];
      if (i % stride && i !== points.length - 1 && p[1] > 0) continue;
      d += (pen ? "L" : "M") + x(p[0]).toFixed(1) + " " + y(Math.min(p[1], A_TOP * 3)).toFixed(1);
      pen = true;
    }
    return d;
  }

  function minus(text) { return text.replace("-", "\u2212"); }
  function signed(value, digits) { return (value > 0 ? "+" : "") + value.toFixed(digits); }
  // A length of time in the Korean way of counting: 억 (1e8), then 조 (1e12).
  function years(tau) {
    var eok = Math.abs(tau) * HUBBLE_TIME * 10;
    if (eok >= 10000) return Number((eok / 10000).toPrecision(3)).toLocaleString("ko-KR") + "조 년";
    return Math.round(eok).toLocaleString("ko-KR") + "억 년";
  }

  function draw() {
    size.w = plot.clientWidth;
    size.h = Math.round(Math.max(256, Math.min(356, size.w * 0.495)));
    edge.right = size.w < 480 ? 58 : 70;
    svg.setAttribute("viewBox", "0 0 " + size.w + " " + size.h);
    svg.setAttribute("width", size.w);
    svg.setAttribute("height", size.h);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var floor = y(0), right = size.w - edge.right, i;

    // Today: where every curve crosses, at the same slope.
    el("line", { class: "lab-today", x1: x(0), x2: x(0), y1: edge.top, y2: floor });
    el("line", { class: "lab-today", x1: edge.left, x2: right, y1: y(1), y2: y(1) });

    // Two axes with ticks, as on paper.
    el("path", { class: "lab-frame", d: "M" + edge.left + " " + edge.top + "V" + floor + "H" + right });
    for (i = 0; i <= 3; i++) {
      el("line", { class: "lab-frame", x1: edge.left - 5, x2: edge.left, y1: y(i), y2: y(i) });
      el("text", { class: "lab-tick", x: edge.left - 10, y: y(i) + 4.5, "text-anchor": "end" }, String(i));
    }
    for (i = -1; i <= 2; i++) {
      el("line", { class: "lab-frame", x1: x(i), x2: x(i), y1: floor, y2: floor + 5 });
      el("text", { class: "lab-tick", x: x(i), y: floor + 20, "text-anchor": "middle" }, minus(String(i)));
      // The same moment in years, for a Hubble constant of 67.4.
      el("text", { class: "lab-sub", x: x(i), y: floor + 37, "text-anchor": "middle" },
        i === 0 ? "오늘" : (i < 0 ? "\u2212" : "+") + years(i));
    }
    el("text", { class: "lab-axis", x: edge.left - 10, y: edge.top + 2, "text-anchor": "end" }, "a");
    el("text", { class: "lab-axis", x: right + 10, y: floor + 5 }, "\u03c4");

    var clip = el("clipPath", { id: "lab-clip" });
    var area = document.createElementNS(NS, "rect");
    area.setAttribute("x", edge.left); area.setAttribute("y", edge.top);
    area.setAttribute("width", right - edge.left + 1); area.setAttribute("height", floor - edge.top + 1);
    clip.appendChild(area);

    // Each comparison curve is named where it leaves the plot.
    GUIDES.forEach(function (guide) {
      var points = guide.universe.points;
      el("path", { class: "lab-ref", d: path(points), "clip-path": "url(#lab-clip)" });
      var last = sizeAt(points, T_TO);
      if (last !== null && last <= A_TOP) {
        el("text", { class: "lab-label", x: right + 8, y: y(last) + 4 }, guide.name);
        return;
      }
      for (var n = 1; n < points.length; n++) {
        if (points[n][0] > 0 && points[n][1] > A_TOP) {
          el("text", { class: "lab-label", x: x(points[n][0]) + 10, y: edge.top + 9 }, guide.name);
          break;
        }
      }
    });

    el("path", { class: "lab-line", d: path(mine.points), "clip-path": "url(#lab-clip)" });

    if (pointer !== null) {
      el("line", { class: "lab-cross", x1: x(pointer), x2: x(pointer), y1: edge.top, y2: floor });
      var a = sizeAt(mine.points, pointer);
      if (a !== null && a <= A_TOP) el("circle", { class: "lab-dot", cx: x(pointer), cy: y(a), r: 4 });
    } else {
      el("circle", { class: "lab-dot is-now", cx: x(0), cy: y(1), r: 4 });
    }
  }

  function describe() {
    var u = mine, said = [];
    function say(name, tex, plain, gloss) {
      math(facts[name], tex, plain);
      glosses[name].textContent = gloss;
      said.push(plain + " (" + gloss + ")");
    }

    say("k", "\\Omega_k = " + signed(u.k, 3), "Ωk = " + minus(signed(u.k, 3)),
      u.k === 0 ? "flat space" : u.k < 0 ? "closed space" : "open space");

    if (u.bounced) say("age", "a_{\\min} = " + u.trough.toFixed(2), "a_min = " + u.trough.toFixed(2), "Big Bang 없이 수축에서 튕겨 나온 우주");
    else if (u.endless) say("age", "t_0 \\to \\infty", "t0 → ∞", "시작이 없다");
    else if (u.bang === null) say("age", "t_0 > 60\\,H_0^{-1}", "t0 > 60/H0", "나이가 8,700억 년보다 길다");
    else say("age", "t_0 = " + (-u.bang).toFixed(3) + "\\,H_0^{-1}", "t0 = " + (-u.bang).toFixed(3) + "/H0",
      "나이 " + (-u.bang * HUBBLE_TIME * 10).toFixed(1) + "억 년");

    var q = u.r + u.m / 2 - u.l;
    say("q", "q_0 = " + signed(q, 3), "q0 = " + minus(signed(q, 3)), q < 0 ? "가속 팽창" : q > 0 ? "감속 팽창" : "등속 팽창");

    if (u.stops) {
      var peak = u.peak >= 100 ? Number(u.peak.toPrecision(3)).toLocaleString("en-US") : u.peak.toFixed(2);
      say("fate", "a_{\\max} = " + peak.replace(/,/g, "{,}"), "a_max = " + peak,
        u.crunch === null ? "아주 먼 훗날 다시 수축한다" : years(u.crunch) + " 뒤 다시 한 점으로");
    } else {
      say("fate", "a \\to \\infty", "a → ∞", "영원히 팽창한다");
    }

    plot.setAttribute("aria-label", "시간에 따른 scale factor a의 그래프. matter " + u.m.toFixed(3) + ", radiation " + u.r.toFixed(3) +
      ", cosmological constant " + u.l.toFixed(3) + "인 우주. " + said.join(", ") + ". 좌우 화살표 키로 시점을 옮겨 값을 읽을 수 있다.");
  }

  function tell() {
    if (pointer === null) { tip.hidden = true; return; }
    while (tip.firstChild) tip.removeChild(tip.firstChild);
    var a = sizeAt(mine.points, pointer);
    var value = document.createElement("p");
    value.className = "lab-tip-value";
    value.textContent = a === null ? "이 시각에는 없다" : "a = " + a.toFixed(2);
    var moment = document.createElement("p");
    moment.className = "lab-tip-when";
    moment.textContent = "\u03c4 = " + minus(signed(pointer, 2)) +
      (Math.abs(pointer) < 0.004 ? " · 오늘" : " · " + years(pointer) + (pointer < 0 ? " 전" : " 뒤"));
    tip.appendChild(value);
    tip.appendChild(moment);
    tip.hidden = false;
    // The note takes a corner beside the hairline where it covers no part of
    // the curve. Curves mostly rise to the right, so up and to the left first.
    var at = x(pointer), wide = tip.offsetWidth, tall = tip.offsetHeight;
    var lefts = [at - 12 - wide, at + 12].filter(function (left) { return left >= edge.left && left + wide <= size.w; });
    var tops = [edge.top, y(0) - tall - 8];
    var place = null;
    if (!lefts.length) lefts = [Math.max(0, size.w - wide)];
    // First a corner clear of every curve, then one clear of the chosen curve.
    [true, false].forEach(function (all) {
      tops.forEach(function (top) {
        lefts.forEach(function (left) {
          if (place === null && !covers(left, top, wide, tall, all)) place = [left, top];
        });
      });
    });
    if (place === null) place = [lefts[0], tops[0]];
    tip.style.left = Math.round(place[0]) + "px";
    tip.style.top = Math.round(place[1]) + "px";
  }

  // Does a box, in the plot's own pixels, lie over the chosen curve, or with
  // `all` over any curve drawn?
  function covers(left, top, wide, tall, all) {
    var curves = [mine.points];
    if (all) GUIDES.forEach(function (guide) { curves.push(guide.universe.points); });
    for (var at = left - 4; at <= left + wide + 4; at += 6) {
      var tau = T_FROM + (at - edge.left) / (size.w - edge.left - edge.right) * (T_TO - T_FROM);
      for (var n = 0; n < curves.length; n++) {
        var a = sizeAt(curves[n], tau);
        if (a === null) continue;
        var height = y(a);
        if (height > top - 6 && height < top + tall + 6) return true;
      }
    }
    return false;
  }

  function show(values) {
    state = values;
    mine = history(values[0], values[1], values[2]);
    var goal = aim || values;
    NAMES.forEach(function (name, i) {
      inputs[i].value = values[i];
      inputs[i].style.setProperty("--at", values[i] / +inputs[i].max);
      outputs[i].textContent = (values[i] / 1000).toFixed(3);
    });
    Array.prototype.forEach.call(presets, function (button) {
      var same = button.getAttribute("data-set").split(",").every(function (value, i) { return +value === goal[i]; });
      button.setAttribute("aria-pressed", String(same));
    });
    describe();
    draw();
    tell();
  }

  // A preset is reached by gliding, so the reader sees which way the curve
  // bends on the way there.
  var frame = 0, guard = 0;
  function settle() { cancelAnimationFrame(frame); clearTimeout(guard); aim = null; }
  function glide(target) {
    settle();
    if (still) { show(target); return; }
    var from = state.slice(), began = performance.now();
    aim = target;
    function step(now) {
      var part = Math.min(1, (now - began) / 420), eased = 1 - Math.pow(1 - part, 3);
      if (part === 1) { settle(); show(target); return; }
      show(from.map(function (value, i) { return Math.round(value + (target[i] - value) * eased); }));
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
    // A tab in the background gets no frames: arrive anyway.
    guard = setTimeout(function () { settle(); show(target); }, 700);
  }

  function point(tau) {
    pointer = tau === null ? null : Math.max(T_FROM, Math.min(T_TO, tau));
    draw();
    tell();
  }
  function follow(event) {
    var box = plot.getBoundingClientRect();
    var along = (event.clientX - box.left - edge.left) / (size.w - edge.left - edge.right);
    point(T_FROM + along * (T_TO - T_FROM));
  }

  inputs.forEach(function (input) {
    input.addEventListener("input", function () {
      settle();
      show(inputs.map(function (each) { return +each.value; }));
    });
  });
  Array.prototype.forEach.call(presets, function (button) {
    button.addEventListener("click", function () { glide(button.getAttribute("data-set").split(",").map(Number)); });
  });

  plot.addEventListener("pointerdown", follow);
  plot.addEventListener("pointermove", follow);
  // A finger leaves the moment it lifts: its reading stays until a touch elsewhere.
  plot.addEventListener("pointerleave", function (event) {
    if (event.pointerType !== "touch" && document.activeElement !== plot) point(null);
  });
  document.addEventListener("pointerdown", function (event) {
    if (pointer !== null && !plot.contains(event.target) && document.activeElement !== plot) point(null);
  });
  plot.addEventListener("focus", function () { if (pointer === null) point(0); });
  plot.addEventListener("blur", function () { point(null); });
  plot.addEventListener("keydown", function (event) {
    var move = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!move) return;
    event.preventDefault();
    point((pointer === null ? 0 : pointer) + move * (event.shiftKey ? 0.25 : 0.05));
  });

  if (window.ResizeObserver) new ResizeObserver(function () { if (plot.clientWidth !== size.w) { draw(); tell(); } }).observe(plot);
  else window.addEventListener("resize", function () { draw(); tell(); });

  root.classList.add("is-ready");
  show(state);
})();
