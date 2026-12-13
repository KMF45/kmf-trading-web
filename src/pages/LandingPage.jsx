import { useEffect } from 'react';
import Navbar from '../components/landing/Navbar';
import ShowcaseHero from '../components/landing/ShowcaseHero';
import TwoSides from '../components/landing/TwoSides';
import ProductTour from '../components/landing/ProductTour';
import WhereAreYou from '../components/landing/WhereAreYou';
import PhoneRail from '../components/landing/PhoneRail';
import Included from '../components/landing/Included';
import SessionClock from '../components/landing/SessionClock';
import HowItWorks from '../components/HowItWorks';
import Pricing from '../components/Pricing';
import Download from '../components/Download';
import BlogHighlights from '../components/BlogHighlights';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import '../styles/landing.css';

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is K.M.F. Trading Journal?', acceptedAnswer: { '@type': 'Answer', text: 'K.M.F. Trading Journal is a professional trading journal application for forex, stocks, and crypto traders. It helps you track trades, analyze performance with advanced statistics, manage risk with a lot size calculator, track emotions and trading psychology, earn achievements, and improve discipline with weekly reviews and pre-trade checklists.' } },
    { '@type': 'Question', name: 'Is K.M.F. Trading Journal free?', acceptedAnswer: { '@type': 'Answer', text: 'The download is free and every new user gets a 7-day free trial with full access. After that, adding new trades needs a plan: $5.99/month, $49.99/year, or a one-time $99.99 for lifetime access (the exact price in your currency is shown in the app). Your existing trades always stay yours — you can view and export them anytime, even without a plan.' } },
    { '@type': 'Question', name: 'What is the 7-day free trial?', acceptedAnswer: { '@type': 'Answer', text: 'The trial gives you 7 days of full access on the monthly plan. Cancel in Google Play before it ends and you won\'t be charged; your journal stays viewable and exportable. If you don\'t cancel, it continues as a monthly subscription.' } },
    { '@type': 'Question', name: 'What platforms does K.M.F. Trading Journal support?', acceptedAnswer: { '@type': 'Answer', text: 'K.M.F. Trading Journal is available on Android devices (Android 7.0+). Download it from Google Play.' } },
    { '@type': 'Question', name: 'How does emotion tracking and tilt detection work?', acceptedAnswer: { '@type': 'Answer', text: 'Before and after each trade, you log your emotional state (Calm, Confident, Anxious, Frustrated, Fearful, or Excited). The app builds an emotion heatmap calendar, detects tilt patterns with a 4-level warning system, and uses the Honesty Mirror to correlate your self-ratings with actual P/L — helping you identify psychological blind spots.' } },
    { '@type': 'Question', name: 'What is the trader personality profile?', acceptedAnswer: { '@type': 'Answer', text: 'Based on your trading behavior, the app identifies your trader archetype: Sniper (disciplined, low frequency), Stoic (calm, rule-based), Momentum Rider (trend-follower), Gambler (risky entries), or Revenge Trader (emotional overtrading). This helps you understand your patterns and improve. You can also take the free Trader Personality Test on the web — 16 questions, nine archetypes — at kmfjournal.com/tools/trader-personality-test.' } },
    { '@type': 'Question', name: 'How does the achievement and gamification system work?', acceptedAnswer: { '@type': 'Answer', text: 'You earn XP for logging trades, completing checklists, doing weekly reviews, and maintaining discipline. Unlock bronze, silver, and gold badges, build streaks, and climb four trader tiers: Novice, Disciplined Trader, Risk Manager, and Master Strategist. It keeps you motivated and consistent.' } },
    { '@type': 'Question', name: 'What statistics does K.M.F. Trading Journal track?', acceptedAnswer: { '@type': 'Answer', text: 'The app tracks win rate, profit factor, expectancy, average R-multiple, max drawdown, monthly P/L, discipline scores, best and worst trades, top-performing instruments, balance evolution, and session performance (Asian/London/NY).' } },
    { '@type': 'Question', name: 'Can I export my trading data?', acceptedAnswer: { '@type': 'Answer', text: 'Yes, anytime and for free: CSV and a full backup (JSON) of all your data. PDF reports are included in every plan. Your journal is also backed up to the cloud automatically.' } },
    { '@type': 'Question', name: 'Does K.M.F. Trading Journal have a lot size calculator?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. The built-in lot size calculator lets you input your account balance, risk percentage, entry price, stop loss, leverage, and instrument to calculate the optimal position size for any trade.' } },
    { '@type': 'Question', name: 'What languages are supported?', acceptedAnswer: { '@type': 'Answer', text: 'The app supports 7 languages: English, Romanian, Russian, Japanese, French, German, and Chinese.' } },
  ],
};

const LandingPage = () => {
  useEffect(() => {
    if (!document.getElementById('ld-faq-landing')) {
      const faqLd = document.createElement('script');
      faqLd.type = 'application/ld+json';
      faqLd.id = 'ld-faq-landing';
      faqLd.textContent = JSON.stringify(FAQ_SCHEMA);
      document.head.appendChild(faqLd);
    }
    return () => { document.getElementById('ld-faq-landing')?.remove(); };
  }, []);

  return (
    <>
      <Navbar />
      <main id="main-content" className="lp">
        <ShowcaseHero />
        <TwoSides />
        <ProductTour />
        <HowItWorks />
        <PhoneRail />
        <WhereAreYou />
        <Included />
        <Pricing />
        <Download />
        <SessionClock />
        <BlogHighlights />
        <FAQ />
      </main>
      <Footer />
    </>
  );
};

export default LandingPage;
