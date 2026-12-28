import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  text: string;
  image: string;
  imageAlt: string;
  variant?: 'navy' | 'pale' | 'white' | 'graphite';
  badge?: string;
  marker?: string;
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt,
  variant = 'white',
  badge,
  marker = 'M',
  children,
}: PageHeroProps) {
  return (
    <section className={`page-hero page-hero--${variant}`}>
      <div className="page-hero__pattern" aria-hidden="true" />
      <span className="page-hero__marker" aria-hidden="true">
        {marker}
      </span>
      <div className="container page-hero__grid">
        <Reveal className="page-hero__copy">
          <p className={`eyebrow ${variant === 'navy' || variant === 'graphite' ? 'eyebrow--light' : ''}`}>
            <span className="eyebrow__line" />
            {eyebrow}
          </p>
          <h1 className="page-hero__title display">{title}</h1>
          <p className="page-hero__text">{text}</p>
          {children ? <div className="page-hero__actions">{children}</div> : null}
        </Reveal>

        <Reveal className="page-hero__visual" delay={140}>
          <div className="page-hero__shape" aria-hidden="true" />
          <div className="page-hero__gold" aria-hidden="true" />
          <figure className="page-hero__figure">
            <img src={image} alt={imageAlt} />
          </figure>
          {badge ? (
            <div className="page-hero__badge">
              <span className="page-hero__badge-dot" aria-hidden="true" />
              <span>{badge}</span>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
