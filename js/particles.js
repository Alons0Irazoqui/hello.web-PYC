/* Lightweight canvas particle network for the hero section. Pauses when the
   tab is hidden or the hero scrolls out of view; skipped under
   prefers-reduced-motion. */
(function () {
  var canvas = document.getElementById('hero-particles');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var ctx = canvas.getContext('2d');
  var particles = [];
  var mouse = { x: 0, y: 0, active: false };
  var w, h, dpr, raf, running = false;

  var DOT_COLORS = ['225,237,237', '201,167,105'];
  var LINE_COLOR = '154,165,170';

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function targetCount() {
    var area = w * h;
    return Math.min(85, Math.max(30, Math.round(area / 17000)));
  }

  function init() {
    resize();
    var n = targetCount();
    particles = [];
    for (var i = 0; i < n; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.5 + 0.6,
        c: DOT_COLORS[Math.random() > 0.88 ? 1 : 0]
      });
    }
  }

  function step() {
    ctx.clearRect(0, 0, w, h);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      if (mouse.active) {
        var dx = p.x - mouse.x;
        var dy = p.y - mouse.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110 && dist > 0.01) {
          var f = (110 - dist) / 110;
          p.x += (dx / dist) * f * 1.1;
          p.y += (dy / dist) * f * 1.1;
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(' + p.c + ',0.85)';
      ctx.fill();

      for (var j = i + 1; j < particles.length; j++) {
        var q = particles[j];
        var ddx = p.x - q.x;
        var ddy = p.y - q.y;
        var d = Math.sqrt(ddx * ddx + ddy * ddy);
        if (d < 128) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = 'rgba(' + LINE_COLOR + ',' + (((128 - d) / 128) * 0.3).toFixed(3) + ')';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    raf = requestAnimationFrame(step);
  }

  function start() {
    if (running) return;
    running = true;
    step();
  }
  function stop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  function debounce(fn, ms) {
    var t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, ms);
    };
  }

  window.addEventListener('resize', debounce(init, 200));
  canvas.addEventListener('mousemove', function (e) {
    var rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });
  canvas.addEventListener('mouseleave', function () { mouse.active = false; });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) start();
          else stop();
        });
      },
      { threshold: 0 }
    );
    io.observe(canvas);
  } else {
    start();
  }

  init();
})();
