// POST <location>/199/api/addon  {calendarId, appointmentId, contactId}
// Adds the front windshield add-on line to an appointment that was just booked on one of this
// project's three $199 calendars. Each location's GHL private integration token lives only in
// this Netlify project's environment variables, never in the page.
const API = 'https://services.leadconnectorhq.com';
const LINE = 'ADD-ON: Front windshield $99 (usually $200), due at visit. Added on the thank-you page after booking.';
const MAX_AGE_MS = 30 * 60 * 1000;   // only bookings made in the last 30 minutes
const CALENDARS = {
  dpuy1RJG2Pwqt3D4KRxo: 'TINTLAB_GHL_TOKEN_JERSEY_VILLAGE',   // Jersey Village: TINT $199
  '6mOC5dPgOebbMKGhBx6u': 'TINTLAB_GHL_TOKEN_MEMORIAL',       // Memorial: TINT $199 Summer Special.
  DkqzXOth9Sl5heBXHR0I: 'TINTLAB_GHL_TOKEN_GALLERIA',         // Galleria: Tint 199 Galleria
};
const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export default async request => {
  if (request.method !== 'POST') return reply(405, { ok: false });
  const text = await request.text();
  if (text.length > 2000) return reply(413, { ok: false });
  let input;
  try { input = JSON.parse(text); } catch { return reply(400, { ok: false }); }
  const { calendarId, appointmentId, contactId } = input ?? {};
  const token = Object.hasOwn(CALENDARS, calendarId) ? process.env[CALENDARS[calendarId]] : undefined;
  if (!token) return reply(400, { ok: false, reason: 'unknown calendar' });
  if (!/^[A-Za-z0-9]{10,40}$/.test(appointmentId ?? '')) return reply(400, { ok: false, reason: 'no appointment id' });

  const call = async (method, body) => {
    const response = await fetch(`${API}/calendars/events/appointments/${appointmentId}`, {
      method, signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${token}`, Version: '2021-04-15', Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}) },
      body: body && JSON.stringify(body),
    });
    return [response.status, await response.json().catch(() => ({}))];
  };
  try {
    const [status, data] = await call('GET');
    const appointment = data.appointment;
    if (status !== 200 || !appointment) return reply(404, { ok: false, reason: 'appointment not found' });
    if (appointment.calendarId !== calendarId) return reply(403, { ok: false, reason: 'wrong calendar' });
    if (contactId && appointment.contactId !== contactId) return reply(403, { ok: false, reason: 'wrong contact' });
    if (!(Date.now() - Date.parse(appointment.dateAdded) <= MAX_AGE_MS)) return reply(403, { ok: false, reason: 'booking too old' });
    const existing = String(appointment.description ?? appointment.notes ?? '').trim();
    if (existing.includes(LINE)) return reply(200, { ok: true, already: true });
    const description = existing ? `${existing}\n\n${LINE}` : LINE;   // keep anything already there
    const [updated] = await call('PUT', { description });
    if (updated >= 300) return reply(502, { ok: false, reason: 'update failed' });
    const [, check] = await call('GET');
    const saved = String(check.appointment?.description ?? '').includes(LINE);
    return reply(saved ? 200 : 502, { ok: saved });
  } catch {
    return reply(502, { ok: false, reason: 'GHL did not answer' });
  }
};
