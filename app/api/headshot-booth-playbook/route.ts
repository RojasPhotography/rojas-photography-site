import { handleAuditSignup } from '@/app/lib/audit-signup';
import { escapeHtml, unsubscribeUrl, POSTAL_ADDRESS, SITE_URL } from '@/app/lib/newsletter-email';

// The Headshot Booth Playbook (free guide for event organizers on /headshot-booth).
// source_page "headshot-booth-playbook" keeps these signups segmentable;
// their welcome emails start the next morning.

export function POST(request: Request) {
  return handleAuditSignup(request, {
    pdfFile: 'headshot-booth-playbook.pdf',
    attachmentName: 'The Headshot Booth Playbook.pdf',
    campaign: 'headshot-booth-playbook',
    sourcePage: 'headshot-booth-playbook',
    subject: 'Your booth playbook (start with page 2)',
    html: ({ first, pdfUrl, email }) => `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #333; background: #ffffff;">
          <div style="background-color: #0f2e1e; padding: 24px 40px; text-align: center;">
            <img src="${SITE_URL}/images/Rojas%20Photography%20Logo%2024.6.png" alt="Rojas Photography" style="height: 44px; width: auto;" />
          </div>
          <div style="padding: 36px 40px 28px;">
            <h1 style="color: #0f2e1e; font-size: 24px; line-height: 1.3; margin: 0 0 16px;">Here's your booth playbook, ${first}.</h1>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 16px; color: #444;">It's attached to this email. If you only have five minutes, start with page 2. The emails, the social post and the stage announcement are already written. Add your event details and send them.</p>
            <p style="margin: 0 0 28px;">
              <a href="${pdfUrl}" style="display: inline-block; background: #1F6B4D; color: #ffffff; text-decoration: none; font-family: Arial, sans-serif; font-weight: bold; font-size: 16px; padding: 14px 28px; border-radius: 999px;">Download the playbook</a>
            </p>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 16px; color: #444;">Worried about the budget? Page 3 has an email you can send to a sponsor.</p>
            <div style="background-color: #eef5f1; border-radius: 12px; padding: 24px 28px; margin: 28px 0;">
              <p style="font-size: 16px; line-height: 1.7; margin: 0 0 16px; color: #333;">Have a date in mind? Tell us a little about your event and we'll let you know if we're open.</p>
              <a href="${SITE_URL}/contact-quote" style="color: #0f2e1e; font-family: Arial, sans-serif; font-weight: bold; font-size: 15px;">Check your event date &rarr;</a>
            </div>
            <p style="font-size: 16px; line-height: 1.7; margin: 0; color: #444;">Alfonso &amp; Niomi</p>
          </div>
          <div style="padding: 20px 40px; border-top: 1px solid #eee; font-family: Arial, sans-serif; font-size: 12px; color: #888; line-height: 1.6;">
            You're receiving this because you requested The Headshot Booth Playbook at rojasphotography.net. You'll also get our monthly newsletter.
            <a href="${unsubscribeUrl(email)}" style="color: #888;">Unsubscribe</a>.<br/>
            Rojas Photography &middot; ${escapeHtml(POSTAL_ADDRESS)}
          </div>
        </div>`,
  });
}
