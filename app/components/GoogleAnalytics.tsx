'use client';

import Script from 'next/script';

export default function GoogleAnalytics({ measurementId }: { measurementId: string }) {
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${measurementId}', {
            page_path: window.location.pathname,
          });

          // Track phone clicks
          document.addEventListener('click', function(e) {
            const target = e.target.closest('a[href^="tel:"]');
            if (target) {
              gtag('event', 'phone_click', {
                event_category: 'engagement',
                event_label: target.getAttribute('href'),
                value: 1
              });
            }
          });

          // Track email clicks
          document.addEventListener('click', function(e) {
            const target = e.target.closest('a[href^="mailto:"]');
            if (target) {
              gtag('event', 'email_click', {
                event_category: 'engagement',
                event_label: target.getAttribute('href'),
                value: 1
              });
            }
          });

          // Track Book Now / Discovery Call buttons
          document.addEventListener('click', function(e) {
            const target = e.target.closest('a[href*="discovery-call"]');
            if (target) {
              gtag('event', 'booking_click', {
                event_category: 'conversion',
                event_label: 'Discovery Call Button',
                value: 5
              });
            }
          });

          // Track studio booking buttons (Book a session / Book a studio session)
          document.addEventListener('click', function(e) {
            const target = e.target.closest('a[href*="booking-heading"]');
            if (target) {
              gtag('event', 'studio_booking_click', {
                event_category: 'conversion',
                event_label: 'Studio Booking Button',
                value: 5
              });
            }
          });

          // Track team-day planning buttons (jump to the form on the team-day page)
          document.addEventListener('click', function(e) {
            const target = e.target.closest('a[href="#plan"], a[href$="on-site-photography#plan"]');
            if (target) {
              gtag('event', 'team_plan_click', {
                event_category: 'conversion',
                event_label: 'Plan a team headshot day',
                value: 5
              });
            }
          });

          // Track the free 20-minute video call (17hats booking page)
          document.addEventListener('click', function(e) {
            const target = e.target.closest('a[href*="Yr1gBeiiQimD"]');
            if (target) {
              gtag('event', 'video_call_click', {
                event_category: 'conversion',
                event_label: "Let's Talk About Your Story",
                value: 5
              });
            }
          });

          // Track Quote Request buttons
          document.addEventListener('click', function(e) {
            const target = e.target.closest('a[href*="contact-quote"]');
            if (target) {
              gtag('event', 'quote_request', {
                event_category: 'conversion',
                event_label: 'Quote Request Button',
                value: 5
              });
            }
          });
        `}
      </Script>
    </>
  );
}
