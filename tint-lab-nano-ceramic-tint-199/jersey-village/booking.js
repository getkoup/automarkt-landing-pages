// Thank-you page booking: "Book Now" opens this location's GHL calendar, and the windshield
// add-on appears only after GHL reports that a booking on that calendar is complete.
(() => {
  'use strict';
  const ORIGIN = 'https://api.leadconnectorhq.com';
  const section = document.querySelector('#booking');
  const frame = section.querySelector('iframe');
  const open = document.querySelector('#book-now');
  const addon = document.querySelector('#addon');
  const calendarId = section.dataset.calendarId;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const show = element => {
    element.hidden = false;
    element.focus({ preventScroll: true });
    element.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  };

  open.addEventListener('click', () => {
    if (!frame.src) frame.src = `${ORIGIN}/widget/booking/${calendarId}`;
    open.setAttribute('aria-expanded', 'true');
    show(section);
  });
  frame.addEventListener('load', () => { if (frame.src) section.classList.add('is-ready'); });

  window.addEventListener('message', event => {
    if (event.origin !== ORIGIN || event.source !== frame.contentWindow || !Array.isArray(event.data)) return;
    const [action, detail] = event.data;
    if (action === 'highlevel.setHeight' && Number(detail?.height) > 0) {
      frame.style.height = `${Math.ceil(Number(detail.height))}px`;
    }
    if (action === 'msgsndr-booking-complete' && detail?.calendarId === calendarId && addon.hidden) {
      open.hidden = true;
      document.querySelector('#booking-title').textContent = 'Your appointment';
      show(addon);
    }
  });

  // After a booking, GHL's calendar posts ["set-sticky-contacts", "_ud", "<json>", locationId, fingerprint].
  // The JSON holds the contact and the appointment it just created; keep only the IDs.
  const booked = { appointmentId: '', contactId: '' };
  window.addEventListener('message', event => {
    if (event.origin !== ORIGIN || event.source !== frame.contentWindow || !Array.isArray(event.data)) return;
    const [action, key, json] = event.data;
    if (action !== 'set-sticky-contacts' || key !== '_ud' || typeof json !== 'string') return;
    try {
      const data = JSON.parse(json);
      const appointment = data.appointment || {};
      booked.appointmentId = String(appointment.id || appointment._id || appointment.appointmentId || '');
      booked.contactId = String(data.id || data.contact_id || data.contactId || appointment.contactId || '');
    } catch { /* keep whatever we had */ }
  });

  const finish = id => {
    addon.querySelector('.addon-offer').hidden = true;
    const result = addon.querySelector(id);
    result.hidden = false;
    result.focus({ preventScroll: true });
  };
  // "Yes" asks this page's own api/addon to add the windshield line to the booked appointment.
  // The page says "added" only when that confirms; otherwise the customer is asked to call.
  const yes = addon.querySelector('#addon-yes');
  yes.addEventListener('click', async () => {
    yes.disabled = true;
    yes.firstChild.textContent = 'Adding… ';
    try {
      const response = await fetch('api/addon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ calendarId, ...booked }),
      });
      const result = await response.json().catch(() => ({}));
      finish(response.ok && result.ok ? '#addon-added' : '#addon-call');
    } catch {
      finish('#addon-call');
    }
  });
  addon.querySelector('#addon-no').addEventListener('click', () => finish('#addon-skipped'));
})();
