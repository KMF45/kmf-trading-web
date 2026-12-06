import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { FaArrowRight } from 'react-icons/fa';
import { useLanguage } from '../../i18n/LanguageContext';
import blogTranslations from '../../i18n/blogTranslations';
import Reveal, { REVEAL_EASE } from '../common/Reveal';

const LINKS = [
  ['revenge-trading', 'why-traders-break-their-rules'],
  ['profit-factor-vs-win-rate', 'trading-expectancy-explained'],
  ['position-size-psychological-ceiling', 'when-to-withdraw-trading-profits'],
];

const WhereAreYou = () => {
  const { t, lang } = useLanguage();
  const [open, setOpen] = useState(0);
  const items = t('lp.who.items');
  const item = items[open];

  return (
    <section style={{ padding: 'clamp(72px, 8vw, 112px) 0' }}>
      <div className="lp-wrap">
        <Reveal><h2 className="lp-h2">{t('lp.who.title')}</h2></Reveal>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-24" style={{ marginTop: 52 }}>
          <div role="tablist" aria-label={t('lp.who.title')} aria-orientation="vertical">
            {items.map((x, i) => (
              <button key={i} type="button" role="tab" id={`who-tab-${i}`} aria-selected={open === i} aria-controls="who-panel" className="lp-who" onClick={() => setOpen(i)}>
                {x.say}
              </button>
            ))}
          </div>
          <div id="who-panel" role="tabpanel" aria-labelledby={`who-tab-${open}`} className="lg:min-h-[330px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={open}
                initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: REVEAL_EASE }}
              >
                <p style={{ color: '#e6eef2', fontSize: 'clamp(1.1rem, 1.5vw, 1.35rem)', lineHeight: 1.55 }}>{item.text}</p>
                <ul style={{ marginTop: 28 }}>
                  {LINKS[open].map((slug, i) => (
                    <li key={slug} style={{ borderTop: '1px solid var(--line)' }}>
                      <Link viewTransition to={blogTranslations[slug]?.[lang] || `/blog/${slug}`} className="group flex items-center justify-between gap-6 hover:text-white transition-colors" style={{ padding: '18px 0', color: '#4fc3f7', fontWeight: 550 }}>
                        {item.reads[i]}
                        <FaArrowRight aria-hidden="true" className="flex-none transition-transform group-hover:translate-x-1" size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhereAreYou;
