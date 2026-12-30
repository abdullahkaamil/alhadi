const topics = {
 general: 'General enquiry', market: 'Market entry & sourcing', label: 'European private labelling', regulatory: 'Regulatory affairs'
};
const emailPattern = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
const buckets = new Map();
const WINDOW = 15 * 60 * 1000;
const MAX_BYTES = 16 * 1024;
const reply = (status, code, headers = {}) => Response.json({ ok: status === 200, code }, { status, headers: { 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers } });
const html = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function text(value, max, required = false, multiline = false) {
 if (typeof value !== 'string') return required || value != null ? null : '';
 const result = value.trim();
 if ((required && !result) || result.length > max || /\0/.test(result) || (!multiline && /[\r\n]/.test(result))) return null;
 return result;
}
async function readJson(request) {
 if (Number(request.headers.get('content-length')) > MAX_BYTES) throw new Error('size');
 const reader = request.body?.getReader();
 if (!reader) throw new Error('json');
 const chunks = []; let size = 0;
 while (true) {
  const {done, value} = await reader.read(); if (done) break;
  size += value.byteLength;
  if (size > MAX_BYTES) { await reader.cancel(); throw new Error('size'); }
  chunks.push(value);
 }
 const buffer = new Uint8Array(size); let offset = 0;
 for (const chunk of chunks) { buffer.set(chunk, offset); offset += chunk.byteLength; }
 try { return JSON.parse(new TextDecoder().decode(buffer)); } catch { throw new Error('json'); }
}
async function rateLimited(request, now, salt) {
 const ip = request.headers.get('cf-connecting-ip');
 // This is an edge-provided header in production. Do not trust X-Forwarded-For.
 if (!ip) return false;
 const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + ip));
 const key = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
 for (const [id, bucket] of buckets) if (bucket.until <= now) buckets.delete(id);
 const bucket = buckets.get(key);
 if (bucket && bucket.count >= 5) return true;
 if (bucket) bucket.count++;
 else {
  if (buckets.size >= 1000) buckets.delete(buckets.keys().next().value);
  buckets.set(key, {count:1, until:now + WINDOW});
 }
 return false;
}
export async function handleContact(request, env = {}, dependencies = {}) {
 if (request.method !== 'POST') return reply(405, 'method_not_allowed', {allow:'POST'});
 const origin = request.headers.get('origin');
 if ((origin && origin !== new URL(request.url).origin) || request.headers.get('sec-fetch-site') === 'cross-site') return reply(403, 'forbidden');
 if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return reply(415, 'invalid_content_type');
 let body;
 try { body = await readJson(request); } catch (error) { return reply(error.message === 'size' ? 413 : 400, 'invalid_request'); }
 if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(400, 'invalid_request');
 const name = text(body.name, 100, true), email = text(body.email, 254, true), company = text(body.company, 120), message = text(body.message, 5000, true, true);
 if (!name || !email || !emailPattern.test(email) || company === null || !message || message.length < 10 || (typeof body.service !== 'string' || !Object.hasOwn(topics, body.service)) || body.website) return reply(400, 'invalid_fields');
 const apiKey = env.BREVO_API_KEY;
 const sender = env.BREVO_SENDER_EMAIL || 'info@alhadipharma.com';
 const recipient = env.CONTACT_TO_EMAIL || 'info@alhadipharma.com';
 if (!apiKey || !emailPattern.test(sender) || !emailPattern.test(recipient)) return reply(503, 'unavailable');
 if (await rateLimited(request, dependencies.now?.() ?? Date.now(), apiKey)) return reply(429, 'rate_limited', {'retry-after':'900'});
 const id = typeof body.requestId === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(body.requestId) ? body.requestId : crypto.randomUUID();
 const topic = topics[body.service];
 const details = `Name: ${name}\nEmail: ${email}\nCompany: ${company || 'Not provided'}\nService: ${topic}\nLanguage: ${body.locale === 'fa' ? 'Persian' : body.locale === 'de' ? 'German' : 'English'}\n\n${message}`;
 const payload = {
  sender: {email:sender, name:'ALHADI PHARMA'},
  to: [{email:recipient, name:'ALHADI PHARMA'}],
  replyTo: {email, name},
  subject: `Website enquiry: ${topic}`,
  textContent: details,
  htmlContent: `<h2>New ALHADI PHARMA website enquiry</h2><pre style="font:16px/1.6 Arial,sans-serif;white-space:pre-wrap">${html(details)}</pre>`,
  tags: ['website-enquiry'], headers: {IdempotencyKey:id}
 };
 try {
  const response = await (dependencies.fetch ?? fetch)('https://api.brevo.com/v3/smtp/email', {
   method:'POST', headers:{'api-key':apiKey,'content-type':'application/json',accept:'application/json'},
   body:JSON.stringify(payload), signal:AbortSignal.timeout(12000)
  });
  if (response.status !== 201) { await response.body?.cancel(); return reply(502, 'delivery_failed'); }
  const data = await response.json();
  if (!data || typeof data.messageId !== 'string' || !data.messageId) return reply(502, 'delivery_failed');
  return reply(200, 'sent');
 } catch { return reply(502, 'delivery_failed'); }
}
