// Figure 1 of the first initial-conditions post: today's linear power spectrum
//   P0(k) = A k^ns T(k)^2,
// with T(k) the Eisenstein & Hu (1998) fit without wiggles and A set by
// sigma_8, and on it the stretch of k that a box of side L with N cells a side
// holds: from the fundamental mode 2 pi / L to the Nyquist frequency pi N / L.
(function () {
  "use strict";

  var H = 0.674, OM = 0.315, OB = 0.0493, NS = 0.965, SIGMA8 = 0.811;
  var RHO_CRIT = 2.77536627e11;  // h^2 Msun / Mpc^3

  // k in h/Mpc.
  function transfer(k) {
    var om = OM * H * H, ob = OB * H * H, fb = OB / OM, theta = 2.7255 / 2.7;
    var s = 44.5 * Math.log(9.83 / om) / Math.sqrt(1 + 10 * Math.pow(ob, 0.75));
    var alpha = 1 - 0.328 * Math.log(431 * om) * fb + 0.38 * Math.log(22.3 * om) * fb * fb;
    var gamma = OM * H * (alpha + (1 - alpha) / (1 + Math.pow(0.43 * k * H * s, 4)));
    var q = k * theta * theta / gamma;
    var l0 = Math.log(2 * Math.E + 1.8 * q), c0 = 14.2 + 731 / (1 + 62.5 * q);
    return l0 / (l0 + c0 * q * q);
  }
  function shape(k) { var t = transfer(k); return Math.pow(k, NS) * t * t; }
  function tophat(x) { return 3 * (Math.sin(x) - x * Math.cos(x)) / (x * x * x); }
  // Simpson's rule in ln k.
  function overLog(f, from, to, steps) {
    var h = (to - from) / steps, sum = f(Math.exp(from)) + f(Math.exp(to));
    for (var i = 1; i < steps; i++) sum += (i % 2 ? 4 : 2) * f(Math.exp(from + i * h));
    return sum * h / 3;
  }
  function variance(P, R) {
    return overLog(function (k) { var w = tophat(k * R); return k * k * k * P(k) * w * w; }, Math.log(1e-5), Math.log(1e2), 4000) / (2 * Math.PI * Math.PI);
  }
  var AMP = SIGMA8 * SIGMA8 / variance(shape, 8);
  function power(k) { return AMP * shape(k); }
  // The rms of the linear density contrast carried by modes longer than the box.
  function beyond(kf) {
    return Math.sqrt(overLog(function (k) { return k * k * k * power(k); }, Math.log(1e-6), Math.log(kf), 2000) / (2 * Math.PI * Math.PI));
  }
  function particleMass(L, N) { return OM * RHO_CRIT * Math.pow(L / N, 3); }

  if (typeof module === "object" && module.exports) module.exports = { transfer: transfer, power: power, beyond: beyond, particleMass: particleMass, variance: variance };
  if (typeof document === "undefined") return;

  var root = document.getElementById("ic-spectrum");
  if (!root) return;

  var SVG = "http://www.w3.org/2000/svg";
  var X0 = -3.5, X1 = 1.5, Y0 = -1, Y1 = 5;  // powers of ten on both axes
  var OURS = { L: 256, N: 7 };  // the box built in the post: 256 Mpc/h, 2^7 cells
  var plot = root.querySelector(".lab-plot"), tip = root.querySelector(".lab-tip");
  var inL = root.querySelector('[data-in="L"]'), inN = root.querySelector('[data-in="N"]');
  var outL = root.querySelector('[data-out="L"]'), outN = root.querySelector('[data-out="N"]');
  var facts = {}, glosses = {};
  Array.prototype.forEach.call(root.querySelectorAll("[data-fact]"), function (el) { facts[el.getAttribute("data-fact")] = el; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-gloss]"), function (el) { glosses[el.getAttribute("data-gloss")] = el; });
  var size = { w: 0, h: 0 }, edge = { left: 46, right: 34, top: 30, bottom: 34 }, pointer = null;
  var svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("aria-hidden", "true");
  plot.insertBefore(svg, plot.firstChild);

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

  // The slider for L steps through box sides people actually use, in Mpc/h.
  var SIDES = [10, 15, 20, 25, 35, 50, 75, 100, 150, 205, 256, 300, 400, 500, 750, 1000, 1500, 2000, 3000];
  function boxSide() { return SIDES[+inL.value]; }
  function cells() { return Math.pow(2, +inN.value); }

  function x(v) { return edge.left + (v - X0) / (X1 - X0) * (size.w - edge.left - edge.right); }
  function y(v) { return edge.top + (1 - (v - Y0) / (Y1 - Y0)) * (size.h - edge.top - edge.bottom); }
  function el(name, attrs, text) {
    var node = document.createElementNS(SVG, name);
    for (var key in attrs) node.setAttribute(key, attrs[key]);
    if (text != null) node.textContent = text;
    svg.appendChild(node);
    return node;
  }
  function powerOfTen(n, attrs) {
    var text = el("text", attrs, "10");
    var up = document.createElementNS(SVG, "tspan");
    up.setAttribute("dy", "-5");
    up.setAttribute("font-size", "11");
    up.textContent = String(n).replace("-", "\u2212");
    text.appendChild(up);
  }
  function curve(from, to) {
    var d = "", steps = Math.max(2, Math.round((to - from) * 60));
    for (var i = 0; i <= steps; i++) {
      var lk = from + (to - from) * i / steps, lp = Math.log10(power(Math.pow(10, lk)));
      if (lp < Y0) break;
      d += (d ? "L" : "M") + x(lk).toFixed(1) + " " + y(lp).toFixed(1);
    }
    return d;
  }
  function tidy(v, digits) { return Number(v.toPrecision(digits)).toString(); }
  function sci(v) {
    var n = Math.floor(Math.log10(v)), lead = (v / Math.pow(10, n)).toFixed(1);
    if (lead === "10.0") { lead = "1.0"; n += 1; }
    return { lead: lead, n: n };
  }

  function draw() {
    size.w = plot.clientWidth;
    size.h = Math.round(Math.max(240, Math.min(330, size.w * 0.46)));
    svg.setAttribute("viewBox", "0 0 " + size.w + " " + size.h);
    svg.setAttribute("width", size.w);
    svg.setAttribute("height", size.h);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var floor = y(Y0), right = size.w - edge.right, i;
    var L = boxSide(), N = cells();
    var lf = Math.log10(2 * Math.PI / L), ln = Math.log10(Math.PI * N / L);

    // The two limits of the box, named above the frame.
    [[lf, "k", "f"], [ln, "k", "Ny"]].forEach(function (limit, n) {
      if (limit[0] < X0 || limit[0] > X1) return;
      el("line", { class: "lab-today", x1: x(limit[0]), x2: x(limit[0]), y1: edge.top, y2: floor });
      var name = el("text", { class: "lab-label", x: x(limit[0]) + (n ? 5 : -5), y: edge.top + 10, "text-anchor": n ? "start" : "end", "font-style": "italic" }, limit[1]);
      var sub = document.createElementNS(SVG, "tspan");
      sub.setAttribute("dy", "3");
      sub.setAttribute("font-size", "9.5");
      sub.setAttribute("font-style", "normal");
      sub.textContent = limit[2];
      name.appendChild(sub);
    });

    el("path", { class: "lab-frame", d: "M" + edge.left + " " + edge.top + "V" + floor + "H" + right });
    for (i = 0; i <= Y1; i++) {
      el("line", { class: "lab-frame", x1: edge.left - 5, x2: edge.left, y1: y(i), y2: y(i) });
      if (i === 0) el("text", { class: "lab-tick", x: edge.left - 10, y: y(i) + 4.5, "text-anchor": "end" }, "1");
      else powerOfTen(i, { class: "lab-tick", x: edge.left - 10, y: y(i) + 6, "text-anchor": "end" });
    }
    for (i = -3; i <= 1; i++) {
      el("line", { class: "lab-frame", x1: x(i), x2: x(i), y1: floor, y2: floor + 5 });
      if (i === 0) el("text", { class: "lab-tick", x: x(i), y: floor + 21, "text-anchor": "middle" }, "1");
      else powerOfTen(i, { class: "lab-tick", x: x(i), y: floor + 23, "text-anchor": "middle" });
    }
    el("text", { class: "lab-axis", x: right + 12, y: floor + 5 }, "k");
    el("text", { class: "lab-axis", x: edge.left - 10, y: edge.top - 15, "text-anchor": "end" }, "P");

    el("path", { class: "lab-ref", d: curve(X0, X1) });
    var from = Math.max(X0, lf), to = Math.min(X1, ln);
    if (to > from) el("path", { class: "lab-line", d: curve(from, to) });

    if (pointer !== null) {
      var lp = Math.log10(power(Math.pow(10, pointer)));
      el("line", { class: "lab-cross", x1: x(pointer), x2: x(pointer), y1: edge.top, y2: floor });
      if (lp >= Y0) el("circle", { class: "lab-dot" + (pointer >= lf && pointer <= ln ? "" : " is-now"), cx: x(pointer), cy: y(lp), r: 4 });
    }
  }

  function describe() {
    var L = boxSide(), N = cells(), kf = 2 * Math.PI / L, kny = Math.PI * N / L, said = [];
    function say(name, tex, plain, gloss) {
      math(facts[name], tex, plain);
      glosses[name].textContent = gloss;
      said.push(plain + " (" + gloss + ")");
    }
    outL.textContent = String(L);
    outN.textContent = String(N);
    [inL, inN].forEach(function (input) {
      input.style.setProperty("--at", (+input.value - +input.min) / (+input.max - +input.min));
    });
    var m = sci(particleMass(L, N)), lost = beyond(kf);
    say("kf", "k_f = " + tidy(kf, 3) + "\\ h\\,\\mathrm{Mpc}^{-1}", "k_f = " + tidy(kf, 3) + " h/Mpc", "fundamental mode");
    say("kny", "k_{\\rm Ny} = " + tidy(kny, 3) + "\\ h\\,\\mathrm{Mpc}^{-1}", "k_Ny = " + tidy(kny, 3) + " h/Mpc", "Nyquist frequency");
    say("mass", "m = " + m.lead + " \\times 10^{" + m.n + "}\\ h^{-1} M_\\odot", "m = " + m.lead + "e" + m.n + " Msun/h", "입자 하나의 질량");
    say("lost", "\\sigma(k < k_f) = " + lost.toFixed(3), "σ(k < k_f) = " + lost.toFixed(3), "box 밖 큰 scale의 rms, 오늘");
    plot.setAttribute("aria-label", "오늘의 linear power spectrum과 box가 담는 구간. L = " + L + " Mpc/h, N = " + N + ". " + said.join(", ") +
      ". 좌우 화살표 키로 k를 옮겨 값을 읽을 수 있다.");
  }

  function tell() {
    if (pointer === null) { tip.hidden = true; return; }
    while (tip.firstChild) tip.removeChild(tip.firstChild);
    var k = Math.pow(10, pointer), p = power(k), L = boxSide(), N = cells();
    var inside = k >= 2 * Math.PI / L && k <= Math.PI * N / L;
    var rows = [
      ["lab-tip-value", "k = " + tidy(k, 3) + " h/Mpc"],
      ["lab-tip-when", "P = " + (p >= 100 ? Math.round(p).toLocaleString("en-US") : tidy(p, 3)) + " (Mpc/h)³"],
      ["lab-tip-when", "파장 " + tidy(2 * Math.PI / k, 3) + " Mpc/h · " + (inside ? "box 안" : "box 밖")]
    ];
    rows.forEach(function (row) {
      var line = document.createElement("p");
      line.className = row[0];
      line.textContent = row[1];
      tip.appendChild(line);
    });
    tip.hidden = false;
    // The curve is high on the left and low on the right: the note goes under
    // it on the left half and above it on the right half.
    var at = x(pointer), wide = tip.offsetWidth, tall = tip.offsetHeight;
    var left = at + 12 + wide <= size.w ? at + 12 : at - 12 - wide;
    var high = Math.log10(p) > (Y0 + Y1) / 2 + 0.6;
    tip.style.left = Math.round(Math.max(edge.left + 4, left)) + "px";
    tip.style.top = Math.round(high ? y(Y0) - tall - 8 : edge.top + 18) + "px";
  }

  function point(v) { pointer = v === null ? null : Math.max(X0, Math.min(X1, v)); draw(); tell(); }
  function follow(event) {
    var box = plot.getBoundingClientRect();
    point(X0 + (event.clientX - box.left - edge.left) / (size.w - edge.left - edge.right) * (X1 - X0));
  }

  [inL, inN].forEach(function (input) {
    input.addEventListener("input", function () { describe(); draw(); tell(); });
  });
  plot.addEventListener("pointerdown", follow);
  plot.addEventListener("pointermove", follow);
  plot.addEventListener("pointerleave", function (event) {
    if (event.pointerType !== "touch" && document.activeElement !== plot) point(null);
  });
  document.addEventListener("pointerdown", function (event) {
    if (pointer !== null && !plot.contains(event.target) && document.activeElement !== plot) point(null);
  });
  plot.addEventListener("focus", function () { if (pointer === null) point(-1); });
  plot.addEventListener("blur", function () { point(null); });
  plot.addEventListener("keydown", function (event) {
    var move = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!move) return;
    event.preventDefault();
    point((pointer === null ? -1 : pointer) + move * (event.shiftKey ? 0.5 : 0.05));
  });
  if (window.ResizeObserver) new ResizeObserver(function () { if (plot.clientWidth !== size.w) { draw(); tell(); } }).observe(plot);
  else window.addEventListener("resize", function () { draw(); tell(); });

  inL.max = SIDES.length - 1;
  inL.value = SIDES.indexOf(OURS.L);
  inN.value = OURS.N;
  inL.style.setProperty("--ours", (+inL.value - +inL.min) / (+inL.max - +inL.min));
  inN.style.setProperty("--ours", (OURS.N - +inN.min) / (+inN.max - +inN.min));
  describe();
  draw();
  root.classList.add("is-ready");
})();
