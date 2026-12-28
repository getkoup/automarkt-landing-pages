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
