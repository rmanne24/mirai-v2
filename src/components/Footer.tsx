import { Link } from 'react-router-dom';
import { ArrowUp, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { categories, company, navLinks, services } from '../data/content';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="light" />
            <p>
              Mirai Life Sciences — Pharmaceutical manufacturing and supply solutions, with a
              focus on in-house API intermediate manufacturing and comprehensive pharmaceutical
              product capabilities.
            </p>
            <div className="footer__brand-tags">
              <span>Manufactured by Mirai</span>
              <span>Sourced Pharmaceutical Products</span>
            </div>
          </div>

          <div className="footer__col">
            <h3>Navigate</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3>Product Portfolio</h3>
            <ul>
              <li>
                <Link to="/products#manufactured">Manufactured by Mirai</Link>
              </li>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link to={`/products?category=${category.id}#sourced`}>{category.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3>Services</h3>
            <ul>
              {services.map((service) => (
                <li key={service.num}>
                  <Link to="/services">{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--contact">
            <h3>Contact</h3>
            <ul className="footer__contact">
              <li>
                <Phone size={15} aria-hidden="true" />
                <a href={`tel:${company.phoneHref}`}>{company.phoneDisplay}</a>
              </li>
              <li>
                <Mail size={15} aria-hidden="true" />
                <span>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                  <a href={`mailto:${company.altEmail}`}>{company.altEmail}</a>
                </span>
              </li>
              <li>
                <Globe size={15} aria-hidden="true" />
                <a href={company.websiteHref} target="_blank" rel="noreferrer">
                  {company.website}
                </a>
              </li>
              <li>
                <MapPin size={15} aria-hidden="true" />
                <address>
                  {company.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p className="footer__note">
            Stock photographs are representative of pharmaceutical manufacturing environments and
            do not depict Mirai Life Sciences facilities.
          </p>
          <button
            type="button"
            className="footer__up"
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
                  ? 'auto'
                  : 'smooth',
              })
            }
          >
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
