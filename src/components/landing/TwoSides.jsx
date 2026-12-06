import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import { revealProps } from '../common/Reveal';

// Same month, seen as money and as emotions. Flips once by itself, then the reader drives.
const TwoSides = () => {
  const { t, lang } = useLanguage();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.55 });
  const [emo, setEmo] = useState(false);
  const [moved, setMoved] = useState(0);
  const touched = useRef(false);

  const show = (next) => {
    if (next === emo) return;
    setEmo(next);
    setMoved((n) => n + 1);
  };
  const pick = (next) => { touched.current = true; show(next); };

  useEffect(() => {
    if (!inView) return undefined;
    const id = setTimeout(() => {
      if (touched.current) return;
      setEmo(true);
      setMoved((n) => n + 1);
    }, 1500);
    return () => clearTimeout(id);
  }, [inView]);

  const modes = [
    { on: !emo, label: t('lp.sides.money'), next: false },
    { on: emo, label: t('lp.sides.mind'), next: true },
  ];

  return (
    <section style={{ padding: 'clamp(72px, 8vw, 120px) 0' }}>
      <div className="lp-wrap grid gap-14 lg:grid-cols-[1fr_430px] lg:gap-24 items-center">
        <motion.div {...revealProps(0, 36)}>
          <h2 className="lp-h2">{t('lp.sides.title')}</h2>
          <div className="lp-switch" style={{ marginTop: 34 }} role="group" aria-label={t('lp.sides.title')}>
            {modes.map((m) => (
              <button key={m.label} type="button" aria-pressed={m.on} onClick={() => pick(m.next)}>
                {m.on && <motion.span layoutId="lp-switch-pill" className="pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <b>{m.label}</b>
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', marginTop: 26, maxWidth: '36em' }} aria-live="polite">
            {[t('lp.sides.moneyText'), t('lp.sides.mindText')].map((text, i) => {
              const on = (i === 1) === emo;
              return (
                <motion.p
                  key={i} className="lp-body" aria-hidden={!on} style={{ gridArea: '1 / 1' }}
                  initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 14 }} transition={{ duration: 0.45 }}
                >
                  {text}
                </motion.p>
              );
            })}
          </div>
        </motion.div>

        <motion.div ref={ref} {...revealProps(0.1, 60)} className="justify-self-center w-full max-w-[430px]">
          <button type="button" className={`lp-cal ${moved ? 'moved' : ''}`} onClick={() => pick(!emo)} aria-label={t('lp.sides.flip')}>
            <img src={`/images/app/${lang}/cal-pnl-714.webp`} alt={t('lp.sides.altMoney')} width="714" height="1004" loading="lazy" />
            <img
              className="emo" src={`/images/app/${lang}/cal-emo-714.webp`} alt={t('lp.sides.altMind')} width="714" height="1004" loading="lazy"
              style={{ clipPath: emo ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)' }}
            />
            <span key={moved} className="edge" style={{ left: emo ? '100%' : '0%' }} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default TwoSides;
