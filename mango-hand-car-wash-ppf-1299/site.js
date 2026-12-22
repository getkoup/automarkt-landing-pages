// Content stays visible without JavaScript. Motion only adds optional entrances:
// elements below the first screen get [data-reveal] (hidden by page.css only when motion is
// allowed) and ".in" when they scroll into view. Grid children are staggered.
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) return;
  const fold = window.innerHeight * 0.92;
  const groups = ['.studio-trust > div', '.process-list > li', '.benefit-grid > .benefit', '.value-rows > div',
    '.why-grid > .reason', '.portfolio-grid > figure', '.faq-list > details'];
  const singles = '.section-heading, .studio-statement > figure, .studio-copy > .eyebrow, .studio-copy > h2, ' +
    '.studio-copy > .hero-buttons, .value-card > .button, .quote-copy, .quote-actions, .review-stage';
  const delays = new Map();
  groups.forEach(selector => document.querySelectorAll(selector).forEach(element => {
    const index = [...element.parentElement.children].indexOf(element);
    delays.set(element, Math.min(index, 6) * 90);
  }));
  document.querySelectorAll(singles).forEach(element => delays.set(element, 0));

  // The $1,299 in the price breakdown counts down from the $2,000 total as it appears.
  const money = amount => `$${amount.toLocaleString('en-US')}`;
  const countDown = (element, delay) => {
    const from = 2000, to = 1299, duration = 1100;
    let start;
    element.textContent = money(from);
    const step = now => {
      start ??= now;
      const t = Math.min(1, (now - start) / duration);
      element.textContent = money(Math.round(from + (to - from) * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    setTimeout(() => requestAnimationFrame(step), delay + 250);
  };

  const reveals = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      reveals.unobserve(target);
      const delay = delays.get(target) || 0;
      target.classList.add('in');
      if (target.matches('.value-price')) countDown(target.querySelector('dd'), delay);
      // Hand the element back to its normal styles (hover effects) once the entrance is done.
      setTimeout(() => { target.removeAttribute('data-reveal'); target.style.removeProperty('--d'); }, delay + 1300);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  for (const [element, delay] of delays) {
    if (element.getBoundingClientRect().top < fold) continue;   // already on screen: leave as is
    element.setAttribute('data-reveal', '');
    if (delay) element.style.setProperty('--d', `${delay}ms`);
    reveals.observe(element);
  }
})();

// GHL forms: make each form clickable as soon as GHL's app inside it has started ("iframeLoaded").
// form_embed.js waits for an extra resize message before doing this, and a form whose height never
// changes may never send one, leaving it unclickable. Fallback: 4 s after the form frame's load event.
(() => {
  const ORIGIN = 'https://api.leadconnectorhq.com';
  const frames = [...document.querySelectorAll('iframe.ghl-form-frame')];
  const sized = new WeakSet();
  const ready = frame => frame.classList.add('is-ready');
  // Keep the frame at least as tall as the whole form, so the form never scrolls inside it.
  // GHL reports the form's height and width in the form's own pixels; scale by the real frame
  // width in case the form is rendered at a different size from the page.
  // On phones, add 12% headroom: some browsers draw the form larger than the height GHL
  // reports (user report 2026-11-21), and the extra space reads as card padding.
  const phone = matchMedia('(max-width: 760px)');
  const fit = (frame, height, width) => {
    const scale = Math.max(1, width > 0 ? frame.clientWidth / width : 1, phone.matches ? 1.12 : 1);
    frame.style.minHeight = `${Math.ceil(height * scale) + 5}px`;
  };
  // Ask GHL's resizer inside the form to measure again; it answers only if the height changed.
  const remeasure = frame => frame.contentWindow?.postMessage('[iFrameSizer]resize', ORIGIN);
  window.addEventListener('message', event => {
    if (event.origin !== ORIGIN) return;
    const frame = frames.find(f => f.contentWindow === event.source);
    if (!frame) return;
    const size = typeof event.data === 'string' && event.data.match(/^\[iFrameSizer\][^:]*:(\d+(?:\.\d+)?):(\d+(?:\.\d+)?):/);
    if (size) {
      sized.add(frame);
      fit(frame, Number(size[1]), Number(size[2]));
      return;
    }
    // GHL posts this as ["iframeLoaded"]; accept the bare string too.
    const action = Array.isArray(event.data) ? event.data[0] : event.data;
    if (action !== 'iframeLoaded') return;
    ready(frame);
    // If GHL's resizer never attached to this frame, attach it with form_embed.js's own options.
    setTimeout(() => {
      if (sized.has(frame) || typeof window.iFrameResize !== 'function') return;
      window.iFrameResize({ checkOrigin: false, scrolling: true, heightCalculationMethod: 'offset', autoResize: true, sizeHeight: true }, frame);
    }, 2000);
    // Catch text or layout that grows after the first measurement.
    [1500, 4000, 8000].forEach(ms => setTimeout(() => remeasure(frame), ms));
  });
  frames.forEach(frame => frame.addEventListener('load', () => setTimeout(() => ready(frame), 4000), { once: true }));
})();
