// The figure of the Schwarzschild post: the effective potential
//   U(x) = (1 - 1/x) (1 + l^2 / x^2),   x = r / r_s,   l = L / (c r_s)
// for an angular momentum the reader sets, beside its Newtonian counterpart
//   1 - 1/x + l^2 / x^2,
// with the two circular orbits marked.
(function () {
  "use strict";

  function gr(x, l) { return (1 - 1 / x) * (1 + l * l / (x * x)); }
  function newton(x, l) { return 1 - 1 / x + l * l / (x * x); }
  // The circular orbits: inner (unstable) and outer (stable), or null when the
  // angular momentum is too small for any.
  function orbits(l) {
    var under = l * l - 3;
    if (under < 0) return null;
    return { inner: l * l - l * Math.sqrt(under), outer: l * l + l * Math.sqrt(under) };
  }

  if (typeof module === "object" && module.exports) module.exports = { gr: gr, newton: newton, orbits: orbits };
  if (typeof document === "undefined") return;

  var root = document.getElementById("schwarzschild-potential");
  if (!root) return;

  var NS = "http://www.w3.org/2000/svg";
  var X0 = 0, X1 = 20, Y0 = 0.8, Y1 = 1.3;
  var LAST = Math.sqrt(3);  // below this there is no circular orbit
  var plot = root.querySelector(".lab-plot"), tip = root.querySelector(".lab-tip");
  var input = root.querySelector('[data-in="l"]'), output = root.querySelector('[data-out="l"]');
  var facts = {}, glosses = {};
  Array.prototype.forEach.call(root.querySelectorAll("[data-fact]"), function (el) { facts[el.getAttribute("data-fact")] = el; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-gloss]"), function (el) { glosses[el.getAttribute("data-gloss")] = el; });
  var size = { w: 0, h: 0 }, edge = { left: 40, right: 70, top: 16, bottom: 30 }, pointer = null;
  var svg = document.createElementNS(NS, "svg");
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

  function x(v) { return edge.left + (v - X0) / (X1 - X0) * (size.w - edge.left - edge.right); }
  function y(v) { return edge.top + (1 - (v - Y0) / (Y1 - Y0)) * (size.h - edge.top - edge.bottom); }
  function el(name, attrs, text) {
    var node = document.createElementNS(NS, name);
    for (var key in attrs) node.setAttribute(key, attrs[key]);
    if (text != null) node.textContent = text;
    svg.appendChild(node);
    return node;
  }
  function path(f, from) {
    var d = "", pen = false;
    for (var n = 0; n <= 600; n++) {
      // Finer steps close in, where the curves turn sharply.
      var v = from + (X1 - from) * Math.pow(n / 600, 2), u = f(v);
      if (u > Y1 + 2 || u < Y0 - 2) { pen = false; continue; }
      d += (pen ? "L" : "M") + x(v).toFixed(1) + " " + y(u).toFixed(1);
      pen = true;
    }
    return d;
  }

  function value() { return +input.value / 100; }

  function draw() {
    var l = value(), found = orbits(l), i;
    size.w = plot.clientWidth;
    size.h = Math.round(Math.max(250, Math.min(340, size.w * 0.47)));
    edge.right = size.w < 480 ? 48 : 70;
    svg.setAttribute("viewBox", "0 0 " + size.w + " " + size.h);
    svg.setAttribute("width", size.w);
    svg.setAttribute("height", size.h);
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var floor = y(Y0), right = size.w - edge.right;

    // The horizon, and the energy of a particle at rest far away.
    el("line", { class: "lab-today", x1: x(1), x2: x(1), y1: edge.top, y2: floor });
    el("line", { class: "lab-today", x1: edge.left, x2: right, y1: y(1), y2: y(1) });
    // Written along the line, on its empty side: the curves crowd the other one.
    var at = x(1) - 6, mid = y(1.15);
    // On a narrow screen the gap is too small for it: the caption names the line.
    if (x(1) - x(0) >= 26) el("text", { class: "lab-label", x: at, y: mid, "text-anchor": "middle", transform: "rotate(-90 " + at + " " + mid + ")" }, "horizon");

    el("path", { class: "lab-frame", d: "M" + edge.left + " " + edge.top + "V" + floor + "H" + right });
    for (i = 0; i <= 5; i++) {
      var tick = Y0 + i * 0.1;
      el("line", { class: "lab-frame", x1: edge.left - 5, x2: edge.left, y1: y(tick), y2: y(tick) });
      el("text", { class: "lab-tick", x: edge.left - 10, y: y(tick) + 4.5, "text-anchor": "end" }, tick.toFixed(1));
    }
    for (i = 0; i <= 20; i += 5) {
      el("line", { class: "lab-frame", x1: x(i), x2: x(i), y1: floor, y2: floor + 5 });
      el("text", { class: "lab-tick", x: x(i), y: floor + 20, "text-anchor": "middle" }, String(i));
    }
    // The point where the two circular orbits meet and vanish.
    el("line", { class: "lab-frame", x1: x(3), x2: x(3), y1: floor, y2: floor + 5 });
    el("text", { class: "lab-tick", x: x(3), y: floor + 20, "text-anchor": "middle" }, "3");
    el("text", { class: "lab-axis", x: edge.left + 9, y: edge.top + 6 }, "U");
    var axis = el("text", { class: "lab-axis", x: right + 10, y: floor + 5 }, "r/r");
    var sub = document.createElementNS(NS, "tspan");
    sub.setAttribute("dy", "4"); sub.setAttribute("font-size", "12"); sub.textContent = "s";
    axis.appendChild(sub);

    var clip = el("clipPath", { id: "schwarzschild-clip" });
    var area = document.createElementNS(NS, "rect");
    area.setAttribute("x", edge.left); area.setAttribute("y", edge.top);
    area.setAttribute("width", right - edge.left + 1); area.setAttribute("height", floor - edge.top + 1);
    clip.appendChild(area);

    el("path", { class: "lab-ref is-dashed", d: path(function (v) { return newton(v, l); }, 0.5), "clip-path": "url(#schwarzschild-clip)" });
    el("path", { class: "lab-line", d: path(function (v) { return gr(v, l); }, 1), "clip-path": "url(#schwarzschild-clip)" });
    // The two curves run together on the right, so the Newtonian one is named
    // up where it stands alone: at U = 1.15, which it crosses once.
    var alone = (-1 + Math.sqrt(1 + 0.6 * l * l)) / 0.3;
    el("text", { class: "lab-label", x: x(alone) + 9, y: y(1.15) + 4 }, "Newton");
    el("text", { class: "lab-label", x: right + 8, y: y(gr(X1, l)) + 4 }, "GR");

    if (found) {
      if (gr(found.inner, l) <= Y1) el("circle", { class: "lab-dot is-open", cx: x(found.inner), cy: y(gr(found.inner, l)), r: 4 });
      if (found.outer <= X1) el("circle", { class: "lab-dot is-now", cx: x(found.outer), cy: y(gr(found.outer, l)), r: 4 });
    }
    if (pointer !== null) {
      el("line", { class: "lab-cross", x1: x(pointer), x2: x(pointer), y1: edge.top, y2: floor });
      var u = gr(pointer, l);
      if (u >= Y0 && u <= Y1) el("circle", { class: "lab-dot", cx: x(pointer), cy: y(u), r: 4 });
    }
  }

  function describe() {
    var l = value(), found = orbits(l), said = [];
    function say(name, tex, plain, gloss) {
      math(facts[name], tex, plain);
      glosses[name].textContent = gloss;
      said.push(plain + " (" + gloss + ")");
    }
    output.textContent = l.toFixed(2);
    input.style.setProperty("--at", (+input.value - +input.min) / (+input.max - +input.min));
    if (found) {
      var energy = Math.sqrt(gr(found.outer, l)), top = gr(found.inner, l);
      say("stable", "r_+ = " + found.outer.toFixed(2) + "\\,r_s", "r+ = " + found.outer.toFixed(2) + " rs", "stable circular orbit");
      say("unstable", "r_- = " + found.inner.toFixed(2) + "\\,r_s", "r− = " + found.inner.toFixed(2) + " rs", "unstable circular orbit");
      say("energy", "\\varepsilon(r_+) = " + energy.toFixed(4), "ε(r+) = " + energy.toFixed(4), "rest energy의 " + ((1 - energy) * 100).toFixed(1) + "%를 내놓았다");
      say("barrier", "U(r_-) = " + top.toFixed(3), "U(r−) = " + top.toFixed(3),
        top > 1 ? "ε > " + Math.sqrt(top).toFixed(3) + "인 입자만 넘는다" : "멀리서 정지해 있던 입자도 넘는다");
    } else {
      say("stable", "\\ell < \\sqrt{3}", "ℓ < √3", "circular orbit이 없다");
      say("unstable", "\\frac{dU}{dr} > 0", "dU/dr > 0", "potential에 골도 마루도 없다");
      say("energy", "r_{\\mathrm{ISCO}} = 3\\,r_s", "r_ISCO = 3 rs", "마지막 circular orbit이 있던 곳");
      say("barrier", "r \\to r_s", "r → rs", "어떤 입자든 horizon까지 떨어진다");
    }
    plot.setAttribute("aria-label", "Schwarzschild metric의 effective potential 그래프. angular momentum ℓ = " + l.toFixed(2) + ". " + said.join(", ") +
      ". 좌우 화살표 키로 반지름을 옮겨 값을 읽을 수 있다.");
  }

  function tell() {
    if (pointer === null) { tip.hidden = true; return; }
    var l = value();
    while (tip.firstChild) tip.removeChild(tip.firstChild);
    var head = document.createElement("p");
    head.className = "lab-tip-value";
    head.textContent = "r = " + pointer.toFixed(2) + " r";
    var small = document.createElement("sub");
    small.textContent = "s";
    head.appendChild(small);
    tip.appendChild(head);
    [["GR", pointer > 1 ? gr(pointer, l) : null], ["Newton", newton(pointer, l)]].forEach(function (row) {
      var line = document.createElement("p");
      line.className = "lab-tip-when";
      line.textContent = row[0] + " " + (row[1] === null ? "horizon 안" : "U = " + row[1].toFixed(3));
      tip.appendChild(line);
    });
    tip.hidden = false;
    // The curves hug the left and the bottom: the upper right is free.
    var at = x(pointer), wide = tip.offsetWidth;
    var left = at + 12 + wide <= size.w - edge.right ? at + 12 : at - 12 - wide;
    tip.style.left = Math.round(Math.max(edge.left + 4, left)) + "px";
    tip.style.top = (edge.top + 2) + "px";
  }

  function point(v) { pointer = v === null ? null : Math.max(0.5, Math.min(X1, v)); draw(); tell(); }
  function follow(event) {
    var box = plot.getBoundingClientRect();
    point(X0 + (event.clientX - box.left - edge.left) / (size.w - edge.left - edge.right) * (X1 - X0));
  }

  input.addEventListener("input", function () { describe(); draw(); tell(); });
  plot.addEventListener("pointerdown", follow);
  plot.addEventListener("pointermove", follow);
  plot.addEventListener("pointerleave", function (event) {
    if (event.pointerType !== "touch" && document.activeElement !== plot) point(null);
  });
  document.addEventListener("pointerdown", function (event) {
    if (pointer !== null && !plot.contains(event.target) && document.activeElement !== plot) point(null);
  });
  plot.addEventListener("focus", function () { if (pointer === null) point(6); });
  plot.addEventListener("blur", function () { point(null); });
  plot.addEventListener("keydown", function (event) {
    var move = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!move) return;
    event.preventDefault();
    point((pointer === null ? 6 : pointer) + move * (event.shiftKey ? 1 : 0.1));
  });
  if (window.ResizeObserver) new ResizeObserver(function () { if (plot.clientWidth !== size.w) { draw(); tell(); } }).observe(plot);
  else window.addEventListener("resize", function () { draw(); tell(); });

  // Where the slider's own tick sits: the last angular momentum with an orbit.
  input.style.setProperty("--ours", (LAST * 100 - +input.min) / (+input.max - +input.min));
  root.classList.add("is-ready");
  describe();
  draw();
})();
