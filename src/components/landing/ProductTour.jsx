import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import Reveal from '../common/Reveal';

const SHOTS = ['add', 'statistics', 'checklist', 'weekly-review'];
const srcSet = (lang, n) => `/images/app/${lang}/${n}-800.webp 800w, /images/app/${lang}/${n}-1600.webp 1600w`;

const Step = ({ step, index, active, lang, onActive }) => {
  const ref = useRef(null);
  const here = useInView(ref, { margin: '-48% 0px -48% 0px' });
  useEffect(() => { if (here) onActive(index); }, [here, index, onActive]);

  return (
    <div ref={ref} className="lp-step" data-on={active}>
      <h3 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.5rem)', lineHeight: 1.08, fontWeight: 680, letterSpacing: '-0.028em', color: '#fff' }}>
        {step.title}
      </h3>
      <p className="lp-body" style={{ marginTop: 18 }}>{step.text}</p>
      <Reveal className="inline-shot" style={{ marginTop: 28 }}>
        <div className="lp-screen">
          <img src={`/images/app/${lang}/${SHOTS[index]}-800.webp`} srcSet={srcSet(lang, SHOTS[index])} sizes="94vw" width="1600" height="1102" loading="lazy" alt={step.alt} />
        </div>
      </Reveal>
    </div>
  );
};

// Text scrolls on the left; the pinned screen wipes to the matching view.
const ProductTour = () => {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState(0);
  const steps = t('lp.tour.steps');

  return (
    <section id="features" style={{ background: '#0b0d11', padding: 'clamp(72px, 7vw, 104px) 0 24px' }}>
      <div className="lp-wrap">
        <Reveal>
          <h2 className="lp-h2" style={{ maxWidth: '15em' }}>{t('lp.tour.title')}</h2>
        </Reveal>
        <div className="lp-tour" style={{ marginTop: 'clamp(8px, calc(60px - 4vw), 48px)' }}>
          <div className="grid gap-20 lg:gap-0">
            {steps.map((s, i) => (
              <Step key={i} step={s} index={i} active={active === i} lang={lang} onActive={setActive} />
            ))}
          </div>
          <div aria-hidden="true">
            <div className="lp-pin">
              <div className="lp-pin-inner">
                <div className="lp-screen">
                  {SHOTS.map((n, i) => (
                    <img
                      key={n} src={`/images/app/${lang}/${n}-1600.webp`} alt="" width="1600" height="1102" loading="lazy"
                      style={{
                        clipPath: i <= active ? 'inset(0 0 0 0)' : 'inset(100% 0 0 0)',
                        transform: i <= active ? 'scale(1)' : 'scale(1.06)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductTour;
