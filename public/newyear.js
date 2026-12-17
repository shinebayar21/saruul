/* Шинэ жилийн чимэглэл (2026-12-17): цас, гирлянд, мэндчилгээ. 2027-01-15-наас өөрөө унтарна; ?ny=0 унтраана. */
(function () {
  'use strict';
  var NY_END = new Date(2027, 0, 15);
  var root = document.documentElement;
  try {
    if (new Date() >= NY_END) return;
    if (new URLSearchParams(location.search).get('ny') === '0') return;
  } catch (e) { return; }
  root.classList.add('ny-on');

  function garland() {
    var bar = document.querySelector('header.top');
    if (!bar || bar.querySelector('.ny-garland')) return;
    var g = document.createElement('div');
    g.className = 'ny-garland'; g.setAttribute('aria-hidden', 'true');
    g.innerHTML = '<i class="ny-wire"></i><i class="ny-a"></i><i class="ny-b"></i>';
    bar.appendChild(g);
  }

  function greet() {
    var city = document.getElementById('heroCity');
    if (!city || document.querySelector('.ny-greet')) return;
    var p = document.createElement('p');
    p.className = 'ny-greet';
    p.innerHTML = '<span class="ny-tree" aria-hidden="true">🎄</span> Шинэ оны мэнд хүргэе! <b>2027</b>';
    city.parentNode.insertBefore(p, city);
  }

  function snow() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = document.createElement('canvas');
    c.className = 'ny-snow'; c.setAttribute('aria-hidden', 'true');
    var ctx = c.getContext && c.getContext('2d');
    if (!ctx) return;
    document.body.appendChild(c);
    var W = 0, H = 0, flakes = [], raf = 0, last = 0;
    var COLORS = ['#ffffff', '#ffffff', '#ffffff', '#f6dbe3', '#efd7ae'];
    function count() { return Math.max(20, Math.min(70, Math.round(W * H / 26000))); }
    function make(anyY) {
      var r = 1.4 + Math.random() * 2.8;
      return { x: Math.random() * W, y: anyY ? Math.random() * H : -10, r: r,
        v: 16 + r * 14 + Math.random() * 12, a: 0.55 + Math.random() * 0.45,
        p: Math.random() * 6.283, w: 0.4 + Math.random() * 0.9, s: 8 + Math.random() * 18,
        c: COLORS[(Math.random() * COLORS.length) | 0] };
    }
    function size() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth; H = window.innerHeight;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = count();
      while (flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    }
    function frame(t) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 0.7; ctx.strokeStyle = 'rgba(107, 31, 67, .32)';   // цайвар дэвсгэр дээр харагдуулах хүрээ
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v * dt; f.p += f.w * dt;
        if (f.y - f.r > H) { flakes[i] = make(false); continue; }
        ctx.globalAlpha = f.a; ctx.fillStyle = f.c;
        ctx.beginPath(); ctx.arc(f.x + Math.sin(f.p) * f.s, f.y, f.r, 0, 6.283); ctx.fill(); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    size(); start();
    window.addEventListener('resize', size);
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
  }

  function go() { garland(); greet(); snow(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
