import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import SectionReveal from './components/SectionReveal';
import LogoMarquee from './components/LogoMarquee';
import ParallaxBand from './components/ParallaxBand';
import TestimonialCard from './components/TestimonialCard';
import GoogleReviewsBadge from './components/GoogleReviewsBadge';
import CTASection from './components/CTASection';
import HelpDoors from './components/HelpDoors';
import SchemaScript from './components/SchemaScript';
import { generateLocalBusinessSchema, generateWebSiteSchema, generatePersonSchema, generateFAQSchema } from './lib/schema';
import FAQSection from './components/FAQSection';
import FirstImpressionAuditForm from './components/FirstImpressionAuditForm';

export const metadata: Metadata = {
  title: 'Corporate Photography Modesto CA | Professional Headshots',
  description:
    'Corporate photography and video in Modesto, CA: headshots, event coverage and brand films, led by Alfonso and Niomi. Trusted by 500+ executives.',
  robots: 'index, follow',
  alternates: {
    canonical: 'https://rojasphotography.net',
  },
  openGraph: {
    title: 'Corporate Photography Modesto CA | Professional Headshots',
    description:
      'Corporate photography and video in Modesto, CA: headshots, event coverage and brand films, led by Alfonso and Niomi. Trusted by 500+ executives.',
    url: 'https://rojasphotography.net',
    type: 'website',
    images: [
      {
        url: '/images/kaiser-bts-headshots.jpg',
        alt: 'Behind the scenes corporate headshot session with Kaiser executives - Rojas Photography Modesto',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Corporate Photography Modesto CA | Professional Headshots',
    description:
      'Corporate photography and video in Modesto, CA: headshots, event coverage and brand films, led by Alfonso and Niomi. Trusted by 500+ executives.',
    images: ['/images/kaiser-bts-headshots.jpg'],
  },
};

const otherServices = [
  { href: '/headshot-booth', name: 'Headshot Booth', desc: 'A flat-rate headshot station for conferences, expos and company events.' },
  { href: '/annual-headshot-programs', name: 'Annual Headshot Programs', desc: 'Recurring team days plus new-hire sessions, so your roster stays current.' },
  { href: '/conference-photography', name: 'Conference Photography', desc: 'Multi-day conferences and annual meetings, statewide.' },
  { href: '/commercial', name: 'Commercial Photography', desc: 'Brand imagery for your website and marketing.' },
];

const portfolio: { src: string; alt: string; pos: string }[] = [
  { src: '/images/Move Staff Group 9.jpg', alt: 'On-site team photography Modesto - corporate group headshots', pos: '50% 35%' },
  { src: '/images/work/cla-annual-meeting-2026/cla-annual-meeting-speaker-laughing.jpg', alt: 'Conference photography California - speaker on stage at the CLA Annual Meeting San Diego', pos: '50% 35%' },
  { src: '/images/BBSI-Corp-Video.jpg', alt: 'Corporate video production Modesto - behind the scenes with BBSI', pos: '50% 40%' },
  { src: '/images/headshots/headshot-executive-02.jpg', alt: 'Executive headshot Modesto CA - Signature Headshots', pos: '55% 30%' },
];

// One list feeds both the visible FAQ and the FAQPage schema, so they can't drift apart.
const homeFaqs = [
  {
    question: 'Who will be photographing me?',
    answer: 'Our team will. Rojas Photography is led by Alfonso and Niomi Rojas, a husband-and-wife team in Modesto, CA, and every session is handled by us and our team, with more hands added when a project calls for it. We bring 15+ years of corporate leadership experience, and together we have photographed 500+ executives and professionals across the Central Valley, with 70 five-star Google reviews.',
  },
  {
    question: 'What services do you offer?',
    answer: 'For individuals, we offer Signature Headshots, one-on-one sessions in our Modesto studio or at your office, for executives, attorneys, healthcare and finance professionals, real estate agents and LinkedIn profiles. For teams and companies, we offer Team Headshot Days at your office, annual headshot programs and commercial photography. For events and conferences, we offer event photography, conference photography and headshot booths. And for brands, our video production includes brand and story films, event video coverage and social media reels.',
  },
  {
    question: 'Where are you located, and do you travel outside of Modesto?',
    answer: 'Our studio is in Modesto, CA 95356, in the heart of the Central Valley. We regularly work throughout the Central Valley, including Stockton, Turlock, Fresno, Sacramento, Merced, Ceres, Riverbank, Oakdale, Tracy, Manteca, Lodi and Clovis, and travel statewide for conferences, events and team days, including the Bay Area, Los Angeles and San Diego. Tell us the location when you request a quote.',
  },
  {
    question: 'How much does a professional headshot cost in Modesto?',
    answer: 'Signature Headshots in our studio are $150 for the session, plus $150 per image you select. There is no minimum — you only pay for the photos you love. If you would rather we come to you, Signature sessions at your office start at $300 locally, plus $150 per image. Team Headshot Days are $150 per person with no minimum, and a headshot booth for events starts at a flat $2,500 for a half day with unlimited attendees. Event coverage and video are quoted to the project, with one clear number within 24 hours.',
  },
  {
    question: 'Do I need Signature Headshots or a Team Headshot Day?',
    answer: 'Signature Headshots are for one person, or a few partners: a one-on-one session in our Modesto studio or at your office, with unlimited outfits and hand-finished retouching. A Team Headshot Day is for a whole team, department or firm: we bring the studio to your office, coach everyone, and deliver one consistent look with a same-day gallery for $150 per person. Hosting a conference or expo? A headshot booth photographs every attendee who steps up for one flat rate.',
  },

  {
    question: 'How quickly will I receive my photos?',
    answer: 'For Signature Headshots, you review, choose, and purchase your favorite images with us before you leave; the edited finals arrive in your inbox within 48 hours. Team Headshot Days are delivered the same day. For corporate events with SpotMyPhotos live delivery (full-day bookings), guests can access their photos in real time during the event.',
  },
  {
    question: 'Do you do both photography and video?',
    answer: 'Yes. The same team, led by Alfonso and Niomi, handles both: headshots, event and conference photography, and corporate video including brand and story films, client testimonials, event video coverage and social media reels, with FAA Part 107 certified drone footage when the story calls for it. Because your photos and video come from one team, everything looks like the same company.',
  },

];

export default function HomePage() {
  return (
    <>
      <SchemaScript schema={generateLocalBusinessSchema()} />
      <SchemaScript schema={generateWebSiteSchema()} />
      {generatePersonSchema().map((person, i) => (
        <SchemaScript key={i} schema={person} />
      ))}
      <SchemaScript schema={generateFAQSchema(homeFaqs)} />
      <div className="min-h-screen bg-white">
      <main id="main-content">
      {/* Hero — calm: who we are and two clear next steps. The choices come one scroll down. */}
      <section
        className="relative w-full overflow-hidden pt-20 lg:pt-28"
        style={{ background: 'linear-gradient(135deg, #0F2E1E 0%, #1F6B4D 130%)' }}
        aria-label="Corporate photography and video for California companies"
      >
        <div className="max-w-7xl mx-auto px-8 py-14 md:py-20 grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-12 lg:gap-16 items-center text-white">
          <div>
            <h1 className="hero-rise mb-6" style={{ animationDelay: '0.1s' }}>
              <span className="block text-[var(--color-primary-light)] font-semibold text-xs md:text-sm tracking-[0.22em] mb-6 uppercase">
                Corporate Photography &amp; Video · Modesto, CA
              </span>{' '}
              <span className="block text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.01em]">
                Photos and video that make your company look as good as it is.
              </span>
            </h1>
            <p className="hero-rise text-lg md:text-xl max-w-xl leading-relaxed text-white/85 mb-10" style={{ animationDelay: '0.3s' }}>
              Headshots, events and video for companies across California, led by Alfonso and Niomi.
            </p>
            <div className="hero-rise flex flex-col sm:flex-row gap-4" style={{ animationDelay: '0.45s' }}>
              <a
                href="#help"
                className="bg-white text-[var(--color-primary-dark)] hover:bg-gray-100 px-9 py-4 text-lg font-semibold rounded-full transition-all inline-block text-center"
              >
                See how we can help
              </a>
              <Link
                href="/premium-headshots#booking-heading"
                className="border-2 border-white/40 text-white hover:bg-white/10 px-9 py-4 text-lg font-semibold rounded-full transition-all inline-block text-center"
              >
                Book a studio session
              </Link>
            </div>
            <div className="hero-rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ animationDelay: '0.6s' }}>
              <GoogleReviewsBadge rating="5.0" count={70} href="https://g.page/r/CdOO4Sj3FR_lEBM" />
              <span className="text-xs md:text-sm tracking-[0.15em] uppercase text-white/70">500+ executives</span>
            </div>
          </div>
          <div className="hero-rise relative aspect-[4/3] lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl" style={{ animationDelay: '0.2s' }}>
            <Image
              src="/images/headshots/headshot-attorney-11.jpg"
              alt="Studio headshot of a smiling attorney in a yellow blazer, by Rojas Photography in Modesto"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              style={{ objectPosition: '75% 40%' }}
            />
          </div>
        </div>
      </section>

      {/* Proof bar — the names they already know */}
      <SectionReveal>
        <LogoMarquee />
      </SectionReveal>

      {/* What can we help with? Four doors, one click each */}
      <section id="help" className="py-16 md:py-20 px-8 bg-[#10301f] text-white scroll-mt-20" aria-labelledby="help-heading">
        <div className="max-w-7xl mx-auto">
          <h2 id="help-heading" className="text-3xl md:text-5xl mb-3">What can we help with?</h2>
          <p className="text-lg text-white/80 mb-10">
            Headshots for you or your team, event coverage and corporate video, across Modesto, the Central Valley and California. Pick one.
          </p>
          <HelpDoors />
          <p className="mt-8 text-white/75">
            See it in action:{' '}
            <Link href="/work/kaiser-innovations-team-headshots" className="text-[var(--color-primary-light)] underline underline-offset-2 hover:text-white">Kaiser Permanente team headshot day</Link>
            {' · '}
            <Link href="/work/cla-annual-meeting-2026" className="text-[var(--color-primary-light)] underline underline-offset-2 hover:text-white">California Lawyers Association Annual Meeting</Link>
          </p>
        </div>
      </section>

      {/* SB7: The problem & stakes */}
      <section className="py-16 md:py-24 px-8 bg-white" aria-label="Why professional imagery matters">
        <div className="max-w-4xl mx-auto text-center">
          <SectionReveal>
            <h2 className="text-3xl md:text-5xl text-[var(--color-text-dark)] mb-6">
              Your work is excellent. Does it look that way online?
            </h2>
            <p className="text-lg md:text-xl text-[var(--color-text-body)] leading-relaxed max-w-3xl mx-auto mb-10">
              Every day, clients, recruits, and partners size up your company from a screen — the headshot on
              LinkedIn, the team page, the photos from your last event. When that image lags behind the work,
              you pay for it quietly: in trust, in talent, in deals that go to the firm that simply looked the part.
            </p>
          </SectionReveal>
          <SectionReveal>
            <div className="grid sm:grid-cols-3 gap-6 text-left">
              {[
                { t: 'Outdated headshots', d: 'A ten-year-old photo tells people your details slip — before you say a word.' },
                { t: 'Inconsistent team pages', d: 'A patchwork of selfies and old photos makes a strong team look like a loose collection of individuals.' },
                { t: 'Undocumented wins', d: 'Conferences, galas, and milestones your company worked hard for — gone, because nobody captured them well.' },
              ].map((p) => (
                <div key={p.t} className="rounded-xl border border-gray-100 bg-[var(--color-bg-warm)] p-6">
                  <h3 className="text-[var(--color-text-dark)] font-semibold mb-2">{p.t}</h3>
                  <p className="text-[var(--color-text-body)] text-sm leading-relaxed">{p.d}</p>
                </div>
              ))}
            </div>
          </SectionReveal>
          <SectionReveal>
            <p className="mt-10 text-lg text-[var(--color-text-dark)] font-medium">
              The corporate world moves fast — your work deserves to be captured, documented, and shown at its best. Our job is to make sure it is.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* The guides — SB7: problem + guide, humans up front */}
      <section className="py-16 md:py-24 px-8 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <SectionReveal>
            <div className="rounded-2xl overflow-hidden relative aspect-[4/3] shadow-xl ring-1 ring-black/5">
              <Image
                src="/images/Alfonso+Niomi-0026.jpg"
                alt="Alfonso and Niomi Rojas - Founders of Rojas Photography"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-[50%_20%]"
              />
            </div>
          </SectionReveal>
          <SectionReveal>
            <div>
              <h2 className="text-3xl md:text-4xl text-[var(--color-text-dark)] mb-6">
                Meet Alfonso &amp; Niomi and Our Team
              </h2>
              <p className="text-lg text-[var(--color-text-body)] leading-relaxed mb-4">
                We know how frustrating it is when your company looks nothing like the work behind it. Closing that gap is the whole reason we do this.
              </p>
              <p className="text-lg text-[var(--color-text-body)] leading-relaxed mb-4">
                We come from corporate leadership ourselves, so we know how to work with marketing teams, CEOs, CFOs and the professionals who report to them. We've helped 500+ executives and their teams — from <Link href="/premium-headshots" className="text-[var(--color-primary)] hover:underline">Signature executive headshots</Link> to <Link href="/on-site-photography" className="text-[var(--color-primary)] hover:underline">team headshot days</Link>, <Link href="/commercial" className="text-[var(--color-primary)] hover:underline">commercial imagery</Link>, and <Link href="/video" className="text-[var(--color-primary)] hover:underline">video production</Link> — create visuals they're genuinely proud to put in front of clients. Not as a vendor. As partners who care about getting it right.
              </p>
              <p className="text-[var(--color-text-body)] leading-relaxed mb-8">
                We photograph businesses across Modesto, Stockton, Fresno, Sacramento, and the Bay Area — and travel statewide for conferences, events, and team days, including Los Angeles and San Diego.
              </p>
              <Link
                href="/about-rojas-photography"
                className="btn-outline px-8 py-3 font-semibold rounded-full inline-block"
              >
                Meet Alfonso and Niomi
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

        {/* SB7: The plan — three steps */}
        <section className="py-16 md:py-20 px-8 bg-white" aria-label="How working with Rojas Photography works">
          <div className="max-w-5xl mx-auto">
            <SectionReveal>
              <h2 className="text-3xl md:text-4xl text-center text-[var(--color-text-dark)] mb-4">
                Getting Started Is Simple
              </h2>
              <p className="text-center text-[var(--color-text-muted)] text-lg max-w-2xl mx-auto mb-14">
                Whether you need one headshot or a three-day conference covered, your path is the same.
              </p>
            </SectionReveal>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { n: '1', t: 'Tell us what you need', d: 'Book Signature Headshots online in minutes, or plan a team day, event or video with us. We reply within 24 hours with one clear number.' },
                { n: '2', t: 'We handle the day', d: 'Led by Alfonso and Niomi, with our team when the day calls for it — coaching each person, covering every room, building the schedule around your people, not ours.' },
                { n: '3', t: 'Delivered fast', d: 'Studio finals in your inbox within 48 hours. Team days and booths: same-day galleries. Events: live delivery while the room is still buzzing.' },
              ].map((s) => (
                <SectionReveal key={s.n}>
                  <div className="text-center px-4">
                    <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-xl font-bold mx-auto mb-5">{s.n}</div>
                    <h3 className="text-xl text-[var(--color-text-dark)] mb-3">{s.t}</h3>
                    <p className="text-[var(--color-text-body)] leading-relaxed">{s.d}</p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* SB7 transitional CTA: The First Impression Audit, for visitors not ready to book or call */}
        <section id="first-impression-audit" className="py-16 md:py-24 px-8 bg-[var(--color-primary-dark)] text-white scroll-mt-20" aria-labelledby="fia-heading">
          <div className="max-w-5xl mx-auto grid md:grid-cols-[1.15fr_1fr] gap-10 md:gap-14 items-center">
            <SectionReveal>
              <div>
                <p className="text-sm font-semibold text-[var(--color-primary-light)] mb-3">Free 10-minute checklist</p>
                <h2 id="fia-heading" className="text-3xl md:text-4xl text-white mb-5 [text-wrap:balance]">Not ready to talk yet? See what your company&apos;s photos say first.</h2>
                <p className="text-lg text-white/85 leading-relaxed mb-8">
                  The First Impression Audit walks you through the five places prospects and recruits size you up: your leaders, your team page, your events, your video and your first search result. Check Yes or Not yet, count them up, and you&apos;ll know where to start.
                </p>
                <div className="flex items-center gap-6">
                  <div className="hidden sm:block relative w-36 md:w-44 shrink-0 aspect-[900/1165] rounded-lg overflow-hidden shadow-2xl ring-1 ring-white/10 rotate-[-3deg]">
                    <Image src="/images/first-impression-audit-preview.jpg" alt="First page of The First Impression Audit checklist" fill sizes="176px" className="object-cover" />
                  </div>
                  <ul className="text-sm text-white/80 space-y-2">
                    <li>15 quick Yes / Not yet checks</li>
                    <li>5 honest questions</li>
                    <li>A scorecard that shows where to start</li>
                    <li>Fillable PDF, sent to your inbox</li>
                  </ul>
                </div>
              </div>
            </SectionReveal>
            <SectionReveal>
              <div className="text-[var(--color-text-dark)]">
                <FirstImpressionAuditForm idPrefix="fia-home" placement="homepage" />
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* Portfolio grid — The Rojas Look */}
        <section className="py-20 md:py-28 px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <SectionReveal>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl text-[var(--color-text-dark)] mb-4">
                  The Rojas Look
                </h2>
                <p className="text-[var(--color-text-muted)] text-lg max-w-2xl mx-auto">
                  Teams, conferences, video and executives, from Modesto to San Diego
                </p>
              </div>
            </SectionReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[220px] md:auto-rows-[300px]">
              {portfolio.map((t) => (
                <SectionReveal key={t.src} className="img-hover-zoom rounded-xl overflow-hidden relative">
                  <Image
                    src={t.src}
                    alt={t.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover"
                    style={{ objectPosition: t.pos }}
                  />
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Also from Rojas: the rest of the lineup as a slim row of links */}
        <section id="beyond-headshots" className="py-12 px-8 bg-[var(--color-bg-warm)]" aria-labelledby="also-heading">
          <div className="max-w-5xl mx-auto text-center">
            <h2 id="also-heading" className="text-xl md:text-2xl text-[var(--color-text-dark)] mb-6">Also from Rojas</h2>
            <ul className="flex flex-wrap justify-center gap-3">
              {otherServices.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} title={s.desc} className="inline-block rounded-full border border-gray-300 bg-white px-5 py-3 text-[var(--color-text-dark)] font-medium hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[var(--color-text-body)]">
              Larger or custom project? <Link href="/contact-quote" className="text-[var(--color-primary)] font-semibold hover:underline">Plan it with us →</Link>
            </p>
          </div>
        </section>

        {/* Testimonials - Kept Authentic */}
        <section className="py-20 md:py-28 px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <SectionReveal>
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl text-[var(--color-text-dark)] mb-4">
                  Our Clients, In Their Own Words
                </h2>
                <p className="text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto mb-8">
                  A headshot that finally looks like you. A team photo that shows your culture. That&apos;s what working together looks like — and nearly half of our 70 five-star reviews mention the same thing: how comfortable the session felt, often from people who dread being photographed.
                </p>
              </div>
            </SectionReveal>

            <div className="grid md:grid-cols-3 gap-6">
              <SectionReveal>
                <TestimonialCard
                  name="Catherine Luke"
                  role="CEO"
                  quote="Professional, efficient, and high-quality. Within days, our new employee had a corporate headshot ready for our website and LinkedIn. Highly recommended for any business."
                />
              </SectionReveal>
              <SectionReveal>
                <TestimonialCard
                  name="Sandra Mello"
                  role="Admin Specialist, Kaiser Business Campus, Pleasanton"
                  quote="Alfonso and Niomi were amazing! They were complete pros, putting all of us at ease and getting some very good-looking photos - in real time!"
                />
              </SectionReveal>
              <SectionReveal>
                <TestimonialCard
                  name="Courtnay Lynch"
                  role="VP of People & Culture, Valley First Credit Union"
                  quote="Alfonso and Niomi captured our corporate event beautifully. Professional, responsive, easy to work with. They understand business and deliver results."
                />
              </SectionReveal>
            </div>
            <SectionReveal>
              <p className="text-center mt-10">
                <a href="https://g.page/r/CdOO4Sj3FR_lEBM" target="_blank" rel="noopener noreferrer" className="text-[var(--color-primary)] font-semibold hover:underline">
                  Read all 70 reviews on Google →
                </a>
              </p>
            </SectionReveal>
          </div>
        </section>

        {/* Discovery Call CTA #1 - After Portfolio - SB7: Call to Action — parallax band */}
        <ParallaxBand image="/images/alfonso-niomi-band.jpg" overlayOpacity={78} size="lg" position="center 30%">
          <SectionReveal>
            <h2 className="text-3xl md:text-4xl mb-4 text-white">
              Picture Your Company at Its Best
            </h2>
            <p className="text-lg mb-8 text-white/90">
              A team page that looks like one team. A conference documented the way it felt. A headshot you&apos;re
              proud to send. Tell us what&apos;s coming up, and you&apos;ll have a clear quote within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact-quote"
                className="bg-white text-[var(--color-primary-dark)] hover:bg-gray-100 px-10 py-4 text-lg font-semibold rounded-full transition-all inline-block"
              >
                Plan it with us
              </Link>
              <Link
                href="/premium-headshots#booking-heading"
                className="border-2 border-white/40 text-white hover:bg-white/10 px-10 py-4 text-lg font-semibold rounded-full transition-all inline-block"
              >
                Book a studio session
              </Link>
            </div>
            <p className="text-white/60 text-sm mt-5">Led by Alfonso and Niomi, with our team when the day calls for it</p>
          </SectionReveal>
        </ParallaxBand>

        {/* FAQ Section - AEO */}
        <FAQSection
          faqs={homeFaqs}
          heading="Common Questions"
        />

        {/* CTA + Contact */}
        <CTASection
          heading="Tell Us What’s Coming Up"
          primaryHref="/contact-quote"
          primaryLabel="Plan it with us"
          subheading="Every month the old photos stay up, they keep making your first impression for you. Team days, events, conferences and video all start here, and studio sessions book online. One clear answer within 24 hours."
          note={
            <>
              Not ready yet?{' '}
              <Link href="#first-impression-audit" className="font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white">
                Get the free First Impression Audit →
              </Link>
            </>
          }
        />
      </main>
      </div>
    </>
  );
}
