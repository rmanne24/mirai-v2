import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { ButtonLink } from './ButtonLink';

type CTASectionProps = {
  eyebrow?: string;
  title: ReactNode;
  text: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
};

export function CTASection({
  eyebrow = 'START A CONVERSATION',
  title,
  text,
  primaryLabel = 'CONTACT OUR TEAM',
  primaryTo = '/contact',
  secondaryLabel = 'EXPLORE PRODUCTS',
  secondaryTo = '/products',
}: CTASectionProps) {
  return (
    <section className="cta">
      <div className="cta__shape cta__shape--one" aria-hidden="true" />
      <div className="cta__shape cta__shape--two" aria-hidden="true" />
      <span className="cta__watermark" aria-hidden="true">
        MIRAI
      </span>
      <div className="container cta__inner">
        <Reveal className="cta__copy">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__line" />
            {eyebrow}
          </p>
          <h2 className="cta__title display">{title}</h2>
          <p className="cta__text">{text}</p>
          <div className="cta__actions">
            <ButtonLink to={primaryTo} variant="gold">
              {primaryLabel}
            </ButtonLink>
            <ButtonLink to={secondaryTo} variant="outline-light">
              {secondaryLabel}
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal className="cta__aside" delay={140}>
          <div className="cta__aside-line" />
          <p>
            <span>Manufacturing</span>
            <span>Sourcing</span>
            <span>Documentation</span>
            <span>Supply coordination</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
