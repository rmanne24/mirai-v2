import { Factory, Quote } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { CTASection } from '../components/CTASection';
import { usePageMeta } from '../hooks/usePageMeta';
import { approachPillars, company, values } from '../data/content';

export default function About() {
  usePageMeta(
    'About Us',
    'About Mirai Life Sciences Private Limited — pharmaceutical manufacturing and supply, with in-house API intermediate manufacturing, GMP facility infrastructure and a broader sourced product portfolio.',
  );

  return (
    <>
      <PageHero
        variant="white"
        eyebrow="ABOUT MIRAI"
        marker="A"
        title={
          <>
            Built Around <em>Manufacturing, Quality</em> and Pharmaceutical Solutions.
          </>
        }
        text="Mirai Life Sciences Private Limited is engaged in pharmaceutical manufacturing and the supply of pharmaceutical products, with a focus on API intermediates and diverse industry requirements."
        image="/images/facility-wide.jpg"
        imageAlt="Representative view of large stainless-steel vessels inside an industrial manufacturing facility"
        badge="Own manufacturing facility · GMP facility infrastructure"
      />

      <section className="section about-story">
        <div className="container about-story__grid">
          <Reveal className="about-story__copy">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              01 / COMPANY OVERVIEW
            </p>
            <h2 className="display section-title">
              Pharmaceutical manufacturing, <em>with a broader view.</em>
            </h2>
            <div className="about-story__text">
              <p>
                Mirai Life Sciences Private Limited is engaged in pharmaceutical manufacturing
                and the supply of pharmaceutical products. The company’s manufacturing focus
                includes API intermediates, supported by its own manufacturing facility with GMP
                facility infrastructure.
              </p>
              <p>
                Alongside its in-house manufacturing capabilities, Mirai facilitates access to a
                wider portfolio of pharmaceutical products to address varied industry
                requirements.
              </p>
            </div>

            <dl className="about-story__facts">
              <div>
                <dt>Managing Director</dt>
                <dd>{company.md}</dd>
              </div>
              <div>
                <dt>Manufacturing focus</dt>
                <dd>In-house API intermediates</dd>
              </div>
              <div>
                <dt>Facility</dt>
                <dd>Own manufacturing facility with GMP facility infrastructure</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal className="about-story__visual" delay={130}>
            <div className="about-story__shape" aria-hidden="true" />
            <figure className="about-story__main">
              <img
                src="/images/reactor-detail.jpg"
                alt="Representative close-up of a stainless-steel reactor top with valves and pipework"
              />
            </figure>
            <figure className="about-story__small">
              <img
                src="/images/pressure-gauge.jpg"
                alt="Representative view of a pressure gauge on stainless-steel industrial pipework"
              />
            </figure>
            <div className="about-story__tag">
              <span className="about-story__tag-icon" aria-hidden="true">
                <Factory size={20} strokeWidth={1.5} />
              </span>
              <span>
                <small>IN-HOUSE MANUFACTURING</small>
                API Intermediates
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="approach">
        <div className="approach__pattern" aria-hidden="true" />
        <div className="container approach__grid">
          <Reveal className="approach__intro">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__line" />
              02 / OUR APPROACH
            </p>
            <h2 className="display section-title section-title--light">
              Understanding the requirement. <em>Responding with capability.</em>
            </h2>
            <p className="approach__lead">
              We focus on understanding pharmaceutical industry requirements and responding
              through manufacturing capabilities, product accessibility and professional
              coordination. Our approach is guided by product understanding, attention to
              specifications, quality-oriented practices and dependable communication.
            </p>
          </Reveal>

          <div className="approach__pillars">
            {approachPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal className="approach-pillar" key={pillar.title} delay={index * 90}>
                  <div className="approach-pillar__top">
                    <span className="approach-pillar__icon" aria-hidden="true">
                      <Icon size={24} strokeWidth={1.4} />
                    </span>
                    <span className="approach-pillar__num">0{index + 1}</span>
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section vision-mission">
        <div className="container">
          <div className="vision-mission__head">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" />
                03 / VISION &amp; MISSION
              </p>
            </Reveal>
          </div>
          <div className="vision-mission__grid">
            <Reveal className="vm-block vm-block--vision">
              <span className="vm-block__num">01</span>
              <Quote className="vm-block__quote" size={44} strokeWidth={1.1} aria-hidden="true" />
              <p className="vm-block__eyebrow">OUR VISION</p>
              <h2 className="display">
                A dependable name in <em>pharmaceuticals.</em>
              </h2>
              <p className="vm-block__text">
                To establish Mirai Life Sciences as a dependable name in the pharmaceutical
                industry through focused manufacturing capabilities, quality-driven practices and
                comprehensive pharmaceutical product solutions.
              </p>
              <span className="vm-block__mark" aria-hidden="true">
                V
              </span>
            </Reveal>

            <Reveal className="vm-block vm-block--mission" delay={140}>
              <span className="vm-block__num">02</span>
              <Quote className="vm-block__quote" size={44} strokeWidth={1.1} aria-hidden="true" />
              <p className="vm-block__eyebrow">OUR MISSION</p>
              <h2 className="display">
                Built for <em>evolving requirements.</em>
              </h2>
              <p className="vm-block__text">
                To address evolving pharmaceutical industry requirements by combining in-house
                manufacturing, product accessibility and a commitment to quality, reliability and
                long-term business relationships.
              </p>
              <span className="vm-block__mark" aria-hidden="true">
                M
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section values">
        <div className="container values__grid">
          <Reveal className="values__intro">
            <p className="eyebrow">
              <span className="eyebrow__line" />
              04 / OUR CORE VALUES
            </p>
            <h2 className="display section-title">
              The principles behind <em>our work.</em>
            </h2>
            <p>
              Quality, integrity and reliability guide how we approach manufacturing, product
              requirements and professional relationships.
            </p>
            <div className="values__aside">
              <span>Quality</span>
              <span>Integrity</span>
              <span>Reliability</span>
              <span>Customer Focus</span>
              <span>Continuous Improvement</span>
            </div>
          </Reveal>

          <div className="values__list">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal className="value-row" key={value.title} delay={index * 70}>
                  <span className="value-row__num">{value.num}</span>
                  <h3>{value.title}</h3>
                  <p>{value.desc}</p>
                  <span className="value-row__icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={1.35} />
                  </span>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="PARTNER WITH MIRAI"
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
