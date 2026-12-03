(function () {
  'use strict';

  function track(ev, data) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: ev }, data || {}));
  }

  /* ---------- Google reviews (excerpts shown on blacksheepautodetailing.com) ---------- */
  var REVIEWS = [
    { who: 'Michelle Moore', text: 'I brought my brand new Mustang GT/CS to Black Sheep Auto Detailing for PPF and ceramic coating. I am extremely impressed with the attention to detail. My car shines like glass now.' },
    { who: 'Anthony Magana', text: 'Great customer service quick and reliable everyone was respectful. Let them know for your needs PPF, wraps, tints.' },
    { who: 'Juan', text: 'The customer service was exceptional. The staff was friendly, and knowledgeable, and went above and beyond to ensure my needs were met.' },
    { who: 'Lupe Sanchez', text: 'I had my car treated with ceramic coating recently and I’m honestly thrilled with the results. The team was professional and detailed, ensuring a perfect finish.' },
    { who: 'Brent Restivo', text: 'Great detailing and wash service! Made my Range Rover look new again, attention to detail is incredible. Great service and staff, highly recommend it!' },
    { who: 'Mike L', text: 'Had my car detailed at Black Sheep Auto Detailing and they did a great job. Very detailed and professional. Great service, highly recommended!' },
    { who: 'Erik Hernandez', text: 'Had my Mustang detailed here a month ago. They were able to take out all the swirls on the black paint, the car still looks brand new to this day.' },
    { who: 'Mikey Marroquin', text: 'Truly amazing customer service. Once they saw the part that needed to be fixed they reassured me that they could make it look perfect. Please give these guys a try, you won’t regret it.' }
  ];

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function initials(n) {
    return n.split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
  }

  var track$ = document.getElementById('review-track');
  if (track$) {
    var card = function (r, dup) {
      return '<div class="review"' + (dup ? ' aria-hidden="true"' : '') + '>' +
        '<span class="r-label">Google review</span><span class="r-quote" aria-hidden="true">“</span>' +
        '<p>' + esc(r.text) + '</p>' +
        '<span class="who"><i aria-hidden="true">' + esc(initials(r.who)) + '</i><span>' + esc(r.who) + '<small>Google review</small></span></span></div>';
    };
    // Track is duplicated so the CSS marquee loops seamlessly.
    track$.innerHTML = REVIEWS.map(function (r) { return card(r, false); }).join('') +
      REVIEWS.map(function (r) { return card(r, true); }).join('');
  }

  /* ---------- Fit quiz: Black Sheep's own PPF packages ---------- */
  var PKGS = {
    'highway': {
      title: 'Highway Protection Package · $599',
      img: 'assets/media/detail-corvette-white.webp',
      covers: ['Front bumper', 'Mirror caps', 'Door edges', 'Door cups', 'Windshield ceramic coating'],
      why: 'Low miles or a shorter horizon mean the bumper and the everyday wear spots carry nearly all of your risk. The $599 package protects exactly those areas and keeps the spend sensible.'
    },
    'high-traffic': {
      title: 'High Traffic Areas',
      img: 'assets/media/detail-amg-matte.webp',
      covers: ['Front bumper', 'Partial hood', 'Partial fenders', 'Mirrors, door cups & edges', 'Trunk exit & lights', '10-year PPF warranty'],
      why: 'The way you drive, the whole front end is catching rock chips and road debris. High Traffic Areas covers the impact zones plus the everyday wear spots.'
    },
    'full-body': {
      title: 'Full Body',
      img: 'assets/media/detail-ferrari.webp',
      covers: ['Full hood & full body', 'Headlights', 'Ceramic coating on glass, plastic & rims', '10-year PPF warranty'],
      why: 'Expensive paint on a car you plan to keep. Covering every painted surface keeps the exterior looking new for years and protects your resale value.'
    }
  };

  var answers = {};
  var started = false;

  function recommend() {
    if (answers.vehicle === 'sports' && answers.horizon !== 'short') return 'full-body';
    var score = 0;
    if (answers.driving === 'daily') score += 2;
    if (answers.driving === 'mixed') score += 1;
    if (answers.horizon === 'long') score += 2;
    if (answers.horizon === 'mid') score += 1;
    if (answers.vehicle !== 'sedan') score += 1;
    if (score >= 4 && answers.horizon === 'long') return 'full-body';
    if (score >= 2) return 'high-traffic';
    return 'highway';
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
      img.alt = 'Car finished at the Black Sheep studio in Sunnyvale';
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
    var SEL = '.proof-item, .section-head, .quiz-shell, .threat, .offer-card, .cta-bar .wrap, .photo-banner, .point, .reviews-note, .marquee, .step, .faq details, .final-panel, .final-logo';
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
