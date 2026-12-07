import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';

const COPY = {
  en: { risk: 'risk', lots: 'lots', lotNote: 'EUR/USD, $10,000 account, 20-pip stop', slider: 'Risk per trade', perTrade: 'per trade', wr: 'win rate', month: 'Month', cmpNote: 'Example: $10,000 growing 2% a month. Not a promise.', checks: ['The trend is clear', 'I risk 1% at most', 'My stop loss is set', "I'm not trying to win it back"] },
  ro: { risk: 'risc', lots: 'loturi', lotNote: 'EUR/USD, cont de 10.000 $, stop de 20 de pips', slider: 'Risc pe trade', perTrade: 'pe trade', wr: 'win rate', month: 'Luna', cmpNote: 'Exemplu: 10.000 $ cu 2% pe lună. Nu e o promisiune.', checks: ['Trendul e clar', 'Risc cel mult 1%', 'Am pus stop loss', 'Nu încerc să recuperez o pierdere'] },
  de: { risk: 'Risiko', lots: 'Lots', lotNote: 'EUR/USD, Konto mit 10.000 $, Stop bei 20 Pips', slider: 'Risiko pro Trade', perTrade: 'pro Trade', wr: 'Win Rate', month: 'Monat', cmpNote: 'Beispiel: 10.000 $ mit 2 % im Monat. Kein Versprechen.', checks: ['Der Trend ist klar', 'Ich riskiere höchstens 1 %', 'Mein Stop-Loss ist gesetzt', 'Ich will keinen Verlust zurückholen'] },
  fr: { risk: 'de risque', lots: 'lots', lotNote: 'EUR/USD, compte de 10 000 $, stop à 20 pips', slider: 'Risque par trade', perTrade: 'par trade', wr: 'de win rate', month: 'Mois', cmpNote: 'Exemple : 10 000 $ à 2 % par mois. Pas une promesse.', checks: ['La tendance est claire', 'Je risque 1 % au maximum', 'Mon stop loss est placé', 'Je ne cherche pas à me refaire'] },
  ru: { risk: 'риска', lots: 'лота', lotNote: 'EUR/USD, счёт $10 000, стоп 20 пипсов', slider: 'Риск на сделку', perTrade: 'на сделку', wr: 'win rate', month: 'Месяц', cmpNote: 'Пример: $10 000 под 2% в месяц. Это не обещание.', checks: ['Тренд понятен', 'Рискую не больше 1%', 'Стоп-лосс выставлен', 'Не пытаюсь отыграться'] },
  ja: { risk: 'リスク', lots: 'ロット', lotNote: 'EUR/USD、口座残高1万ドル、損切り20pips', slider: '1トレードのリスク', perTrade: '1トレードあたり', wr: '勝率', month: '経過月数：', cmpNote: '例：1万ドルを月2%で運用した場合。利益を保証するものではありません。', checks: ['トレンドがはっきりしている', 'リスクは1%以内', '損切りを設定した', '損を取り返そうとしていない'] },
  zh: { risk: '风险', lots: '手', lotNote: 'EUR/USD，账户 1 万美元，止损 20 点', slider: '单笔风险', perTrade: '每笔交易', wr: '胜率', month: '月数：', cmpNote: '示例：1 万美元，每月 2%。不代表收益承诺。', checks: ['趋势清晰', '风险不超过 1%', '已设好止损', '不是为了翻本'] },
};

// Plays a 0 -> 1 progress value once, when the element first comes into view.
const useProgress = (ref, duration) => {
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!seen) return undefined;
    if (reduced) { setP(1); return undefined; }
    const c = animate(0, 1, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: setP });
    return () => c.stop();
  }, [seen, reduced, duration]);
  return p;
};

const Lot = ({ c }) => {
  const [risk, setRisk] = useState(1);
  const money = 10000 * (risk / 100);
  return (
    <div className="tl-live">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <p className="tl-num" style={{ color: '#fff' }}>{(money / 200).toFixed(2)} <span style={{ fontSize: '0.42em', letterSpacing: '-0.01em', color: '#a9bac4' }}>{c.lots}</span></p>
        <p style={{ fontSize: 20, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{risk.toFixed(2)}% {c.risk} = ${money.toFixed(0)}</p>
      </div>
      <input className="tl-range" style={{ marginTop: 14 }} type="range" min="0.25" max="5" step="0.25" value={risk} onChange={(e) => setRisk(Number(e.target.value))} aria-label={c.slider} />
      <p className="tl-cap">{c.lotNote}</p>
    </div>
  );
};

const PATHS = (() => {
  let s = 11;
  const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  return Array.from({ length: 16 }, () => {
    let y = 92;
    let d = 'M0 92';
    let dead = false;
    for (let i = 1; i <= 44 && !dead; i += 1) {
      y = Math.max(6, y - (rnd() + rnd() + rnd() - 1.44) * 15);
      if (y >= 150) { y = 150; dead = true; }
      d += `L${i * 10} ${y.toFixed(1)}`;
    }
    return { d, dead };
  });
})();

const Ruin = () => {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  return (
    <svg ref={ref} viewBox="0 0 440 170" style={{ width: '100%' }} aria-hidden="true">
      <line x1="0" x2="440" y1="150" y2="150" stroke="#FF5252" strokeWidth="1.5" strokeDasharray="6 7" />
      {PATHS.map((p, i) => (
        <motion.path
          key={i} d={p.d} fill="none" stroke={p.dead ? '#FF5252' : '#b8cad4'} strokeOpacity={p.dead ? 0.95 : 0.38} strokeWidth={p.dead ? 2.2 : 1.4} strokeLinejoin="round"
          initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : undefined} transition={{ duration: 1.8, delay: i * 0.05, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  );
};

const WR = [20, 28, 36, 44, 50, 56, 62, 68, 74, 80];
const RR = [3, 2, 1.5, 1, 0.5];
const edge = (w, r) => (w / 100) * r - (1 - w / 100);

const Matrix = ({ c }) => {
  const [at, setAt] = useState([4, 1]);
  const ev = edge(WR[at[0]], RR[at[1]]);
  const pick = (e) => { const k = e.target.dataset?.k; if (k) setAt(k.split('-').map(Number)); };
  return (
    <div className="tl-live" onPointerMove={pick} onPointerDown={pick}>
      <div className="flex items-end justify-between gap-4" style={{ marginBottom: 18 }}>
        <p className="tl-num" style={{ color: ev > 0 ? '#00E676' : '#FF5252', fontSize: 'clamp(2.2rem, 3.6vw, 3.2rem)' }}>{ev > 0 ? '+' : '−'}{Math.abs(ev).toFixed(2)}R</p>
        <p className="tl-cap" style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{c.perTrade}<br />{WR[at[0]]}% {c.wr}, 1:{RR[at[1]]}</p>
      </div>
      <div className="tl-heat" aria-hidden="true">
        {RR.map((r, y) => WR.map((w, x) => {
          const v = edge(w, r);
          const a = 0.18 + Math.min(0.75, Math.abs(v) * 0.55);
          return <i key={`${x}-${y}`} data-k={`${x}-${y}`} data-on={at[0] === x && at[1] === y ? '' : undefined} style={{ background: v > 0 ? `rgba(0,200,83,${a})` : `rgba(255,82,82,${a})` }} />;
        }))}
      </div>
    </div>
  );
};

const MONTHS = 36;
const grow = (m) => 10000 * 1.02 ** m;
const cx = (m) => (m / MONTHS) * 600;
const cy = (m) => 176 - ((grow(m) - 10000) / (grow(MONTHS) - 10000)) * 150;
const CURVE = Array.from({ length: MONTHS + 1 }, (_, m) => `${m ? 'L' : 'M'}${cx(m).toFixed(1)} ${cy(m).toFixed(1)}`).join('');

const Compound = ({ c, lang }) => {
  const ref = useRef(null);
  const p = useProgress(ref, 2.2);
  const [hover, setHover] = useState(null);
  const m = hover ?? Math.round(p * MONTHS);
  const move = (e) => {
    const b = ref.current.getBoundingClientRect();
    setHover(Math.round(Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)) * MONTHS));
  };
  return (
    <div className="tl-live" ref={ref} onPointerMove={move} onPointerLeave={() => setHover(null)} style={{ touchAction: 'pan-y' }}>
      <div className="flex flex-wrap items-end justify-between gap-x-6">
        <p className="tl-num" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.6rem)' }}>${Math.round(grow(m)).toLocaleString(lang)}</p>
        <p className="tl-cap" style={{ fontVariantNumeric: 'tabular-nums' }}>{c.month} {m}</p>
      </div>
      <svg viewBox="0 0 600 190" style={{ width: '100%', margin: '10px 0 8px', overflow: 'visible' }} aria-hidden="true">
        <clipPath id="tl-cmp"><rect x="0" y="-10" width={cx(m)} height="210" /></clipPath>
        <path d={CURVE} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
        <g clipPath="url(#tl-cmp)">
          <path d={`${CURVE}L600 190L0 190Z`} fill="rgba(255,179,0,0.14)" />
          <path d={CURVE} fill="none" stroke="#FFB300" strokeWidth="3.5" />
        </g>
        <circle cx={cx(m)} cy={cy(m)} r="7" fill="#FFB300" stroke="#14171d" strokeWidth="3" />
      </svg>
      <p className="tl-cap">{c.cmpNote}</p>
    </div>
  );
};

const Checklist = ({ c }) => {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const [on, setOn] = useState([]);
  useEffect(() => {
    if (!seen) return undefined;
    const ids = [0, 1, 2].map((i) => setTimeout(() => setOn((s) => [...new Set([...s, i])]), 450 + i * 480));
    return () => ids.forEach(clearTimeout);
  }, [seen]);
  const flip = (i) => setOn((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  return (
    <div ref={ref} className="tl-live">
      {c.checks.map((text, i) => (
        <button key={text} type="button" className="tl-check" aria-pressed={on.includes(i)} onClick={() => flip(i)}>
          <span><svg width="16" height="16" viewBox="0 0 16 16"><path pathLength="1" d="M3 8.5l3.2 3.5L13 4.5" fill="none" stroke="#0b0d11" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
          {text}
        </button>
      ))}
    </div>
  );
};

const Types = () => (
  <div className="tl-fan" aria-hidden="true">
    {['hes', 'gam', 'sni', 'rev', 'mom'].map((k, i) => (
      <img key={k} src={`/tools/personality/${k}.png`} width="168" height="168" loading="lazy" alt="" style={{ '--k': i - 2, zIndex: 3 - Math.abs(i - 2) }} />
    ))}
  </div>
);

const DEMOS = { lot: Lot, ror: Ruin, matrix: Matrix, compound: Compound, checklist: Checklist, personality: Types };

const ToolDemo = ({ id, lang }) => {
  const Demo = DEMOS[id];
  return <Demo c={COPY[lang] || COPY.en} lang={lang} />;
};

export default ToolDemo;
