// The Friedmann equation solved in the reader's browser: pick how much
// matter, radiation and cosmological constant a universe holds, and see how
// its size a(t) runs from its beginning to its end. Used by the Friedmann post.
(function () {
  "use strict";

  var HUBBLE_TIME = 977.8 / 67.4; // 1/H0 in Gyr, for H0 = 67.4 km/s/Mpc
  var OURS = [315, 0, 685];       // Planck 2018 in thousandths: matter, radiation, constant
  var T_FROM = -16, T_TO = 32;    // the plotted span, Gyr from today
  var A_TOP = 3.6;                // the plotted height, in units of today's size

  // One universe. Amounts come in thousandths so that the curvature,
  // 1 - m - r - l, is exact. Solved as
  //   a'' = -r / a^3 - m / (2 a^2) + l a
  // from a = 1, a' = 1 at today, with time in units of 1/H0. The second-order
  // form passes smoothly through the moment a universe stops and turns round,
  // where a' = 0 and the first-order form loses its sign.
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
      var a = 1, v = 1, t = 0, points = [], end = null, turned = false;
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
        var gyr = t * HUBBLE_TIME;
        if (!(a > 1e-3)) {
          // Size zero: a beginning, or an end. Only a universe of pure
          // constant shrinks towards zero for ever without reaching it.
          if (m === 0 && r === 0 && k === 0) break;
          // The last stretch follows a power of time set by whatever
          // dominates there: radiation 1/2, matter 2/3, curvature 1.
          var power = r / a > m && r / (a * a) > Math.abs(k) ? 1 / 2 : m / a > Math.abs(k) ? 2 / 3 : 1;
          end = (t + direction * power * Math.max(a, 0) / Math.abs(v)) * HUBBLE_TIME;
          points.push([end, 0]);
          break;
        }
        if (gyr > T_FROM - 2 && gyr < T_TO + 2) points.push([gyr, a]);
        if (direction > 0 && !stops && gyr > T_TO + 2) break;
        if (direction < 0 && turned && gyr < T_FROM - 2) break;
        if (direction < 0 && t < -60) break;
      }
      return { points: points, end: end, turned: turned };
    }

    var past = run(-1), future = run(1);
    return {
      m: m, r: r, l: l, k: k,
      points: past.points.reverse().concat([[0, 1]], future.points),
      bang: past.turned ? null : past.end,   // Gyr, negative
      bounced: past.turned,                  // shrank, stopped and grew again: no beginning
      endless: !past.turned && past.end === null && m === 0 && r === 0 && k === 0,
      stops: stops,
      crunch: future.end                     // Gyr from today, or null
    };
  }

  // The size at a moment, read off the solved points; null outside the life
  // of that universe.
  function sizeAt(points, gyr) {
    var low = 0, high = points.length - 1;
    if (gyr < points[0][0] || gyr > points[high][0]) return null;
    while (high - low > 1) {
      var mid = (low + high) >> 1;
      if (points[mid][0] <= gyr) low = mid; else high = mid;
    }
    var p = points[low], q = points[high];
    return q[0] === p[0] ? p[1] : p[1] + (q[1] - p[1]) * (gyr - p[0]) / (q[0] - p[0]);
  }

  if (typeof module === "object" && module.exports) module.exports = { history: history, sizeAt: sizeAt };
  if (typeof document === "undefined") return;

  var root = document.getElementById("friedmann-lab");
  if (!root) return;

  var NS = "http://www.w3.org/2000/svg";
  var NAMES = ["m", "r", "l"];
  var plot = root.querySelector(".lab-plot");
  var tip = root.querySelector(".lab-tip");
  var inputs = NAMES.map(function (name) { return root.querySelector('[data-in="' + name + '"]'); });
  var outputs = NAMES.map(function (name) { return root.querySelector('[data-out="' + name + '"]'); });
  var curvature = root.querySelector('[data-out="k"]');
  var facts = {};
  Array.prototype.forEach.call(root.querySelectorAll("[data-fact]"), function (el) { facts[el.getAttribute("data-fact")] = el; });
  var presets = root.querySelectorAll(".lab-presets button");
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var svg = document.createElementNS(NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  plot.insertBefore(svg, plot.firstChild);

  var ours = history(OURS[0], OURS[1], OURS[2]);
  var state = OURS.slice();  // what is drawn now
  var aim = null;            // where a glide is heading
  var mine = ours;
  var size = { w: 0, h: 0 };
  var edge = { left: 30, right: 14, top: 12, bottom: 30 };
  var pointer = null;        // Gyr under the pointer, or null

  function x(gyr) { return edge.left + (gyr - T_FROM) / (T_TO - T_FROM) * (size.w - edge.left - edge.right); }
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

  // A length of time in the Korean way of counting: 억 (1e8), then 조 (1e12).
  function span(gyr) {
    var eok = Math.abs(gyr) * 10;
    if (eok >= 10000) return Number((eok / 10000).toPrecision(3)).toLocaleString("ko-KR") + "조 년";
    return Math.round(eok).toLocaleString("ko-KR") + "억 년";
  }
  function when(gyr) {
    return Math.abs(gyr) < 0.05 ? "오늘" : span(gyr) + (gyr < 0 ? " 전" : " 뒤");
  }

  function draw() {
    size.w = plot.clientWidth;
    size.h = Math.round(Math.max(230, Math.min(330, size.w * 0.46)));
    svg.setAttribute("viewBox", "0 0 " + size.w + " " + size.h);
    svg.setAttribute("width", size.w);
    svg.setAttribute("height", size.h);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var floor = y(0), right = size.w - edge.right, i;
    for (i = 1; i <= 3; i++) {
      el("line", { class: "lab-grid", x1: edge.left, x2: right, y1: y(i), y2: y(i) });
      el("text", { class: "lab-tick", x: edge.left - 10, y: y(i) + 4, "text-anchor": "end" }, String(i));
    }
    el("text", { class: "lab-axis", x: edge.left - 10, y: edge.top + 6, "text-anchor": "end" }, "a");
    el("line", { class: "lab-base", x1: edge.left, x2: right, y1: floor, y2: floor });
    for (i = -10; i <= 30; i += 10) {
      el("line", { class: i ? "lab-grid" : "lab-now", x1: x(i), x2: x(i), y1: edge.top, y2: floor });
      el("text", { class: "lab-tick", x: x(i), y: floor + 19, "text-anchor": "middle" }, i ? (i < 0 ? "\u2212" : "+") + Math.abs(i) * 10 + "억" : "오늘");
    }

    var clip = el("clipPath", { id: "lab-clip" });
    var area = document.createElementNS(NS, "rect");
    area.setAttribute("x", edge.left); area.setAttribute("y", edge.top - 2);
    area.setAttribute("width", right - edge.left + 2); area.setAttribute("height", floor - edge.top + 3);
    clip.appendChild(area);

    el("path", { class: "lab-ref", d: path(ours.points), "clip-path": "url(#lab-clip)" });
    el("path", { class: "lab-line", d: path(mine.points), "clip-path": "url(#lab-clip)" });

    if (pointer !== null) {
      el("line", { class: "lab-cross", x1: x(pointer), x2: x(pointer), y1: edge.top, y2: floor });
      [[ours, "lab-dot is-ref"], [mine, "lab-dot"]].forEach(function (pair) {
        var a = sizeAt(pair[0].points, pointer);
        if (a !== null && a <= A_TOP) el("circle", { class: pair[1], cx: x(pointer), cy: y(a), r: 4 });
      });
    } else {
      el("circle", { class: "lab-dot is-now", cx: x(0), cy: y(1), r: 4 });
    }
  }

  function describe() {
    var u = mine, age;
    if (u.bounced) age = "시작이 없다 (줄어들다 튕겨 나온 우주)";
    else if (u.endless) age = "시작이 없다 (한없이 거슬러 올라간다)";
    else if (u.bang === null) age = "8,700억 년보다 길다";
    else age = (Math.round(-u.bang * 100) / 10).toFixed(1) + "억 년";
    facts.age.textContent = age;

    facts.space.textContent = u.k === 0 ? "평탄하다" : u.k < 0 ? "닫혀 있다 (공의 표면처럼)" : "열려 있다 (말안장처럼)";

    var q = u.r + u.m / 2 - u.l;
    facts.now.textContent = q < 0 ? "팽창이 빨라지는 중" : q > 0 ? "팽창이 느려지는 중" : "빨라지지도 느려지지도 않는다";

    var fate;
    if (u.stops) fate = u.crunch === null ? "아주 먼 훗날 다시 줄어든다" : "약 " + span(u.crunch) + " 뒤 다시 한 점으로 줄어든다";
    else if (u.l > 0) fate = "영원히 팽창한다, 갈수록 빠르게";
    else if (u.m > 0 || u.r > 0) fate = "영원히 팽창한다, 갈수록 느리게";
    else fate = "영원히 같은 속도로 팽창한다";
    facts.fate.textContent = fate;

    plot.setAttribute("aria-label", "시간에 따른 우주의 크기 a 그래프. 물질 " + u.m.toFixed(3) + ", 복사 " + u.r.toFixed(3) +
      ", 우주 상수 " + u.l.toFixed(3) + "인 우주: 나이 " + age + ", " + fate + ". 좌우 화살표 키로 시점을 옮겨 값을 읽을 수 있다.");
  }

  function tell() {
    if (pointer === null) { tip.hidden = true; return; }
    while (tip.firstChild) tip.removeChild(tip.firstChild);
    var head = document.createElement("p");
    head.className = "lab-tip-when";
    head.textContent = when(pointer);
    tip.appendChild(head);
    [[mine, "지금 고른 우주", ""], [ours, "우리 우주", " is-ref"]].forEach(function (row) {
      var a = sizeAt(row[0].points, pointer);
      var line = document.createElement("p");
      var key = document.createElement("i");
      key.className = "key-line" + row[2];
      var value = document.createElement("b");
      value.textContent = a === null ? "없음" : "a = " + a.toFixed(2);
      var name = document.createElement("span");
      name.textContent = row[1];
      line.appendChild(key); line.appendChild(value); line.appendChild(name);
      tip.appendChild(line);
    });
    tip.hidden = false;
    // The note takes a corner beside the hairline where it covers no curve.
    // Curves mostly rise to the right, so up and to the left is tried first.
    var at = x(pointer), wide = tip.offsetWidth, tall = tip.offsetHeight;
    var lefts = [at - 14 - wide, at + 14].filter(function (left) { return left >= 0 && left + wide <= size.w; });
    var tops = [2, y(0) - tall - 8];
    var place = null;
    if (!lefts.length) lefts = [Math.max(0, size.w - wide)];
    tops.forEach(function (top) {
      lefts.forEach(function (left) {
        if (place === null && !covers(left, top, wide, tall)) place = [left, top];
      });
    });
    if (place === null) place = [lefts[0], tops[0]];
    tip.style.left = Math.round(place[0]) + "px";
    tip.style.top = Math.round(place[1]) + "px";
  }

  // Does a box, in the plot's own pixels, lie over either curve?
  function covers(left, top, wide, tall) {
    return [mine, ours].some(function (universe) {
      for (var at = left - 4; at <= left + wide + 4; at += 6) {
        var a = sizeAt(universe.points, T_FROM + (at - edge.left) / (size.w - edge.left - edge.right) * (T_TO - T_FROM));
        if (a === null) continue;
        var height = y(a);
        if (height > top - 6 && height < top + tall + 6) return true;
      }
      return false;
    });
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
    curvature.textContent = (mine.k > 0 ? "+" : mine.k < 0 ? "\u2212" : "") + Math.abs(mine.k).toFixed(3);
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

  function point(gyr) {
    pointer = gyr === null ? null : Math.max(T_FROM, Math.min(T_TO, gyr));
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
    point((pointer === null ? 0 : pointer) + move * (event.shiftKey ? 5 : 1));
  });

  if (window.ResizeObserver) new ResizeObserver(function () { if (plot.clientWidth !== size.w) { draw(); tell(); } }).observe(plot);
  else window.addEventListener("resize", function () { draw(); tell(); });

  root.classList.add("is-ready");
  show(state);
})();
