import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Factory,
} from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ButtonLink } from '../components/ButtonLink';
import { CTASection } from '../components/CTASection';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  capabilities,
  categories,
  enquiryLink,
  industries,
  qualityPoints,
  services,
} from '../data/content';

const tickerItems = [
  'In-house API Intermediate Manufacturing',
  'GMP Facility Infrastructure',
  'Pharmaceutical Product Portfolio',
  'Technical Documentation Coordination',
  'Supply & Export Coordination',
];

export default function Home() {
  usePageMeta(
    'Pharmaceutical Manufacturing & Product Solutions',
    'Mirai Life Sciences combines in-house API intermediate manufacturing at its own facility with a sourced portfolio of APIs, finished formulations, excipients, pellets, impurities and reference standards.',
  );

  return (
    <>
      <section className="hero" id="top">
        <div className="hero__grid-bg" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <Reveal>
              <p className="eyebrow hero__eyebrow">
                <span className="eyebrow__line" />
                MIRAI LIFE SCIENCES PRIVATE LIMITED
              </p>
              <h1 className="hero__title display">
                Advancing <em>Pharmaceutical Manufacturing.</em>
                <span className="hero__title-second">
                  Enabling <span className="hero__title-gold">Global Supply.</span>
                </span>
              </h1>
              <p className="hero__lead">
                Bringing together in-house API intermediate manufacturing and comprehensive
                pharmaceutical product solutions to address evolving industry requirements.
              </p>
              <div className="hero__actions">
                <a href="#capabilities" className="btn btn--primary">
                  <span>EXPLORE OUR CAPABILITIES</span>
                  <ArrowDown size={16} strokeWidth={1.8} aria-hidden="true" />
                </a>
                <ButtonLink to="/contact" variant="outline-dark">
                  ENQUIRE NOW
                </ButtonLink>
              </div>
              <div className="hero__meta">
                <span>
                  <i aria-hidden="true" />
                  In-house API intermediates
                </span>
                <span>
                  <i aria-hidden="true" />
                  GMP facility infrastructure
                </span>
              </div>
            </Reveal>
          </div>

          <div className="hero__visual">
            <div className="hero__shape" aria-hidden="true" />
            <span className="hero__index" aria-hidden="true">
              01
            </span>
            <div className="hero__goldline" aria-hidden="true" />
            <figure className="hero__image-main">
              <img
                src="/images/hero-reactors.jpg"
                alt="Representative view of a large stainless-steel reactor vessel inside a pharmaceutical manufacturing facility"
              />
            </figure>
            <figure className="hero__image-small">
              <img
                src="/images/reactor-detail.jpg"
                alt="Representative close-up of stainless-steel reactor fittings and pipework"
              />
            </figure>
            <div className="hero__chip">
              <span className="hero__chip-icon" aria-hidden="true">
                <Factory size={21} strokeWidth={1.5} />
              </span>
              <span>
                <small>DIVISION 01</small>
                <strong>Manufactured by Mirai</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="container hero__scroll-wrap">
          <a href="#capabilities" className="hero__scroll">
            <span className="hero__scroll-line" aria-hidden="true" />
            SCROLL TO EXPLORE
          </a>
        </div>
      </section>

      <div className="ticker-wrap" aria-hidden="true">
        <div className="ticker">
          {[0, 1].map((group) => (
            <div className="ticker__group" key={group}>
              {tickerItems.map((item) => (
                <span className="ticker__item" key={`${group}-${item}`}>
                  <i />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section capabilities" id="capabilities">
        <div className="capabilities__shape" aria-hidden="true" />
        <div className="container">
          <div className="capabilities__head">
            <Reveal className="capabilities__title">
              <p className="eyebrow">
                <span className="eyebrow__line" />
                01 / CAPABILITIES
              </p>
              <h2 className="display section-title">
                Manufacturing Expertise. <em>Pharmaceutical Solutions.</em>
              </h2>
            </Reveal>
            <Reveal className="capabilities__intro" delay={120}>
              <p>
                Mirai Life Sciences combines in-house API intermediate manufacturing with a
                broader pharmaceutical product portfolio to support the requirements of the
                pharmaceutical industry.
              </p>
              <span className="capabilities__rule" aria-hidden="true" />
            </Reveal>
          </div>

          <div className="capabilities__grid">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal className="cap-card" key={item.num} delay={index * 90}>
                  <div className="cap-card__top">
                    <span className="cap-card__num">{item.num}</span>
                    <span className="cap-card__icon" aria-hidden="true">
                      <Icon size={28} strokeWidth={1.3} />
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section about-preview">
        <div className="container about-preview__grid">
          <Reveal className="about-preview__visual">
            <div className="about-preview__backdrop" aria-hidden="true" />
            <figure className="about-preview__main">
              <img
                src="/images/facility-wide.jpg"
                alt="Representative view of a row of stainless-steel vessels inside an industrial manufacturing facility"
              />
            </figure>
            <figure className="about-preview__small">
              <img
                src="/images/reactor-detail.jpg"
                alt="Representative close-up of a stainless-steel reactor top with valves and gauges"
              />
            </figure>
            <div className="about-preview__badge">
              <span>OWN FACILITY</span>
              <strong>GMP facility infrastructure</strong>
            </div>
          </Reveal>

          <Reveal className="about-preview__copy" delay={120}>
            <p className="eyebrow">
              <span className="eyebrow__line" />
              02 / ABOUT MIRAI
            </p>
            <h2 className="display section-title">
              Where Manufacturing Meets <em>Pharmaceutical Excellence.</em>
            </h2>
            <div className="about-preview__text">
              <p>
                Mirai Life Sciences Private Limited is engaged in pharmaceutical manufacturing
                and the supply of pharmaceutical products, with a focus on API intermediates and
                diverse industry requirements.
              </p>
              <p>
                With its own manufacturing facility and GMP facility infrastructure, Mirai
                undertakes in-house manufacturing of API intermediates while also facilitating
                access to a broader pharmaceutical product portfolio.
              </p>
              <p>
                Our approach combines manufacturing capabilities, product understanding and a
                commitment to quality, reliability and professional business relationships.
              </p>
            </div>
            <ButtonLink to="/about" variant="text">
              DISCOVER MIRAI
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="mfg-feature">
        <div className="mfg-feature__pattern" aria-hidden="true" />
        <div className="container mfg-feature__grid">
          <Reveal className="mfg-feature__visual">
            <div className="mfg-feature__frame" aria-hidden="true" />
            <figure className="mfg-feature__image mfg-feature__image--main">
              <img
                src="/images/tanks-dark.jpg"
                alt="Representative view of stainless-steel tanks in a dim industrial processing hall"
              />
            </figure>
            <figure className="mfg-feature__image mfg-feature__image--small">
              <img
                src="/images/pressure-gauge.jpg"
                alt="Representative close-up of a stainless-steel pipeline with a pressure gauge"
              />
            </figure>
            <div className="mfg-feature__stamp">
              <span>IN-HOUSE</span>
              <strong>API Intermediates</strong>
            </div>
          </Reveal>

          <Reveal className="mfg-feature__copy" delay={120}>
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__line" />
              OUR MANUFACTURING CAPABILITIES
            </p>
            <h2 className="display section-title section-title--light">
              Precision in Manufacturing. <em>Focus on Quality.</em>
            </h2>
            <p className="mfg-feature__lead">
              Mirai Life Sciences undertakes in-house manufacturing of API intermediates through
              its own manufacturing facility, supported by GMP facility infrastructure and
              quality-oriented operational practices.
            </p>
            <ul className="mfg-feature__points">
              {[
                'In-house API intermediate manufacturing.',
                'Dedicated manufacturing infrastructure.',
                'Focus on product specifications.',
                'Quality-oriented operational practices.',
              ].map((point) => (
                <li key={point}>
                  <span aria-hidden="true">
                    <Check size={15} strokeWidth={2.2} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <ButtonLink to="/manufacturing" variant="gold">
              EXPLORE MANUFACTURING
            </ButtonLink>
            <span className="mfg-feature__note">Representative industrial imagery</span>
          </Reveal>
        </div>
      </section>

      <section className="section divisions">
        <div className="container">
          <div className="divisions__head">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" />
                03 / TWO PRODUCT DIVISIONS
              </p>
              <h2 className="display section-title">
                Two Capabilities. <em>One Pharmaceutical Focus.</em>
              </h2>
            </Reveal>
            <Reveal delay={110}>
              <p className="divisions__intro">
                Two clearly defined pathways: in-house API intermediate manufacturing at our own
                facility, and a broader pharmaceutical portfolio made available through sourcing
                capabilities.
              </p>
            </Reveal>
          </div>

          <div className="divisions__grid">
            <Reveal className="division division--manufactured">
              <div className="division__top">
                <span className="division__index">01</span>
                <span className="division__eyebrow">/ IN-HOUSE MANUFACTURING</span>
              </div>
              <figure className="division__image">
                <img
                  src="/images/tanks-dark.jpg"
                  alt="Representative view of stainless-steel processing tanks in an industrial facility"
                />
                <figcaption>
                  <span aria-hidden="true" />
                  Manufactured at our own facility
                </figcaption>
              </figure>
              <div className="division__body">
                <h3 className="display">
                  Manufactured <em>by Mirai</em>
                </h3>
                <p>
                  API intermediates manufactured at our own facility, with a focus on product
                  specifications and quality-oriented manufacturing practices.
                </p>
                <ul className="division__facts">
                  <li>Own manufacturing facility</li>
                  <li>GMP facility infrastructure</li>
                </ul>
                <ButtonLink to="/products#manufactured" variant="gold">
                  EXPLORE MANUFACTURED PRODUCTS
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal className="division division--sourced" delay={140}>
              <div className="division__ribbon">
                <span>DIVISION 02</span>
                <span>SOURCED PORTFOLIO</span>
              </div>
              <div className="division__top">
                <span className="division__index">02</span>
                <span className="division__eyebrow">/ PRODUCT PORTFOLIO</span>
              </div>
              <figure className="division__image">
                <img
                  src="/images/materials.jpg"
                  alt="Representative overhead view of assorted pharmaceutical materials and dosage forms"
                />
                <figcaption>
                  <span aria-hidden="true" />
                  Sourced product portfolio
                </figcaption>
              </figure>
              <div className="division__body">
                <h3 className="display">
                  Sourced <em>Pharmaceutical Products</em>
                </h3>
                <p>
                  A wider range of pharmaceutical products addressing the requirements of
                  manufacturers, formulation companies and industry partners.
                </p>
                <p className="division__disclaimer">
                  Sourced portfolio — not manufactured in-house by Mirai.
                </p>
                <ButtonLink to="/products#sourced" variant="primary">
                  EXPLORE PRODUCT PORTFOLIO
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section categories" id="portfolio">
        <div className="categories__halo" aria-hidden="true" />
        <div className="container">
          <div className="categories__head">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" />
                04 / SOURCED PORTFOLIO
              </p>
              <h2 className="display section-title">
                Explore Our <em>Pharmaceutical Portfolio.</em>
              </h2>
            </Reveal>
            <Reveal delay={110} className="categories__head-side">
              <p>
                Six sourced product categories that address development, formulation and
                commercial requirements.
              </p>
              <span className="categories__tag">Sourced Pharmaceutical Products</span>
            </Reveal>
          </div>

          <div className="categories__grid">
            {categories.map((category, index) => (
              <Reveal
                className={`cat-card cat-card--${category.homeSize}`}
                key={category.id}
                delay={(index % 3) * 90}
              >
                <article>
                  <Link
                    to={`/products?category=${category.id}#sourced`}
                    className="cat-card__media"
                    aria-label={`View ${category.name} in the sourced portfolio`}
                  >
                    <img src={category.image} alt={category.alt} loading="lazy" />
                    <span className="cat-card__num">{category.num}</span>
                    <span className="cat-card__kind">Sourced</span>
                  </Link>
                  <div className="cat-card__body">
                    <h3>{category.name}</h3>
                    <p>{category.desc}</p>
                    <Link to={enquiryLink(category.productOption)} className="text-link">
                      ENQUIRE ABOUT THIS CATEGORY
                      <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="categories__foot">
            <p>
              Looking for an API intermediate manufactured in-house?{' '}
              <Link to="/manufacturing">Explore manufactured products</Link>.
            </p>
            <ButtonLink to="/products#sourced" variant="outline-dark">
              VIEW FULL PORTFOLIO
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="section services-preview">
        <div className="container services-preview__grid">
          <Reveal className="services-preview__aside">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              05 / SERVICES
            </p>
            <h2 className="display section-title">
              Comprehensive <em>Pharmaceutical Solutions.</em>
            </h2>
            <p>
              From in-house API intermediate manufacturing to product sourcing, documentation
              coordination and supply support.
            </p>
            <ButtonLink to="/services" variant="outline-dark">
              ALL SERVICES
            </ButtonLink>
            <span className="services-preview__mark" aria-hidden="true">
              06
            </span>
          </Reveal>

          <div className="services-preview__list">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.num} delay={index * 60}>
                  <Link to="/services" className="service-row">
                    <span className="service-row__num">{service.num}</span>
                    <span className="service-row__main">
                      <span className="service-row__icon" aria-hidden="true">
                        <Icon size={22} strokeWidth={1.4} />
                      </span>
                      <span className="service-row__title">{service.title}</span>
                    </span>
                    <span className="service-row__desc">{service.desc}</span>
                    <span className="service-row__arrow" aria-hidden="true">
                      <ArrowUpRight size={19} strokeWidth={1.6} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="quality-preview">
        <div className="quality-preview__pattern" aria-hidden="true" />
        <div className="container">
          <div className="quality-preview__top">
            <Reveal>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__line" />
                06 / QUALITY &amp; INFRASTRUCTURE
              </p>
              <h2 className="display section-title section-title--light">
                Quality at the <em>Core of Our Operations.</em>
              </h2>
            </Reveal>
            <Reveal delay={110}>
              <p className="quality-preview__lead">
                Our manufacturing and pharmaceutical product operations are guided by a focus on
                product specifications, structured processes and quality-oriented practices.
              </p>
            </Reveal>
          </div>

          <div className="quality-preview__mosaic">
            <Reveal className="q-img q-img--a">
              <img
                src="/images/facility-wide.jpg"
                alt="Representative view of large stainless-steel vessels in a manufacturing hall"
                loading="lazy"
              />
            </Reveal>
            <Reveal className="q-img q-img--b" delay={90}>
              <img
                src="/images/lab-analysts.jpg"
                alt="Representative view of analysts working with laboratory instrumentation"
                loading="lazy"
              />
            </Reveal>
            <Reveal className="q-img q-img--c" delay={150}>
              <img
                src="/images/reactor-detail.jpg"
                alt="Representative detail of stainless-steel reactor equipment"
                loading="lazy"
              />
            </Reveal>
            <Reveal className="q-img q-img--d" delay={180}>
              <img
                src="/images/pressure-gauge.jpg"
                alt="Representative view of a pressure gauge on stainless-steel pipework"
                loading="lazy"
              />
            </Reveal>
            <Reveal className="q-panel" delay={220}>
              <span className="q-panel__label">Our focus</span>
              <p>Specifications. Structure. Quality-oriented practice.</p>
              <span className="q-panel__mark" aria-hidden="true">
                Q
              </span>
            </Reveal>
          </div>

          <div className="quality-preview__bottom">
            <div className="quality-preview__points">
              {qualityPoints.map((point, index) => {
                const Icon = point.icon;
                return (
                  <Reveal className="quality-point" key={point.num} delay={index * 70}>
                    <div className="quality-point__top">
                      <span>{point.num}</span>
                      <Icon size={20} strokeWidth={1.4} aria-hidden="true" />
                    </div>
                    <h3>{point.title}</h3>
                    <p>{point.desc}</p>
                  </Reveal>
                );
              })}
            </div>
            <Reveal className="quality-preview__cta" delay={180}>
              <ButtonLink to="/quality" variant="outline-light">
                EXPLORE QUALITY
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section industries">
        <div className="container">
          <div className="industries__head">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" />
                07 / INDUSTRIES WE SERVE
              </p>
              <h2 className="display section-title">
                Supporting the <em>Pharmaceutical Ecosystem.</em>
              </h2>
            </Reveal>
            <Reveal delay={110}>
              <p>
                Mirai Life Sciences welcomes enquiries and collaboration with organisations across
                the pharmaceutical value chain.
              </p>
            </Reveal>
          </div>

          <div className="industries__grid">
            {industries.map((industry, index) => (
              <Reveal
                className={`industry industry--${index + 1}`}
                key={industry.num}
                delay={index * 90}
              >
                <article>
                  <img src={industry.image} alt={industry.alt} loading="lazy" />
                  <div className="industry__overlay" aria-hidden="true" />
                  <div className="industry__content">
                    <span className="industry__num">{industry.num}</span>
                    <h3>{industry.title}</h3>
                    <p>{industry.desc}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title={
          <>
            Let’s Build a <em>Reliable</em> Pharmaceutical Partnership.
          </>
        }
        text="Connect with Mirai Life Sciences for manufacturing requirements, pharmaceutical products and business enquiries."
        primaryLabel="CONTACT OUR TEAM"
        primaryTo="/contact"
        secondaryLabel="EXPLORE PRODUCTS"
        secondaryTo="/products"
      />
    </>
  );
}
