import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Cover from './Cover';
import { revealProps } from '../common/Reveal';
import { motion } from 'motion/react';
import { categoryName, categorySlug, postDate, postTime } from '../../i18n/blogMeta';

const CATEGORIES = [
  ['Psychology', '#CE93D8'], ['Risk Management', '#00C853'], ['Statistics', '#4FC3F7'],
  ['Improvement', '#FFB300'], ['Discipline', '#FFB300'], ['App Reviews', '#4FC3F7'],
];
const ALL = { en: 'All articles', ro: 'Toate articolele', de: 'Alle Artikel', fr: 'Tous les articles', ru: 'Все статьи', ja: 'すべての記事', zh: '全部文章' };

// Real links, so every category stays a page of its own; the underline glides between them.
export const CategoryTabs = ({ posts, lang, current }) => {
  const row = useRef(null);
  useEffect(() => {
    const el = row.current?.querySelector('[aria-current]');
    if (el) row.current.scrollLeft = el.offsetLeft - row.current.offsetLeft - 20;
  }, [current]);
  return (
  <nav className="px-tabs-bar" aria-label="Blog">
    <div ref={row} className="px-wrap px-tabs">
      <Link viewTransition to="/blog" aria-current={current ? undefined : 'page'} style={{ '--c': '#4FC3F7' }}>{ALL[lang] || ALL.en} <small>{posts.length}</small></Link>
      {CATEGORIES.map(([name, color]) => (
        <Link key={name} viewTransition to={`/blog/category/${categorySlug(name)}`} aria-current={current === categorySlug(name) ? 'page' : undefined} style={{ '--c': color }}>
          {categoryName(name, lang)} <small>{posts.filter((p) => p.category === name).length}</small>
        </Link>
      ))}
    </div>
  </nav>
  );
};

const Meta = ({ p, lang }) => (
  <div className="bl-meta">
    <b>{categoryName(p.category, lang)}</b>
    <span>{postDate(p.date, lang)}</span>
    <span>{postTime(p.readTime)}</span>
  </div>
);

// The newest posts get covers; the archive is a scannable list whose covers slide in on hover.
export const PostList = ({ posts, lang, href, cards = 6, mark = (x) => x }) => (
  <>
    {cards > 0 && (
      <div className="bl-grid" style={{ marginBottom: 72 }}>
        {posts.slice(0, cards).map((p, i) => (
          <motion.div key={p.slug} {...revealProps((i % 3) * 0.08, 40)}>
            <Link to={href(p.slug)} className="bl-card" style={{ '--c': p.categoryColor }}>
              <Cover slug={p.slug} />
              <div style={{ marginTop: 18 }}><Meta p={p} lang={lang} /></div>
              <h2>{p.title}</h2>
              <p>{p.excerpt}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    )}
    {posts.slice(cards).map((p) => (
      <Link key={p.slug} to={href(p.slug)} className="bl-row" style={{ '--c': p.categoryColor }}>
        <Meta p={p} lang={lang} />
        <div>
          <h2>{mark(p.title)}</h2>
          <p style={{ marginTop: 6 }}>{mark(p.excerpt)}</p>
        </div>
        <Cover slug={p.slug} />
      </Link>
    ))}
  </>
);
