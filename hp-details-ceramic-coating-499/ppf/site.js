(function () {
  'use strict';

  function track(ev, data) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: ev }, data || {}));
  }

  /* ---------- Google reviews (HP Mobile Details LLC Google listing, verified 2026-11-06; exact excerpts, each with that reviewer's own photo) ---------- */
  var REVIEWS = [
    { who: 'Rafael Garcia', car: 'VW GTI', img: 'review-rafael-garcia.webp', text: 'Paint came out immaculate and the gloss is ridiculous. Pictures genuinely don’t do it justice. Straightforward, quick turnaround, and excellent work.' },
    { who: 'Wade Baldwin', car: 'Porsche Panamera', img: 'review-wade-baldwin.webp', text: 'Great, expert and professional service. Took my Porsche Panamera in for ceramic coating. Highly recommend these guys.' },
    { who: 'Christina Sheaks', car: '2026 Toyota RAV4', img: 'review-christina-sheaks.webp', text: 'Car looked shinier than the day I bought it. They were very responsive and kept me updated on the status. 10/10 recommend.' },
    { who: 'Gary Smith', car: 'Truck', img: 'review-gary-smith.webp', text: 'They are very professional and did a beautiful job. They did extensive prep work to prep my truck for the ceramic coating… it looks new again!' },
    { who: 'Arun Sidharrth', car: 'Toyota Camry', img: 'review-arun-sidharrth.webp', text: 'The final results exceeded my expectations—my car looks absolutely stunning!' },
    { who: 'Alex Hubble', car: 'Truck', img: 'review-alex-hubble.webp', text: 'Hector and his team are the truth! So glad I booked with them. … My truck had significant water marks, swirls and now it’s mirror finish all around!!' },
    { who: 'Kevin Ramirez', car: 'Acura', img: 'review-kevin-ramirez.webp', text: 'Great service. Beautiful shine. Gives your car a new look and new vibe. Great price for the work being done. 10/10 recommend.' }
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
        '<p>“' + esc(r.text) + '”</p><span class="who">' + esc(r.who) + '<small>' + esc(r.car) + ' · Google review</small></span></div></div>';
    };
    // Track is duplicated so the CSS marquee loops seamlessly.
    track$.innerHTML = REVIEWS.map(function (r) { return card(r, false); }).join('') +
      REVIEWS.map(function (r) { return card(r, true); }).join('');
  }

  /* ---------- Fit quiz ---------- */
  // Recommendations use HP's own services (hpdetails.com): PPF, ceramic coating, paint correction.
  var PKGS = {
    'highway': {
      title: 'Highway Protection Package',
      img: 'assets/media/quiz-camaro.webp',
      covers: ['Front bumper', 'Mirror caps', 'Door edges', 'Door cups', 'Windshield coating'],
      why: 'Your paint is in good shape, and this package already covers the spots that take the most hits. Lock it in for $599 and keep it that way.'
    },
    'coating': {
      title: 'Highway Protection + Ceramic Coating',
      img: 'assets/media/quiz-maserati.webp',
      covers: ['$599 PPF package', 'Ceramic coating on the rest of the paint'],
      why: 'Paint like yours deserves more than the high-hit spots. Film takes the impacts up front, and HP’s ceramic coating adds incredible levels of gloss and easier maintenance everywhere else. We will quote the coating with your package.'
    },
    'correction': {
      title: 'Paint Correction, then Highway Protection',
      img: 'assets/media/quiz-challenger.webp',
      covers: ['Paint correction first', '$599 PPF package', 'Windshield coating'],
      why: 'Film protects whatever is under it, so swirls should come out first. HP’s paint correction says goodbye to swirl marks, then the film goes on over clean paint. We will look at it in the shop and quote the correction with your package.'
    }
  };

  var answers = {};
  var started = false;

  function recommend() {
    if (answers.paint && answers.paint !== 'new') return 'correction';
    if (answers.vehicle === 'sports') return 'coating';
    if (answers.driving === 'weekend' && answers.vehicle !== 'sedan') return 'coating';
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
