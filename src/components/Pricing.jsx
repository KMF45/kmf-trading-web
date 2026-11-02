import { FaCheck, FaCrown, FaGooglePlay, FaGift } from 'react-icons/fa';
import { motion } from 'motion/react';

import { useLanguage } from '../i18n/LanguageContext';
import { revealProps } from './common/Reveal';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.kmf.tradingjournal';

const MONTHLY_PRICE = 5.99;
const ANNUAL_PRICE = 49.99;
const LIFETIME_PRICE = 99.99;
const SAVE_PERCENT = Math.round((1 - ANNUAL_PRICE / (MONTHLY_PRICE * 12)) * 100);

const GREEN_PILL = { background: 'rgba(0,200,83,0.15)', color: '#00C853', border: '1px solid rgba(0,200,83,0.30)' };
const CTA_STYLE = { background: 'linear-gradient(135deg, #FFB300, #FF8F00)', boxShadow: '0 4px 16px rgba(255,179,0,0.25)' };

const Badge = ({ icon: Icon, children }) => (
  <div className="absolute top-5 right-5">
    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold" style={GREEN_PILL}>
      <Icon style={{ fontSize: 9 }} aria-hidden="true" />
      {children}
    </span>
  </div>
);

const PlanCard = ({ delay, highlighted, badge, label, price, period, extra, tagline, cta, ariaLabel }) => (
  <motion.div
    {...revealProps(delay)}
    className="rounded-2xl p-7 flex flex-col relative overflow-hidden"
    style={{
      background: 'rgba(14,18,26,0.97)',
      border: `1px solid rgba(79,195,247,${highlighted ? 0.28 : 0.20})`,
      boxShadow: highlighted
        ? '0 0 0 1px rgba(79,195,247,0.08), 0 8px 40px rgba(79,195,247,0.08), 0 2px 20px rgba(0,0,0,0.40)'
        : '0 2px 20px rgba(0,0,0,0.30)',
    }}
  >
    <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: `radial-gradient(circle, rgba(79,195,247,${highlighted ? 0.08 : 0.06}) 0%, transparent 70%)`, pointerEvents: 'none' }} />
    {badge}

    <div className="mb-6 flex-1">
      <p className="text-xs font-bold text-kmf-accent uppercase tracking-widest mb-3">{label}</p>
      <div className="flex items-end gap-1 mb-1">
        <span className="text-4xl font-extrabold text-kmf-text-primary" style={{ letterSpacing: '-0.03em' }}>
          <span className="gradient-text">${price}</span>
        </span>
        <span className="text-kmf-text-tertiary mb-1.5 text-sm">{period}</span>
      </div>
      {extra}
      <p className="text-sm text-kmf-text-tertiary mt-2">{tagline}</p>
    </div>

    <a
      href={PLAY_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${ariaLabel} (opens in new tab)`}
      className="relative z-10 flex items-center justify-center gap-2 w-full py-3 rounded-xl font-semibold text-sm text-white transition-all duration-200 hover:scale-[1.02]"
      style={CTA_STYLE}
    >
      <FaGooglePlay style={{ fontSize: 15 }} aria-hidden="true" />
      {cta}
    </a>
  </motion.div>
);

const Pricing = () => {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden" aria-label="Pricing plans">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-kmf-accent/[0.025] to-transparent" />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <motion.div {...revealProps()} className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-kmf-accent/10 text-kmf-accent rounded-full text-sm font-semibold border border-kmf-accent/25">
              ✦ {t('pricing.badge')}
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
            <span className="gradient-text">{t('pricing.heading1')}</span>
            <br />
            <span className="text-kmf-text-primary">{t('pricing.heading2')}</span>
          </h2>
          <p className="text-lg text-kmf-text-tertiary max-w-xl mx-auto leading-relaxed">
            {t('pricing.subtitle')}
          </p>
        </motion.div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <PlanCard
            delay={0}
            badge={<Badge icon={FaGift}>{t('pricing.monthly.trialBadge')}</Badge>}
            label={t('pricing.monthly.label')}
            price={MONTHLY_PRICE}
            period={t('pricing.monthly.period')}
            tagline={t('pricing.monthly.tagline')}
            cta={t('pricing.monthly.cta')}
            ariaLabel="Start the 7-day free trial on Google Play"
          />

          <PlanCard
            delay={0.08}
            highlighted
            badge={<Badge icon={FaCrown}>{t('pricing.annual.bestValue')}</Badge>}
            label={t('pricing.annual.label')}
            price={ANNUAL_PRICE}
            period={t('pricing.annual.period')}
            extra={
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-kmf-text-tertiary line-through">${(MONTHLY_PRICE * 12).toFixed(2)}/yr</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={GREEN_PILL}>
                  {t('pricing.annual.save')} {SAVE_PERCENT}%
                </span>
              </div>
            }
            tagline={t('pricing.annual.tagline')}
            cta={t('pricing.annual.cta')}
            ariaLabel="Get the annual plan on Google Play"
          />

          <PlanCard
            delay={0.16}
            label={t('pricing.lifetime.label')}
            price={LIFETIME_PRICE}
            period={t('pricing.lifetime.period')}
            tagline={t('pricing.lifetime.tagline')}
            cta={t('pricing.lifetime.cta')}
            ariaLabel="Get lifetime access on Google Play"
          />
        </div>

        {/* Every plan includes — o singură listă, toate planurile au aceleași funcții */}
        <motion.div
          {...revealProps(0.2)}
          className="max-w-5xl mx-auto mt-6 rounded-2xl p-7"
          style={{ background: 'rgba(26,29,36,0.85)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <p className="text-xs font-bold text-kmf-text-tertiary uppercase tracking-widest mb-4">{t('pricing.includesTitle')}</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
            {t('pricing.premiumFeatures').map((f) => (
              <li key={f} className="flex items-center gap-3 py-1.5">
                <FaCheck style={{ fontSize: 11, color: '#00C853', flexShrink: 0 }} aria-hidden="true" />
                <span className="text-sm" style={{ color: '#B8CAD4' }}>{f}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Promo banner — disabled (no active offer). Strings kept in i18n under pricing.promo. */}

        <p className="text-center text-xs mt-6" style={{ color: '#6B7D87' }}>
          {t('pricing.footer')}
        </p>
      </div>
    </section>
  );
};

export default Pricing;
