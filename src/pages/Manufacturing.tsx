import { Link } from 'react-router-dom';
import {
  Check,
  ClipboardCheck,
  Factory,
  FlaskConical,
  Layers3,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ButtonLink } from '../components/ButtonLink';
import { CTASection } from '../components/CTASection';
import { ProductCatalogue } from '../components/ProductCatalogue';
import { usePageMeta } from '../hooks/usePageMeta';
import { enquiryLink } from '../data/content';

const pillars = [
  {
    num: '02',
    title: 'Manufacturing Capabilities',
    desc: 'The manufacturing portfolio is focused on API intermediates. Product-specific details, process capabilities and equipment information are shared on enquiry.',
    icon: Layers3,
  },
  {
    num: '03',
    title: 'API Intermediate Focus',
    desc: 'In-house manufacturing of API intermediates through our own facility, with attention to product specifications.',
    icon: FlaskConical,
  },
  {
    num: '04',
    title: 'Manufacturing Infrastructure',
    desc: 'Dedicated manufacturing infrastructure with GMP facility infrastructure supporting in-house operations.',
    icon: Factory,
  },
  {
    num: '05',
    title: 'Quality-Oriented Processes',
    desc: 'Structured operational practices with a focus on product specifications and quality-oriented manufacturing.',
    icon: ClipboardCheck,
  },
];

export default function Manufacturing() {
  usePageMeta(
    'API Intermediate Manufacturing',
    'Mirai Life Sciences undertakes in-house manufacturing of API intermediates through its own manufacturing facility, supported by GMP facility infrastructure and quality-oriented manufacturing practices.',
  );

  return (
    <>
      <PageHero
        variant="navy"
        eyebrow="MANUFACTURING"
        marker="M"
        title={
          <>
            API Intermediate <em>Manufacturing.</em>
          </>
        }
        text="Mirai Life Sciences undertakes in-house manufacturing of API intermediates through its own manufacturing facility, supported by GMP facility infrastructure and quality-oriented manufacturing practices."
        image="/images/tanks-dark.jpg"
        imageAlt="Representative view of stainless-steel processing tanks in a dim industrial hall"
        badge="Division 01 · Manufactured by Mirai"
      >
        <Link
          to={enquiryLink('Manufacturing Enquiry')}
          className="btn btn--gold"
        >
          ENQUIRE ABOUT MANUFACTURING
        </Link>
        <a href="#manufactured-products" className="btn btn--outline-light">
          VIEW MANUFACTURED PRODUCTS
        </a>
      </PageHero>

      <section className="section mfg-overview" id="facility">
        <div className="container mfg-overview__grid">
          <Reveal className="mfg-overview__copy">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              01 / OUR MANUFACTURING FACILITY
            </p>
            <h2 className="display section-title">
              Our own facility. <em>Our manufacturing focus.</em>
            </h2>
            <div className="mfg-overview__text">
              <p>
                Mirai has its own manufacturing facility supporting its in-house API intermediate
                manufacturing activities.
              </p>
              <p>
                In-house manufacturing is supported by GMP facility infrastructure and
                quality-oriented manufacturing practices. Specific product, process, equipment and
                capacity details are shared on enquiry.
              </p>
            </div>
            <ul className="mfg-overview__list">
              {[
                'Own manufacturing facility',
                'In-house API intermediate manufacturing',
                'GMP facility infrastructure',
                'Quality-oriented manufacturing practices',
              ].map((item) => (
                <li key={item}>
                  <span aria-hidden="true">
                    <Check size={14} strokeWidth={2.2} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink to={enquiryLink('Manufacturing Enquiry')} variant="primary">
              DISCUSS A MANUFACTURING REQUIREMENT
            </ButtonLink>
          </Reveal>

          <Reveal className="mfg-overview__gallery" delay={130}>
            <div className="mfg-overview__backdrop" aria-hidden="true" />
            <figure className="mfg-overview__img mfg-overview__img--main">
              <img
                src="/images/facility-wide.jpg"
                alt="Representative view of large stainless-steel vessels and pipework in a manufacturing hall"
              />
            </figure>
            <figure className="mfg-overview__img mfg-overview__img--small">
              <img
                src="/images/pressure-gauge.jpg"
                alt="Representative view of a pressure gauge on stainless-steel pipework"
              />
            </figure>
            <figure className="mfg-overview__img mfg-overview__img--wide">
              <img
                src="/images/reactor-detail.jpg"
                alt="Representative close-up of a stainless-steel reactor top"
              />
            </figure>
            <div className="mfg-overview__badge">
              <span>01</span>
              <div>
                <small>DIVISION 01</small>
                <strong>Manufactured by Mirai</strong>
              </div>
            </div>
          </Reveal>
        </div>
        <div className="container">
          <p className="img-caption">
            Representative industrial imagery. These photographs do not depict the Mirai Life
            Sciences facility.
          </p>
        </div>
      </section>

      <section className="section mfg-pillars">
        <div className="mfg-pillars__shape" aria-hidden="true" />
        <div className="container">
          <div className="mfg-pillars__head">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" />
                02–05 / CAPABILITIES &amp; INFRASTRUCTURE
              </p>
              <h2 className="display section-title">
                Focused on API intermediates. <em>Structured for quality.</em>
              </h2>
            </Reveal>
            <Reveal delay={110}>
              <p>
                Every manufacturing enquiry begins with the product requirement. Our team
                discusses the specification, documentation and supply context before confirming a
                pathway.
              </p>
            </Reveal>
          </div>

          <div className="mfg-pillars__grid">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal className="mfg-pillar" key={pillar.num} delay={index * 90}>
                  <div className="mfg-pillar__top">
                    <span className="mfg-pillar__num">{pillar.num}</span>
                    <span className="mfg-pillar__icon" aria-hidden="true">
                      <Icon size={26} strokeWidth={1.35} />
                    </span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mfg-band">
        <div className="mfg-band__pattern" aria-hidden="true" />
        <div className="container">
          <div className="mfg-band__head">
            <Reveal>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__line" />
                MANUFACTURED BY MIRAI
              </p>
              <h2 className="display section-title section-title--light">
                Industrial infrastructure. <em>Pharmaceutical discipline.</em>
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <p>
                In-house API intermediate manufacturing at our own facility, supported by GMP
                facility infrastructure and quality-oriented operational practices.
              </p>
            </Reveal>
          </div>

          <div className="mfg-band__gallery">
            <Reveal className="mfg-band__figure mfg-band__figure--one">
              <img
                src="/images/facility-wide.jpg"
                alt="Representative view of an industrial processing hall with stainless-steel vessels"
                loading="lazy"
              />
              <span>Processing infrastructure</span>
            </Reveal>
            <Reveal className="mfg-band__figure mfg-band__figure--two" delay={100}>
              <img
                src="/images/pipes.jpg"
                alt="Representative close-up of stainless-steel process pipework and valves"
                loading="lazy"
              />
              <span>Pipework &amp; utilities</span>
            </Reveal>
            <Reveal className="mfg-band__figure mfg-band__figure--three" delay={160}>
              <img
                src="/images/reactor-detail.jpg"
                alt="Representative close-up of a stainless-steel reactor assembly"
                loading="lazy"
              />
              <span>Reactor systems</span>
            </Reveal>
            <Reveal className="mfg-band__statement" delay={180}>
              <span aria-hidden="true">“</span>
              <p>
                Precision in manufacturing.
                <br />
                Focus on quality.
              </p>
            </Reveal>
          </div>

          <div className="mfg-band__foot">
            <Reveal>
              <p>
                The manufacturing portfolio is focused on API intermediates. Verified product
                details will be added to the catalogue below as they are confirmed.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <a href="#manufactured-products" className="btn btn--outline-light">
                EXPLORE THE CATALOGUE
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section catalogue-section" id="manufactured-products">
        <div className="container">
          <div className="catalogue-section__head">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" />
                06 / MANUFACTURED PRODUCTS
              </p>
              <h2 className="display section-title">
                Manufactured <em>by Mirai.</em>
              </h2>
              <p className="catalogue-section__intro">
                API intermediates manufactured at our own facility. This catalogue is structured
                for verified product details: name, chemical name, CAS number, molecular formula,
                specification and available documentation.
              </p>
            </Reveal>
            <Reveal className="catalogue-section__badge" delay={120}>
              <span>IN-HOUSE MANUFACTURING</span>
              <strong>API Intermediates</strong>
              <small>Own facility · GMP facility infrastructure</small>
            </Reveal>
          </div>

          <ProductCatalogue />
        </div>
      </section>

      <CTASection
        eyebrow="MANUFACTURING ENQUIRIES"
        title={
          <>
            Looking for a Specific <em>API Intermediate?</em>
          </>
        }
        text="Contact our team to discuss your manufacturing requirements."
        primaryLabel="CONTACT OUR TEAM"
        primaryTo={enquiryLink('Manufacturing Enquiry')}
        secondaryLabel="EXPLORE PRODUCTS"
        secondaryTo="/products"
      />
    </>
  );
}
