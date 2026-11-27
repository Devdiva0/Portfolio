/* ══════════════════════════════════════════════════════════════
   DEVANGI YADAV – UI/UX PORTFOLIO 2026
   script.js
══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  var root     = document.documentElement;
  var body     = document.body;
  var noMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var noHover  = matchMedia('(hover: none)').matches;

  /* ════════════════════════════════════════════════════════════
     0. THEME TOGGLE
  ════════════════════════════════════════════════════════════ */
  (function initTheme() {
    // Restore saved preference
    try {
      var saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') {
        root.setAttribute('data-theme', saved);
      }
    } catch (_) {}

    document.getElementById('theme-btn').addEventListener('click', function () {
      var current  = root.getAttribute('data-theme');
      var effective = current === 'auto'
        ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
        : current;
      var next = effective === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (_) {}
    });
  })();

  /* ════════════════════════════════════════════════════════════
     1. PAGE LOADER
  ════════════════════════════════════════════════════════════ */
  var loader = document.getElementById('loader');

  window.addEventListener('load', function () {
    setTimeout(function () {
      // Dismiss loader
      loader.classList.add('gone');

      // Trigger cover intro
      var cover = document.querySelector('.cover');
      if (cover) cover.classList.add('loaded');

      // Start typewriter after cover is visible
      startTypewriter();
    }, 900);
  });

  /* ════════════════════════════════════════════════════════════
     2. TYPEWRITER
  ════════════════════════════════════════════════════════════ */
  function startTypewriter() {
    var el = document.getElementById('typewriter');
    if (!el) return;

    var phrases  = ['UI/UX Designer', 'CS Student', 'Figma Enthusiast', 'Problem Solver'];
    var pi       = 0;   // phrase index
    var ci       = 0;   // character index
    var deleting = false;
    var pause    = 0;

    function tick() {
      var phrase = phrases[pi];

      if (!deleting) {
        el.textContent = phrase.slice(0, ci + 1);
        ci++;
        if (ci === phrase.length) {
          deleting = true;
          pause    = 60; // hold before deleting
        }
      } else {
        if (pause-- > 0) { setTimeout(tick, 40); return; }
        el.textContent = phrase.slice(0, ci - 1);
        ci--;
        if (ci === 0) {
          deleting = false;
          pi       = (pi + 1) % phrases.length;
          pause    = 10;
        }
      }

      setTimeout(tick, deleting ? 55 : 95);
    }

    setTimeout(tick, 400);
  }

  /* ════════════════════════════════════════════════════════════
     3. SCROLL PROGRESS BAR
  ════════════════════════════════════════════════════════════ */
  var bar = document.getElementById('progress');

  function updateProgress() {
    var el  = root;
    var top = el.scrollTop || body.scrollTop;
    var h   = el.scrollHeight - el.clientHeight;
    bar.style.width = (h > 0 ? (top / h) * 100 : 0).toFixed(1) + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });

  /* ════════════════════════════════════════════════════════════
     4. CUSTOM CURSOR  (desktop / pointer devices only)
  ════════════════════════════════════════════════════════════ */
  if (!noHover) {
    var dot  = document.getElementById('cursor-dot');
    var ring = document.getElementById('cursor-ring');
    var mx = 0, my = 0, rx = 0, ry = 0;

    // Dot follows cursor exactly
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top  = my + 'px';
    });

    // Ring lerps toward dot each animation frame
    function lerp(a, b, t) { return a + (b - a) * t; }

    (function rafLoop() {
      rx = lerp(rx, mx, 0.11);
      ry = lerp(ry, my, 0.11);
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(rafLoop);
    })();

    // Hover / click state classes
    var interactables = 'a, button, .skill-card, .toc a, .btn, .snav-dot, .tag';

    document.addEventListener('mouseover', function (e) {
      if (e.target.closest(interactables)) body.classList.add('cur-hover');
    });
    document.addEventListener('mouseout', function (e) {
      if (e.target.closest(interactables)) body.classList.remove('cur-hover');
    });
    document.addEventListener('mousedown', function () { body.classList.add('cur-click'); });
    document.addEventListener('mouseup',   function () { body.classList.remove('cur-click'); });

    // Hide when mouse leaves the window
    document.addEventListener('mouseleave', function () {
      dot.style.opacity  = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
      dot.style.opacity  = '1';
      ring.style.opacity = '1';
    });
  }

  /* ════════════════════════════════════════════════════════════
     5. COVER PARALLAX  (mouse move on cover section)
  ════════════════════════════════════════════════════════════ */
  if (!noMotion && !noHover) {
    var coverEl   = document.querySelector('.cover');
    var coverBg   = document.querySelector('.cover-bg');
    var coverGrid = document.querySelector('.cover-grid');

    if (coverEl) {
      coverEl.addEventListener('mousemove', function (e) {
        var rect = coverEl.getBoundingClientRect();
        var cx = (e.clientX - rect.left)  / rect.width  - 0.5;
        var cy = (e.clientY - rect.top)   / rect.height - 0.5;
        if (coverBg)   coverBg.style.transform   = 'translate(' + (cx * 18) + 'px,' + (cy * 12) + 'px)';
        if (coverGrid) coverGrid.style.transform = 'translate(' + (cx * 8)  + 'px,' + (cy * 5)  + 'px)';
      });

      coverEl.addEventListener('mouseleave', function () {
        if (coverBg)   coverBg.style.transform   = '';
        if (coverGrid) coverGrid.style.transform = '';
      });
    }
  }

  /* ════════════════════════════════════════════════════════════
     — Early exit if reduced motion or no IntersectionObserver
  ════════════════════════════════════════════════════════════ */
  if (noMotion || !('IntersectionObserver' in window)) {
    document.querySelector('.cover').classList.add('loaded');
    return;
  }

  /* ════════════════════════════════════════════════════════════
     6. TEXT SPLIT  (headings → per-word / per-letter spans)
  ════════════════════════════════════════════════════════════ */
  function splitText(el, byLetter) {
    var label = el.textContent.replace(/\s+/g, ' ').trim();
    el.setAttribute('aria-label', label);

    var out = [];

    Array.prototype.slice.call(el.childNodes).forEach(function (node) {
      if (node.nodeType !== 3) return; // skip non-text nodes

      var frag = document.createDocumentFragment();
      node.textContent.split(byLetter ? /()/ : /(\s+)/).forEach(function (token) {
        if (!token) return;
        if (/^\s+$/.test(token)) {
          frag.appendChild(document.createTextNode(token));
          return;
        }
        var span = document.createElement('span');
        span.className = 'w' + (byLetter ? ' l' : '');
        span.setAttribute('aria-hidden', 'true');
        span.textContent = token;
        frag.appendChild(span);
        out.push(span);
      });

      node.parentNode.replaceChild(frag, node);
    });

    return out;
  }

  /* ════════════════════════════════════════════════════════════
     7. SCROLL-TRIGGERED ANIMATIONS  (IntersectionObserver)
  ════════════════════════════════════════════════════════════ */
  document.querySelectorAll('section').forEach(function (sec) {
    var i    = 0;
    var step = 0;

    // Stagger hero solid + outline letters in lockstep
    sec.querySelectorAll('h1, .hero-outline').forEach(function (h) {
      var k = 0;
      step = 0.065;
      splitText(h, true).forEach(function (span) {
        span.style.setProperty('--d', (k * step).toFixed(2) + 's');
        k++;
      });
      if (k > i) i = k;
    });

    // Stagger section headings word by word
    sec.querySelectorAll('h2, h3, .big').forEach(function (h) {
      step = 0.11;
      splitText(h, false).forEach(function (span) {
        span.style.setProperty('--d', (i * step).toFixed(2) + 's');
        i++;
      });
    });

    var base = i * step + 0.08;

    // Stagger other elements
    var selector = [
      '.year', '.meta', '.toc li', '.tl li', '.row', '.btn',
      '.cover-sub', '.end p:not(.big)', '#about p', '.cert'
    ].join(',');

    sec.querySelectorAll(selector).forEach(function (el, k) {
      // .skill-card and .contact-row have their own CSS transitions
      if (!el.classList.contains('skill-card') && !el.classList.contains('contact-row')) {
        el.classList.add('a');
        el.style.setProperty('--d', Math.min(base + k * 0.1, 1.8).toFixed(2) + 's');
      }
    });
  });

  // Observer: toggle .in class as sections enter / leave viewport
  var sectionIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle('in', entry.isIntersecting);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('section').forEach(function (s) {
    sectionIO.observe(s);
  });

  // Add .js class so CSS animation rules activate
  root.classList.add('js');

  /* ════════════════════════════════════════════════════════════
     8. SECTION NAV DOTS – active highlight
  ════════════════════════════════════════════════════════════ */
  var sNav    = document.getElementById('section-nav');
  var navDots = Array.prototype.slice.call(document.querySelectorAll('.snav-dot'));

  var navIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var id = entry.target.id;
      navDots.forEach(function (dot) {
        dot.classList.toggle('active', dot.getAttribute('href') === '#' + id);
      });
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('section[id]').forEach(function (s) {
    navIO.observe(s);
  });

  // Show nav after user scrolls a little
  var navShown = false;
  window.addEventListener('scroll', function () {
    if (!navShown && window.scrollY > 80) {
      navShown = true;
      sNav.classList.add('visible');
    }
  }, { passive: true });

  /* ════════════════════════════════════════════════════════════
     9. SKILL CARDS – 3-D tilt on hover
  ════════════════════════════════════════════════════════════ */
  if (!noHover) {
    document.querySelectorAll('.skill-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r  = card.getBoundingClientRect();
        var cx = (e.clientX - r.left) / r.width  - 0.5;
        var cy = (e.clientY - r.top)  / r.height - 0.5;
        card.style.transform =
          'perspective(600px) rotateX(' + (-cy * 10) + 'deg) rotateY(' + (cx * 10) + 'deg) scale(1.03)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ════════════════════════════════════════════════════════════
     10. MAGNETIC BUTTONS
  ════════════════════════════════════════════════════════════ */
  if (!noHover && !noMotion) {
    document.querySelectorAll('.btn').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r  = btn.getBoundingClientRect();
        var dx = (e.clientX - r.left - r.width  / 2) * 0.28;
        var dy = (e.clientY - r.top  - r.height / 2) * 0.28;
        btn.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      });

      btn.addEventListener('mouseleave', function () {
        btn.style.transition = 'transform .4s var(--ease-out), color .25s';
        btn.style.transform  = '';
        setTimeout(function () { btn.style.transition = ''; }, 400);
      });
    });
  }

  /* ════════════════════════════════════════════════════════════
     11. STAT COUNTER  (count-up when scrolled into view)
  ════════════════════════════════════════════════════════════ */
  document.querySelectorAll('.stat[data-count]').forEach(function (el) {
    var target  = parseInt(el.getAttribute('data-count'), 10);
    var counted = false;

    var countIO = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting || counted) return;
      counted = true;

      var startTime = null;
      var duration  = 600; // ms

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        el.textContent = Math.round(target * progress);
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    }, { threshold: 1 });

    countIO.observe(el);
  });

  /* ════════════════════════════════════════════════════════════
     12. ROTATING CARD WHEEL (cover project cards)
  ════════════════════════════════════════════════════════════ */
  (function initCardWheel() {
    var stage = document.getElementById('card-wheel');
    if (!stage) return;
    var cards = Array.prototype.slice.call(stage.querySelectorAll('.wheel-card'));
    if (!cards.length) return;

    var count = cards.length;
    var offset = 0;       // continuous rotational phase in card-units
    var paused = false;
    var speed = 0.0028;   // smooth continuous rotation

    stage.addEventListener('mouseenter', function () { paused = true; });
    stage.addEventListener('mouseleave', function () { paused = false; });

    // Manual spin buttons
    var prevBtn = document.getElementById('wheel-prev');
    var nextBtn = document.getElementById('wheel-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { offset -= 1; });
    if (nextBtn) nextBtn.addEventListener('click', function () { offset += 1; });

    // Drag to spin wheel
    var dragging = false, startX = 0;
    stage.addEventListener('pointerdown', function (e) {
      if (e.target.closest('button')) return;
      dragging = true;
      startX = e.clientX;
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      var dx = e.clientX - startX;
      startX = e.clientX;
      offset -= dx * 0.006;
    });
    window.addEventListener('pointerup', function () { dragging = false; });

    function render() {
      if (!paused && !noMotion) offset += speed;

      var spread = Math.min(window.innerWidth * 0.145, 195);

      cards.forEach(function (card, idx) {
        // wrap relative index into [-count/2, count/2]
        var rel = ((idx - offset) % count + count) % count;
        if (rel > count / 2) rel -= count;

        var angle = rel * 16;                 // fan tilt in degrees
        var x = rel * spread;                 // horizontal arc spacing
        var y = Math.pow(Math.abs(rel), 1.6) * 20; // arc drop on sides
        var scale = 1 - Math.abs(rel) * 0.08;
        var z = Math.round(20 - Math.abs(rel) * 4);

        card.style.zIndex = z;
        card.style.transform =
          'translateX(calc(-50% + ' + x.toFixed(1) + 'px)) ' +
          'translateY(' + y.toFixed(1) + 'px) ' +
          'rotate(' + angle.toFixed(2) + 'deg) ' +
          'scale(' + scale.toFixed(3) + ')';
      });

      requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
  })();

  /* ════════════════════════════════════════════════════════════
     13. 3D TILT ON PROJECT SHOWCASE FRAMES + VELOCITY SKEW
  ════════════════════════════════════════════════════════════ */
  if (!noHover && !noMotion) {
    document.querySelectorAll('.tilt-3d').forEach(function (frame) {
      frame.addEventListener('mousemove', function (e) {
        var r  = frame.getBoundingClientRect();
        var cx = (e.clientX - r.left) / r.width  - 0.5;
        var cy = (e.clientY - r.top)  / r.height - 0.5;
        frame.style.transform =
          'perspective(900px) rotateX(' + (-cy * 12) + 'deg) rotateY(' + (cx * 14) + 'deg) scale(1.03)';
      });
      frame.addEventListener('mouseleave', function () {
        frame.style.transform = '';
      });
    });
  }

  // Scroll-velocity kinetic skew on marquee bands
  if (!noMotion) {
    var lastY = window.scrollY;
    var skew = 0;
    var tracks = Array.prototype.slice.call(document.querySelectorAll('.marquee-band'));
    function velocityLoop() {
      var curY = window.scrollY;
      var vel = Math.max(-14, Math.min(14, (curY - lastY) * 0.35));
      lastY = curY;
      skew += (vel - skew) * 0.14;
      if (Math.abs(skew) > 0.05) {
        tracks.forEach(function (t) {
          t.style.transform = 'skewY(' + (skew * 0.18).toFixed(2) + 'deg)';
        });
      }
      requestAnimationFrame(velocityLoop);
    }
    requestAnimationFrame(velocityLoop);
  }

})();

