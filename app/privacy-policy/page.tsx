import type { Metadata } from 'next';
import Link from 'next/link';
import HeroSection from '../components/HeroSection';
import SchemaScript from '../components/SchemaScript';
import { generateBreadcrumbSchema } from '../lib/schema';

const EFFECTIVE_DATE = 'December 2, 2026';

export const metadata: Metadata = {
  title: 'Privacy Policy | Rojas Photography',
  description:
    'How Rojas Photography collects, uses and protects your information, including our text message terms and how to opt out.',
  robots: 'index, follow',
  alternates: {
    canonical: 'https://rojasphotography.net/privacy-policy',
  },
};

function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl md:text-3xl text-[var(--color-text-dark)] mt-12 mb-4">{title}</h2>
      <div className="space-y-4 text-[var(--color-text-body)] leading-relaxed">{children}</div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <SchemaScript
        schema={generateBreadcrumbSchema([
          { name: 'Home', url: 'https://rojasphotography.net' },
          { name: 'Privacy Policy', url: 'https://rojasphotography.net/privacy-policy' },
        ])}
      />
      <div className="min-h-screen bg-white">
        <HeroSection title="Privacy Policy" subtitle={`Effective ${EFFECTIVE_DATE}`} gradient />

        <main id="main-content" className="py-16 px-8">
          <article className="max-w-3xl mx-auto">
            <p className="text-lg text-[var(--color-text-body)] leading-relaxed">
              Rojas Photography LLC (&ldquo;we,&rdquo; &ldquo;us&rdquo;) runs rojasphotography.net. This policy explains what
              information we collect, how we use it, who helps us handle it and the choices you have. In short: we
              use your information to talk with you about photography and video, we never sell it, and we never share
              your mobile number with anyone for their own marketing.
            </p>

            <Section title="Information we collect">
              <p><strong>Information you give us.</strong> When you fill out a form on our site, we collect what you enter:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Contact and quote requests: your name, email, phone number, company and project details.</li>
                <li>Newsletter signups: your name and email address.</li>
                <li>Free resources such as the Perception Audit: your first name, email address and mobile number, plus whether you agreed to receive text messages.</li>
              </ul>
              <p>
                <strong>Information collected automatically.</strong> Like most websites, we use Google Analytics and
                Microsoft Clarity to understand how visitors use our pages, such as which pages are viewed, how long
                visits last, general location (city level), device and browser type. These tools use cookies or similar
                technologies. We also track whether our emails are opened and which links are clicked, so we know what
                is useful to you.
              </p>
            </Section>

            <Section title="How we use your information">
              <ul className="list-disc pl-6 space-y-2">
                <li>To reply to your questions, prepare quotes and deliver the work you hire us for.</li>
                <li>To send what you asked for, such as the Perception Audit.</li>
                <li>To send our monthly newsletter and occasional updates. Every email has an unsubscribe link.</li>
                <li>To send text messages, only if you agreed to receive them (see Text messages below).</li>
                <li>To improve our website and keep it secure.</li>
              </ul>
            </Section>

            <Section id="text-messages" title="Text messages (SMS)">
              <p>
                <strong>What you&apos;ll receive.</strong> If you check the box agreeing to texts, Rojas Photography will
                text you the resource you requested and occasional updates about our photography and video services.
                Message frequency varies, and we typically send no more than four messages per month.
              </p>
              <p>
                <strong>Your consent is optional.</strong> Agreeing to receive texts is never required to download a
                resource or to hire us. The box is unchecked unless you check it yourself.
              </p>
              <p>
                <strong>Costs.</strong> Message and data rates may apply, depending on your mobile plan.
              </p>
              <p>
                <strong>How to stop or get help.</strong> Reply <strong>STOP</strong> to any message to opt out. You&apos;ll
                receive one message confirming you&apos;ve been unsubscribed, and no more after that. Reply{' '}
                <strong>HELP</strong> for help, or contact us at{' '}
                <a href="mailto:alfonso@rojasphotography.net" className="text-[var(--color-primary)] underline">alfonso@rojasphotography.net</a>{' '}
                or <a href="tel:2093803727" className="text-[var(--color-primary)] underline">209-380-3727</a>.
              </p>
              <p>
                <strong>Carriers.</strong> Mobile carriers are not liable for delayed or undelivered messages.
              </p>
              <p className="bg-[var(--color-bg-warm)] rounded-xl p-5">
                <strong>We do not share your mobile number.</strong> No mobile information will be shared with third
                parties or affiliates for marketing or promotional purposes. Text messaging opt-in data and consent will
                not be shared with any third parties. The only exception is the service provider that delivers our text
                messages on our behalf.
              </p>
            </Section>

            <Section title="Who helps us handle your information">
              <p>We use trusted service providers to run our business. They handle your information only to provide their service to us:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Vercel, which hosts our website.</li>
                <li>Supabase, which stores our newsletter and signup list.</li>
                <li>Resend, which delivers our emails.</li>
                <li>17hats, which runs our contact forms, client management and invoicing.</li>
                <li>Google Analytics and Microsoft Clarity, for website analytics.</li>
                <li>A text messaging provider, which delivers our text messages.</li>
              </ul>
              <p>
                <strong>We do not sell your personal information.</strong> We may also share information if the law
                requires it, or to protect our rights or the safety of others.
              </p>
            </Section>

            <Section title="Your choices">
              <ul className="list-disc pl-6 space-y-2">
                <li>Emails: click &ldquo;Unsubscribe&rdquo; at the bottom of any email.</li>
                <li>Texts: reply STOP to any message.</li>
                <li>Cookies: you can block or delete cookies in your browser settings.</li>
                <li>Your information: ask us to see, correct or delete the information we hold about you.</li>
              </ul>
            </Section>

            <Section title="Your California privacy rights">
              <p>
                If you live in California, you have the right to know what personal information we collect and how we
                use it, to ask us to correct or delete it, and to not be treated differently for using these rights. We
                do not sell personal information. To make a request, email{' '}
                <a href="mailto:alfonso@rojasphotography.net" className="text-[var(--color-primary)] underline">alfonso@rojasphotography.net</a>.
                We may need to confirm your identity before acting on it.
              </p>
            </Section>

            <Section title="How long we keep it and how we protect it">
              <p>
                We keep your information for as long as we need it for the purposes above, or as the law requires. If
                you unsubscribe, we keep a record of that so we don&apos;t contact you again. We use reasonable
                safeguards to protect your information, though no method of storage or transmission is completely
                secure.
              </p>
            </Section>

            <Section title="Children">
              <p>
                Our website is meant for businesses and adults. We do not knowingly collect information from children
                under 13.
              </p>
            </Section>

            <Section title="Changes to this policy">
              <p>
                If we change this policy, we&apos;ll update the date at the top of this page. Significant changes will
                be announced on this page before they take effect.
              </p>
            </Section>

            <Section title="Contact us">
              <p>
                Rojas Photography LLC
                <br />
                1905 Generations Dr, Modesto, CA 95356
                <br />
                <a href="mailto:alfonso@rojasphotography.net" className="text-[var(--color-primary)] underline">alfonso@rojasphotography.net</a>
                <br />
                <a href="tel:2093803727" className="text-[var(--color-primary)] underline">209-380-3727</a>
              </p>
              <p>
                <Link href="/" className="text-[var(--color-primary)] underline">Back to rojasphotography.net</Link>
              </p>
            </Section>
          </article>
        </main>
      </div>
    </>
  );
}
