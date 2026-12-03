import { readFile } from 'fs/promises';
import path from 'path';
import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { POST as subscribe } from '../newsletter/subscribe/route';
import { escapeHtml, normalizeEmail, unsubscribeHeaders, unsubscribeUrl, POSTAL_ADDRESS, SITE_URL } from '@/app/lib/newsletter-email';

// The Perception Audit: always email the worksheet (even to people already on the list),
// then add them to the newsletter through the normal signup path, which starts the welcome sequence.
// source_page "video/perception-audit" marks them as video-interested for a future video newsletter.

const BOOKING_URL = 'https://Rojasheadshots.17hats.com/p#/scheduling/Yr1gBeiiQimD/s/115740';
const SOURCE_PAGE = 'video/perception-audit';

export async function POST(request: Request) {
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
  const pdfUrl = new URL('/perception-audit.pdf', request.url).href;

  // Attach the fillable PDF too. The link in the email stays as a backup,
  // since some company mail filters strip attachments from senders they don't know.
  let attachment: { filename: string; content: Buffer } | null = null;
  try {
    attachment = {
      filename: 'The Perception Audit.pdf',
      content: await readFile(path.join(process.cwd(), 'public', 'perception-audit.pdf')),
    };
  } catch (err) {
    console.error('Perception Audit PDF not found for attachment:', err);
  }
  const first = escapeHtml(name.split(' ')[0]);

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: 'Alfonso & Niomi Rojas <alfonso@rojasphotography.net>',
      replyTo: ['alfonso@rojasphotography.net', 'niomi@rojasphotography.net'],
      to: email,
      headers: unsubscribeHeaders(email),
      tags: [{ name: 'campaign', value: 'perception-audit' }],
      ...(attachment ? { attachments: [attachment] } : {}),
      subject: 'Your Perception Audit (question 3 is the hard one)',
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #333; background: #ffffff;">
          <div style="background-color: #0f3d2a; padding: 24px 40px; text-align: center;">
            <img src="${SITE_URL}/images/Rojas%20Photography%20Logo%2024.6.png" alt="Rojas Photography" style="height: 44px; width: auto;" />
          </div>
          <div style="padding: 36px 40px 28px;">
            <h1 style="color: #0f3d2a; font-size: 24px; line-height: 1.3; margin: 0 0 16px;">Here's your Perception Audit, ${first}.</h1>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 16px; color: #444;">Your copy is attached to this email. It's a fillable PDF, so you can type your answers right into it, or print it and write. Set aside about 20 quiet minutes, or sit down with your team. The answers that feel uncomfortable are usually the most useful.</p>
            <p style="margin: 0 0 28px;">
              <a href="${pdfUrl}" style="display: inline-block; background: #1F6B4D; color: #ffffff; text-decoration: none; font-family: Arial, sans-serif; font-weight: bold; font-size: 16px; padding: 14px 28px; border-radius: 999px;">Download the Perception Audit</a>
            </p>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 16px; color: #444;">A heads-up: most people find question 3 the hardest. Start there if you only have five minutes.</p>
            <div style="background-color: #f5f0ea; border-radius: 12px; padding: 24px 28px; margin: 28px 0;">
              <p style="font-size: 16px; line-height: 1.7; margin: 0 0 16px; color: #333;">When you're done, bring your answers to a free 20-minute call with us. We'll go over what they point to, or talk through a video project you already have in mind. No pitch, just a conversation.</p>
              <a href="${BOOKING_URL}" style="color: #0f3d2a; font-family: Arial, sans-serif; font-weight: bold; font-size: 15px;">Let's Talk About Your Story &rarr;</a>
            </div>
            <p style="font-size: 16px; line-height: 1.7; margin: 0; color: #444;">Alfonso &amp; Niomi</p>
          </div>
          <div style="padding: 20px 40px; border-top: 1px solid #eee; font-family: Arial, sans-serif; font-size: 12px; color: #888; line-height: 1.6;">
            You're receiving this because you requested The Perception Audit at rojasphotography.net. You'll also get our monthly newsletter.
            <a href="${unsubscribeUrl(email)}" style="color: #888;">Unsubscribe</a>.<br/>
            Rojas Photography &middot; ${escapeHtml(POSTAL_ADDRESS)}
          </div>
        </div>`,
    });
    if (error) throw error;
  } catch (err) {
    console.error('Perception Audit email failed:', err);
    return NextResponse.json({ error: "We couldn't send the audit just now. Please try again in a minute." }, { status: 500 });
  }

  // Join the newsletter through the normal signup path (welcome sequence included).
  // Someone already subscribed gets a 409 there, which is fine: they still got the audit above.
  try {
    await subscribe(
      new Request(new URL('/api/newsletter/subscribe', request.url), {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ email, name, source_page: SOURCE_PAGE }),
      }),
    );
  } catch (err) {
    console.error('Perception Audit newsletter signup failed:', err);
  }

  return NextResponse.json({ success: true });
}
