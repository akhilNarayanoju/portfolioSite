(function () {
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ---------- Mobile menu ----------
  var nav = document.getElementById('nav');
  var menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('.nav-links a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', false);
    });
  });

  // ---------- Hero headline: word-by-word reveal ----------
  var title = document.getElementById('heroTitle');
  if (title && !reduce) {
    var parts = [];
    title.childNodes.forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { parts.push(document.createTextNode(w)); return; }
          var s = document.createElement('span'); s.className = 'word'; s.textContent = w; parts.push(s);
        });
      } else {
        var wrap = document.createElement('span'); wrap.className = 'word';
        wrap.appendChild(node.cloneNode(true)); parts.push(wrap);
      }
    });
    title.textContent = '';
    parts.forEach(function (p) { title.appendChild(p); });
    title.querySelectorAll('.word').forEach(function (w, i) {
      setTimeout(function () { w.classList.add('in'); }, 250 + i * 110);
    });
  }

  // ---------- Code editor types itself, line by line ----------
  var code = document.getElementById('code');
  if (code && !reduce) {
    var lines = code.innerHTML.split('\n');
    code.innerHTML = lines.map(function (l) {
      return '<span class="cl" style="opacity:0">' + l + '</span>';
    }).join('\n');
    var cls = code.querySelectorAll('.cl');
    cls.forEach(function (el, i) {
      setTimeout(function () {
        el.style.transition = 'opacity .25s';
        el.style.opacity = 1;
      }, 900 + i * 140);
    });
  }

  // ---------- Reveal on scroll ----------
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { revealIO.observe(el); });

  // ---------- Count-up stats ----------
  var countIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      countIO.unobserve(e.target);
      var el = e.target, to = parseFloat(el.dataset.to), dec = parseInt(el.dataset.dec || '0', 10);
      if (reduce) { el.textContent = to.toFixed(dec); return; }
      var start = performance.now(), dur = 1600;
      (function tick(now) {
        var p = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (to * eased).toFixed(dec);
        if (p < 1) requestAnimationFrame(tick);
      })(start);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.count').forEach(function (el) { countIO.observe(el); });

  // ---------- Gemini reply types out when visible ----------
  var gem = document.getElementById('gemType');
  if (gem) {
    var full = gem.dataset.text;
    if (reduce) { gem.textContent = full; } else {
      var gemIO = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        gemIO.disconnect();
        var i = 0; gem.classList.add('typing');
        (function step() {
          gem.textContent = full.slice(0, ++i);
          if (i < full.length) setTimeout(step, 28); else gem.classList.remove('typing');
        })();
      }, { threshold: 0.6 });
      gemIO.observe(gem);
    }
  }

  // ---------- PollPulse demo: bars shift like live votes ----------
  var bars = document.getElementById('pollBars');
  var live = document.getElementById('pollLive');
  if (bars && !reduce) {
    var votes = [55, 36, 25, 16];
    setInterval(function () {
      votes[Math.floor(Math.random() * votes.length)] += 1 + Math.floor(Math.random() * 2);
      var total = votes.reduce(function (a, b) { return a + b; }, 0);
      bars.querySelectorAll('.bar-row').forEach(function (row, i) {
        var pct = Math.round(votes[i] / total * 100);
        row.querySelector('i').style.width = pct + '%';
        row.querySelector('b').textContent = pct + '%';
      });
      live.textContent = 'Live · ' + total + ' votes';
    }, 2200);
  }

  // ---------- Scroll progress, active nav, timeline draw ----------
  var progress = document.getElementById('progress');
  var timeline = document.getElementById('timeline');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var ticking = false;
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? h.scrollTop / max : 0) + ')';
    var current = -1;
    sections.forEach(function (s, i) { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) current = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === current); });
    if (timeline && !reduce) {
      var r = timeline.getBoundingClientRect();
      var p = (window.innerHeight * 0.75 - r.top) / r.height;
      timeline.style.setProperty('--draw', Math.max(0, Math.min(1, p)).toFixed(3));
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  if (!finePointer || reduce) return; // effects below need a mouse

  // ---------- Cursor glow ----------
  var glow = document.getElementById('cursorGlow');
  var gx = 0, gy = 0, tx = 0, ty = 0;
  document.body.classList.add('has-cursor');
  window.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; });
  (function follow() {
    gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
    glow.style.transform = 'translate(' + gx + 'px,' + gy + 'px)';
    requestAnimationFrame(follow);
  })();

  // ---------- Spotlight inside glass cards ----------
  document.querySelectorAll('.glass').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // ---------- 3D tilt ----------
  document.querySelectorAll('.tilt').forEach(function (el) {
    el.addEventListener('mousemove', function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = 'perspective(1000px) rotateY(' + (x * 8) + 'deg) rotateX(' + (-y * 8) + 'deg) translateZ(0)';
    });
    el.addEventListener('mouseleave', function () { el.style.transform = ''; });
  });

  // ---------- Magnetic buttons ----------
  document.querySelectorAll('.magnetic').forEach(function (b) {
    b.addEventListener('mousemove', function (e) {
      var r = b.getBoundingClientRect();
      var x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
      b.style.transform = 'translate(' + x * 0.25 + 'px,' + y * 0.35 + 'px)';
    });
    b.addEventListener('mouseleave', function () { b.style.transform = ''; });
  });
})();
