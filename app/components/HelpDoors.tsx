'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// "What can we help with?" Four equal photo doors. Each card is the whole button: one decision, one click.
const doors = [
  {
    href: '/premium-headshots#booking-heading',
    who: 'For you',
    title: 'A headshot for me',
    line: 'Signature Headshots, in our studio or at your office.',
    go: 'Book a session',
    img: '/images/headshots/headshot-executive-ceo.jpg',
    pos: '48% 25%',
    alt: 'Signature studio headshot of an executive in red on a dark backdrop',
  },
  {
    href: '/on-site-photography',
    who: 'For your team',
    title: 'Headshots for my team',
    line: 'Team Headshot Days: the whole team, one look, same-day gallery.',
    go: 'Plan a team day',
    img: '/images/kaiser-bts-headshots.jpg',
    pos: '50% 40%',
    alt: 'Team headshot day set up inside a Kaiser Permanente office',
  },
  {
    href: '/event-photography',
    who: 'For your event',
    title: 'My event covered',
    line: 'Conferences and galas, with photos delivered live.',
    go: 'Plan your event',
    img: '/images/work/cla-annual-meeting-2026/cla-annual-meeting-panel-stage-audience.jpg',
    pos: '50% 50%',
    alt: 'Panel on stage at the California Lawyers Association Annual Meeting',
  },
  {
    href: '/video',
    who: 'For your brand',
    title: 'A video about us',
    line: 'Brand films, client stories and social reels.',
    go: 'See video',
    img: '/images/BBSI-Corp-Video.jpg',
    pos: '50% 45%',
    alt: 'Behind the scenes of a BBSI client story video shoot',
  },
];

export default function HelpDoors() {
  const ref = useRef<HTMLUListElement>(null);
  const [seen, setSeen] = useState(false);

  // Play the one-time "pick one" glint when the cards scroll into view (cards are visible either way).
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <ul ref={ref} className={`help-doors grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 ${seen ? 'is-seen' : ''}`}>
      {doors.map((d, i) => (
        <li key={d.href} className="help-door" style={{ ['--i' as string]: i }}>
          <Link
            href={d.href}
            className="group relative block aspect-[3/4] lg:aspect-[4/5] rounded-2xl overflow-hidden text-white shadow-[0_18px_40px_rgba(0,0,0,0.3)] focus-visible:outline-none"
          >
            <Image
              src={d.img}
              alt={d.alt}
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
              style={{ objectPosition: d.pos }}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[rgba(6,20,13,0.92)] via-[rgba(6,20,13,0.5)] to-transparent" aria-hidden="true" />
            <span className="absolute inset-x-0 bottom-0 p-3 md:p-5 flex flex-col gap-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-primary-light)]">{d.who}</span>
              <span className="text-xl md:text-2xl leading-tight" style={{ fontFamily: 'var(--font-heading), Georgia, serif' }}>{d.title}</span>
              <span className="hidden md:block text-sm text-white/85 leading-snug">{d.line}</span>
              <span className="mt-2 inline-flex items-center justify-between gap-2 rounded-full bg-white px-3 md:px-4 py-2 md:py-2.5 text-sm font-semibold text-[var(--color-primary-dark)] transition-colors group-hover:bg-[var(--color-primary-light)] group-focus-visible:bg-[var(--color-primary-light)]">
                {d.go}
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
