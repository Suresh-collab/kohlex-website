// Job applications with a CV file attached. Vercel runs this as a serverless function at
// /api/apply; the rest of the site stays static files. The contact form still goes through
// Web3Forms (src/lib/deliver.ts). Applications come here because Web3Forms' free plan does
// not carry attachments (decision of 14 December 2026, Questioner Asked/Decisions.html).
//
// Email goes out through Resend (https://resend.com) using its REST API, so there is no npm
// dependency. Settings live in the Vercel project's environment variables, never in page code:
//   RESEND_API_KEY  required; without it the function answers 503 "off" and sends nothing
//   APPLY_TO        inbox that receives applications (default ku3@kohlex.com)
//   APPLY_FROM      sender (default "Kohlex website <onboarding@resend.dev>"). Resend's test
//                   sender only delivers to the address that owns the Resend account; once
//                   kohlex.com is verified in Resend, set this to e.g. careers@kohlex.com.
//
// Vercel caps a function's request body at 4.5 MB, so the CV limit is 4 MB.

const MAX_BYTES = 4 * 1024 * 1024;
const TYPES = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};
const FIELDS = ['position', 'name', 'email', 'phone', 'city', 'experience', 'notice', 'portfolio', 'message', 'page'];
const REQUIRED = ['name', 'email', 'phone', 'city', 'experience'];

const reply = (status, body) => Response.json(body, { status });
const clean = (v, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export async function POST(request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return reply(503, { ok: false, reason: 'off' });

  let form;
  try {
    form = await request.formData();
  } catch {
    return reply(400, { ok: false, reason: 'failed', detail: 'Could not read the form (file too large?)' });
  }

  // Honeypot: bots fill the hidden "website" field. Pretend it worked.
  if (clean(form.get('website'))) return reply(200, { ok: true });

  const f = Object.fromEntries(FIELDS.map((n) => [n, clean(form.get(n))]));
  const missing = REQUIRED.filter((n) => !f[n]);
  if (missing.length) return reply(400, { ok: false, reason: 'failed', detail: `Missing: ${missing.join(', ')}` });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return reply(400, { ok: false, reason: 'failed', detail: 'Bad email' });

  const cv = form.get('cv');
  if (!cv || typeof cv === 'string' || cv.size === 0) return reply(400, { ok: false, reason: 'failed', detail: 'No CV file' });
  const ext = (cv.name.split('.').pop() || '').toLowerCase();
  if (!TYPES[ext]) return reply(400, { ok: false, reason: 'failed', detail: 'CV must be PDF, DOC or DOCX' });
  if (cv.size > MAX_BYTES) return reply(413, { ok: false, reason: 'failed', detail: 'CV is over 4 MB' });

  const position = f.position || 'General application';
  const safeName = f.name.replace(/[^\w .-]+/g, '').trim().replace(/\s+/g, '-') || 'applicant';
  const filename = `CV-${safeName}.${ext}`;
  const rows = [
    ['Position', position], ['Name', f.name], ['Email', f.email], ['Phone', f.phone], ['City', f.city],
    ['Experience (years)', f.experience], ['Notice period', f.notice || '(not given)'],
    ['LinkedIn / portfolio', f.portfolio || '(not given)'], ['Message', f.message || '(none)'],
    ['CV', `${filename} (${Math.round(cv.size / 1024)} KB, attached)`], ['Sent from', f.page || '/careers/'],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n');
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${rows
    .map(([k, v]) => `<tr><th align="left" valign="top" style="border-bottom:1px solid #ddd">${k}</th><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escape(v)}</td></tr>`)
    .join('')}</table>`;

  const content = Buffer.from(await cv.arrayBuffer()).toString('base64');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.APPLY_FROM || 'Kohlex website <onboarding@resend.dev>',
      to: [process.env.APPLY_TO || 'ku3@kohlex.com'],
      reply_to: f.email,
      subject: `Job application: ${position}: ${f.name}`.replace(/[\r\n]+/g, ' ').slice(0, 200),
      text,
      html,
      attachments: [{ filename, content, content_type: TYPES[ext] }],
    }),
    signal: AbortSignal.timeout(15000),
  }).catch((err) => ({ ok: false, status: 0, json: async () => ({ message: String(err) }) }));

  if (res.ok) return reply(200, { ok: true });
  const body = await res.json().catch(() => ({}));
  console.error('Resend failed', res.status, body);
  return reply(502, { ok: false, reason: 'failed', detail: `${res.status} ${body.message ?? ''}`.trim() });
}
