import { readFile } from 'fs/promises';
import path from 'path';
import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { POST as subscribe } from '@/app/api/newsletter/subscribe/route';
import { escapeHtml, normalizeEmail, unsubscribeHeaders } from '@/app/lib/newsletter-email';

// Shared flow for our free worksheets (The Perception Audit, The First Impression Audit):
// always email the fillable PDF (attached, with a download link as backup, even to people already on the list),
// then add them to the newsletter through the normal signup path. source_page marks where they came from,
// and the subscribe route can delay their welcome emails (see DELAYED_WELCOME_SOURCES).

export type AuditConfig = {
  /** File in /public, e.g. "perception-audit.pdf" */
  pdfFile: string;
  attachmentName: string;
  /** Resend tag value */
  campaign: string;
  /** Newsletter source_page */
  sourcePage: string;
  subject: string;
  /** Email body; first name is already HTML-escaped */
  html: (args: { first: string; pdfUrl: string; email: string }) => string;
};

export async function handleAuditSignup(request: Request, cfg: AuditConfig) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 400 });
  }

  // Honeypot: bots fill this hidden field; pretend it worked.
  if (body.company_website) return NextResponse.json({ success: true });

  const email = normalizeEmail(body.email);
  const name = typeof body.name === 'string' ? body.name.trim().slice(0, 100) : '';
  if (!name) return NextResponse.json({ error: 'Please enter your first name.' }, { status: 400 });
  if (!email) return NextResponse.json({ error: 'Please enter a valid work email.' }, { status: 400 });

  // Same host the form was sent from, so preview deployments link to their own copy.
  const pdfUrl = new URL(`/${cfg.pdfFile}`, request.url).href;

  // Attach the fillable PDF too. The link in the email stays as a backup,
  // since some company mail filters strip attachments from senders they don't know.
  let attachment: { filename: string; content: Buffer } | null = null;
  try {
    attachment = {
      filename: cfg.attachmentName,
      content: await readFile(path.join(process.cwd(), 'public', cfg.pdfFile)),
    };
  } catch (err) {
    console.error(`${cfg.attachmentName} not found for attachment:`, err);
  }
  const first = escapeHtml(name.split(' ')[0]);

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: 'Alfonso & Niomi Rojas <alfonso@rojasphotography.net>',
      replyTo: ['alfonso@rojasphotography.net', 'niomi@rojasphotography.net'],
      to: email,
      headers: unsubscribeHeaders(email),
      tags: [{ name: 'campaign', value: cfg.campaign }],
      ...(attachment ? { attachments: [attachment] } : {}),
      subject: cfg.subject,
      html: cfg.html({ first, pdfUrl, email }),
    });
    if (error) throw error;
  } catch (err) {
    console.error(`${cfg.campaign} email failed:`, err);
    return NextResponse.json({ error: "We couldn't send it just now. Please try again in a minute." }, { status: 500 });
  }

  // Join the newsletter through the normal signup path (welcome sequence included).
  // Someone already subscribed gets a 409 there, which is fine: they still got the worksheet above.
  try {
    await subscribe(
      new Request(new URL('/api/newsletter/subscribe', request.url), {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, name, source_page: cfg.sourcePage }),
      }),
    );
  } catch (err) {
    console.error(`${cfg.campaign} newsletter signup failed:`, err);
  }

  return NextResponse.json({ success: true });
}
