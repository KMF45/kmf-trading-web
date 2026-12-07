import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../landing/Navbar';
import Footer from '../Footer';
import { FaXTwitter, FaRedditAlien, FaWhatsapp, FaLinkedinIn, FaLink, FaCheck } from 'react-icons/fa6';
import { FaGooglePlay } from 'react-icons/fa';
import LanguageSwitcher from './LanguageSwitcher';
import blogTranslations from '../../i18n/blogTranslations';
import Cover from './Cover';
import { useBlogTitles, categoryName } from '../../i18n/blogMeta';

const SITE = 'https://kmfjournal.com';
const DEFAULTS = {
  title: 'K.M.F. Trading Journal – Track Trades, Analyze Performance & Improve Your Strategy',
  description: 'K.M.F. Trading Journal is a professional trading journal app for forex, stocks & crypto traders.',
  ogTitle: 'K.M.F. Trading Journal – Professional Trade Tracking & Analysis',
  ogDescription: 'Track your trades, analyze performance with advanced statistics, manage risk with a lot calculator, and improve your trading discipline. 7-day free trial on Android.',
  ogImage: `${SITE}/og-home.jpg`,
  ogUrl: `${SITE}/`,
  twitterTitle: 'K.M.F. Trading Journal – Keep Moving Forward',
  twitterDescription: 'Professional trading journal for forex, stocks & crypto. Track, analyze and improve your trading performance.',
};

const UI = {
  en: { toc: 'On this page', share: 'Found this useful? Send it to a fellow trader.', team: 'The K.M.F. team builds tools and writes for traders, with a focus on psychology, risk and performance.', related: 'Read next', ctaTitle: 'Your journal can work these out for you', ctaText: 'K.M.F. Trading Journal calculates your statistics from your own trades. The first 7 days are free.', cta: 'Get it on Google Play', banner: 'Try K.M.F. Trading Journal free for 7 days', all: 'All articles' },
  ro: { toc: 'În articol', share: 'Ți-a fost de folos? Trimite-l unui alt trader.', team: 'Echipa K.M.F. face instrumente și scrie pentru traderi, mai ales despre psihologie, risc și performanță.', related: 'Citește și', ctaTitle: 'Jurnalul poate calcula toate astea pentru tine', ctaText: 'K.M.F. Trading Journal îți calculează statisticile din propriile tale trade-uri. Primele 7 zile sunt gratuite.', cta: 'Descarcă din Google Play', banner: 'Încearcă K.M.F. Trading Journal gratuit 7 zile', all: 'Toate articolele' },
  de: { toc: 'In diesem Artikel', share: 'War das hilfreich? Schick es einem anderen Trader.', team: 'Das K.M.F.-Team entwickelt Tools und schreibt für Trader, vor allem über Psychologie, Risiko und Performance.', related: 'Weiterlesen', ctaTitle: 'Das alles kann dein Journal für dich berechnen', ctaText: 'K.M.F. Trading Journal berechnet deine Statistiken aus deinen eigenen Trades. Die ersten 7 Tage sind kostenlos.', cta: 'Bei Google Play laden', banner: 'K.M.F. Trading Journal 7 Tage gratis testen', all: 'Alle Artikel' },
  fr: { toc: 'Dans cet article', share: "Cet article t'a été utile ? Envoie-le à un autre trader.", team: "L'équipe K.M.F. crée des outils et écrit pour les traders, surtout sur la psychologie, le risque et la performance.", related: 'À lire ensuite', ctaTitle: 'Ton journal peut calculer tout ça pour toi', ctaText: 'K.M.F. Trading Journal calcule tes statistiques à partir de tes propres trades. Les 7 premiers jours sont gratuits.', cta: 'Télécharger sur Google Play', banner: 'Essaie K.M.F. Trading Journal gratuitement pendant 7 jours', all: 'Tous les articles' },
};

function setMeta(name, content, attr = 'name') {
  const el = document.querySelector(`meta[${attr}="${name}"]`);
  if (el) el.setAttribute('content', content);
}

export default function BlogArticleLayout({ title, metaTitle, metaDescription, slug, lang = 'en', date, dateISO, dateModified, readTime, category, categoryColor = '#4FC3F7', relatedArticles = [], faqItems = [], howToSteps = [], children }) {
  const langPath = lang !== 'en' ? `${lang}/` : '';
  // Related-article cards must stay in the reader's language when a translation
  // exists; fall back to the EN version when it doesn't.
  const relatedHref = (slug) =>
    (lang !== 'en' && blogTranslations[slug] && blogTranslations[slug][lang])
      ? blogTranslations[slug][lang]
      : `/blog/${slug}`;
  const ui = UI[lang] || UI.en;
  const titles = useBlogTitles(lang);
  const pageUrl = `${SITE}/blog/${langPath}${slug}`;
  const ogImage = `${SITE}/blog/og/${lang !== 'en' ? `${lang}-` : ''}${slug}.png`;

  // NOTE: No automatic browser-language redirect. Each URL serves its own
  // language; hreflang tags tell search engines about the alternates, and the
  // LanguageSwitcher handles manual switching. Auto-redirecting on detected
  // browser language caused Googlebot to flag canonical URLs as "Page with
  // redirect" and blocked indexing (see GSC, June 2026).

  useEffect(() => {
    const pageTitle = metaTitle || `${title} | K.M.F. Trading Journal`;

    // Title + description
    document.title = pageTitle;
    setMeta('description', metaDescription || DEFAULTS.description);

    // html lang
    document.documentElement.lang = lang;

    // Canonical
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', pageUrl);

    // hreflang tags
    const articleTranslations = blogTranslations[slug];
    if (articleTranslations && Object.keys(articleTranslations).length > 1) {
      Object.entries(articleTranslations).forEach(([langCode, path]) => {
        const id = `hreflang-${langCode}`;
        if (!document.getElementById(id)) {
          const link = document.createElement('link');
          link.rel = 'alternate';
          link.hreflang = langCode;
          link.href = `${SITE}${path}`;
          link.id = id;
          document.head.appendChild(link);
        }
      });
      if (!document.getElementById('hreflang-x-default')) {
        const xdef = document.createElement('link');
        xdef.rel = 'alternate';
        xdef.hreflang = 'x-default';
        xdef.href = `${SITE}${articleTranslations.en}`;
        xdef.id = 'hreflang-x-default';
        document.head.appendChild(xdef);
      }
    }

    // OG
    setMeta('og:type', 'article', 'property');
    setMeta('og:url', pageUrl, 'property');
    setMeta('og:title', pageTitle, 'property');
    setMeta('og:description', metaDescription || DEFAULTS.ogDescription, 'property');
    setMeta('og:image', ogImage, 'property');
    setMeta('og:image:width', '1200', 'property');
    setMeta('og:image:height', '630', 'property');
    setMeta('og:image:alt', pageTitle, 'property');

    // Twitter
    setMeta('twitter:url', pageUrl, 'name');
    setMeta('twitter:title', pageTitle, 'name');
    setMeta('twitter:description', metaDescription || DEFAULTS.twitterDescription, 'name');
    setMeta('twitter:image', ogImage, 'name');
    setMeta('twitter:image:alt', pageTitle, 'name');

    // JSON-LD helper: only create if not already present (avoids duplicates after prerender)
    const addLd = (id, data) => {
      if (document.getElementById(id)) return;
      const el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = id;
      el.textContent = JSON.stringify(data);
      document.head.appendChild(el);
    };

    // JSON-LD: Article
    addLd('ld-article', {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description: metaDescription,
      datePublished: dateISO,
      dateModified: dateModified || dateISO,
      author: { '@type': 'Organization', name: 'K.M.F. Trading Research', url: `${SITE}/about` },
      publisher: { '@type': 'Organization', name: 'K.M.F. Trading Journal', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/logo.png` } },
      image: ogImage,
      url: pageUrl,
    });

    // JSON-LD: BreadcrumbList
    addLd('ld-breadcrumb', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
        { '@type': 'ListItem', position: 3, name: title, item: pageUrl },
      ],
    });

    // JSON-LD: FAQPage (for rich snippets in Google)
    if (faqItems.length > 0) {
      addLd('ld-faq', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      });
    }

    // JSON-LD: HowTo (for step-by-step rich results)
    if (howToSteps.length > 0) {
      addLd('ld-howto', {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: title,
        description: metaDescription,
        step: howToSteps.map((s, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: s.name,
          text: s.text,
        })),
      });
    }

    return () => {
      // Restore defaults
      document.title = DEFAULTS.title;
      setMeta('description', DEFAULTS.description);
      if (canonical) canonical.setAttribute('href', `${SITE}/`);
      setMeta('og:type', 'website', 'property');
      setMeta('og:url', DEFAULTS.ogUrl, 'property');
      setMeta('og:title', DEFAULTS.ogTitle, 'property');
      setMeta('og:description', DEFAULTS.ogDescription, 'property');
      setMeta('og:image', DEFAULTS.ogImage, 'property');
      setMeta('og:image:width', '1200', 'property');
      setMeta('og:image:height', '630', 'property');
      setMeta('og:image:alt', 'K.M.F. Trading Journal dashboard on desktop and phone (sample data)', 'property');
      setMeta('twitter:url', DEFAULTS.ogUrl, 'name');
      setMeta('twitter:title', DEFAULTS.twitterTitle, 'name');
      setMeta('twitter:description', DEFAULTS.twitterDescription, 'name');
      setMeta('twitter:image', DEFAULTS.ogImage, 'name');
      setMeta('twitter:image:alt', 'K.M.F. Trading Journal dashboard on desktop and phone (sample data)', 'name');
      // Remove JSON-LD
      document.getElementById('ld-article')?.remove();
      document.getElementById('ld-breadcrumb')?.remove();
      document.getElementById('ld-faq')?.remove();
      document.getElementById('ld-howto')?.remove();
      // Remove hreflang
      document.querySelectorAll('[id^="hreflang-"]').forEach(el => el.remove());
      // Restore lang
      document.documentElement.lang = 'en';
    };
  }, [title, metaTitle, metaDescription, slug, dateISO, dateModified, faqItems, howToSteps, lang]);

  return (
    <>
      <ReadingProgressBar />
      <Navbar />
      <StickyPlayBanner label={ui.banner} />

      <main id="main-content" className="px">
        <article itemScope itemType="https://schema.org/Article">
          <header className="px-hero has-art ar-hero" style={{ '--glow': categoryColor }}>
            <div className="px-wrap px-hero-grid">
              <div className="px-hero-text">
                <nav className="px-crumbs" aria-label="Breadcrumb"><Link to="/blog">{ui.all}</Link></nav>
                <h1 className="px-h1" itemProp="headline">{title}</h1>
                <div className="bl-meta" style={{ '--c': categoryColor, marginTop: 24 }} itemProp="author" itemScope itemType="https://schema.org/Organization">
                  <b>{category}</b>
                  <Link to="/about" className="hover:text-white transition-colors"><span itemProp="name">K.M.F. Trading Research</span></Link>
                  <time dateTime={dateISO}>{date}</time>
                  <span>{readTime}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3" style={{ marginTop: 26, position: 'relative', zIndex: 5 }}>
                  <LanguageSwitcher slug={slug} currentLang={lang} />
                  <ShareButtons title={title} url={pageUrl} compact />
                </div>
              </div>
              <div className="px-hero-art"><Cover slug={slug} className="ar-cover cv-live" /></div>
            </div>
          </header>
          <meta itemProp="image" content={ogImage} />

          <div className="px-wrap ar-grid">
            <div className="min-w-0">
              <div className="ar-body">{children}</div>

              <div className="ar-body">
                <footer style={{ marginTop: 56, paddingTop: 28, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p style={{ fontSize: 17, fontWeight: 550 }}>{ui.share}</p>
                    <ShareButtons title={title} url={pageUrl} compact />
                  </div>
                  <p style={{ marginTop: 18, fontSize: 15, lineHeight: 1.6, color: '#8fa3ae' }}>
                    <Link to="/about" className="text-white hover:text-kmf-accent transition-colors">K.M.F. Trading Research.</Link> {ui.team}
                  </p>
                </footer>

                <ArticleCTA ui={ui} lang={lang} />

                {relatedArticles.length > 0 && (
                  <section style={{ marginTop: 64 }}>
                    <p style={{ fontFamily: 'Bricolage, Geist, sans-serif', fontSize: 28, fontWeight: 680, letterSpacing: '-0.02em', marginBottom: 14 }}>{ui.related}</p>
                    {relatedArticles.map((a) => (
                      <Link key={a.slug} to={relatedHref(a.slug)} className="bl-row ar-next">
                        <span>
                          <span className="ar-next-title">{titles[a.slug]?.t || a.title}</span>
                          {a.category && <span className="bl-meta" style={{ marginTop: 6 }}>{categoryName(a.category, lang)}</span>}
                        </span>
                        <Cover slug={a.slug} />
                      </Link>
                    ))}
                  </section>
                )}
              </div>
            </div>
            <aside aria-label={ui.toc}><TableOfContents label={ui.toc} /></aside>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

// Share buttons
function ShareButtons({ title, url, compact }) {
  const [copied, setCopied] = useState(false);
  const text = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  const handleCopy = () => {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const buttons = [
    { label: 'Share on X', icon: FaXTwitter, href: `https://x.com/intent/tweet?text=${text}&url=${encodedUrl}`, color: '#A0A0A0' },
    { label: 'Share on Reddit', icon: FaRedditAlien, href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${text}`, color: '#FF5700' },
    { label: 'Share on WhatsApp', icon: FaWhatsapp, href: `https://wa.me/?text=${text}%20${encodedUrl}`, color: '#25D366' },
    { label: 'Share on LinkedIn', icon: FaLinkedinIn, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, color: '#0A66C2' },
  ];

  return (
    <div className={`flex items-center gap-2 ${compact ? '' : 'flex-wrap'}`}>
      {!compact && <span className="text-xs font-semibold text-kmf-text-tertiary uppercase tracking-wider mr-1">Share</span>}
      {buttons.map((b) => {
        const Icon = b.icon;
        return (
          <a
            key={b.label}
            href={b.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={b.label}
            className="flex items-center justify-center rounded-lg transition-all duration-200 hover:scale-110"
            style={{
              width: compact ? 32 : 36,
              height: compact ? 32 : 36,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: '#C7D3DD',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = b.color; e.currentTarget.style.borderColor = `${b.color}55`; e.currentTarget.style.background = `${b.color}12`; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#C7D3DD'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.14)'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
          >
            <Icon style={{ fontSize: compact ? 13 : 15 }} />
          </a>
        );
      })}
      <button
        onClick={handleCopy}
        aria-label={copied ? 'Link copied' : 'Copy link'}
        className="flex items-center justify-center rounded-lg transition-all duration-200 hover:scale-110"
        style={{
          width: compact ? 32 : 36,
          height: compact ? 32 : 36,
          background: copied ? 'rgba(0,200,83,0.15)' : 'rgba(255,255,255,0.08)',
          border: `1px solid ${copied ? 'rgba(0,200,83,0.35)' : 'rgba(255,255,255,0.14)'}`,
          color: copied ? '#00C853' : '#C7D3DD',
        }}
      >
        {copied ? <FaCheck style={{ fontSize: compact ? 12 : 14 }} /> : <FaLink style={{ fontSize: compact ? 12 : 14 }} />}
      </button>
    </div>
  );
}

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.kmf.tradingjournal';

// CTA at end of every article
function ArticleCTA({ ui, lang }) {
  return (
    <div className="ar-cta">
      <p style={{ fontFamily: 'Bricolage, Geist, sans-serif', fontSize: 'clamp(1.6rem, 2.6vw, 2.1rem)', lineHeight: 1.1, fontWeight: 690, letterSpacing: '-0.028em', textWrap: 'balance' }}>{ui.ctaTitle}</p>
      <p style={{ margin: '14px 0 26px', fontSize: 17, lineHeight: 1.55, color: '#b8cad4' }}>{ui.ctaText}</p>
      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="px-btn"><FaGooglePlay aria-hidden="true" /> {ui.cta}</a>
      <img src={`/images/app/${lang}/m-statistics-560.webp`} width="560" height="1212" loading="lazy" alt="" />
    </div>
  );
}

// Thin gradient progress bar fixed at the very top of the viewport
function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (height <= 0) { setProgress(0); return; }
      const scrolled = (window.scrollY / height) * 100;
      setProgress(Math.min(100, Math.max(0, scrolled)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[100] pointer-events-none"
      style={{ height: 3 }}
      aria-hidden="true"
    >
      <div
        className="h-full"
        style={{
          width: `${progress}%`,
          background: 'linear-gradient(90deg, #4FC3F7, #00C853)',
          boxShadow: progress > 0 ? '0 0 10px rgba(79,195,247,0.55)' : 'none',
          transition: 'width 80ms linear',
        }}
      />
    </div>
  );
}

// Auto-generated Table of Contents. Scans article H2s on mount, assigns slug IDs,
// runs an IntersectionObserver-based scroll spy. Hidden when there are fewer than 2 headings.
function TableOfContents({ label }) {
  const [items, setItems] = useState([]);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const slugify = (text) =>
      text.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 60);

    // Defer one tick so article children are mounted + slugs from first pass don't collide
    const raf = requestAnimationFrame(() => {
      const used = new Set();
      const headings = Array.from(document.querySelectorAll('.ar-body h2'));
      if (headings.length < 2) return;

      const toc = headings.map((h) => {
        let base = slugify(h.textContent || 'section');
        let id = base || 'section';
        let i = 2;
        while (used.has(id) || (document.getElementById(id) && document.getElementById(id) !== h)) {
          id = `${base}-${i++}`;
        }
        used.add(id);
        h.id = id;
        // Offset for sticky navbar when using hash scroll
        h.style.scrollMarginTop = '96px';
        return { id, text: h.textContent || '' };
      });
      setItems(toc);

      // Scroll spy — heading is active while in upper portion of viewport
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActiveId(e.target.id);
          });
        },
        { rootMargin: '-96px 0px -70% 0px', threshold: 0 }
      );
      headings.forEach((h) => spy.observe(h));

      // Cleanup handled in outer effect return via window reference
      window.__tocSpy = spy;
    });

    return () => {
      cancelAnimationFrame(raf);
      window.__tocSpy?.disconnect();
      delete window.__tocSpy;
    };
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
      setActiveId(id);
    }
  };

  if (items.length < 2) return null;

  const activeIdx = items.findIndex((it) => it.id === activeId);

  return (
    <nav aria-label={label} className="ar-toc">
      <p style={{ fontSize: 14.5, fontWeight: 600, marginBottom: 12 }}>{label}</p>
      {items.map((item, idx) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          onClick={(e) => handleClick(e, item.id)}
          data-state={activeId === item.id ? 'on' : activeIdx >= 0 && idx < activeIdx ? 'done' : undefined}
        >
          {item.text}
        </a>
      ))}
    </nav>
  );
}

// Sticky CTA bar — appears after scrolling past 40% of article
function StickyPlayBanner({ label }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
      setVisible(scrolled > 0.25 && scrolled < 0.92);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300"
      style={{ transform: visible ? 'translateY(0)' : 'translateY(100%)' }}
    >
      <div className="max-w-xl mx-auto px-4 pb-4">
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-btn w-full"
          style={{ boxShadow: '0 12px 40px rgba(0,0,0,0.6)' }}
          tabIndex={visible ? undefined : -1}
        >
          <FaGooglePlay aria-hidden="true" /> {label}
        </a>
      </div>
    </div>
  );
}

// Reusable content components — export these so articles can use them
export const Intro = ({ children }) => (
  <p className="ar-intro">{children}</p>
);
export const H2 = ({ children }) => (
  <h2
    className="text-2xl font-bold text-kmf-text-primary mt-12 mb-4"
    style={{
      letterSpacing: '-0.01em',
      paddingBottom: '12px',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
    }}
  >
    {children}
  </h2>
);
export const H3 = ({ children }) => (
  <h3 className="text-lg font-bold text-kmf-text-primary mt-6 mb-3">{children}</h3>
);
export const P = ({ children }) => (
  <p className="text-kmf-text-secondary leading-relaxed mb-4">{children}</p>
);
export const Divider = () => (
  <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '2.5rem 0' }} />
);
export const Ul = ({ items }) => (
  <ul className="space-y-2 mb-6">
    {items.map((item, i) => (
      <li key={i} className="flex gap-3 text-kmf-text-secondary text-sm leading-relaxed">
        <span style={{ color: '#4FC3F7', flexShrink: 0, marginTop: 2 }}>→</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
export const Callout = ({ title, children, color = '#4FC3F7' }) => (
  <div
    className="rounded-xl p-5 my-6 relative overflow-hidden"
    style={{
      background: `${color}0D`,
      border: `1px solid ${color}22`,
      borderLeft: `3px solid ${color}`,
    }}
  >
    {title && <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color }}>{title}</p>}
    <div className="text-sm text-kmf-text-secondary leading-relaxed">{children}</div>
  </div>
);

// Figure — real screenshots / generated diagrams in article body.
// `phone` = portrait app screenshot (constrained width, centered). Otherwise full-width.
// `width`/`height` = intrinsic pixel size of the asset → prevents layout shift (CLS).
// `alt` is REQUIRED (SEO + accessibility); `caption` shows muted below the image.
export const Figure = ({ src, alt, caption, phone = false, width, height }) => (
  <figure className="my-8" style={{ textAlign: 'center' }}>
    <div
      className="inline-block rounded-2xl overflow-hidden align-top"
      style={{
        maxWidth: phone ? 340 : '100%',
        width: '100%',
        border: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(255,255,255,0.02)',
        boxShadow: '0 8px 30px rgba(0,0,0,0.35)',
      }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', width: '100%', height: 'auto' }}
      />
    </div>
    {caption && (
      <figcaption className="text-xs text-kmf-text-secondary mt-3" style={{ opacity: 0.7 }}>
        {caption}
      </figcaption>
    )}
  </figure>
);

function useInView(ref, { once = true, rootMargin = '0px 0px -60px 0px' } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            setInView(true);
            if (once) io.disconnect();
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { rootMargin, threshold: 0.1 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref, once, rootMargin]);
  return inView;
}

export const Takeaways = ({ items, title = 'Key Takeaways' }) => {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div
      ref={ref}
      className="rounded-2xl p-6 mt-10 mb-4"
      style={{ background: 'rgba(79,195,247,0.05)', border: '1px solid rgba(79,195,247,0.18)' }}
    >
      <p className="text-xs font-bold text-kmf-accent uppercase tracking-widest mb-4">{title}</p>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex gap-3 text-sm text-kmf-text-secondary leading-relaxed"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateX(0)' : 'translateX(-10px)',
              transition: `opacity 0.45s ease ${i * 90}ms, transform 0.45s ease ${i * 90}ms`,
            }}
          >
            <span style={{ color: '#4FC3F7', flexShrink: 0, marginTop: 2 }}>
              <FaCheck style={{ fontSize: 12 }} />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Colored cells: accept plain strings, or { value, color: 'green'|'red'|'cyan'|'gold' }
const TD_COLORS = { green: '#00C853', red: '#FF5252', cyan: '#4FC3F7', gold: '#FFB300' };
export const Table = ({ headers, rows }) => (
  <div className="overflow-x-auto rounded-xl my-6" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
    <table className="w-full text-sm">
      <thead>
        <tr style={{ background: 'rgba(79,195,247,0.07)' }}>
          {headers.map(h => (
            <th
              key={h}
              className="px-4 py-3 text-left"
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: '#4FC3F7',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr
            key={i}
            className="transition-colors"
            style={{ borderBottom: i < rows.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(79,195,247,0.03)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            {row.map((cell, j) => {
              const isObj = cell && typeof cell === 'object' && 'value' in cell;
              const val = isObj ? cell.value : cell;
              const col = isObj && cell.color ? TD_COLORS[cell.color] : null;
              return (
                <td
                  key={j}
                  className="px-4 py-3"
                  style={{
                    color: col || '#B8CAD4',
                    fontWeight: col ? 600 : 400,
                  }}
                >
                  {val}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// Animated stats strip — 3+ stat boxes with count-up on viewport enter.
// items: [{ value: number, decimals?: 0, suffix?: '%', prefix?: '$', label: string }]
export const StatsStrip = ({ items }) => {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className="ar-stat" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map((item, i) => (
        <StatBox key={i} item={item} active={inView} delay={i * 120} />
      ))}
    </div>
  );
};

function StatBox({ item, active, delay }) {
  const { value, decimals = 0, suffix = '', prefix = '', label } = item;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const duration = 1200;
    const from = 0;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start - delay) / duration);
      if (t < 0) { raf = requestAnimationFrame(tick); return; }
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(from + (value - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, value, delay]);

  return (
    <div>
      <b>{prefix}{display.toFixed(decimals)}{suffix}</b>
      <span>{label}</span>
    </div>
  );
}
