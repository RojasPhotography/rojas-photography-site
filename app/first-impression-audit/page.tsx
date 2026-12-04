import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import SectionReveal from '../components/SectionReveal';
import SchemaScript from '../components/SchemaScript';
import FirstImpressionAuditForm from '../components/FirstImpressionAuditForm';
import { generateBreadcrumbSchema } from '../lib/schema';

export const metadata: Metadata = {
  title: 'The First Impression Audit | Free Company Photo & Video Checklist',
  description:
    'A free 10-minute checklist from Rojas Photography in Modesto, CA. See what your leaders, team page, events, video and search results say about your company before you do.',
  robots: 'index, follow',
  alternates: { canonical: 'https://rojasphotography.net/first-impression-audit' },
  openGraph: {
    title: 'The First Impression Audit | Rojas Photography',
    description: 'A free 10-minute checklist: what your company’s photos and video say before you do.',
    url: 'https://rojasphotography.net/first-impression-audit',
    type: 'website',
    images: [{ url: '/images/first-impression-audit-preview.jpg', alt: 'First page of The First Impression Audit checklist' }],
  },
};

const parts = [
  { n: '1', name: 'Your Leaders', q: 'Do your leaders look like the people clients will meet?', go: { label: 'Signature Headshots', href: '/premium-headshots' } },
  { n: '2', name: 'Your Team', q: 'Does your team page look like one team?', go: { label: 'Team Headshot Days', href: '/on-site-photography' } },
  { n: '3', name: 'Your Events', q: 'Do your best moments outlive the day?', go: { label: 'Event Photography', href: '/event-photography' } },
  { n: '4', name: 'Your Voice', q: 'Can prospects hear from your people?', go: { label: 'Video', href: '/video' } },
  { n: '5', name: 'Your First Click', q: 'What does a stranger see first?', go: { label: 'Brand Photography', href: '/commercial' } },
];

export default function FirstImpressionAuditPage() {
  return (
    <>
      <SchemaScript schema={generateBreadcrumbSchema([
        { name: 'Home', url: 'https://rojasphotography.net' },
        { name: 'The First Impression Audit', url: 'https://rojasphotography.net/first-impression-audit' },
      ])} />

      <main id="main-content">
        {/* Hero: the offer and the form, side by side */}
        <section className="pt-32 md:pt-40 pb-16 md:pb-24 px-8 bg-[var(--color-primary-dark)] text-white" aria-labelledby="fia-page-heading">
          <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_1fr] gap-10 md:gap-14 items-center">
            <div>
              <p className="text-sm font-semibold text-[var(--color-primary-light)] mb-3">Free 10-minute checklist for companies</p>
              <h1 id="fia-page-heading" className="text-4xl md:text-6xl text-white mb-5 leading-[1.05] [text-wrap:balance]">The First Impression Audit</h1>
              <p className="text-xl text-white/85 leading-relaxed mb-8 max-w-xl">
                What your company&apos;s photos and video say before you do. Prospects, recruits and clients make up their minds in seconds. This checklist shows you what they see.
              </p>
              <div className="flex items-center gap-6">
                <div className="hidden sm:block relative w-40 md:w-48 shrink-0 aspect-[900/1165] rounded-lg overflow-hidden shadow-2xl ring-1 ring-white/10 rotate-[-3deg]">
                  <Image src="/images/first-impression-audit-preview.jpg" alt="First page of The First Impression Audit checklist" fill sizes="192px" className="object-cover" priority />
                </div>
                <ul className="text-white/80 space-y-2">
                  <li>15 quick Yes / Not yet checks</li>
                  <li>5 honest questions</li>
                  <li>A scorecard that shows where to start</li>
                  <li>Fillable PDF, sent to your inbox</li>
                </ul>
              </div>
            </div>
            <div className="text-[var(--color-text-dark)]">
              <FirstImpressionAuditForm idPrefix="fia-page" placement="page" />
            </div>
          </div>
        </section>

        {/* What's inside: the five parts */}
        <section className="py-16 md:py-24 px-8 bg-white" aria-labelledby="inside-heading">
          <div className="max-w-4xl mx-auto">
            <SectionReveal>
              <h2 id="inside-heading" className="text-3xl md:text-4xl text-[var(--color-text-dark)] mb-4">Five places your first impression happens</h2>
              <p className="text-lg text-[var(--color-text-body)] leading-relaxed mb-10 max-w-2xl">
                Each part has three quick checks and one honest question. Count your Not yets at the end, and the part with the most is where your first impression is costing you the most.
              </p>
            </SectionReveal>
            <ol className="border-t border-gray-200">
              {parts.map((p) => (
                <li key={p.n} className="grid grid-cols-[2.5rem_1fr] md:grid-cols-[3rem_1fr_auto] gap-x-4 gap-y-1 items-baseline py-6 border-b border-gray-200">
                  <span className="text-3xl text-[var(--color-primary)]" style={{ fontFamily: 'var(--font-heading), Georgia, serif' }}>{p.n}</span>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-primary)] mb-1">{p.name}</p>
                    <p className="text-xl text-[var(--color-text-dark)]">{p.q}</p>
                  </div>
                  <Link href={p.go.href} className="col-start-2 md:col-start-3 text-sm font-semibold text-[var(--color-text-body)] hover:text-[var(--color-primary)] whitespace-nowrap">
                    {p.go.label} →
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Who it's for + the next step */}
        <section className="py-16 md:py-24 px-8 bg-[var(--color-bg-warm)]" aria-labelledby="who-heading">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14">
            <SectionReveal>
              <div>
                <h2 id="who-heading" className="text-2xl md:text-3xl text-[var(--color-text-dark)] mb-4">Who it&apos;s for</h2>
                <p className="text-[var(--color-text-body)] leading-relaxed">
                  Marketing leads, HR and people teams, office managers and owners who suspect their company looks smaller, older or less put-together online than it really is. Sit down with a coworker, pull up your website and LinkedIn, and give it 10 minutes.
                </p>
              </div>
            </SectionReveal>
            <SectionReveal>
              <div>
                <h2 className="text-2xl md:text-3xl text-[var(--color-text-dark)] mb-4">When you&apos;re done</h2>
                <p className="text-[var(--color-text-body)] leading-relaxed mb-5">
                  Bring your answers to a free discovery call with Alfonso and Niomi. We&apos;ll tell you honestly where we&apos;d start, even if the answer is &ldquo;not yet.&rdquo;
                </p>
                <Link href="/discovery-call" className="btn-primary inline-block px-8 py-4 font-semibold rounded-full">Book a Free Discovery Call</Link>
              </div>
            </SectionReveal>
          </div>
        </section>
      </main>
    </>
  );
}
