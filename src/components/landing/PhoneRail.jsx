import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import Reveal from '../common/Reveal';

const PHONES = ['dashboard', 'statistics', 'history', 'weekly-review', 'diary', 'checklist'];

const NAV = 80;

// The row pins once it is fully visible, slides sideways until the last phone shows, then lets go.
// When every phone already fits on screen it stays still, centered.
const PhoneRail = () => {
  const { t, lang } = useLanguage();
  const reduced = useReducedMotion();
  const track = useRef(null);
  const rail = useRef(null);
  const [pin, setPin] = useState({ travel: 0, top: NAV, height: 0 });
  const { scrollY } = useScroll();

  useEffect(() => {
    if (reduced) return undefined;
    const measure = () => {
      const { offsetWidth: w, offsetHeight: height } = rail.current;
      const top = Math.max(NAV, Math.round((window.innerHeight + NAV - height) / 2));
      setPin({ travel: Math.max(0, w - document.documentElement.clientWidth), top, height });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(rail.current);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [reduced]);

  const x = useTransform(() => {
    scrollY.get(); // re-run on scroll
    if (!pin.travel || !track.current) return 0;
    const past = pin.top - track.current.getBoundingClientRect().top;
    return -Math.min(pin.travel, Math.max(0, past));
  });

  return (
    <section style={{ background: '#0b0d11', padding: 'clamp(72px, 7vw, 104px) 0' }}>
      <div className="lp-wrap">
        <Reveal>
          <h2 className="lp-h2" style={{ maxWidth: '14em' }}>{t('lp.rail.title')}</h2>
          <p className="lp-body" style={{ marginTop: 22, maxWidth: '40em' }}>{t('lp.rail.text')}</p>
        </Reveal>
      </div>
      <div ref={track} className="lp-railbox" style={{ marginTop: 56, height: pin.travel ? pin.height + pin.travel : undefined }}>
        <motion.div ref={rail} className="lp-rail" style={reduced ? undefined : { x, position: pin.travel ? 'sticky' : 'static', top: pin.top, marginInline: pin.travel ? 0 : 'auto' }}>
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
