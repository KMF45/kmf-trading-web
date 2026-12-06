import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import Reveal from '../common/Reveal';

const PHONES = ['dashboard', 'statistics', 'history', 'weekly-review', 'diary', 'checklist'];

// Screens slide sideways as the page scrolls.
const PhoneRail = () => {
  const { t, lang } = useLanguage();
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['6%', '-46%']);

  return (
    <section ref={ref} style={{ background: '#0b0d11', padding: 'clamp(72px, 7vw, 104px) 0' }}>
      <div className="lp-wrap">
        <Reveal>
          <h2 className="lp-h2" style={{ maxWidth: '14em' }}>{t('lp.rail.title')}</h2>
          <p className="lp-body" style={{ marginTop: 22, maxWidth: '40em' }}>{t('lp.rail.text')}</p>
        </Reveal>
      </div>
      <div className="lp-railbox" style={{ marginTop: 56 }}>
        <motion.div className="lp-rail" style={reduced ? undefined : { x }}>
          {PHONES.map((n) => (
            <div key={n} className="lp-phone">
              <img src={`/images/app/${lang}/m-${n}-560.webp`} width="560" height="1212" loading="lazy" alt={`K.M.F. Trading Journal: ${n.replace('-', ' ')}`} />
            </div>
          ))}
        </motion.div>
      </div>
      <p className="lp-wrap" style={{ color: '#8fa3ae', fontSize: 14, marginTop: 20 }}>{t('lp.sample')}</p>
    </section>
  );
};

export default PhoneRail;
