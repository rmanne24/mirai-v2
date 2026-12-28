import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ButtonLink } from '../components/ButtonLink';
import { CTASection } from '../components/CTASection';
import { usePageMeta } from '../hooks/usePageMeta';
import { qualityPoints } from '../data/content';

const qualityAreas = [
  {
    ...qualityPoints[0],
    image: '/images/facility-wide.jpg',
    alt: 'Representative view of large stainless-steel vessels and pipework inside a manufacturing hall',
    lead: 'Mirai’s own manufacturing facility supports in-house API intermediate manufacturing activities. The facility is central to our manufacturing capability and to the way we approach product requirements.',
    note: 'Own manufacturing facility · In-house API intermediate manufacturing',
  },
  {
    ...qualityPoints[1],
    title: 'GMP Facility Infrastructure',
    image: '/images/pipes.jpg',
    alt: 'Representative close-up of stainless-steel process pipework, valves and gauges',
    lead: 'Our manufacturing operations are supported by GMP facility infrastructure. Facility and product-specific information is shared on enquiry, in line with the requirement under discussion.',
    note: 'GMP facility infrastructure · Dedicated manufacturing operations',
  },
  {
    ...qualityPoints[2],
    image: '/images/vials-line.jpg',
    alt: 'Representative view of sample vials on an analytical laboratory line',
    lead: 'Attention to product specifications is central to our approach. Requirements are discussed before a product or manufacturing pathway is confirmed, so that the specification and documentation context is clear.',
    note: 'Product specifications · Requirement-led discussions',
  },
  {
    ...qualityPoints[3],
    image: '/images/lab-analysts-2.jpg',
    alt: 'Representative view of analysts working with laboratory instrumentation in a quality environment',
    lead: 'Structured operational practices guide our manufacturing and product-related activities, with a focus on quality-oriented execution and dependable communication.',
    note: 'Structured operations · Quality-oriented practices',
  },
  {
    ...qualityPoints[4],
    image: '/images/lab-glassware.jpg',
    alt: 'Representative view of laboratory glassware and reagent bottles on analytical shelving',
    lead: 'As applicable, we coordinate available COA, specifications and relevant technical documentation to support product and quality requirements.',
    note: 'COA coordination · Specifications · Technical documentation',
  },
];

export default function Quality() {
  usePageMeta(
    'Quality',
    'Committed to quality-oriented operations at Mirai Life Sciences — manufacturing infrastructure, GMP facility infrastructure, product specifications, quality-focused operational practices and technical documentation coordination.',
  );

  return (
    <>
      <PageHero
        variant="graphite"
        eyebrow="QUALITY"
        marker="Q"
        title={
          <>
            Committed to <em>Quality-Oriented Operations.</em>
          </>
        }
        text="At Mirai Life Sciences, attention to product specifications, manufacturing infrastructure and structured operational practices forms an important part of our approach. Our in-house API intermediate manufacturing is supported by our own facility with GMP facility infrastructure."
        image="/images/lab-analysts.jpg"
        imageAlt="Representative view of analysts working with instrumentation in a laboratory environment"
        badge="Quality & infrastructure"
      />

      <section className="section quality-intro">
        <div className="container quality-intro__grid">
          <Reveal className="quality-intro__copy">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              01 / OUR QUALITY APPROACH
            </p>
            <h2 className="display section-title">
              Quality begins with <em>how we work.</em>
            </h2>
            <p className="quality-intro__lead">
              Our quality focus is expressed through the infrastructure we operate, the
              specifications we work to and the coordination of available technical documentation.
              Product and documentation requirements are reviewed as part of each enquiry.
            </p>
            <p>
              In-house API intermediate manufacturing is supported by our own facility with GMP
              facility infrastructure. For sourced pharmaceutical products, we coordinate
              product information and available documentation through our sourcing capabilities.
            </p>
          </Reveal>

          <Reveal className="quality-intro__card" delay={130}>
            <span className="quality-intro__mark" aria-hidden="true">
              “
            </span>
            <p className="quality-intro__statement">
              Specifications. Structure. <em>Quality-oriented practice.</em>
            </p>
            <ul>
              <li>Own manufacturing facility</li>
              <li>GMP facility infrastructure</li>
              <li>Technical documentation coordination</li>
            </ul>
            <ButtonLink to="/manufacturing" variant="outline-dark">
              EXPLORE MANUFACTURING
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section className="quality-areas" aria-label="Areas of quality focus">
        {qualityAreas.map((area, index) => {
          const Icon = area.icon;
          return (
            <div
              className={`q-area ${index % 2 === 1 ? 'q-area--pale' : ''} ${
                index % 4 === 2 || index % 4 === 3 ? 'q-area--reverse' : ''
              }`}
              key={area.num}
            >
              <div className="container q-area__grid">
                <Reveal className="q-area__visual">
                  <div className="q-area__backdrop" aria-hidden="true" />
                  <figure>
                    <img src={area.image} alt={area.alt} loading="lazy" />
                  </figure>
                  <span className="q-area__index">{area.num}</span>
                  <div className="q-area__line" aria-hidden="true" />
                </Reveal>

                <Reveal className="q-area__copy" delay={120}>
                  <div className="q-area__eyebrow">
                    <span className="q-area__icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.4} />
                    </span>
                    <span>{area.num} / AREA OF FOCUS</span>
                  </div>
                  <h2 className="display">{area.title}</h2>
                  <p className="q-area__lead">{area.lead}</p>
                  <p className="q-area__note">{area.note}</p>
                </Reveal>
              </div>
            </div>
          );
        })}
      </section>

      <CTASection
        eyebrow="QUALITY ENQUIRIES"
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
