import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { Logo } from './Logo';
import { company, navLinks } from '../data/content';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 1080) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="container header__inner">
        <Logo />

        <nav className="header__nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `header__link ${isActive ? 'is-active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <Link to="/contact" className="header__cta">
            <span>Enquire Now</span>
            <ArrowUpRight size={15} strokeWidth={1.9} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="header__menu-btn"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-menu ${open ? 'is-open' : ''}`}
        aria-hidden={!open}
      >
        <div className="container mobile-menu__inner">
          <nav className="mobile-menu__nav" aria-label="Mobile navigation">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                tabIndex={open ? 0 : -1}
                className={({ isActive }) => `mobile-menu__link ${isActive ? 'is-active' : ''}`}
              >
                <span className="mobile-menu__num">0{index + 1}</span>
                <span>{link.label}</span>
                <ArrowUpRight size={22} strokeWidth={1.4} aria-hidden="true" />
              </NavLink>
            ))}
          </nav>
          <div className="mobile-menu__foot">
            <Link to="/contact" className="btn btn--gold mobile-menu__cta" tabIndex={open ? 0 : -1}>
              <span>ENQUIRE NOW</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <div className="mobile-menu__contact">
              <a href={`tel:${company.phoneHref}`} tabIndex={open ? 0 : -1}>
                <Phone size={15} aria-hidden="true" />
                {company.phoneDisplay}
              </a>
              <a href={`mailto:${company.email}`} tabIndex={open ? 0 : -1}>
                {company.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
