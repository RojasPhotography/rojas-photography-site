import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import SectionReveal from '../components/SectionReveal';
import CTASection from '../components/CTASection';
import BoothPlaybookForm from '../components/BoothPlaybookForm';
import BoothTrafficForm from '../components/BoothTrafficForm';
import FAQSection from '../components/FAQSection';
import SchemaScript from '../components/SchemaScript';
import { generateServiceSchema, generateFAQSchema, generateBreadcrumbSchema } from '../lib/schema';

const faqs = [
  {
    question: 'How much does a headshot booth cost?',
    answer:
      "It starts at $2,500 for a half day, which is 4 hours. It's a flat rate, so you don't pay per person.",
  },
  {
    question: 'Do people need to sign up for a time?',
    answer: 'No. They come when they can.',
  },
  {
    question: 'Will there be a wait?',
    answer:
      'Sometimes. Breaks and lunch are the busiest. Keeping the booth open during sessions helps a lot, and so does telling people early that they can stop by any time.',
  },
  {
    question: 'How fast do people get their headshot?',
    answer: "It's on their phone within minutes.",
  },
  {
    question: 'What kinds of events work well with a headshot booth?',
    answer:
      'Conferences, association meetings, expos, trade shows, training days and company events. If a lot of your people are in one place, a booth works well.',
  },
  {
    question: 'What do you need from us?',
    answer: 'A 10 by 12 foot space, power and WiFi. We bring the lighting, the backdrop and the cameras, and we set up and pack up.',
  },
  {
    question: 'What if someone hates having their photo taken?',
    answer: "That's most people. We coach them the whole way.",
  },
  {
    question: 'How early should we book?',
    answer: 'At least two weeks before your event.',
  },
];

export const metadata: Metadata = {
  title: 'Corporate Headshot Booth Modesto | Rojas Photography',
  description:
    'Headshot booth for conferences, expos and corporate events in Modesto, the Central Valley and across California. Headshots on phones within minutes.',
  robots: 'index, follow',
  alternates: {
    canonical: 'https://rojasphotography.net/headshot-booth',
  },
  openGraph: {
    title: 'Headshot Booth for Corporate Events | Rojas Photography',
    description:
      "Give your attendees a headshot they'll use for years. People walk up, get coached and have their new headshot on their phone within minutes.",
    url: 'https://rojasphotography.net/headshot-booth',
    type: 'website',
    images: [
      {
        url: '/images/kaiser-bts-headshots.jpg',
        alt: 'Professional headshot booth setup - Rojas Photography Modesto',
      },
    ],
  },
};

export default function HeadshotBoothPage() {
  return (
    <>
      <SchemaScript schema={generateServiceSchema({
        name: 'Headshot Booth for Corporate Events',
        description: 'Professional headshot booth for conferences, expos and corporate events in Modesto, the Central Valley and across California. Flat rate, with headshots on phones within minutes.',
        url: 'https://rojasphotography.net/headshot-booth',
        image: 'https://rojasphotography.net/images/kaiser-bts-headshots.jpg',
      })} />
      <SchemaScript schema={generateFAQSchema(faqs)} />
      <SchemaScript schema={generateBreadcrumbSchema([
        { name: 'Home', url: 'https://rojasphotography.net' },
        { name: 'Headshot Booth', url: 'https://rojasphotography.net/headshot-booth' },
      ])} />
      <div className="min-h-screen bg-white">

      {/* Hero: the small tag line is the page's H1 so our keywords stay in it */}
      <HeroSection
        image="/images/kaiser-bts-headshots1.jpeg"
        title="Give your attendees a headshot they'll use for years."
        tag="Conference & Corporate Headshot Booth | Modesto, Central Valley & California"
        tagIsHeading
        serifTitle
        objectPosition="35% center"
        fullHeight
      >
        <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
          We bring a professional headshot booth to your conference. People walk up, get coached and have their new headshot on their phone within minutes.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Link
            href="/contact-quote"
            className="bg-white text-[var(--color-primary-dark)] hover:bg-gray-100 px-10 py-4 text-lg font-semibold rounded-full transition-all inline-block"
          >
            Check your event date
          </Link>
          <a
            href="#booth-playbook"
            className="border-2 border-white/40 text-white hover:bg-white/10 px-10 py-4 text-lg font-semibold rounded-full transition-all inline-block"
          >
            Get the free playbook
          </a>
        </div>
        <p className="mt-6 text-white/80">No sign ups needed for your attendees.</p>
      </HeroSection>

      <main id="main-content">

        {/* Problem */}
        <section className="py-20 md:py-28 px-8 bg-[var(--color-bg-warm)]">
          <div className="max-w-3xl mx-auto">
            <SectionReveal>
              <h2 className="text-3xl md:text-5xl text-[var(--color-text-dark)] mb-8">
                You put months into this event. By Monday, most people have moved on.
              </h2>
              <div className="space-y-5 text-lg text-[var(--color-text-body)] leading-relaxed">
                <p>
                  The sessions were good and the room was full. Then everyone went home with a lanyard and a tote bag.
                </p>
                <p>
                  Now your sponsors want to know what they got for their money. Your board wants to know if it was worth it. And your name is on it.
                </p>
                <p className="font-semibold text-[var(--color-text-dark)]">
                  People gave you a full day of their time. Send them home with something they&apos;ll keep using.
                </p>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* Guide */}
        <section className="py-20 md:py-28 px-8 bg-white">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <SectionReveal>
              <h2 className="text-3xl md:text-5xl text-[var(--color-text-dark)] mb-6">
                You run the event. We&apos;ll take care of the booth.
              </h2>
              <div className="space-y-5 text-lg text-[var(--color-text-body)] leading-relaxed">
                <p>
                  We know a slow line or a bad photo comes back to you. So we keep things moving, and we coach every person who steps up, especially the ones who hate having their photo taken.
                </p>
                <p>
                  We ran the headshot booth for the Triological Society at the Millennium Biltmore in Los Angeles. We photographed people during lunch and between sessions, and they had their photos on their phones during the event.
                </p>
                <p>
                  Every booth is led by Alfonso and Niomi, with our team when the day calls for it.
                </p>
              </div>
              <Link href="/work/biltmore-los-angeles-headshots" className="inline-block mt-8 font-semibold text-[var(--color-primary)] hover:underline">
                See the Biltmore booth day &rarr;
              </Link>
            </SectionReveal>
            <SectionReveal>
              <div className="relative aspect-[8/5] rounded-xl overflow-hidden shadow-xl ring-1 ring-black/5">
                <Image
                  src="/images/work/triological-biltmore/biltmore-los-angeles-conference-headshots-collage.jpg"
                  alt="Three conference headshots from our booth at the Millennium Biltmore Hotel in Los Angeles"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 text-[var(--color-text-muted)]">Headshots from the Biltmore, taken during the conference.</p>
            </SectionReveal>
          </div>
        </section>

        {/* Plan */}
        <section className="py-20 md:py-28 px-8 bg-[var(--color-bg-warm)]">
          <div className="max-w-6xl mx-auto">
            <SectionReveal>
              <h2 className="text-3xl md:text-5xl text-center text-[var(--color-text-dark)] mb-16">
                Three steps. You stay focused on your event.
              </h2>
            </SectionReveal>
            <ol className="grid md:grid-cols-3 gap-10">
              {[
                { title: 'Check your date', desc: 'Tell us when it is, where it is and about how many people you expect.' },
                { title: 'Let people know', desc: 'Our free playbook has the emails, social post and stage announcement ready to send.' },
                { title: 'Leave the booth to us', desc: 'People come when they can. We coach them, take their photo and send it to their phone within minutes.' },
              ].map((step, i) => (
                <li key={step.title} className="text-center">
                  <SectionReveal>
                    <div className="w-16 h-16 bg-[var(--color-primary)] rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-[family-name:var(--font-heading)]" aria-hidden="true">{i + 1}</div>
                    <h3 className="text-2xl text-[var(--color-text-dark)] mb-3">{step.title}</h3>
                    <p className="text-lg text-[var(--color-text-body)] leading-relaxed max-w-sm mx-auto">{step.desc}</p>
                  </SectionReveal>
                </li>
              ))}
            </ol>
            <div className="text-center mt-14">
              <Link href="/contact-quote" className="btn-primary px-10 py-4 text-lg font-semibold rounded-full inline-block">
                Check your event date
              </Link>
            </div>
          </div>
        </section>

        {/* Success */}
        <section className="py-20 md:py-28 px-8 bg-white">
          <div className="max-w-6xl mx-auto">
            <SectionReveal>
              <h2 className="text-3xl md:text-5xl text-[var(--color-text-dark)] mb-12">
                Everyone goes home with something good
              </h2>
            </SectionReveal>
            <div className="grid lg:grid-cols-[1fr_22rem] gap-12 lg:gap-16 items-start">
              <div>
                <SectionReveal>
                  <dl className="divide-y divide-gray-200 border-y border-gray-200">
                    {[
                      { who: 'Your attendees', what: "Get a headshot they like, even if they've been putting it off for years." },
                      { who: 'Your sponsor', what: 'Gets their logo next to a photo people will keep using.' },
                      { who: 'You', what: 'Get something to show your board, and a reason for people to come back next year.' },
                    ].map((row) => (
                      <div key={row.who} className="py-6 grid sm:grid-cols-[12rem_1fr] gap-2 sm:gap-6">
                        <dt className="text-2xl text-[var(--color-primary)] font-[family-name:var(--font-heading)]">{row.who}</dt>
                        <dd className="text-lg text-[var(--color-text-body)] leading-relaxed">{row.what}</dd>
                      </div>
                    ))}
                  </dl>
                </SectionReveal>
                <SectionReveal>
                  <h3 className="text-2xl text-[var(--color-text-dark)] mt-12 mb-6">What each person gets</h3>
                  <ul className="space-y-4">
                    {[
                      'Coaching the whole way through',
                      'Studio lighting and a professional photographer',
                      'A retouched headshot on their phone within minutes',
                      'A private gallery, with the option to buy more photos',
                      'The right to use their photo on LinkedIn, business cards and websites',
                    ].map((item) => (
                      <li key={item} className="flex gap-4 text-lg text-[var(--color-text-body)]">
                        <CheckCircle2 size={22} className="text-[var(--color-primary)] flex-shrink-0 mt-1" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SectionReveal>
              </div>
              <SectionReveal>
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-xl ring-1 ring-black/5">
                  <Image
                    src="/images/comcast-livermore-booth-bts.jpg"
                    alt="Headshot booth behind the scenes at a Comcast office in Livermore, CA"
                    fill
                    sizes="(max-width: 1024px) 100vw, 352px"
                    className="object-cover"
                    style={{ objectPosition: 'center 25%' }}
                  />
                </div>
                <p className="mt-4 text-[var(--color-text-muted)]">Our booth at a Comcast office in Livermore.</p>
              </SectionReveal>
            </div>
          </div>
        </section>

        {/* Sponsor */}
        <section
          className="py-20 md:py-28 px-8 text-white"
          style={{ background: 'radial-gradient(ellipse at top, rgba(255,255,255,0.12), transparent 60%), linear-gradient(160deg, var(--color-primary), var(--color-primary-dark))' }}
        >
          <div className="max-w-3xl mx-auto text-center">
            <SectionReveal>
              <h2 className="text-3xl md:text-5xl text-white mb-6">Let a sponsor cover it.</h2>
              <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                Most sponsor logos end up on a banner people walk past. This one goes on the headshot galleries, next to a photo people will use for years. Your attendees get a headshot, your sponsor gets remembered and your budget stays where it is.
              </p>
              <details className="mt-10">
                <summary className="cursor-pointer text-lg text-white/90">
                  Have a booth at a show?{' '}
                  <span className="font-semibold text-white underline underline-offset-4">Get the Booth Traffic Playbook</span>
                </summary>
                <div className="mt-8 max-w-md mx-auto text-left">
                  <p className="text-white/90 leading-relaxed mb-6 text-center">
                    A free one page guide on using headshots to bring people to your booth. We&apos;ll email it to you.
                  </p>
                  <BoothTrafficForm />
                </div>
              </details>
            </SectionReveal>
          </div>
        </section>

        {/* Free playbook */}
        <section id="booth-playbook" className="py-20 md:py-28 px-8 bg-[var(--color-bg-warm)] scroll-mt-20" aria-labelledby="booth-playbook-heading">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_26rem] gap-12 lg:gap-16 items-center">
            <SectionReveal>
              <div className="grid sm:grid-cols-[13rem_1fr] gap-10 items-center">
                <Image
                  src="/images/headshot-booth-playbook-cover.jpg"
                  alt="The Headshot Booth Playbook, with the inside blurred out"
                  width={1224}
                  height={1584}
                  sizes="208px"
                  className="w-52 h-auto rounded-lg shadow-xl ring-1 ring-black/5 mx-auto"
                />
                <div>
                  <p className="font-semibold text-[var(--color-primary)] mb-3">Free for event organizers</p>
                  <h2 id="booth-playbook-heading" className="text-3xl md:text-4xl text-[var(--color-text-dark)] mb-5">
                    Get the Headshot Booth Playbook
                  </h2>
                  <p className="text-lg text-[var(--color-text-body)] leading-relaxed">
                    Three pages you can use right away. You get a planning checklist, emails and posts you can copy, and an email to send a sponsor. Add your event details and hit send.
                  </p>
                </div>
              </div>
            </SectionReveal>
            <BoothPlaybookForm />
          </div>
        </section>

        {/* Questions */}
        <FAQSection faqs={faqs} heading="Headshot Booth Questions" />

        {/* Price and related services */}
        <section className="pb-20 px-8 bg-white">
          <div className="max-w-3xl mx-auto text-center space-y-5 text-lg text-[var(--color-text-body)] leading-relaxed">
            <p className="text-2xl md:text-3xl text-[var(--color-text-dark)] font-[family-name:var(--font-heading)]">
              Starts at $2,500 for a half day.
            </p>
            <p>
              See the full <Link href="/headshot-booth-cost" className="text-[var(--color-primary)] hover:underline">headshot booth cost guide</Link>. Want more time with each person? Look at our <Link href="/annual-headshot-programs" className="text-[var(--color-primary)] hover:underline">coached team headshot days</Link>.
            </p>
            <p>
              Need the rest of your event covered too? We also do <Link href="/event-photography" className="text-[var(--color-primary)] hover:underline">corporate event photography in Modesto and the Central Valley</Link> and <Link href="/conference-photography" className="text-[var(--color-primary)] hover:underline">conference photography across California</Link>.
            </p>
          </div>
        </section>

        {/* Final call to action */}
        <CTASection
          heading="Let's see if your date is open."
          subheading="Tell us a little about your event. You'll hear back within 24 hours."
          primaryHref="/contact-quote"
          primaryLabel="Check your event date"
          note={
            <>
              Still planning?{' '}
              <a href="#booth-playbook" className="text-white underline underline-offset-4 hover:no-underline">Get the free playbook</a>
            </>
          }
        />

      </main>
      </div>
    </>
  );
}
