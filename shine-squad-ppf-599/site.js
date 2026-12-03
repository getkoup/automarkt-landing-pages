(function () {
  'use strict';

  function track(ev, data) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: ev }, data || {}));
  }

  /* ---------- Google reviews (Shine Squad's own Google listing, exact excerpts) ---------- */
  var REVIEWS = [
    { who: 'Patricia Venable', img: 'review-patricia-venable.webp', text: 'Great job!! Would definitely recommend Shine Squad for Ceramic Coating! Good price and honest owner! Very happy!' },
    { who: 'thomas', img: 'review-thomas.webp', text: 'Work was beyond belief. All I can say is the car looks absolutely brand new.' },
    { who: 'Doug Dropinski', img: 'review-doug-dropinski.webp', text: 'Canaan and the Shine Squad team did an amazing job on my brand new truck.' },
    { who: 'Enrique Villalobos Sanchez', img: 'review-enrique-villalobos-sanchez.webp', text: 'My car looks and smells brand new again. Looking it’s absolute best. You can really tell he takes pride in his work.' },
    { who: 'Robin Mayo', img: 'review-robin-mayo.webp', text: 'They were kind and listened to all concerns I had with my vehicle.' },
    { who: 'Patrick Larson', img: 'review-patrick-larson.webp', text: 'They delivered quality results on time and kept to the agreed upon schedule.' },
    { who: 'Kim Closson', img: 'review-kim-closson.webp', text: 'Now my car shines!! It is like it got a face lift.' },
    { who: 'Cris', img: 'review-cris.webp', text: 'Let me start off by saying that these guys do great work!' }
  ];
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 5.9 6.4.6-4.8 4.3 1.4 6.2L12 15.8 6.4 19l1.4-6.2L3 8.5l6.4-.6z"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  var track$ = document.getElementById('review-track');
  if (track$) {
    var card = function (r, dup) {
      return '<div class="review"' + (dup ? ' aria-hidden="true"' : '') + '>' +
        '<img src="assets/reviews/' + r.img + '" alt="' + (dup ? '' : 'Photo from ' + esc(r.who) + '’s Google review') + '" loading="lazy" decoding="async">' +
        '<div class="review-body"><div class="r-stars">' + STAR + STAR + STAR + STAR + STAR + '</div>' +
        '<p>“' + esc(r.text) + '”</p><span class="who">' + esc(r.who) + '<small>Google review</small></span></div></div>';
    };
    // Track is duplicated so the CSS marquee loops seamlessly.
    track$.innerHTML = REVIEWS.map(function (r) { return card(r, false); }).join('') +
      REVIEWS.map(function (r) { return card(r, true); }).join('');
  }

  /* ---------- Fit quiz ---------- */
  var PKGS = {
    'bumper': {
      title: 'Bumper PPF',
      img: 'assets/media/pkg-bumper.webp',
      covers: ['Full front bumper', '9 mil, self healing film', '10 year warranty'],
      why: 'Low miles and a shorter horizon mean the bumper is where nearly all of your risk lives. Protect the most vulnerable area and keep the spend sensible.'
    },
    'full-front': {
      title: 'Full Front',
      img: 'assets/media/pkg-full-front.webp',
      covers: ['Bumper', 'Fenders', 'Hood', 'Mirrors'],
      why: 'The way you drive, every forward facing panel is catching rock chips and road debris. Full Front stops chips and scratches across the whole front end.'
    },
    'complete': {
      title: 'Complete PPF',
      img: 'assets/media/pkg-complete.webp',
      covers: ['Full coverage across all paint surfaces', 'Maximize resale value'],
      why: 'Expensive paint on a car you plan to keep. Covering every painted surface keeps the exterior new for years and protects your resale value.'
    }
  };

  var answers = {};
  var started = false;

  function recommend() {
    if (answers.vehicle === 'sports' && answers.horizon !== 'short') return 'complete';
    var score = 0;
    if (answers.driving === 'daily') score += 2;
    if (answers.driving === 'mixed') score += 1;
    if (answers.horizon === 'long') score += 2;
    if (answers.horizon === 'mid') score += 1;
    if (answers.vehicle !== 'sedan') score += 1;
    if (score >= 4 && answers.horizon === 'long') return 'complete';
    if (score >= 2) return 'full-front';
    return 'bumper';
  }

  function setProgress(n, done) {
    var el = document.getElementById('qp' + n);
    if (el) el.classList.toggle('done', done);
  }

  document.querySelectorAll('.q-opt').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!started) { started = true; track('quiz_start'); }
      answers[btn.dataset.q] = btn.dataset.v;
      var step = btn.closest('.q-step');
      var n = parseInt(step.dataset.step, 10);
      track('quiz_answer', { step: n, question: btn.dataset.q, value: btn.dataset.v });
      setProgress(n, true);
      step.classList.remove('active');
      var next = document.querySelector('.q-step[data-step="' + (n + 1) + '"]');
      if (next) { next.classList.add('active'); var f = next.querySelector('.q-opt'); if (f) f.focus({ preventScroll: true }); return; }

      var rec = recommend();
      var p = PKGS[rec];
      var img = document.getElementById('qr-img');
      img.src = p.img;
      img.alt = p.title + ' coverage diagram';
      document.getElementById('qr-title').textContent = p.title;
      document.getElementById('qr-covers').innerHTML = p.covers.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('');
      document.getElementById('qr-why').textContent = p.why;
      document.getElementById('quiz-result').classList.add('active');
      track('quiz_complete', { recommendation: rec });
    });
  });

  var cta = document.getElementById('qr-cta');
  if (cta) cta.addEventListener('click', function () { track('quiz_apply', { recommendation: recommend() }); });

  var restart = document.getElementById('qr-restart');
  if (restart) restart.addEventListener('click', function () {
    Object.keys(answers).forEach(function (k) { delete answers[k]; });
    started = false;
    document.getElementById('quiz-result').classList.remove('active');
    [1, 2, 3].forEach(function (i) { setProgress(i, false); });
    document.querySelectorAll('.q-step').forEach(function (s) { s.classList.toggle('active', s.dataset.step === '1'); });
    track('quiz_restart');
  });

  /* ---------- Touch marquee: swipeable, drifts on its own, pauses while touched ---------- */
  (function () {
    var mq = document.querySelector('.marquee');
    var tr = mq && mq.querySelector('.marquee-track');
    if (!mq || !tr) return;
    if (!window.matchMedia('(hover:none)').matches || window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var SPEED = 26, pos = 0, paused = false, last = null, timer = null;
    function half() { return tr.scrollWidth / 2; }
    function wrap() {
      var h = half(); if (h <= 0) return;
      if (mq.scrollLeft >= h) mq.scrollLeft -= h; else if (mq.scrollLeft <= 0) mq.scrollLeft += h;
      pos = mq.scrollLeft;
    }
    function step(ts) {
      if (last !== null && !paused) {
        pos += SPEED * Math.min(ts - last, 50) / 1000;
        var h = half(); if (h > 0 && pos >= h) pos -= h;
        mq.scrollLeft = pos;
      }
      last = ts; requestAnimationFrame(step);
    }
    function hold() { paused = true; clearTimeout(timer); }
    function release() { clearTimeout(timer); timer = setTimeout(function () { wrap(); paused = false; }, 2500); }
    mq.addEventListener('touchstart', hold, { passive: true });
    mq.addEventListener('touchend', release, { passive: true });
    mq.addEventListener('touchcancel', release, { passive: true });
    mq.addEventListener('scroll', function () { if (paused) release(); }, { passive: true });
    requestAnimationFrame(step);
  })();

  /* ---------- Scroll reveal: sections fade up as they enter, siblings stagger ---------- */
  (function () {
    var SEL = '.proof-item, .section-head, .quiz-shell, .threat, .offer-card, .cta-bar .wrap, .photo-banner, .point, .stars-line, .marquee, .step, .faq details, .final-panel, .final-logo';
    var els = Array.prototype.slice.call(document.querySelectorAll(SEL));
    if (!els.length) return;
    var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    els.forEach(function (el) {
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.matches(SEL); });
      var i = sibs.indexOf(el);
      el.style.setProperty('--d', (Math.min(i, 5) * 0.09) + 's');
      el.classList.add('reveal');
    });
    function done(el) {
      el.addEventListener('transitionend', function te(e) {
        if (e.target !== el || e.propertyName !== 'opacity') return;
        el.removeEventListener('transitionend', te);
        el.classList.remove('reveal', 'in');
        el.style.removeProperty('--d');
      });
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        done(en.target);
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---------- "Get my quote" buttons: highlight the form card; mobile sticky button ---------- */
  (function () {
    var card = document.getElementById('quote');
    if (!card) return;
    document.querySelectorAll('a[href="#quote"]').forEach(function (a) {
      a.addEventListener('click', function () {
        track('quote_cta_click', { cta: a.className.replace('pkg-cta', '').trim() || 'pkg-cta' });
        card.classList.remove('is-focus');
        void card.offsetWidth; // restart the animation
        card.classList.add('is-focus');
      });
    });
    card.addEventListener('animationend', function (e) { if (e.animationName === 'cardFocus') card.classList.remove('is-focus'); });

    document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
      a.addEventListener('click', function () {
        track('call_click', { cta: (a.className || 'tel').trim() });
      });
    });

    // Sticky button: hidden while most of the form card is on screen, shown everywhere else.
    var cta = document.getElementById('mobile-cta');
    if (!cta) return;
    if (!('IntersectionObserver' in window)) { cta.classList.remove('is-hidden'); return; }
    new IntersectionObserver(function (entries) {
      cta.classList.toggle('is-hidden', entries[0].intersectionRatio >= 0.5);
    }, { threshold: [0, 0.5, 1] }).observe(card);
  })();
})();
