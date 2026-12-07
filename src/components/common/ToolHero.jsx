import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TOOLS } from '../../data/tools';
import PageHero from './PageHero';
import { useLanguage } from '../../i18n/LanguageContext';

const LABEL = { en: 'All tools', ro: 'Toate instrumentele', de: 'Alle Tools', fr: 'Tous les outils', ru: 'Все инструменты', ja: 'ツール一覧', zh: '全部工具' };

// Tool pages share one opening plus a row to hop between tools.
const ToolHero = ({ title, sub, children }) => {
  const { lang } = useLanguage();
  const { pathname } = useLocation();
  const tool = TOOLS.find((x) => pathname.startsWith(x.to));
  const row = useRef(null);
  // On phones the row scrolls sideways: bring the current tool into view.
  useEffect(() => {
    const el = row.current?.querySelector('[aria-current]');
    if (el) row.current.scrollLeft = el.offsetLeft - row.current.offsetLeft - 20;
  }, [pathname]);
  return (
    <>
      <PageHero className="is-tool" title={title} sub={sub} color={tool?.color} crumbs={[{ to: '/tools', label: LABEL[lang] || LABEL.en }]}>{children}</PageHero>
      <nav className="px-tabs-bar print:hidden" aria-label={LABEL[lang] || LABEL.en}>
        <div ref={row} className="px-wrap px-tabs">
          {TOOLS.map((x) => (
            <Link key={x.id} viewTransition to={x.to} aria-current={x === tool ? 'page' : undefined} style={{ '--c': x.color }}>
              {x.name}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
};

export default ToolHero;
