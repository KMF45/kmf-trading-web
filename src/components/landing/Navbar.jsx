import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useLanguage, LANG_LABELS } from '../../i18n/LanguageContext';
import blogTranslations from '../../i18n/blogTranslations';
import { trackEvent } from '../../utils/consent';

// Static page outside the React router, so it needs a plain <a>.
const LIQUIDHOURS = {
  href: '/liquidhours',
  onClick: () => trackEvent('liquidhours_click', { link_section: 'nav' }),
};

// Each article has one URL per language, so changing language there means
// opening another page. Languages without articles get the English one.
const articleIn = (pathname, code) => {
  const slug = pathname.match(/^\/blog\/(?:(?:ro|de|fr)\/)?([^/]+)\/?$/)?.[1];
  const versions = slug && blogTranslations[slug];
  return versions ? versions[code] || versions.en : null;
};

const LangSwitcher = () => {
  const { lang, setLang, LANGS } = useLanguage();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const choose = (code) => {
    setLang(code);
    setOpen(false);
    const target = articleIn(pathname, code);
    if (target && target !== pathname.replace(/\/$/, '')) navigate(target);
  };
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/5"
        style={{ color: '#8FB3C5', border: '1px solid rgba(79,195,247,0.15)' }}
        aria-label="Change language"
        aria-expanded={open}
      >
        <span style={{ fontSize: 15 }}>{LANG_LABELS[lang].flag}</span>
        <span className="hidden sm:inline text-xs">{lang.toUpperCase()}</span>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="currentColor" style={{ opacity: 0.5, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-2 rounded-xl overflow-hidden animate-fadeIn z-50"
          style={{
            background: 'rgba(20,23,30,0.97)',
            border: '1px solid rgba(79,195,247,0.15)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            backdropFilter: 'blur(12px)',
            minWidth: 150,
          }}
        >
          {LANGS.map((code) => (
            <button
              key={code}
              onClick={() => choose(code)}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors duration-150 text-left"
              style={{
                color: code === lang ? '#4FC3F7' : '#8FB3C5',
                background: code === lang ? 'rgba(79,195,247,0.08)' : 'transparent',
              }}
              onMouseEnter={(e) => { if (code !== lang) e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}
              onMouseLeave={(e) => { if (code !== lang) e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ fontSize: 16 }}>{LANG_LABELS[code].flag}</span>
              <span className="font-medium">{LANG_LABELS[code].label}</span>
              {code === lang && (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="ml-auto">
                  <path d="M3 7l3 3 5-5" stroke="#4FC3F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ResourcesDropdown = () => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium"
        aria-expanded={open}
      >
        {t('nav.resources') || 'Resources'}
        <svg width="10" height="6" viewBox="0 0 10 6" fill="currentColor" style={{ opacity: 0.5, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute left-0 top-full mt-2 rounded-xl overflow-hidden animate-fadeIn z-50"
          style={{
            background: 'rgba(20,23,30,0.97)',
            border: '1px solid rgba(79,195,247,0.15)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            backdropFilter: 'blur(12px)',
            minWidth: 200,
          }}
        >
          <Link
            viewTransition
            to="/blog"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm text-kmf-text-secondary hover:text-kmf-accent transition-colors"
            style={{ borderBottom: '1px solid rgba(79,195,247,0.08)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
              <path d="M19 5v14H5V5h14m0-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
            </svg>
            {t('nav.blog')}
          </Link>
          <a
            {...LIQUIDHOURS}
            className="flex items-center gap-3 px-4 py-3 text-sm text-kmf-text-secondary hover:text-kmf-accent transition-colors"
            style={{ borderBottom: '1px solid rgba(79,195,247,0.08)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm1-13h-2v6l5 3 1-1.6-4-2.4V7z"/>
            </svg>
            LiquidHours Session Clock
          </a>
          <Link
            viewTransition
            to="/tools/lot-size-calculator"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm text-kmf-text-secondary hover:text-kmf-accent transition-colors"
            style={{ borderBottom: '1px solid rgba(79,195,247,0.08)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14H7v-2h5v2zm3-4H7v-2h8v2zm2-4H7V7h10v2z"/>
            </svg>
            Lot Size Calculator
          </Link>
          <Link
            viewTransition
            to="/tools/risk-of-ruin"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm text-kmf-text-secondary hover:text-kmf-accent transition-colors"
            style={{ borderBottom: '1px solid rgba(79,195,247,0.08)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            Risk of Ruin Calculator
          </Link>
          <Link
            viewTransition
            to="/tools/win-rate-rr-matrix"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm text-kmf-text-secondary hover:text-kmf-accent transition-colors"
            style={{ borderBottom: '1px solid rgba(79,195,247,0.08)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
              <path d="M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z"/>
            </svg>
            Win Rate vs R:R Matrix
          </Link>
          <Link
            viewTransition
            to="/tools/compound-calculator"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm text-kmf-text-secondary hover:text-kmf-accent transition-colors"
            style={{ borderBottom: '1px solid rgba(79,195,247,0.08)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
              <path d="M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z"/>
            </svg>
            Compound Calculator
          </Link>
          <Link
            viewTransition
            to="/tools/pre-trade-checklist"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm text-kmf-text-secondary hover:text-kmf-accent transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
            </svg>
            Pre-Trade Checklist
          </Link>
          <Link
            viewTransition
            to="/tools/trader-personality-test"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm text-kmf-text-secondary hover:text-kmf-accent transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
            Trader Personality Test
          </Link>
          <Link
            viewTransition
            to="/tools"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-kmf-accent/90 hover:text-kmf-accent transition-colors"
            style={{ borderTop: '1px solid rgba(79,195,247,0.08)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ opacity: 0.6 }}>
              <path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/>
            </svg>
            {t('footer.allTools')}
          </Link>
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const rafRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        rafRef.current = requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          ticking = false;
        });
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const navLinks = [
    { href: '/#features', label: t('nav.features') },
    { href: '/#pricing', label: t('nav.pricing') },
    { href: '/#download', label: t('nav.download') },
    { href: '/#faq', label: t('nav.faq') },
  ];

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:px-4 focus:py-2 focus:bg-kmf-accent focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold">
        Skip to content
      </a>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-kmf-bg/95 backdrop-blur-md border-b border-kmf-accent/20 shadow-[0_0_20px_rgba(79,195,247,0.1)]' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link viewTransition to="/" className="flex items-center gap-3 group">
              <picture>
                <source srcSet="/logo-80.webp" type="image/webp" />
                <img src="/logo-80.png" alt="K.M.F. Trading Journal" className="w-10 h-10 drop-shadow-[0_0_8px_rgba(79,195,247,0.4)] group-hover:drop-shadow-[0_0_12px_rgba(79,195,247,0.6)] transition-all" width="40" height="40" loading="eager" fetchPriority="high" />
              </picture>
              <span className="text-lg font-bold logo-text hidden sm:block">K.M.F.</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium">{link.label}</a>
              ))}
              <ResourcesDropdown />
              <LangSwitcher />
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <LangSwitcher />
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="text-kmf-text-secondary hover:text-kmf-accent transition-colors p-2"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="md:hidden pb-6 border-t border-kmf-accent/10 mt-2 pt-4 animate-fadeIn" role="navigation" aria-label="Mobile navigation">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium px-2 py-1">{link.label}</a>
                ))}
                <span className="text-kmf-text-tertiary text-xs font-semibold uppercase tracking-wider px-2 pt-2">{t('nav.resources') || 'Resources'}</span>
                <Link viewTransition to="/blog" onClick={() => setMobileOpen(false)} className="text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium px-4 py-1">{t('nav.blog')}</Link>
                <a {...LIQUIDHOURS} className="text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium px-4 py-1">LiquidHours Session Clock</a>
                <Link viewTransition to="/tools/lot-size-calculator" onClick={() => setMobileOpen(false)} className="text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium px-4 py-1">Lot Size Calculator</Link>
                <Link viewTransition to="/tools/risk-of-ruin" onClick={() => setMobileOpen(false)} className="text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium px-4 py-1">Risk of Ruin Calculator</Link>
                <Link viewTransition to="/tools/win-rate-rr-matrix" onClick={() => setMobileOpen(false)} className="text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium px-4 py-1">Win Rate vs R:R Matrix</Link>
                <Link viewTransition to="/tools/compound-calculator" onClick={() => setMobileOpen(false)} className="text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium px-4 py-1">Compound Calculator</Link>
                <Link viewTransition to="/tools/pre-trade-checklist" onClick={() => setMobileOpen(false)} className="text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium px-4 py-1">Pre-Trade Checklist</Link>
                <Link viewTransition to="/tools/trader-personality-test" onClick={() => setMobileOpen(false)} className="text-kmf-text-secondary hover:text-kmf-accent transition-colors text-sm font-medium px-4 py-1">Trader Personality Test</Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
