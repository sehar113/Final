// POST /api/contact: sends website enquiries by email over SMTP.
// SMTP settings come from environment variables (.env.local locally, Vercel > Settings > Environment Variables in production).
// Never put the SMTP password in code.

import nodemailer from 'nodemailer';
import { getRegion } from '../../../data/regions';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < LIMIT.windowMs);
  list.push(now);
  hits.set(ip, list);
  return list.length > LIMIT.max;
}

const clean = (v, max = 200) => String(v ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_request' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (body.website) return Response.json({ ok: true });

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) return Response.json({ ok: false, error: 'too_many_requests' }, { status: 429 });

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const company = clean(body.company, 160);
  const service = clean(body.service, 160);
  const subject = clean(body.subject, 160) || 'Website enquiry';
  const message = String(body.message ?? '').trim().slice(0, 5000);
  const page = clean(body.page, 300);
  const utm = clean(body.utm, 300);

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message || body.consent !== true) {
    return Response.json({ ok: false, error: 'missing_fields' }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT = '465', SMTP_USER, SMTP_PASS, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('[contact] SMTP environment variables are not set');
    return Response.json({ ok: false, error: 'not_configured' }, { status: 500 });
  }

  const region = getRegion(clean(body.regionId, 20) || 'global');
  const to = CONTACT_TO || region.email || SMTP_USER;
  const port = Number(SMTP_PORT);

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // SSL/TLS on 465, STARTTLS on 587
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const text = [
    `New enquiry from the Absolute Solutions website`,
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company: ${company}` : null,
    service ? `Service: ${service}` : null,
    `Region: ${region.name} (${region.id.toUpperCase()})`,
    page ? `Page: ${page}` : null,
    utm ? `UTM: ${utm}` : null,
    '',
    'Message:',
    message,
  ]
    .filter((x) => x !== null)
    .join('\n');

  try {
    await transporter.sendMail({
      from: `"Absolute Solutions Website" <${CONTACT_FROM || SMTP_USER}>`,
      to,
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `[${region.shortLabel}] ${subject} (${name}${company ? `, ${company}` : ''})`,
      text,
    });
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[contact] sendMail failed:', err?.message);
    return Response.json({ ok: false, error: 'send_failed' }, { status: 502 });
  }
}
