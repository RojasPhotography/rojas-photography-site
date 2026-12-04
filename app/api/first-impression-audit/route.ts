import { handleAuditSignup } from '@/app/lib/audit-signup';
import { escapeHtml, unsubscribeUrl, POSTAL_ADDRESS, SITE_URL } from '@/app/lib/newsletter-email';

// The First Impression Audit (homepage + /first-impression-audit). source_page "first-impression-audit"
// keeps these signups segmentable; their welcome emails start the next morning.

export function POST(request: Request) {
  return handleAuditSignup(request, {
    pdfFile: 'first-impression-audit.pdf',
    attachmentName: 'The First Impression Audit.pdf',
    campaign: 'first-impression-audit',
    sourcePage: 'first-impression-audit',
    subject: 'Your First Impression Audit (question 5 is the honest one)',
    html: ({ first, pdfUrl, email }) => `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #333; background: #ffffff;">
          <div style="background-color: #0f2e1e; padding: 24px 40px; text-align: center;">
            <img src="${SITE_URL}/images/Rojas%20Photography%20Logo%2024.6.png" alt="Rojas Photography" style="height: 44px; width: auto;" />
          </div>
          <div style="padding: 36px 40px 28px;">
            <h1 style="color: #0f2e1e; font-size: 24px; line-height: 1.3; margin: 0 0 16px;">Here's your First Impression Audit, ${first}.</h1>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 16px; color: #444;">Your copy is attached to this email. It's a fillable PDF, so you can check the boxes and type your answers right into it, or print it and write. Pull up your website and LinkedIn, and give it about 10 minutes. It's even better with a coworker.</p>
            <p style="margin: 0 0 28px;">
              <a href="${pdfUrl}" style="display: inline-block; background: #1F6B4D; color: #ffffff; text-decoration: none; font-family: Arial, sans-serif; font-weight: bold; font-size: 16px; padding: 14px 28px; border-radius: 999px;">Download the First Impression Audit</a>
            </p>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 16px; color: #444;">A heads-up: question 5 is the one people squirm at. Put your website next to your top competitor's and be honest about who looks like the safer choice.</p>
            <div style="background-color: #eef5f1; border-radius: 12px; padding: 24px 28px; margin: 28px 0;">
              <p style="font-size: 16px; line-height: 1.7; margin: 0 0 16px; color: #333;">When you're done, count your Not yets. If one part stands out, bring your answers to a free discovery call with us. We'll tell you honestly where we'd start, even if the answer is "not yet." No pitch, just a conversation.</p>
              <a href="${SITE_URL}/discovery-call" style="color: #0f2e1e; font-family: Arial, sans-serif; font-weight: bold; font-size: 15px;">Book a Free Discovery Call &rarr;</a>
            </div>
            <p style="font-size: 16px; line-height: 1.7; margin: 0; color: #444;">Alfonso &amp; Niomi</p>
          </div>
          <div style="padding: 20px 40px; border-top: 1px solid #eee; font-family: Arial, sans-serif; font-size: 12px; color: #888; line-height: 1.6;">
            You're receiving this because you requested The First Impression Audit at rojasphotography.net. You'll also get our monthly newsletter.
            <a href="${unsubscribeUrl(email)}" style="color: #888;">Unsubscribe</a>.<br/>
            Rojas Photography &middot; ${escapeHtml(POSTAL_ADDRESS)}
          </div>
        </div>`,
  });
}
