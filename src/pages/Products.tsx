import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { ButtonLink } from '../components/ButtonLink';
import { CTASection } from '../components/CTASection';
import { ProductCatalogue } from '../components/ProductCatalogue';
import { usePageMeta } from '../hooks/usePageMeta';
import { categories, enquiryLink } from '../data/content';

export default function Products() {
  usePageMeta(
    'Products',
    'Explore two distinct Mirai Life Sciences product pathways: API intermediates manufactured in-house at our own facility, and a sourced portfolio of APIs, finished formulations, excipients, pellets, API impurities and reference standards.',
  );

  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const initialFilter =
    categoryParam && categories.some((category) => category.id === categoryParam)
      ? categoryParam
      : 'all';
  const [filter, setFilter] = useState(initialFilter);

  useEffect(() => {
    if (categoryParam && categories.some((category) => category.id === categoryParam)) {
      setFilter(categoryParam);
    }
    if (!categoryParam) setFilter('all');
  }, [categoryParam]);

  const visibleCategories =
    filter === 'all' ? categories : categories.filter((category) => category.id === filter);

  return (
    <>
      <PageHero
        variant="pale"
        eyebrow="PRODUCTS"
        marker="P"
        title={
          <>
            Our Pharmaceutical <em>Product Portfolio.</em>
          </>
        }
        text="Mirai Life Sciences offers two distinct product pathways: API intermediates manufactured in-house and a broader range of pharmaceutical products made available through sourcing capabilities."
        image="/images/materials.jpg"
        imageAlt="Representative overhead view of assorted pharmaceutical materials and dosage forms"
        badge="Two distinct product pathways"
      >
        <div className="pathway-switch">
          <a href="#manufactured" className="pathway-pill pathway-pill--navy">
            <span>01</span>
            Manufactured by Mirai
          </a>
          <a href="#sourced" className="pathway-pill pathway-pill--teal">
            <span>02</span>
            Sourced Pharmaceutical Products
          </a>
        </div>
      </PageHero>

      <section className="products-mfg" id="manufactured">
        <div className="products-mfg__pattern" aria-hidden="true" />
        <div className="container">
          <div className="products-mfg__top">
            <Reveal className="products-mfg__copy">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__line" />
                DIVISION 01 / MANUFACTURED BY MIRAI
              </p>
              <h2 className="display section-title section-title--light">
                Manufactured at <em>our own facility.</em>
              </h2>
              <p className="products-mfg__lead">
                Explore API intermediates manufactured in-house at Mirai Life Sciences’ own
                manufacturing facility, supported by GMP facility infrastructure.
              </p>
              <ul className="products-mfg__points">
                {[
                  'In-house API intermediate manufacturing',
                  'Own manufacturing facility',
                  'GMP facility infrastructure',
                  'Quality-oriented manufacturing practices',
                ].map((point) => (
                  <li key={point}>
                    <span aria-hidden="true">
                      <Check size={14} strokeWidth={2.2} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="products-mfg__actions">
                <ButtonLink to="/manufacturing" variant="gold">
                  EXPLORE MANUFACTURING
                </ButtonLink>
                <ButtonLink
                  to={enquiryLink('In-House Manufactured API Intermediates')}
                  variant="outline-light"
                >
                  ENQUIRE ABOUT MANUFACTURED PRODUCTS
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal className="products-mfg__visual" delay={130}>
              <div className="products-mfg__shape" aria-hidden="true" />
              <figure className="products-mfg__figure">
                <img
                  src="/images/facility-wide.jpg"
                  alt="Representative view of large stainless-steel vessels and pipework inside a manufacturing facility"
                />
              </figure>
              <div className="products-mfg__stamp">
                <span>01</span>
                <small>MANUFACTURED BY MIRAI</small>
              </div>
            </Reveal>
          </div>

          <div className="products-mfg__catalogue">
            <Reveal className="products-mfg__catalogue-head">
              <h3 className="display">Manufactured Product Catalogue</h3>
              <p>
                Verified entries only. Each placeholder below shows the fields that will be
                published once product data is confirmed.
              </p>
            </Reveal>
            <ProductCatalogue theme="dark" />
          </div>
        </div>
      </section>

      <section className="section products-sourced" id="sourced">
        <div className="products-sourced__shape" aria-hidden="true" />
        <div className="container">
          <div className="products-sourced__head">
            <Reveal>
              <p className="eyebrow">
                <span className="eyebrow__line" />
                DIVISION 02 / SOURCED PHARMACEUTICAL PRODUCTS
              </p>
              <h2 className="display section-title">
                Sourced <em>Pharmaceutical Products.</em>
              </h2>
              <p className="products-sourced__lead">
                Explore a broader pharmaceutical product portfolio made available to address
                varied development, formulation and commercial requirements.
              </p>
            </Reveal>
            <Reveal className="products-sourced__note" delay={120}>
              <span className="products-sourced__note-label">Please note</span>
              <p>
                Sourced products are made available through sourcing capabilities. They are not
                manufactured in-house by Mirai Life Sciences.
              </p>
            </Reveal>
          </div>

          <Reveal className="filter-bar">
            <div
              className="filter-bar__chips"
              role="group"
              aria-label="Filter sourced product categories"
            >
              <button
                type="button"
                className={`filter-chip ${filter === 'all' ? 'is-active' : ''}`}
                aria-pressed={filter === 'all'}
                onClick={() => setFilter('all')}
              >
                All categories <span>06</span>
              </button>
              {categories.map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className={`filter-chip ${filter === category.id ? 'is-active' : ''}`}
                  aria-pressed={filter === category.id}
                  onClick={() => setFilter(category.id)}
                >
                  {category.name} <span>{category.num}</span>
                </button>
              ))}
            </div>
            <p className="filter-bar__count" aria-live="polite">
              Showing {visibleCategories.length} of {categories.length} categories
            </p>
          </Reveal>

          <div className={`sourced-grid ${filter === 'all' ? '' : 'sourced-grid--filtered'}`}>
            {visibleCategories.map((category, index) => (
              <Reveal className="sourced-card" key={category.id} delay={index * 70}>
                <article>
                  <div className="sourced-card__media">
                    <img src={category.image} alt={category.alt} loading="lazy" />
                    <span className="sourced-card__num">{category.num}</span>
                    <span className="sourced-card__tag">Sourced</span>
                  </div>
                  <div className="sourced-card__body">
                    <h3>{category.name}</h3>
                    <p>{category.desc}</p>
                    <div className="sourced-card__foot">
                      <span>Available through sourcing</span>
                      <Link to={enquiryLink(category.productOption)} className="text-link">
                        ENQUIRE ABOUT THIS CATEGORY
                        <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="products-sourced__foot">
            <p>
              Need a product that is not listed? Share the requirement and our team will review
              suitable sourcing options.
            </p>
            <ButtonLink to={enquiryLink('Pharmaceutical Product Sourcing')} variant="primary">
              DISCUSS A SOURCING REQUIREMENT
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <CTASection
        eyebrow="PRODUCT ENQUIRIES"
        title={
          <>
            Let’s Build a <em>Reliable</em> Pharmaceutical Partnership.
          </>
        }
        text="Connect with Mirai Life Sciences for manufacturing requirements, pharmaceutical products and business enquiries."
        primaryLabel="CONTACT OUR TEAM"
        primaryTo="/contact"
        secondaryLabel="EXPLORE SERVICES"
        secondaryTo="/services"
      />
    </>
  );
}
