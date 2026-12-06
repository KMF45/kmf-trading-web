import { useRef } from 'react';
import { FaGooglePlay } from 'react-icons/fa';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useLanguage } from '../../i18n/LanguageContext';
import { REVEAL_EASE } from '../common/Reveal';

export const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.kmf.tradingjournal';

const line = (delay) => ({
  initial: { opacity: 0, y: 34 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: REVEAL_EASE },
});

const ShowcaseHero = () => {
  const { t, lang } = useLanguage();
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  // The dashboard swings from an angled view to face the reader as they scroll.
  const turn = useSpring(useTransform(scrollYProgress, [0, 0.45], [-19, 0]), { stiffness: 90, damping: 22 });
  const lean = useSpring(useTransform(scrollYProgress, [0, 0.45], [7, 0]), { stiffness: 90, damping: 22 });
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -130]);

  const px = useMotionValue(0);
  const tilt = useSpring(px, { stiffness: 60, damping: 18 });
  const rotateY = useTransform([turn, tilt], ([a, b]) => a + b);

  const onMove = (e) => {
    if (reduced || e.pointerType !== 'mouse') return;
    px.set((e.clientX / window.innerWidth - 0.5) * 5);
  };

  return (
    <section id="hero" ref={ref} className="lp-hero" onPointerMove={onMove} aria-label="K.M.F. Trading Journal">
      <div className="lp-wrap lp-hero-grid">
        <div>
          <h1 className="lp-h1">
            <span className="sr-only">K.M.F. Trading Journal: </span>
            <motion.span {...line(0.05)}>{t('lp.hero.line1')}</motion.span>
            <motion.span {...line(0.2)} className="why">{t('lp.hero.line2')}</motion.span>
          </h1>
          <motion.p {...line(0.35)} className="lp-body" style={{ marginTop: 26, maxWidth: '34em' }}>
            {t('lp.hero.sub')}
          </motion.p>
          <motion.div {...line(0.48)} className="flex flex-col sm:flex-row flex-wrap gap-3" style={{ marginTop: 34 }}>
            <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="lp-cta">
              <FaGooglePlay aria-hidden="true" /> {t('lp.hero.cta')}
            </a>
            <a href="#features" className="lp-ghost">{t('lp.hero.tour')}</a>
          </motion.div>
          <motion.p {...line(0.6)} style={{ marginTop: 20, color: '#8fa3ae', fontSize: 15 }}>{t('lp.hero.note')}<br />{t('lp.sample')}</motion.p>
        </div>

        <div className="lp-stage">
          <motion.div
            initial={reduced ? false : { y: 90, scale: 0.92 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 1.3, ease: REVEAL_EASE }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div
              className="lp-screen"
              style={reduced ? undefined : { rotateY, rotateX: lean, transformOrigin: '30% 60%', transformPerspective: 1700 }}
            >
              <img
                src={`/images/app/${lang}/dashboard-1600.webp`}
                srcSet={`/images/app/${lang}/dashboard-800.webp 800w, /images/app/${lang}/dashboard-1600.webp 1600w`}
                sizes="(min-width: 1024px) 58vw, 94vw"
                width="1600" height="1102" fetchPriority="high"
                alt={t('lp.hero.altDesktop')}
              />
            </motion.div>
          </motion.div>
          <motion.div className="lp-hero-phone" style={reduced ? undefined : { y: phoneY }}>
            <motion.div
              className="lp-phone"
              initial={reduced ? false : { opacity: 0, y: 120, rotate: -8 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 70, damping: 15, delay: 0.65 }}
            >
              <img src={`/images/app/${lang}/m-dashboard-560.webp`} width="560" height="1212" alt={t('lp.hero.altPhone')} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseHero;
