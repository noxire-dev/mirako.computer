// The paper plane on the front page. Drag it back and let go, or press Throw it. It flies by the
// real equations of a glider (so a hard throw loops) and lands on one of the products.
(function () {
  var sky = document.getElementById('sky'), plane = document.getElementById('plane'), trail = document.getElementById('trail');
  var says = document.getElementById('says'), pads = [].slice.call(document.querySelectorAll('.pad'));
  var UNIT, STEP = 1 / 240, NOSE = 38.7; // NOSE: where the mark points when unrotated
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var W, H, home, at, last = -1, frame = 0;

  function measure() {
    W = sky.clientWidth; H = sky.clientHeight;
    home = { x: W * (W < 700 ? 0.14 : 0.1), y: H * 0.5 };
    UNIT = Math.max((H - 34 - home.y) / (W < 700 ? 1.6 : 2.8), Math.min(78, W / 23)); // small enough to cross the screen, big enough to drop onto the first pad
  }
  function put(x, y, deg) {
    at = { x: x, y: y };
    plane.style.transform = 'translate(' + x + 'px,' + y + 'px) rotate(' + (NOSE - deg) + 'deg)';
  }
  // One flight, worked out in advance: points, and the pad it ends on (-1 when it leaves by a side).
  // Drag decides how far it glides; launch speed mostly adds the loops.
  function fly(from, v, angle, drag) {
    var x = from.x, y = from.y, a = angle, path = [], n = 0;
    while (n++ < 240 * 45) {
      var dv = -Math.sin(a) - drag * v * v, da = (v * v - Math.cos(a)) / v;
      v = Math.max(0.12, v + dv * STEP); a += da * STEP;
      x += v * Math.cos(a) * UNIT * STEP; y -= v * Math.sin(a) * UNIT * STEP;
      path.push([x, y, a * 180 / Math.PI]);
      if (y >= H - 34) return { path: path, pad: x < 0 || x >= W ? -1 : Math.floor(x / W * pads.length) };
      if (x > W + 60 || x < -60) return { path: path, pad: -1 };
    }
    return { path: path, pad: -1 };
  }
  function draw(path, to) {
    var d = '';
    for (var i = 0; i < to; i += 12) d += (d ? 'L' : 'M') + path[i][0].toFixed(1) + ' ' + path[i][1].toFixed(1);
    trail.setAttribute('d', d);
  }
  function land(f) {
    var end = f.path[f.path.length - 1];
    draw(f.path, f.path.length); last = f.pad;
    if (f.pad < 0) { put(home.x, home.y, 12); says.textContent = 'Out of the window. Here\u2019s another one.'; return; }
    put(Math.max(50, Math.min(W - 50, end[0])), H - 34, Math.cos(end[2] * Math.PI / 180) < 0 ? 180 : 0);
    pads[f.pad].classList.add('hit');
    says.textContent = pads[f.pad].dataset.says;
  }
  function launch(f) {
    cancelAnimationFrame(frame);
    pads.forEach(function (p) { p.classList.remove('hit'); });
    says.textContent = '\u00a0';
    if (still.matches) return land(f);
    var t0 = performance.now(), speed = Math.max(3.1, f.path.length * STEP / 3.4); // a long glide still lands within 3.4 s
    (function tick(now) {
      var i = Math.floor((now - t0) / 1000 * speed / STEP);
      if (i >= f.path.length - 1) return land(f);
      if (i > 0) { put(f.path[i][0], f.path[i][1], f.path[i][2]); draw(f.path, i); }
      frame = requestAnimationFrame(tick);
    })(t0);
  }
  document.getElementById('throw').addEventListener('click', function () {
    var f, tries = 0, want = Math.floor(Math.random() * (pads.length - 1));
    if (last < 0 || want >= last) want = (want + 1) % pads.length; // never the same one twice
    do { f = fly(home, 0.8 + Math.random() * 2.2, Math.random() * 2 - 0.7, 0.04 * Math.pow(40, Math.random())); } while (++tries < 700 && (tries < 600 ? f.pad !== want : f.pad < 0));
    launch(f);
  });
  plane.addEventListener('pointerdown', function (e) {
    cancelAnimationFrame(frame); plane.setPointerCapture(e.pointerId);
    pads.forEach(function (p) { p.classList.remove('hit'); });
    var box = sky.getBoundingClientRect(), pull = null; plane.classList.add('held'); trail.setAttribute('d', '');
    if (at.y > H - 40 || at.x > W * 0.6) put(home.x, home.y, 12);
    var from = { x: at.x, y: at.y };
    function move(ev) {
      var dx = ev.clientX - box.left - from.x, dy = ev.clientY - box.top - from.y, len = Math.hypot(dx, dy), k = Math.min(1, 150 / (len || 1));
      pull = { x: dx * k, y: dy * k, len: Math.min(150, len) };
      if (len > 6) put(from.x + pull.x, from.y + pull.y, Math.atan2(pull.y, -pull.x) * 180 / Math.PI);
    }
    function up() {
      plane.removeEventListener('pointermove', move); plane.removeEventListener('pointerup', up); plane.removeEventListener('pointercancel', up);
      plane.classList.remove('held');
      if (!pull || pull.len < 12) return put(from.x, from.y, 12);
      launch(fly(at, 0.7 + pull.len / 150 * 1.9, Math.atan2(pull.y, -pull.x), 0.6 * Math.pow(0.28, pull.len / 150)));
    }
    plane.addEventListener('pointermove', move); plane.addEventListener('pointerup', up); plane.addEventListener('pointercancel', up);
  });
  // fires once at the start, then when the window or the font changes the room there is
  new ResizeObserver(function () {
    if (sky.clientWidth === W && sky.clientHeight === H) return;
    cancelAnimationFrame(frame); trail.setAttribute('d', ''); measure(); put(home.x, home.y, 12); sky.classList.add('ready');
  }).observe(sky);
})();
