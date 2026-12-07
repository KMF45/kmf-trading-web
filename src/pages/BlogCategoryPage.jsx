import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/Footer';
import PageHero from '../components/common/PageHero';
import { CategoryTabs, PostList } from '../components/blog/PostList';
import { useBlogTitles, categoryName } from '../i18n/blogMeta';
import blogTranslations from '../i18n/blogTranslations';
import { posts } from './BlogPage';
import { useLanguage } from '../i18n/LanguageContext';

// Romanian page copy; the English text in CATEGORIES stays the SEO description.
const RO_DESC = {
  'psychology': 'Partea grea a tradingului se petrece în capul tău: tilt, revenge trading, încredere, disciplină.',
  'risk-management': 'Întâi îți protejezi capitalul, apoi îl crești. Mărimea poziției, stop loss și regulile care te țin în joc.',
  'statistics': 'Profit factor, expectancy, R-multiple, win rate: cifrele care îți arată dacă strategia chiar funcționează.',
  'improvement': 'Obiceiuri și metode de jurnal care te fac mai bun de la o săptămână la alta.',
  'discipline': 'Checklist-uri și reguli care te ajută să te ții de plan.',
  'app-reviews': 'Comparații oneste între aplicațiile de jurnal de trading.',
};

const CATEGORIES = {
  'psychology': { label: 'Psychology', color: '#CE93D8', desc: 'Master the mental game of trading. Articles on tilt, revenge trading, confidence, discipline, and the psychological patterns that separate winners from blowups.' },
  'risk-management': { label: 'Risk Management', color: '#00C853', desc: 'Protect your capital first, grow it second. Position sizing, stop loss placement, drawdown rules, and the math that keeps professional traders alive.' },
  'statistics': { label: 'Statistics', color: '#4FC3F7', desc: 'Measure what matters. Profit factor, expectancy, R-multiple, win rate — the metrics that reveal whether your strategy actually works.' },
  'improvement': { label: 'Improvement', color: '#FFB300', desc: 'Get better every week. Trade reviews, journaling workflows, AI-assisted analysis, and the habits that compound into consistent profitability.' },
  'discipline': { label: 'Discipline', color: '#FFB300', desc: 'Build the systems that keep you on track. Pre-trade checklists, overtrading prevention, and rule-following frameworks for serious traders.' },
  'app-reviews': { label: 'App Reviews', color: '#4FC3F7', desc: 'Honest comparisons and in-depth reviews of trading journal apps. Features, pricing, and which tools actually help traders improve.' },
};

function slugifyCategory(cat) {
  return cat.toLowerCase().replace(/\s+/g, '-');
}

export default function BlogCategoryPage() {
  const { category } = useParams();
  const { lang } = useLanguage();
  const titles = useBlogTitles(lang);
  const cat = CATEGORIES[category];

  if (!cat) return <Navigate to="/blog" replace />;

  const filtered = posts.filter(p => slugifyCategory(p.category) === category).map((p) => {
    const x = titles[p.slug];
    return x ? { ...p, title: x.t, excerpt: x.d || p.excerpt } : p;
  });
  const href = (slug) => blogTranslations[slug]?.[lang] || `/blog/${slug}`;

  useEffect(() => {
    const pageTitle = `${cat.label} Articles | K.M.F. Trading Journal Blog`;
    const pageUrl = `https://kmfjournal.com/blog/category/${category}`;
    document.title = pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', cat.desc);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', pageUrl);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', pageUrl);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);

    return () => {
      document.title = 'K.M.F. Trading Journal – Track Trades, Analyze Performance & Improve Your Strategy';
      if (canonical) canonical.setAttribute('href', 'https://kmfjournal.com/');
      if (ogUrl) ogUrl.setAttribute('content', 'https://kmfjournal.com/');
    };
  }, [category, cat]);

  return (
    <>
      <Navbar />
      <main id="main-content" className="px">
        <PageHero title={categoryName(cat.label, lang)} sub={(lang === 'ro' && RO_DESC[category]) || cat.desc} color={cat.color} crumbs={[{ to: '/blog', label: 'Blog' }]} />
        <CategoryTabs posts={posts} lang={lang} current={category} />
        <div className="px-wrap" style={{ padding: '56px 0 96px' }}>
          <PostList key={category} posts={filtered} lang={lang} href={href} cards={3} />
        </div>
      </main>
      <Footer />
    </>
  );
}
