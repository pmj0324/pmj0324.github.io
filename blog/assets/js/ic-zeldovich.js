// Figure 1 of the second initial-conditions post: the Zel'dovich approximation
// in two dimensions. A Gaussian random field is drawn on an N x N grid from
// white noise, its displacement field psi = -grad(phi), laplacian(phi) = delta,
// is found by FFT, and one particle per cell is moved to q + D psi. The reader
// sets D; particles with D lambda_1 > 1 have shell-crossed.
(function () {
  "use strict";

  var N = 128;

  // In-place radix-2 FFT of one row held in re[], im[].
  function fft(re, im, inverse) {
    var n = re.length, i, j, k, len;
    for (i = 1, j = 0; i < n; i++) {
      var bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) { var t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
    }
    for (len = 2; len <= n; len <<= 1) {
      var ang = 2 * Math.PI / len * (inverse ? 1 : -1), wr = Math.cos(ang), wi = Math.sin(ang);
      for (i = 0; i < n; i += len) {
        var cr = 1, ci = 0;
        for (k = 0; k < len / 2; k++) {
          var a = i + k, b = a + len / 2;
          var xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr;
          re[b] = re[a] - xr; im[b] = im[a] - xi;
          re[a] += xr; im[a] += xi;
          var nr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = nr;
        }
      }
    }
    if (inverse) for (i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
  // Two-dimensional FFT of n x n arrays stored row by row.
  function fft2(re, im, n, inverse) {
    var rowR = new Float64Array(n), rowI = new Float64Array(n), x, y;
    for (y = 0; y < n; y++) {
      for (x = 0; x < n; x++) { rowR[x] = re[y * n + x]; rowI[x] = im[y * n + x]; }
      fft(rowR, rowI, inverse);
      for (x = 0; x < n; x++) { re[y * n + x] = rowR[x]; im[y * n + x] = rowI[x]; }
    }
    for (x = 0; x < n; x++) {
      for (y = 0; y < n; y++) { rowR[y] = re[y * n + x]; rowI[y] = im[y * n + x]; }
      fft(rowR, rowI, inverse);
      for (y = 0; y < n; y++) { re[y * n + x] = rowR[y]; im[y * n + x] = rowI[y]; }
    }
  }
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
  // The field of one seed: displacement, the second derivatives of phi, and the
  // rms of delta, all for D = 1 in units where the first shell crossing is D = 1.
  function field(seed, n) {
    n = n || N;
    var uniform = random(seed * 7919 + 13), size = n * n, i, x, y;
    var wr = new Float64Array(size), wi = new Float64Array(size);
    for (i = 0; i < size; i++) {
      var u = Math.max(uniform(), 1e-12), v = uniform();
      wr[i] = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    }
    fft2(wr, wi, n, false);
    // delta_k = white noise times sqrt(P), with P(k) = k^-1.5 exp(-(k/kc)^2)
    var kc = n / 10;
    var parts = { px: 1, py: 1, xx: 1, yy: 1, xy: 1, d: 1 }, key;
    for (key in parts) parts[key] = [new Float64Array(size), new Float64Array(size)];
    for (y = 0; y < n; y++) {
      var ky = y < n / 2 ? y : y - n;
      for (x = 0; x < n; x++) {
        var kx = x < n / 2 ? x : x - n, k2 = kx * kx + ky * ky;
        i = y * n + x;
        if (k2 === 0 || Math.abs(kx) === n / 2 || Math.abs(ky) === n / 2) continue;
        var amp = Math.pow(k2, -0.375) * Math.exp(-k2 / (2 * kc * kc));
        var dr = wr[i] * amp, di = wi[i] * amp;
        // phi = -delta / k^2; psi = -grad(phi) = i k delta / k^2; phi_ab = k_a k_b delta / k^2
        parts.d[0][i] = dr; parts.d[1][i] = di;
        parts.px[0][i] = -kx * di / k2; parts.px[1][i] = kx * dr / k2;
        parts.py[0][i] = -ky * di / k2; parts.py[1][i] = ky * dr / k2;
        parts.xx[0][i] = kx * kx * dr / k2; parts.xx[1][i] = kx * kx * di / k2;
        parts.yy[0][i] = ky * ky * dr / k2; parts.yy[1][i] = ky * ky * di / k2;
        parts.xy[0][i] = kx * ky * dr / k2; parts.xy[1][i] = kx * ky * di / k2;
      }
    }
    for (key in parts) fft2(parts[key][0], parts[key][1], n, true);
    // The largest eigenvalue of phi_ab anywhere sets the first shell crossing.
    var top = 0, sum = 0;
    var l1 = new Float64Array(size), l2 = new Float64Array(size);
    for (i = 0; i < size; i++) {
      var a = parts.xx[0][i], b = parts.yy[0][i], c = parts.xy[0][i];
      var mean = (a + b) / 2, half = Math.sqrt((a - b) * (a - b) / 4 + c * c);
      l1[i] = mean + half; l2[i] = mean - half;
      if (l1[i] > top) top = l1[i];
      sum += parts.d[0][i] * parts.d[0][i];
    }
    var scale = 1 / top;  // D = 1 is the first shell crossing
    var psiX = parts.px[0], psiY = parts.py[0], shift = 0;
    for (i = 0; i < size; i++) {
      // The wavenumbers above are in units of 2 pi / box, so lengths are box / (2 pi).
      psiX[i] *= scale / (2 * Math.PI); psiY[i] *= scale / (2 * Math.PI);
      l1[i] *= scale; l2[i] *= scale;
      shift += psiX[i] * psiX[i] + psiY[i] * psiY[i];
    }
    return { n: n, psiX: psiX, psiY: psiY, l1: l1, l2: l2, sigma: Math.sqrt(sum / size) * scale, shift: Math.sqrt(shift / size) * n };
  }

  if (typeof module === "object" && module.exports) module.exports = { fft: fft, fft2: fft2, field: field };
  if (typeof document === "undefined") return;

  var root = document.getElementById("ic-zeldovich");
  if (!root) return;

  var plot = root.querySelector(".lab-plot");
  var input = root.querySelector('[data-in="D"]'), output = root.querySelector('[data-out="D"]');
  var buttons = Array.prototype.slice.call(root.querySelectorAll("[data-seed]"));
  var facts = {}, glosses = {};
  Array.prototype.forEach.call(root.querySelectorAll("[data-fact]"), function (el) { facts[el.getAttribute("data-fact")] = el; });
  Array.prototype.forEach.call(root.querySelectorAll("[data-gloss]"), function (el) { glosses[el.getAttribute("data-gloss")] = el; });
  var canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.display = "block";
  plot.appendChild(canvas);
  var made = {}, now = null, side = 0;
  var D_MAX = 2.5;  // the slider runs from 0 to this many shell-crossing times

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

  function growth() { return +input.value / +input.max * D_MAX; }
  function colour(name) { return getComputedStyle(root).getPropertyValue(name).trim(); }

  function draw() {
    var wide = plot.clientWidth;
    side = Math.round(Math.min(wide, 480));
    var ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(side * ratio);
    canvas.height = Math.round(side * ratio);
    canvas.style.width = side + "px";
    canvas.style.height = side + "px";
    canvas.style.margin = "0 auto";
    var ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, side, side);
    ctx.strokeStyle = colour("--line") || "#ddd";
    ctx.lineWidth = 1;
    ctx.strokeRect(0.5, 0.5, side - 1, side - 1);
    var D = growth(), n = now.n, cell = side / n, dot = Math.max(1, Math.min(1.7, cell * 0.36));
    var ink = colour("--ink") || "#111", blue = colour("--plot") || "#1f4dff";
    var later = [];
    ctx.fillStyle = ink;
    ctx.globalAlpha = 0.82;
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        var i = y * n + x;
        var px = ((x + 0.5) / n + D * now.psiX[i]) % 1, py = ((y + 0.5) / n + D * now.psiY[i]) % 1;
        if (px < 0) px += 1;
        if (py < 0) py += 1;
        if (D * now.l1[i] > 1) { later.push(px, py); continue; }  // l1 is the larger eigenvalue
        ctx.fillRect(px * side - dot / 2, py * side - dot / 2, dot, dot);
      }
    }
    ctx.fillStyle = blue;
    ctx.globalAlpha = 0.9;
    for (var j = 0; j < later.length; j += 2) ctx.fillRect(later[j] * side - dot / 2, later[j + 1] * side - dot / 2, dot, dot);
    ctx.globalAlpha = 1;
    return later.length / 2;
  }

  function describe(crossed) {
    var D = growth(), n = now.n, said = [];
    function say(name, tex, plain, gloss) {
      math(facts[name], tex, plain);
      glosses[name].textContent = gloss;
      said.push(plain + " (" + gloss + ")");
    }
    // The densest unbroken particle: 1 + delta = 1 / J over particles with J > 0.
    var densest = 0;
    for (var i = 0; i < n * n; i++) {
      var a = 1 - D * now.l1[i], b = 1 - D * now.l2[i];
      if (a > 0 && b > 0 && 1 / (a * b) > densest) densest = 1 / (a * b);
    }
    output.textContent = D.toFixed(2);
    input.style.setProperty("--at", +input.value / +input.max);
    say("sigma", "\\sigma_{\\rm lin} = " + (D * now.sigma).toFixed(2), "σ_lin = " + (D * now.sigma).toFixed(2), "linear 이론의 rms δ");
    say("shift", "\\Psi_{\\rm rms} = " + (D * now.shift).toFixed(2) + "\\,\\Delta", "Ψ_rms = " + (D * now.shift).toFixed(2) + " Δ", "displacement의 rms, cell 단위");
    say("peak", "\\max\\,(1 + \\delta) = " + (densest > 999 ? "\\infty" : densest.toFixed(densest < 10 ? 2 : 0)), "max(1 + δ) = " + (densest > 999 ? "∞" : densest.toFixed(densest < 10 ? 2 : 0)), "식 (27)로 구한 가장 빽빽한 자리");
    say("crossed", "D\\lambda_1 > 1:\\ " + (crossed / (n * n) * 100).toFixed(1) + "\\%", "Dλ₁ > 1: " + (crossed / (n * n) * 100).toFixed(1) + "%", "shell crossing을 지난 입자");
    plot.setAttribute("aria-label", "Zel'dovich approximation으로 옮긴 입자 " + n + "×" + n + "개의 2차원 분포. D = " + D.toFixed(2) + ". " + said.join(", ") + ".");
  }

  function show() { describe(draw()); }
  function pick(seed) {
    if (!made[seed]) made[seed] = field(seed, N);
    now = made[seed];
    buttons.forEach(function (button) { button.setAttribute("aria-pressed", String(+button.getAttribute("data-seed") === seed)); });
    show();
  }

  input.addEventListener("input", show);
  buttons.forEach(function (button) {
    button.addEventListener("click", function () { pick(+button.getAttribute("data-seed")); });
  });
  if (window.ResizeObserver) new ResizeObserver(function () { if (Math.round(Math.min(plot.clientWidth, 480)) !== side) show(); }).observe(plot);
  else window.addEventListener("resize", show);
  // The page's light and dark switch changes the colours the canvas was drawn in.
  new MutationObserver(function () { show(); setTimeout(show, 400); }).observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });

  input.style.setProperty("--ours", 1 / D_MAX);
  pick(1);
  root.classList.add("is-ready");
})();
