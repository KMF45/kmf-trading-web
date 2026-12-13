import { useEffect, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { useLanguage } from '../../i18n/LanguageContext';
import { trackEvent } from '../../utils/consent';
import { getSessions, isMarketOpen } from '../../utils/forexSessions';
import Reveal from '../common/Reveal';

const MINUTE = 60e3;
const DAY_MINUTES = 1440;
// 12 or 24-hour clock, as set on the visitor's device
const { hourCycle } = new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions();

const dayPercent = (time) => {
  const d = new Date(time);
  return ((d.getHours() * 60 + d.getMinutes()) / DAY_MINUTES) * 100;
};

// A session that crosses midnight is drawn as two pieces.
const segments = ({ start, end }) => {
  const from = dayPercent(start);
  const to = from + ((end - start) / MINUTE / DAY_MINUTES) * 100;
  return to > 100 ? [[from, 100], [0, to - 100]] : [[from, to]];
};

// Open the LiquidHours page in the language used here, unless one was already chosen there.
const openLiquidHours = (lang) => {
  trackEvent('liquidhours_click', { link_section: 'session_clock' });
  try {
    if ((lang === 'ro' || lang === 'en') && !localStorage.getItem('lh-lang')) localStorage.setItem('lh-lang', lang);
  } catch { /* storage blocked: the page falls back to the browser language */ }
};

const SessionClock = () => {
  const { t, lang } = useLanguage();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let timer;
    const tick = () => {
      setNow(Date.now());
      clearTimeout(timer);
      timer = setTimeout(tick, MINUTE - (Date.now() % MINUTE));
    };
    const onVisible = () => { if (!document.hidden) tick(); };
    timer = setTimeout(tick, MINUTE - (Date.now() % MINUTE));
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  const sessions = getSessions(now);
  const names = t('lp.clock.cities');
  const openNames = sessions.filter((s) => s.open).map((s) => names[s.id]);
  const clock = new Intl.DateTimeFormat(lang, { hour: hourCycle === 'h12' ? 'numeric' : '2-digit', minute: '2-digit', hourCycle });
  const gap = lang === 'ja' || lang === 'zh' ? '' : ' ';
  const left = (time) => {
    const minutes = Math.max(1, Math.ceil((time - now) / MINUTE));
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return [h && `${h}${gap}${t('lp.clock.h')}`, m && `${m}${gap}${t('lp.clock.min')}`].filter(Boolean).join(gap);
  };

  let status = t('lp.clock.between');
  if (openNames.length) status = `${t('lp.clock.openNow')} ${new Intl.ListFormat(lang).format(openNames)}`;
  else if (!isMarketOpen(now)) status = t('lp.clock.closed');

  return (
    <section id="sessions" aria-labelledby="sessions-title" style={{ padding: 'clamp(72px, 8vw, 112px) 0' }}>
      <div className="lp-wrap grid items-center gap-12 lg:grid-cols-[0.72fr_1fr] lg:gap-20">
        <Reveal>
          <h2 id="sessions-title" className="lp-h2" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.9rem)' }}>{t('lp.clock.title')}</h2>
          <p style={{ color: '#fff', fontWeight: 600, fontSize: 18, marginTop: 22 }}>{status}</p>
          <p className="lp-body" style={{ marginTop: 12 }}>{t('lp.clock.text')}</p>
          <a href="/liquidhours" className="lp-ghost" style={{ marginTop: 28 }} onClick={() => openLiquidHours(lang)}>
            {t('lp.clock.cta')}
            <FaArrowRight aria-hidden="true" size={14} />
          </a>
          <p style={{ color: 'var(--soft)', fontSize: 14, marginTop: 14 }}>{t('lp.clock.note')}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <ul className="lp-sessions">
            {sessions.map((s) => (
              <li key={s.id} data-open={s.open} style={{ '--c': s.color }}>
                <div className="head">
                  <b>{names[s.id]}</b>
                  <span>{t(s.open ? 'lp.clock.closesIn' : 'lp.clock.opensIn').replace('{t}', left(s.changesAt))}</span>
                </div>
                <div className="lane" aria-hidden="true">
                  {segments(s).map(([from, to]) => <i key={from} style={{ left: `${from}%`, width: `${to - from}%` }} />)}
                  <em style={{ left: `${dayPercent(now)}%` }} />
                </div>
                <small>{clock.format(s.start)} – {clock.format(s.end)}</small>
              </li>
            ))}
          </ul>
          <p style={{ color: 'var(--soft)', fontSize: 14, marginTop: 18 }}>{t('lp.clock.yourTime').replace('{t}', clock.format(now))}</p>
        </Reveal>
      </div>
    </section>
  );
};

export default SessionClock;
