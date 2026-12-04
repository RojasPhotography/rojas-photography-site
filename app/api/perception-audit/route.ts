import { handleAuditSignup } from '@/app/lib/audit-signup';
import { escapeHtml, unsubscribeUrl, POSTAL_ADDRESS, SITE_URL } from '@/app/lib/newsletter-email';

// The Perception Audit (video page). source_page "video/perception-audit" marks them as
// video-interested for a future video newsletter; their welcome emails start the next morning.

const BOOKING_URL = 'https://Rojasheadshots.17hats.com/p#/scheduling/Yr1gBeiiQimD/s/115740';

export function POST(request: Request) {
  return handleAuditSignup(request, {
    pdfFile: 'perception-audit.pdf',
    attachmentName: 'The Perception Audit.pdf',
    campaign: 'perception-audit',
    sourcePage: 'video/perception-audit',
    subject: 'Your Perception Audit (question 3 is the hard one)',
    html: ({ first, pdfUrl, email }) => `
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
}
