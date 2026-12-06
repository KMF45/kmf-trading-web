import { useLanguage } from '../../i18n/LanguageContext';
import Reveal from '../common/Reveal';

// Full feature list, reusing the copy already translated into all 7 languages.
const Included = () => {
  const { t } = useLanguage();
  const list = [...t('features.primary'), ...t('features.secondary')];

  return (
    <section style={{ padding: 'clamp(72px, 8vw, 112px) 0' }}>
      <div className="lp-wrap grid gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
        <Reveal>
          <h2 className="lp-h2 lg:sticky lg:top-28" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.9rem)' }}>{t('lp.included')}</h2>
        </Reveal>
        <dl className="grid sm:grid-cols-2 gap-x-12">
          {list.map((f, i) => (
            <Reveal key={f.title} delay={(i % 2) * 0.06} y={16} style={{ borderTop: '1px solid var(--line)', padding: '20px 0 26px' }}>
              <dt style={{ color: '#fff', fontWeight: 600, fontSize: 17 }}>{f.title}</dt>
              <dd style={{ color: 'var(--soft)', fontSize: 15, lineHeight: 1.55, marginTop: 6 }}>{f.description}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Included;
