import { getSupabase } from '@/app/lib/supabase-server';
import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { isAdmin } from '@/app/lib/newsletter-auth';
import { escapeHtml, normalizeEmail, unsubscribeHeaders, unsubscribeUrl, POSTAL_ADDRESS } from '@/app/lib/newsletter-email';

const SOURCE_PATTERN = /^[a-z0-9\/_-]{1,80}$/i;

// People who sign up through the Perception Audit get the audit right away (sent by
// /api/perception-audit), so their welcome series starts the next morning instead of
// landing on top of it. Plain newsletter signups still get the welcome email immediately.
const DELAYED_WELCOME_SOURCES = new Set(['video/perception-audit', 'first-impression-audit', 'headshot-booth-playbook', 'booth-traffic-playbook']);

/** 9:00 AM Pacific tomorrow, as a Date (handles daylight saving). */
function tomorrowMorningPacific(hour = 9): Date {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const [m, d, y] = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(tomorrow).split('/').map(Number);
  const laHour = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', hourCycle: 'h23' });
  for (const offset of [7, 8]) {
    const candidate = new Date(Date.UTC(y, m - 1, d, hour + offset));
    if (Number(laHour.format(candidate)) === hour) return candidate;
  }
  return new Date(Date.UTC(y, m - 1, d, hour + 8));
}

export async function POST(request: Request) {
  try {
    const supabase = getSupabase();
    const resend = new Resend(process.env.RESEND_API_KEY);
    const body = await request.json();

    // Honeypot: real people never see or fill this field; bots do. Pretend it worked.
    if (body.company_website) {
      return NextResponse.json({ success: true, message: 'Subscribed successfully' });
    }

    const email = normalizeEmail(body.email);
    if (!email) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    const name: string | null =
      typeof body.name === 'string' && body.name.trim() ? body.name.trim().slice(0, 100) : null;
    let source_page: string | null =
      typeof body.source_page === 'string' && SOURCE_PATTERN.test(body.source_page) ? body.source_page : null;

    // Only a signed-in admin can add someone without triggering the welcome sequence
    if (source_page === 'admin-manual-add' && !(await isAdmin())) source_page = 'website';

    // Flood guard: a real website never gets dozens of signups in a few minutes.
    // If it does, a bot is feeding in addresses, so stop sending emails to strangers.
    if (source_page !== 'admin-manual-add') {
      const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const { count: recent } = await supabase
        .from('subscribers')
        .select('id', { count: 'exact', head: true })
        .gte('subscribed_at', since);
      if ((recent ?? 0) >= 20) {
        console.error('Signup flood guard triggered');
        return NextResponse.json({ error: 'Too many signups right now. Please try again in a few minutes.' }, { status: 429 });
      }
    }

    // Check if already subscribed
    const { data: existing } = await supabase
      .from('subscribers')
      .select('id, is_active')
      .ilike('email', email.replace(/[%_\\]/g, '\\$&'))
      .maybeSingle();

    if (existing) {
      if (existing.is_active) {
        return NextResponse.json({ error: 'Already subscribed' }, { status: 409 });
      }
      // Reactivate if previously unsubscribed
      await supabase
        .from('subscribers')
        .update({ is_active: true, unsubscribed_at: null, name: name || null, subscribed_at: new Date().toISOString(), source_page: source_page || null })
        .eq('id', existing.id);
    } else {
      const { error } = await supabase
        .from('subscribers')
        .insert({ email, name: name || null, is_active: true, subscribed_at: new Date().toISOString(), source_page: source_page || null });

      if (error) throw error;
    }

    // Only send welcome sequence if subscriber signed up themselves (not manually added by admin)
    const isAdminManualAdd = source_page === 'admin-manual-add';
    // When the welcome series starts: now, or tomorrow morning for Perception Audit signups
    const welcomeAt: Date | null = source_page && DELAYED_WELCOME_SOURCES.has(source_page) ? tomorrowMorningPacific() : null;

    if (!isAdminManualAdd) {
      // Queue welcome sequence emails 2–5 (email 1 is sent inline below)
      try {
        const { data: sequenceEmails } = await supabase
          .from('sequence_emails')
          .select('id, position, delay_days')
          .eq('is_active', true)
          .gt('position', 1)
          .order('position', { ascending: true });

        // If this person signed up before, cancel any welcome emails still waiting
        // so nobody gets the series twice
        await supabase
          .from('sequence_queue')
          .update({ status: 'skipped' })
          .eq('subscriber_email', email)
          .eq('status', 'pending');

        if (sequenceEmails && sequenceEmails.length > 0) {
          const now = welcomeAt ?? new Date();
          const queueItems = sequenceEmails.map((seqEmail) => {
            const scheduledFor = new Date(now);
            scheduledFor.setDate(scheduledFor.getDate() + seqEmail.delay_days);
            return {
              subscriber_email: email,
              sequence_email_id: seqEmail.id,
              scheduled_for: scheduledFor.toISOString(),
              status: 'pending',
            };
          });

          await supabase.from('sequence_queue').insert(queueItems);
        }
      } catch (queueError) {
        console.error('Failed to queue sequence emails:', queueError);
        // Don't block — subscription already succeeded
      }

      // Send welcome email — wrapped separately so a failed email doesn't block subscription
      try {
      const { error: welcomeError } = await resend.emails.send({
      from: 'Alfonso & Niomi Rojas <alfonso@rojasphotography.net>',
      replyTo: ['alfonso@rojasphotography.net', 'niomi@rojasphotography.net'],
      to: email,
      headers: unsubscribeHeaders(email),
      ...(welcomeAt ? { scheduledAt: welcomeAt.toISOString() } : {}),
      subject: 'Welcome to Rojas Photography — we\'re honored you\'re here',
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #333; background-color: #ffffff;">

          <!-- Logo Header -->
          <div style="background-color: #0f3d2a; padding: 28px 40px; text-align: center;">
            <img
              src="https://rojasphotography.net/images/Rojas%20Photography%20Logo%2024.6.png"
              alt="Rojas Photography"
              style="height: 52px; width: auto;"
            />
          </div>

          <!-- Hero Photo -->
          <img
            src="https://rojasphotography.net/images/Alfonso%2BNiomi-0026.jpg"
            alt="Alfonso and Niomi Rojas"
            style="width: 100%; max-height: 340px; object-fit: cover; object-position: center 8%; display: block;"
          />

          <!-- Body -->
          <div style="padding: 40px 40px 32px;">
            <h1 style="color: #0f3d2a; font-size: 26px; margin: 0 0 16px; line-height: 1.3;">
              We're so glad you're here${name ? `, ${escapeHtml(name.split(' ')[0])}` : ''}.
            </h1>

            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 16px; color: #444;">
              Honestly — it means a lot that you decided to join. We don't take that lightly.
            </p>

            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 24px; color: #444;">
              We're Alfonso and Niomi Rojas, and we've spent years helping businesses and organizations across California tell their story visually. From the Central Valley to San Francisco, Sacramento to San Diego, and everywhere in between, we've learned that great visuals aren't just about looking good — they're about showing the world who you really are.
            </p>

            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 20px; color: #444;">
              Here's what you can expect from us:
            </p>

            <!-- What to expect list -->
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
              <tr>
                <td style="padding: 12px 0; vertical-align: top; width: 32px; font-size: 20px;">📸</td>
                <td style="padding: 12px 0; vertical-align: top; font-size: 15px; line-height: 1.6; color: #444;">
                  <strong style="color: #0f3d2a; display: block; margin-bottom: 4px;">Photography Tips for Professionals</strong>
                  Practical, actionable advice on showing up confidently on camera, dressing for impact, and using your images to build credibility and trust.
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; vertical-align: top; font-size: 20px;">🎬</td>
                <td style="padding: 12px 0; vertical-align: top; font-size: 15px; line-height: 1.6; color: #444;">
                  <strong style="color: #0f3d2a; display: block; margin-bottom: 4px;">Behind-the-Scenes Stories</strong>
                  A peek into our sessions, our clients' transformations, and the real work that goes into creating imagery that actually connects with your audience.
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; vertical-align: top; font-size: 20px;">💼</td>
                <td style="padding: 12px 0; vertical-align: top; font-size: 15px; line-height: 1.6; color: #444;">
                  <strong style="color: #0f3d2a; display: block; margin-bottom: 4px;">California Business Insights</strong>
                  Ideas and inspiration from successful companies across the state — how organizations in San Francisco, Sacramento, San Diego, and beyond are using visual storytelling to grow, stand out, and strengthen relationships.
                </td>
              </tr>
              <tr>
                <td style="padding: 12px 0; vertical-align: top; font-size: 20px;">🎁</td>
                <td style="padding: 12px 0; vertical-align: top; font-size: 15px; line-height: 1.6; color: #444;">
                  <strong style="color: #0f3d2a; display: block; margin-bottom: 4px;">Subscriber-Only Access</strong>
                  Early booking availability, first access to limited-time offers and seasonal promotions, and exclusive previews of new services — because you believed in us from day one.
                </td>
              </tr>
            </table>

            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 32px; color: #444;">
              We promise to keep it real. No fluff, no spam — just the content we'd genuinely want to read ourselves.
            </p>

            <!-- Soft CTA -->
            <div style="background-color: #f5f0ea; border-radius: 12px; padding: 28px 32px; margin-bottom: 32px;">
              <p style="font-size: 16px; line-height: 1.7; margin: 0 0 8px; color: #333;">
                Think photography or video might be right for your business? We'd genuinely love to connect. A discovery call is always free, no pressure — just two professionals having a real conversation about your goals.
              </p>
              <p style="font-size: 15px; line-height: 1.6; margin: 0 0 20px; color: #555;">
                Or reach out directly:<br/>
                📧 <a href="mailto:alfonso@rojasphotography.net" style="color: #0f3d2a; text-decoration: none; white-space: nowrap;">alfonso@rojasphotography.net</a><br/>
                📧 <a href="mailto:niomi@rojasphotography.net" style="color: #0f3d2a; text-decoration: none; white-space: nowrap;">niomi@rojasphotography.net</a><br/>
                📱 <a href="tel:2093803727" style="color: #0f3d2a; text-decoration: none; white-space: nowrap;">209-380-3727</a>
              </p>
              <a
                href="https://rojasphotography.net/discovery-call"
                style="display: block; background-color: #0f3d2a; color: #ffffff; padding: 14px 32px; text-decoration: none; border-radius: 50px; font-size: 15px; font-weight: bold; letter-spacing: 0.3px; text-align: center;"
              >
                Book a Free Discovery Call
              </a>
            </div>

            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 4px; color: #444;">
              Thanks for being here. We'll be in touch soon.
            </p>
            <p style="font-size: 16px; line-height: 1.7; margin: 0 0 0; color: #444;">
              With gratitude,
            </p>
          </div>

          <!-- Signature -->
          <div style="padding: 0 40px 40px;">
            <p style="font-size: 16px; font-weight: bold; color: #0f3d2a; margin: 0 0 2px;">Alfonso &amp; Niomi Rojas</p>
            <p style="font-size: 14px; color: #888; margin: 0;">Rojas Photography · Modesto, CA</p>
            <p style="font-size: 14px; color: #888; margin: 6px 0 0;">
              <a href="https://rojasphotography.net" style="color: #0f3d2a; text-decoration: none;">rojasphotography.net</a>
            </p>
          </div>

          <!-- Footer -->
          <div style="background-color: #f9f6f1; border-top: 1px solid #e8e0d5; padding: 20px 40px; text-align: center;">
            <p style="font-size: 12px; color: #aaa; margin: 0 0 6px;">
              Rojas Photography LLC &middot; ${escapeHtml(POSTAL_ADDRESS)}
            </p>
            <p style="font-size: 12px; color: #aaa; margin: 0;">
              You're receiving this because you signed up at rojasphotography.net.
              &nbsp;·&nbsp;
              <a href="${unsubscribeUrl(email)}" style="color: #aaa;">Unsubscribe</a>
            </p>
          </div>

        </div>
      `,
    });
      if (welcomeError) console.error('Welcome email failed:', welcomeError);
      } catch (emailError) {
        console.error('Welcome email failed:', emailError);
        // Don't block — subscriber was saved successfully
      }
    }

    // Notify Alfonso & Niomi of new subscriber (regardless of signup source)
    try {
      await resend.emails.send({
        from: 'Rojas Photography <alfonso@rojasphotography.net>',
        to: ['alfonso@rojasphotography.net', 'niomi@rojasphotography.net'],
        subject: `New subscriber: ${(name || email).replace(/[\r\n]/g, ' ')}`,
        html: `
          <div style="font-family: Georgia, serif; max-width: 480px; margin: 0 auto; color: #333;">
            <div style="background-color: #0f3d2a; padding: 20px 32px;">
              <p style="color: #ffffff; margin: 0; font-size: 16px; font-weight: bold;">New Newsletter Subscriber</p>
            </div>
            <div style="padding: 28px 32px;">
              <p style="font-size: 15px; margin: 0 0 12px;"><strong>Name:</strong> ${name ? escapeHtml(name) : '(not provided)'}</p>
              <p style="font-size: 15px; margin: 0 0 12px;"><strong>Email:</strong> ${escapeHtml(email)}</p>
              <p style="font-size: 15px; margin: 0 0 12px;"><strong>Signed up:</strong> ${new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles', dateStyle: 'full', timeStyle: 'short' })}</p>
              <p style="font-size: 15px; margin: 0 0 0;"><strong>Source page:</strong> ${escapeHtml(source_page || '(unknown)')}</p>
            </div>
          </div>
        `,
      });
    } catch (notifyError) {
      console.error('Notification email failed:', notifyError);
      // Don't block — subscription already succeeded
    }

    return NextResponse.json({ success: true, message: 'Subscribed successfully' });
  } catch (error) {
    console.error('Subscribe error:', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
