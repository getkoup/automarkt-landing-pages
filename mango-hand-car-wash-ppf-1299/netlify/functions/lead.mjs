// POST /1299-ppf/api/lead  {name, phone, year, car, website, query}
// Vehicles from MIN_YEAR on become leads in Mango's GHL. Older ones are never sent to GHL: they are
// saved only in this Netlify project's Forms list. Anything GHL fails to take is saved there too.
// The GHL token lives only in this Netlify project's environment variables (MANGO_GHL_TOKEN).
export const MIN_YEAR = 2023;
const OLDEST_YEAR = 1900;
const GHL = 'https://services.leadconnectorhq.com';
const LOCATION = 'todSFcSuIugBi4Ef9kmv';
const CAR_FIELD = '0r1JpR1sTyShhunYqUOy';   // "Car Details"
const SOURCE = 'PPF (Meta) - 1299';
const TAGS = ['ppf', '$1299', 'website', '1299 website ppf'];   // the last one starts the GHL workflow
const SAVED_FORM = 'ppf-1299-saved-leads';  // the hidden form in index.html
const AD_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'fbclid', 'gclid'];

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const clean = (value, max) => typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';

function toE164(value) {
  const raw = clean(value, 40);
  const digits = raw.replace(/\D/g, '');
  if (raw.startsWith('+') && !digits.startsWith('1')) return /^[2-9]\d{7,14}$/.test(digits) ? `+${digits}` : null;
  const us = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(us) ? `+1${us}` : null;
}

async function ghl(path, body, timeout) {
  const response = await fetch(`${GHL}${path}`, {
    method: 'POST', signal: AbortSignal.timeout(timeout),
    headers: { Authorization: `Bearer ${process.env.MANGO_GHL_TOKEN}`, Version: '2021-07-28',
      Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`GHL ${path.split('/').pop()} answered ${response.status}`);
  return response.json().catch(() => ({}));
}

async function sendToGhl(lead) {
  if (!process.env.MANGO_GHL_TOKEN) throw new Error('MANGO_GHL_TOKEN is not set');
  // No tags here: on an existing contact, upsert would replace the tags it already has.
  const { contact } = await ghl('/contacts/upsert', {
    locationId: LOCATION, name: lead.name, phone: lead.phone, source: SOURCE,
    customFields: [{ id: CAR_FIELD, fieldValue: lead.vehicle }],
  }, 4000);
  if (!contact?.id) throw new Error('GHL returned no contact');
  const [tagged, noted] = await Promise.allSettled([
    ghl(`/contacts/${contact.id}/tags`, { tags: TAGS }, 3000),
    ghl(`/contacts/${contact.id}/notes`, { body: `$1,299 page lead: ${lead.vehicle}${lead.ad ? `\n${lead.ad}` : ''}` }, 3000),
  ]);
  if (noted.status === 'rejected') console.error('Note not added:', noted.reason?.message);
  if (tagged.status === 'rejected') throw new Error(`Contact is in GHL, but its tags failed: ${tagged.reason?.message}`);
}

async function saveWithUs(lead, reason) {
  const response = await fetch(`${process.env.URL}/`, {
    method: 'POST', signal: AbortSignal.timeout(4000),
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'form-name': SAVED_FORM, reason, name: lead.name, phone: lead.phone,
      year: String(lead.year), vehicle: lead.vehicle, ad: lead.ad }).toString(),
  });
  if (!response.ok) throw new Error(`Netlify Forms answered ${response.status}`);
}

export default async request => {
  if (request.method !== 'POST') return reply(405, { ok: false });
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415, { ok: false });
  const text = await request.text();
  if (text.length > 6000) return reply(413, { ok: false });
  let input;
  try { input = JSON.parse(text); } catch { return reply(400, { ok: false }); }

  const name = clean(input?.name, 100), car = clean(input?.car, 100), phone = toE164(input?.phone);
  const year = /^\d{4}$/.test(String(input?.year ?? '')) ? Number(input.year) : 0;
  const invalid = !name ? 'name' : !phone ? 'phone'
    : year < OLDEST_YEAR || year > new Date().getFullYear() + 2 ? 'year' : !car ? 'car' : null;
  if (invalid) return reply(400, { ok: false, field: invalid });

  const query = new URLSearchParams(clean(input.query, 3000));
  const ad = AD_PARAMS.filter(key => query.get(key)).map(key => `${key}=${clean(query.get(key), 300)}`).join('\n');
  const lead = { name, phone, year, vehicle: `${year} ${car}`, ad };

  let reason = null;
  if (year < MIN_YEAR) reason = `Older than ${MIN_YEAR}: not sent to GHL`;
  else if (clean(input.website, 200)) reason = 'Possible spam: not sent to GHL';   // hidden field was filled
  else {
    try { await sendToGhl(lead); } catch (error) {
      console.error('GHL delivery failed:', error.message);
      reason = `ADD TO GHL BY HAND. ${error.message}`;
    }
  }
  if (reason) {
    try { await saveWithUs(lead, reason); } catch (error) {
      console.error('Saving with us failed:', error.message);
      return reply(502, { ok: false });
    }
  }
  return reply(200, { ok: true, eligible: year >= MIN_YEAR });
};

export const config = { path: '/api/lead' };
