import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import SectionReveal from '../components/SectionReveal';
import ParallaxBand from '../components/ParallaxBand';
import TestimonialCard from '../components/TestimonialCard';
import CTASection from '../components/CTASection';
import FAQSection from '../components/FAQSection';
import SchemaScript from '../components/SchemaScript';
import BookingScheduler from '../components/BookingScheduler';
import DefinitionBox from '../components/DefinitionBox';
import { generateServiceSchema, generateFAQSchema, generateBreadcrumbSchema } from '../lib/schema';
import { serviceDefinitions, statistics } from '../lib/definitions';

const faqs = [
  {
    question: 'How much do professional headshots cost in Modesto?',
    answer:
      'Rojas Photography professional headshot sessions are priced at $150 for the session fee, plus $150 per image you select. This transparent, flexible pricing means you only pay for the photos you love with no package minimums or surprise costs. Prefer we come to you? Signature sessions at your office start at $300 locally, plus $150 per image. You choose and purchase your favorites in the studio; your professionally edited images arrive in your inbox within 48 hours, ready for LinkedIn, your website, and business marketing materials.',
  },
  {
    question: 'What should I wear for corporate headshot photos?',
    answer:
      'We recommend solid colors and professional business attire that represents your industry. Avoid busy patterns and logos. We offer free wardrobe consultation before your session to ensure you select looks that represent your professional brand. Feel free to bring multiple outfits—our sessions include unlimited wardrobe changes. Popular choices include dark blazer with light shirt, professional dress, or tailored suit.',
  },
  {
    question: 'How long does a professional headshot session take?',
    answer:
      'Our guided sessions include unlimited coaching time. Sessions can run up to 3 hours — no hard time limit, at your pace — though we can move faster if you need to get in and out quickly. During your session, we guide you through posing, expression, and styling in real-time. Your professionally edited images are delivered within 48 hours. For time-sensitive needs, we offer rush delivery ($75 per image) with 24-hour turnaround.',
  },
  {
    question: 'Do you provide makeup and styling for headshots?',
    answer:
      'We don\'t provide makeup application in-studio, but we do offer professional wardrobe consultation to help you select looks that represent your brand. We can recommend trusted local makeup artists if needed. Many clients schedule makeup appointments before their session for a polished, camera-ready look. Styling consultation is included with every session at no additional cost.',
  },
  {
    question: 'Can I use these headshots for LinkedIn and my website?',
    answer:
      'Absolutely! Your headshots are fully licensed for professional use on LinkedIn, your website, company directory, and all business marketing materials. You own the images you purchase and can use them however you need for your professional brand. Typical uses include: LinkedIn profile photo, company website/bio page, professional email signature, industry directory, and printed marketing materials.',
  },
];

export const metadata: Metadata = {
  title: 'Premium Executive Headshots in Modesto | Rojas Photography',
  description:
    'Premium Headshots by Alfonso & Niomi | Modesto Studio. 15+ years, 500+ executives. Guided coaching, unlimited outfits. 48-hour delivery. Book your session.',
  robots: 'index, follow',
  alternates: {
    canonical: 'https://rojasphotography.net/premium-headshots',
  },
  openGraph: {
    title: 'Premium Executive Headshots — Modesto Studio | Rojas Photography',
    description:
      'Premium corporate headshots for executives and business professionals in Modesto and Central Valley. Guided sessions with professional coaching.',
    url: 'https://rojasphotography.net/premium-headshots',
    type: 'website',
    images: [
      {
        url: '/images/Gina-0026 (1).jpg',
        alt: 'Professional corporate headshot - Modesto photographer',
      },
    ],
  },
};

export default function PremiumHeadshotsPage() {
  return (
    <>
      <SchemaScript schema={generateServiceSchema({
        name: 'Professional In-Studio Headshots',
        description: 'Guided, professional headshot sessions in our Modesto studio with real-time coaching and image selection. $150 session + $150/image.',
        url: 'https://rojasphotography.net/premium-headshots',
        image: 'https://rojasphotography.net/images/Gina-0026 (1).jpg',
      })} />
      <SchemaScript schema={generateFAQSchema(faqs)} />
      <SchemaScript schema={generateBreadcrumbSchema([
        { name: 'Home', url: 'https://rojasphotography.net' },
        { name: 'Premium Headshots', url: 'https://rojasphotography.net/premium-headshots' },
      ])} />
      <div className="min-h-screen bg-white">
      {/* Hero Section - SB7: A Character */}
      <section
        className="relative w-full overflow-hidden pt-20 lg:pt-28"
        style={{ background: 'linear-gradient(135deg, #0F2E1E 0%, #1F6B4D 130%)' }}
        aria-label="Premium corporate headshots in Modesto"
      >
        <div className="max-w-7xl mx-auto px-8 py-14 md:py-20 grid lg:grid-cols-2 gap-14 items-center text-white">
          <div>
            <p className="text-[var(--color-primary-light)] font-semibold text-xs md:text-sm tracking-[0.22em] mb-6 uppercase">
              Signature Headshots · Premium Corporate Headshots in Modesto, CA
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl mb-6 leading-[1.05] tracking-[-0.01em]">
              Professional Headshots Shouldn&apos;t Feel Awkward.
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-xl leading-relaxed">
              Most professionals feel camera-shy or don&apos;t know how to pose. Signature Headshots are one-on-one sessions with real-time coaching, in our Modesto studio or at your office, so you feel confident, look natural, and walk away with a headshot that builds credibility.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#booking-heading"
                className="bg-white text-[var(--color-primary-dark)] hover:bg-gray-100 px-10 py-4 text-lg font-semibold rounded-full transition-all inline-block text-center"
              >
                Book Your Session
              </a>
              <Link
                href="/on-site-photography"
                className="border-2 border-white/40 text-white hover:bg-white/10 px-10 py-4 text-lg font-semibold rounded-full transition-all inline-block text-center"
              >
                Photographing a whole team?
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 md:gap-4">
            {[
              { src: '/images/headshots/headshot-executive-ceo.jpg', alt: 'Premium executive headshot by Rojas Photography — woman in red on dark backdrop', pos: '48% 50%' },
              { src: '/images/headshots/headshot-finance-ceo.jpg', alt: 'Premium corporate headshot — finance executive in dark suit, Modesto studio', pos: '50% 50%' },
              { src: '/images/headshots/headshot-attorney-11.jpg', alt: 'Attorney headshot — smiling lawyer in yellow blazer on dark backdrop', pos: '75% 50%' },
              { src: '/images/headshots/headshot-healthcare-executive-01.jpg', alt: 'Healthcare executive headshot — woman in grey blazer', pos: '26% 50%' },
              { src: '/images/headshots/headshot-executive-02.jpg', alt: 'Executive headshot — man with glasses, studio lighting', pos: '59% 50%' },
              { src: '/images/headshots/headshot-ceo-nutrition-01.jpg', alt: 'CEO headshot — woman in pink blazer, Modesto studio', pos: '47% 50%' },
              { src: '/images/headshots/headshot-cpa-finance-01.jpg', alt: 'Finance professional headshot — man with glasses on dark backdrop', pos: '66% 50%' },
              { src: '/images/headshots/headshot-sales-manager-01.jpg', alt: 'Professional headshot — woman on dark backdrop, coached session', pos: '50% 50%' },
              { src: '/images/headshots/headshot-comcast-executive.jpg', alt: 'Corporate executive headshot — woman in white blazer', pos: '57% 50%' },
            ].map((img) => (
              <div key={img.src} className="relative aspect-[4/5] rounded-xl overflow-hidden">
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1024px) 33vw, 16vw" className="object-cover" style={{ objectPosition: img.pos }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section - SB7: Has a Problem */}
      <section className="py-16 md:py-20 px-8 bg-[var(--color-bg-warm)]">
        <div className="max-w-4xl mx-auto">
          <SectionReveal>
            <h2 className="text-3xl md:text-4xl text-center text-[var(--color-text-dark)] mb-8">
              Generic Corporate Headshots Hurt Your Credibility
            </h2>
            <div className="grid md:grid-cols-2 gap-8 text-[var(--color-text-body)] leading-relaxed">
              <div>
                <p className="mb-4">
                  You've seen them: stiff, awkward corporate headshots that scream "I was uncomfortable." Generic photographer drops you in front of a camera, snaps a few shots, and sends you images that look forced and inauthentic.
                </p>
                <p className="mb-4">
                  You don't know how to pose. You feel camera-shy. The photographer doesn't coach you—they just tell you to "look natural" and expect you to figure it out.
                </p>
              </div>
              <div>
                <p className="mb-4">
                  The result? A headshot that doesn't reflect your expertise or build trust. On LinkedIn, your profile gets skipped. On your website, you blend in with everyone else.
                </p>
                <p className="mb-4 font-semibold text-[var(--color-text-dark)]">
                  Your professional image deserves better than a stiff, uncomfortable photo session that produces mediocre results.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Guide Section - SB7: Meets a Guide */}
      <section className="py-16 md:py-20 px-8 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <SectionReveal>
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl text-[var(--color-text-dark)] mb-6">
                We Know How It Feels to Be Camera-Shy
              </h2>
              <div className="space-y-4 text-lg text-[var(--color-text-body)] leading-relaxed">
                <p>
                  Most people we work with feel the same way before they arrive: awkward in front of a camera, unsure how to pose, convinced they're just "not photogenic." That feeling is real — and it's exactly what we're here to take off your plate. Don&apos;t take our word for it: nearly half of our 70 five-star Google reviews mention how comfortable the session felt — many written by people who told us they dread being photographed.
                </p>
                <p className="font-semibold text-[var(--color-text-dark)]">
                  We&apos;re Alfonso and Niomi Rojas. We&apos;ve photographed 500+ professionals across Modesto and the Central Valley — CEOs, attorneys, realtors, healthcare executives — and we come from corporate leadership ourselves, so we know how to work with CEOs, CFOs and the professionals who report to them. We know what a headshot needs to communicate, and we know how to get you there without it feeling forced.
                </p>
                <p>
                  You're never alone in front of the camera. We guide your posing, coach your expression, adjust your angles, and review images with you in real-time so you can see exactly what's working as we go.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      <main id="main-content">
        {/* Plan Section - SB7: Who Gives Them a Plan */}
        <section className="py-20 md:py-28 px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <SectionReveal>
              <h2 className="text-3xl md:text-5xl text-center text-[var(--color-text-dark)] mb-16">
                How we Work With You
              </h2>
            </SectionReveal>

            <div className="grid md:grid-cols-3 gap-8">
              <SectionReveal>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[var(--color-primary)] rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                    1
                  </div>
                  <h3 className="text-xl text-[var(--color-text-dark)] mb-4">
                    Pre-Session Consultation
                  </h3>
                  <p className="text-[var(--color-text-body)] leading-relaxed">
                    We start by learning about your professional goals and the images you need, and we&apos;ll walk you through wardrobe guidance. If you're camera-shy or unsure what to expect, we'll cover all of it before you arrive.
                  </p>
                </div>
              </SectionReveal>

              <SectionReveal>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[var(--color-primary)] rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                    2
                  </div>
                  <h3 className="text-xl text-[var(--color-text-dark)] mb-4">
                    Coached Studio Session
                  </h3>
                  <p className="text-[var(--color-text-body)] leading-relaxed">
                    You're never on your own. We coach you through posing, expression, and angles the entire time. We review photos together as we shoot, adjust on the fly, and keep going until we have something you love.
                  </p>
                </div>
              </SectionReveal>

              <SectionReveal>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[var(--color-primary)] rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                    3
                  </div>
                  <h3 className="text-xl text-[var(--color-text-dark)] mb-4">
                    Selection & Fast Delivery
                  </h3>
                  <p className="text-[var(--color-text-body)] leading-relaxed">
                    We sit with you to review and select your best images — you only pay for the ones you love. Professionally edited and delivered within 48 hours, ready for LinkedIn, your website, and anywhere else you need them.
                  </p>
                </div>
              </SectionReveal>
            </div>
          </div>
        </section>

        {/* Urgent CTA Before Gallery - Early Conversion Opportunity */}
        <ParallaxBand image="/images/headshots/headshot-ceo-nutrition-02.jpg" overlayOpacity={72}>
          <SectionReveal>
            <p className="text-white text-2xl md:text-3xl mb-6 leading-relaxed font-[family-name:var(--font-heading)]">
              Don&apos;t settle for a stiff, awkward headshot that hurts your credibility.
            </p>
            <a
              href="#booking-heading"
              className="bg-white text-[var(--color-primary-dark)] hover:bg-gray-100 px-10 py-4 text-lg font-semibold rounded-full transition-all inline-block"
            >
              Book Your Session
            </a>
          </SectionReveal>
        </ParallaxBand>

        {/* Headshot Gallery */}
        <section className="py-16 px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <SectionReveal>
              <h2 id="portfolio" className="text-3xl md:text-4xl text-center mb-4 text-[var(--color-text-dark)]">
                Our Premium Corporate Headshots
              </h2>
              <p className="text-center text-[var(--color-text-body)] mb-12 max-w-2xl mx-auto">
                Professional headshots for <Link href="/attorney-headshots" className="underline decoration-[var(--color-primary)]/40 underline-offset-2 hover:text-[var(--color-primary)] transition-colors">attorneys</Link>, executives, <Link href="/finance-headshots" className="underline decoration-[var(--color-primary)]/40 underline-offset-2 hover:text-[var(--color-primary)] transition-colors">financial advisors</Link>, <Link href="/healthcare-headshots" className="underline decoration-[var(--color-primary)]/40 underline-offset-2 hover:text-[var(--color-primary)] transition-colors">healthcare professionals</Link>, and business leaders across Modesto and the Central Valley. The same session works wherever your face represents you — a <Link href="/linkedin-headshots" className="underline decoration-[var(--color-primary)]/40 underline-offset-2 hover:text-[var(--color-primary)] transition-colors">LinkedIn profile refresh</Link> or an <Link href="/eras-headshots" className="underline decoration-[var(--color-primary)]/40 underline-offset-2 hover:text-[var(--color-primary)] transition-colors">ERAS residency application photo</Link>.
              </p>
            </SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Row 1: CEO & Nutrition Executives */}
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-ceo-nutrition-02.jpg" alt="Nutrition business owner headshot - Modesto wellness professional photography" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-[60%_40%]" />
              </SectionReveal>
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-attorney-03.jpg" alt="Professional headshot for attorney - Modesto legal photography" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </SectionReveal>
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-ceo-nutrition-01.jpg" alt="Nutrition CEO headshot - Modesto healthcare executive photography" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover scale-110" />
              </SectionReveal>
              {/* Row 2: Finance CPA */}
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-finance-cpa.jpg" alt="Finance CPA professional headshot - Modesto accounting photography" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-[75%_50%]" />
              </SectionReveal>
              {/* Row 2: Comcast Executive */}
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-comcast-executive.jpg" alt="Comcast executive headshot - Modesto corporate leadership photography" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-[60%_50%] scale-110" />
              </SectionReveal>
              {/* Row 2: Attorney - White background accent */}
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-attorney-04.jpg" alt="Professional attorney corporate headshot - Modesto CA" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover scale-110" />
              </SectionReveal>
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-finance-ceo.jpg" alt="Finance CEO headshot - Modesto financial executive photography" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </SectionReveal>
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-attorney-familylaw-01.jpg" alt="Family law attorney headshot - Modesto professional photographer" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-[40%_50%]" />
              </SectionReveal>
              {/* Row 4: Mortgage & Sales */}
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-mortgage-lender-02.jpg" alt="Mortgage lender headshot - Central Valley professional photography" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </SectionReveal>
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-sales-manager-01.jpg" alt="Sales manager professional headshot - Modesto corporate photography" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </SectionReveal>
              {/* Row 5: Corporate Executives */}
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-executive.jpg" alt="Corporate executive headshot - professional photography Modesto" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </SectionReveal>
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-healthcare-executive-01.jpg" alt="Healthcare executive headshot - Modesto professional photographer" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-[30%_50%]" />
              </SectionReveal>
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-executive-ceo.jpg" alt="CEO executive headshot - Modesto corporate leadership photography" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </SectionReveal>
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-executive-cpa.jpg" alt="CPA executive headshot - Modesto financial professional photography" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-[65%_50%]" />
              </SectionReveal>
              <SectionReveal className="img-hover-zoom rounded-xl overflow-hidden relative aspect-square">
                <Image src="/images/headshots/headshot-kaiser-medical-03.jpg" alt="Kaiser medical staff headshot - professional healthcare photography Modesto" fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
              </SectionReveal>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 px-8 bg-[var(--color-bg-warm)]">
          <div className="max-w-3xl mx-auto text-center">
            <SectionReveal>
              <h2 className="text-3xl md:text-4xl text-[var(--color-text-dark)] mb-4">
                Simple, Transparent Pricing
              </h2>
              <p className="text-[var(--color-text-body)] text-lg mb-10">
                Two parts: a session fee to book your time, plus a per-image fee for only the photos you love. No packages, no minimums.
              </p>
              <div className="relative max-w-2xl mx-auto mb-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                    <p className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wide mb-2">Session Fee</p>
                    <p className="text-5xl font-bold text-[var(--color-primary)] mb-3">$150</p>
                    <p className="text-[var(--color-text-body)] text-sm">Unlimited time, real-time coaching &amp; wardrobe changes</p>
                  </div>
                  <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                    <p className="text-sm font-semibold text-[var(--color-text-muted)] uppercase tracking-wide mb-2">Per Image</p>
                    <p className="text-5xl font-bold text-[var(--color-primary)] mb-3">$150</p>
                    <p className="text-[var(--color-text-body)] text-sm">Professionally edited &amp; delivered within 48 hours</p>
                  </div>
                </div>
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 hidden md:flex items-center">
                  <span className="bg-[var(--color-bg-warm)] border border-gray-200 text-[var(--color-text-dark)] font-bold text-lg w-9 h-9 rounded-full flex items-center justify-center shadow-sm">+</span>
                </div>
              </div>
              <div className="bg-white border border-gray-200 rounded-xl px-6 py-4 max-w-2xl mx-auto mb-4 text-left">
                <p className="text-sm font-semibold text-[var(--color-text-dark)] mb-1">How your total is calculated:</p>
                <p className="text-[var(--color-text-body)] text-sm"><span className="font-semibold">$150 session fee</span> + <span className="font-semibold">$150 × images you select</span> = your total</p>
              </div>
              <p className="text-[var(--color-text-muted)] text-sm mb-2">Rush delivery available — 24-hour turnaround for an additional $75 per image. At your office instead? Signature sessions on-site start at $300 locally, plus $150 per image</p>
              <p className="text-[var(--color-text-muted)] text-sm mb-10">
                Want the full breakdown? Read our guide to{' '}
                <Link href="/professional-headshot-cost" className="text-[var(--color-primary)] underline">how much a professional headshot costs</Link>.
              </p>
              <a
                href="#booking-heading"
                className="btn-primary px-10 py-4 text-lg font-semibold rounded-full inline-block"
              >
                Book Your Session
              </a>
            </SectionReveal>
          </div>
        </section>

        {/* Stakes Section - SB7: Helps Avoid Failure */}
        <section className="py-16 px-8 bg-white border-y border-gray-100">
          <div className="max-w-4xl mx-auto text-center">
            <SectionReveal>
              <h2 className="text-3xl md:text-4xl text-[var(--color-text-dark)] mb-6">
                A Bad Headshot Costs You Opportunities
              </h2>
              <div className="text-lg text-[var(--color-text-body)] leading-relaxed space-y-4">
                <p>
                  Studies show people form a first impression in as little as 100 milliseconds — and your headshot is often the first impression potential clients, employers, or partners have of you. A stiff, awkward, or unprofessional photo sends the wrong message—no matter how qualified you are.
                </p>
                <p>
                  Studies show LinkedIn profiles with professional photos get 21x more views and 9x more connection requests. Without a strong headshot, you're invisible. With a bad one, you hurt your credibility.
                </p>
                <p>
                  Meanwhile, your competitors with confident, authentic headshots are winning the business you deserve.
                </p>
                <p className="font-semibold text-[var(--color-text-dark)]">
                  You've worked too hard building your expertise to let an awkward photo undermine it.
                </p>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* CTA After Stakes */}
        <section className="py-16 px-8 bg-[var(--color-primary-dark)] text-white">
          <div className="max-w-3xl mx-auto text-center">
            <SectionReveal>
              <h2 className="text-3xl md:text-4xl mb-4">
                Ready for a Headshot That Builds Credibility?
              </h2>
              <p className="text-lg mb-8 text-white/90">
                Schedule your guided session today. No awkwardness, no guesswork—just real-time coaching and a headshot you'll be proud to use.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#booking-heading"
                  className="bg-white text-[var(--color-primary-dark)] hover:bg-gray-100 px-10 py-4 text-lg font-semibold rounded-full transition-all inline-block"
                >
                  Book Your Session
                </a>
                <Link
                  href="/on-site-photography"
                  className="border-2 border-white/40 text-white hover:bg-white/10 px-10 py-4 text-lg font-semibold rounded-full transition-all inline-block"
                >
                  Photographing a whole team?
                </Link>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* What's Included */}
        <section className="py-20 px-8 bg-[var(--color-bg-warm)]">
          <div className="max-w-4xl mx-auto">
            <SectionReveal>
              <h2 className="text-3xl md:text-4xl text-[var(--color-text-dark)] mb-16 text-center">
                What&apos;s Included
              </h2>
            </SectionReveal>

            <div className="grid md:grid-cols-2 gap-10 mb-16">
              {[
                { title: 'Guided Session - Unlimited Time', desc: 'We work with you through your entire session — coaching posing, expression, and confidence in real-time so you look and feel your absolute best.' },
                { title: 'Unlimited Wardrobe Changes', desc: "Bring multiple outfits and change as many times as you'd like. We'll help you select the best looks for your professional brand." },
                { title: 'Real-Time Image Review', desc: "See your photos as we shoot them. We review images together in real-time and adjust on the fly so you know exactly what's working." },
                { title: 'Guided Image Selection', desc: 'We sit down together and help you select your best images. You choose only the photos you love—no filler, no pressure.' },
                { title: 'Wardrobe Consultation', desc: "Not sure what to wear? We'll consult with you beforehand on colors, styles, and looks that best represent your professional brand." },
                { title: 'Professional Editing & Fast Delivery', desc: 'Your selected images are professionally edited and delivered to your inbox within 48 hours, ready for LinkedIn, your website, and marketing materials.' },
              ].map((item) => (
                <SectionReveal key={item.title}>
                  <div className="flex gap-4">
                    <CheckCircle2 size={22} className="text-[var(--color-primary)] flex-shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="text-[var(--color-text-dark)] mb-2">{item.title}</h3>
                      <p className="text-[var(--color-text-body)] text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>

            <SectionReveal>
              <div className="text-center mt-4">
                <a
                  href="#booking-heading"
                  className="btn-primary px-8 py-3 text-base font-semibold rounded-full inline-block"
                >
                  Book Your Session
                </a>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <SectionReveal>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl text-[var(--color-text-dark)] mb-4">Imagine Updating Your LinkedIn Tomorrow</h2>
                <p className="text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
                  A headshot that finally looks like you — confident, approachable, professional. One that makes you proud to share it. Here&apos;s what that experience looks like for clients who&apos;ve been through it.
                </p>
              </div>
            </SectionReveal>
            <div className="grid md:grid-cols-2 gap-6">
              <SectionReveal>
                <TestimonialCard name="Catherine Luke" role="CEO" quote="Professional, efficient, and high-quality. Within days, our new employee had a corporate headshot ready for our website and LinkedIn. Highly recommended for any business." />
              </SectionReveal>
              <SectionReveal>
                <TestimonialCard name="Joyce Ulrich" role="Entrepreneur, Modesto" quote="Alfonso and Niomi create a comfortable environment that puts you at ease immediately. The professional headshots turned out beautifully—exactly what I needed for my business." />
              </SectionReveal>
            </div>
          </div>
        </section>

        {/* Booking Section - 17hats Calendar */}
        <section className="py-20 px-8 bg-[var(--color-bg-warm)]" aria-labelledby="booking-heading">
          <div className="max-w-6xl mx-auto">
            <SectionReveal>
              <h2 id="booking-heading" className="scroll-mt-28 text-3xl md:text-4xl text-center mb-4 text-[var(--color-text-dark)]">Book Signature Headshots in Our Studio</h2>
              <p className="text-lg text-center text-[var(--color-text-body)] mb-8">Pick a date and time below. Here&apos;s what you&apos;re booking:</p>
            </SectionReveal>
            {/* Last questions answered right where people commit (visitors often jump straight here) */}
            <ul className="max-w-3xl mx-auto grid sm:grid-cols-3 gap-4 mb-12 text-[var(--color-text-body)]">
              {[
                { t: '$150 session', d: 'Plus $150 per finished image you choose. No minimum.' },
                { t: 'Choose before you leave', d: 'Pick your favorites with us; edited finals in your inbox within 48 hours.' },
                { t: 'A prep guide after you book', d: 'What to wear and what to expect, so you walk in ready.' },
              ].map((i) => (
                <li key={i.t} className="bg-white rounded-xl p-5 border border-gray-100">
                  <p className="font-semibold text-[var(--color-text-dark)] mb-1">{i.t}</p>
                  <p className="text-sm leading-relaxed">{i.d}</p>
                </li>
              ))}
            </ul>
            <p className="text-center text-[var(--color-text-body)] -mt-6 mb-12">
              Rather we come to you? Signature sessions at your office start at $300 locally, plus $150 per image.{' '}
              <Link href="/contact-quote" className="text-[var(--color-primary)] font-semibold underline">Plan it with us</Link>.
            </p>

            <div className="flex justify-center">
              <BookingScheduler height={750} />
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <FAQSection
          faqs={faqs}
          heading="Professional Headshot Questions"
        />

        <CTASection
          heading="Ready for a Headshot That Looks Like You?"
          subheading="Studio sessions book online in minutes. Questions first? Call us and talk with Alfonso or Niomi."
          primaryHref="/premium-headshots#booking-heading"
          primaryLabel="Book a studio session"
          showContactInfo={false}
        />
      </main>
      </div>
    </>
  );
}
