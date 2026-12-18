(() => {
  const track = document.querySelector('#review-track');
  const list = track?.querySelector('.review-list');
  const controls = document.querySelector('.review-controls');
  if (!list || !controls || list.children.length < 2) return;

  // A second copy keeps the row continuous without repeating links in the tab order.
  const copy = list.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.querySelectorAll('a').forEach(link => link.tabIndex = -1);
  track.append(copy);

  const motion = controls.querySelector('.review-motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches;
  let visible = false;
  let hovering = false;
  let touching = false;
  let drag = null;
  let timer = 0;
  let frame = 0;
  const cycleWidth = () => list.getBoundingClientRect().width;

  function stop() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
  }

  function resume(delay = 0) {
    stop();
    if (paused || !visible || hovering || touching || drag || track.matches(':focus-within')) return;
    timer = setTimeout(() => {
      const width = cycleWidth();
      const inset = parseFloat(getComputedStyle(track).paddingLeft);
      let position = track.scrollLeft;
      let last = performance.now();
      function advance(now) {
        position += 26 * Math.max(0, Math.min(50, now - last)) / 1000;
        last = now;
        // Wrap only when the copy fills the left gutter too.
        if (position >= width + inset) position -= width;
        track.scrollLeft = position;
        frame = requestAnimationFrame(advance);
      }
      frame = requestAnimationFrame(advance);
    }, delay);
  }

  function setPaused(value) {
    paused = value;
    motion.classList.toggle('paused', paused);
    motion.setAttribute('aria-label', paused ? 'Start automatic scrolling' : 'Pause automatic scrolling');
    resume();
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resume();
  }).observe(track);
  new ResizeObserver(() => resume()).observe(track);
  reduced.addEventListener('change', () => setPaused(reduced.matches));
  motion.addEventListener('click', () => setPaused(!paused));
  track.addEventListener('focusin', stop);
  track.addEventListener('focusout', () => resume(2500));
  track.addEventListener('wheel', () => resume(2500), { passive: true });

  // Let the browser handle touch momentum, vertical page scrolling and pinch zoom.
  track.addEventListener('touchstart', () => {
    touching = true;
    stop();
  }, { passive: true });
  function releaseTouch(event) {
    touching = event.touches.length > 0;
    resume(2500);
  }
  track.addEventListener('touchend', releaseTouch, { passive: true });
  track.addEventListener('touchcancel', releaseTouch, { passive: true });

  // Narrow desktop previews send mouse events even when they look like a phone.
  track.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hovering = true;
    stop();
  });
  track.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    hovering = false;
    resume(2500);
  });
  track.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    event.preventDefault();
    stop();
    drag = { id: event.pointerId, x: event.clientX, left: track.scrollLeft, width: cycleWidth() };
  });
  track.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    const distance = drag.x - event.clientX;
    if (Math.abs(distance) < 4 && !track.hasPointerCapture(drag.id)) return;
    track.setPointerCapture(drag.id);
    track.classList.add('is-dragging');
    const left = drag.left + distance;
    track.scrollLeft = left < 0 ? left + drag.width : left;
  });
  function endDrag(event) {
    if (event.pointerId !== drag?.id) return;
    drag = null;
    track.classList.remove('is-dragging');
    resume(2500);
  }
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  track.addEventListener('lostpointercapture', endDrag);

  function move(key) {
    const width = cycleWidth();
    const count = list.children.length;
    const step = width / count;
    // Land on the next edge in the requested direction, allowing for fractional pixels.
    const left = track.scrollLeft;
    let index = key === 'ArrowLeft'
      ? Math.ceil((left - 1) / step) - 1
      : Math.floor((left + 1) / step) + 1;
    if (key === 'Home') index = 0;
    if (key === 'End') index = count - 1;
    if (index < 0) {
      track.scrollLeft += width;
      index += count;
    } else if (index >= count && left >= width - 1) {
      track.scrollLeft -= width;
      index -= count;
    }
    resume(2500);
    track.scrollTo({ left: index * step, behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  controls.addEventListener('click', event => {
    const button = event.target.closest('[data-review-step]');
    if (button) move(button.dataset.reviewStep === '1' ? 'ArrowRight' : 'ArrowLeft');
  });
  track.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    move(event.key);
  });
  controls.hidden = false;
  setPaused(paused);
})();
