import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Factory } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ButtonLink } from '../components/ButtonLink';
import { CTASection } from '../components/CTASection';
import { usePageMeta } from '../hooks/usePageMeta';
import { enquiryLink, services } from '../data/content';

export default function Services() {
  usePageMeta(
    'Services',
    'Mirai Life Sciences services: in-house API intermediate manufacturing, pharmaceutical product sourcing, product identification and procurement support, technical documentation coordination, supply and export coordination, and business collaboration.',
  );

  const featured = services[0];

  return (
    <>
      <PageHero
        variant="white"
        eyebrow="SERVICES"
        marker="S"
        title={
          <>
            Comprehensive <em>Pharmaceutical Solutions.</em>
          </>
        }
        text="From in-house API intermediate manufacturing to sourcing, documentation and supply coordination, our services are built around pharmaceutical industry requirements."
        image="/images/pipes.jpg"
        imageAlt="Representative close-up of stainless-steel process pipework and valves in a manufacturing environment"
        badge="Six connected capabilities"
      >
        <a href="#service-list" className="btn btn--primary">
          <span>EXPLORE OUR SERVICES</span>
          <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </PageHero>

      <section className="section services-page">
        <div className="container">
          <Reveal className="svc-feature">
            <div className="svc-feature__copy">
              <div className="svc-feature__top">
                <span className="svc-feature__num">{featured.num}</span>
                <span className="svc-feature__icon" aria-hidden="true">
                  <Factory size={26} strokeWidth={1.35} />
                </span>
              </div>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__line" />
                FEATURED CAPABILITY
              </p>
              <h2 className="display section-title section-title--light">
                API Intermediate <em>Manufacturing.</em>
              </h2>
              <p className="svc-feature__lead">{featured.desc}</p>
              <ul className="svc-feature__points">
                {[
                  'Own manufacturing facility',
                  'GMP facility infrastructure',
                  'Focus on product specifications',
                ].map((point) => (
                  <li key={point}>
                    <span aria-hidden="true">
                      <Check size={14} strokeWidth={2.2} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="svc-feature__actions">
                <ButtonLink to="/manufacturing" variant="gold">
                  EXPLORE MANUFACTURING
                </ButtonLink>
                <ButtonLink
                  to={enquiryLink(featured.productOption)}
                  variant="outline-light"
                >
                  ENQUIRE ABOUT MANUFACTURING
                </ButtonLink>
              </div>
            </div>

            <div className="svc-feature__visual">
              <div className="svc-feature__shape" aria-hidden="true" />
              <figure>
                <img
                  src="/images/reactor-detail.jpg"
                  alt="Representative close-up of a stainless-steel reactor top with valves and pipework"
                />
              </figure>
              <div className="svc-feature__badge">
                <span>01</span>
                <div>
                  <small>DIVISION 01</small>
                  <strong>Manufactured by Mirai</strong>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="svc-strips" id="service-list">
        {services.slice(1).map((service, index) => {
          const Icon = service.icon;
          const tone = index % 2 === 0 ? 'pale' : 'white';
          return (
            <section className={`svc-strip svc-strip--${tone}`} key={service.num}>
              <div className="container">
                <Reveal>
                  <Link
                    to={enquiryLink(service.productOption)}
                    className="svc-strip__inner"
                    aria-label={`${service.title} — enquire about this service`}
                  >
                    <span className="svc-strip__num">{service.num}</span>
                    <span className="svc-strip__main">
                      <span className="svc-strip__icon" aria-hidden="true">
                        <Icon size={24} strokeWidth={1.35} />
                      </span>
                      <span className="svc-strip__label">SERVICE {service.num}</span>
                      <h2 className="display">{service.title}</h2>
                    </span>
                    <span className="svc-strip__desc">{service.desc}</span>
                    <span className="svc-strip__arrow">
                      <span>ENQUIRE</span>
                      <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection
        eyebrow="SERVICE ENQUIRIES"
        title={
          <>
            Let’s Build a <em>Reliable</em> Pharmaceutical Partnership.
          </>
        }
        text="Connect with Mirai Life Sciences for manufacturing requirements, pharmaceutical products and business enquiries."
        primaryLabel="CONTACT OUR TEAM"
        primaryTo="/contact"
        secondaryLabel="EXPLORE MANUFACTURING"
        secondaryTo="/manufacturing"
      />
    </>
  );
}
