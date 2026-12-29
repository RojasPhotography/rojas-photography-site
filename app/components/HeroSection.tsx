import Image from 'next/image';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  tag?: string;
  image?: string;
  gradient?: boolean;
  fullHeight?: boolean;
  objectPosition?: string;
  children?: React.ReactNode;
  /** Render the small tag line as the page's <h1> (for keywords) and the large title as display text. */
  tagIsHeading?: boolean;
  /** Keep the serif on the large title when tagIsHeading makes it a <p>. */
  serifTitle?: boolean;
}

export default function HeroSection({
  title,
  subtitle,
  tag,
  image,
  gradient = false,
  fullHeight = false,
  objectPosition,
  children,
  tagIsHeading = false,
  serifTitle = false,
}: HeroSectionProps) {
  const heightClass = fullHeight ? 'min-h-screen' : 'min-h-[50vh]';
  const TagEl = tag && tagIsHeading ? 'h1' : 'p';
  const TitleEl = tag && tagIsHeading ? 'p' : 'h1';

  if (image) {
    return (
      <section
        className={`relative w-full ${heightClass} flex items-center justify-center overflow-hidden pt-20 lg:pt-28`}
        aria-label={title}
      >
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={objectPosition ? { objectPosition } : undefined}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[var(--color-primary-dark)]/70" />
        <div className="relative z-10 max-w-5xl mx-auto px-8 text-white text-center py-20">
          {tag && (
            <TagEl className="text-[var(--color-primary-light)] font-semibold text-xs md:text-sm tracking-[0.2em] mb-6 uppercase">
              {tag}
            </TagEl>
          )}
          <TitleEl className={`${serifTitle ? 'font-[family-name:var(--font-heading)] ' : ''}text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight`}>
            {title}
          </TitleEl>
          {subtitle && (
            <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-gray-200">
              {subtitle}
            </p>
          )}
          {children}
        </div>
      </section>
    );
  }

  return (
    <section
      className={`relative w-full ${heightClass} flex items-center justify-center overflow-hidden pt-20 lg:pt-28 ${
        gradient
          ? 'bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)]'
          : 'bg-[var(--color-primary)]'
      }`}
      aria-label={title}
    >
      <div className="relative z-10 max-w-5xl mx-auto px-8 text-white text-center py-20">
        {tag && (
          <TagEl className="text-[var(--color-primary-light)] font-semibold text-xs md:text-sm tracking-[0.2em] mb-6 uppercase">
            {tag}
          </TagEl>
        )}
        <TitleEl className={`${serifTitle ? 'font-[family-name:var(--font-heading)] ' : ''}text-4xl md:text-6xl mb-6 leading-tight`}>
          {title}
        </TitleEl>
        {subtitle && (
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed text-gray-200">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
