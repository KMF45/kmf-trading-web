// Forex session hours. Each session runs 9 hours from its local opening hour, so
// daylight saving follows from the time zone. Same rules as public/liquidhours/index.html.
const HOUR = 3600e3;
const SESSION_HOURS = 9;

export const SESSIONS = [
  { id: 'sydney', zone: 'Australia/Sydney', open: 8, color: '#a855f7' },
  { id: 'tokyo', zone: 'Asia/Tokyo', open: 9, color: '#ff8c42' },
  { id: 'london', zone: 'Europe/London', open: 8, color: '#4a9fff' },
  { id: 'newYork', zone: 'America/New_York', open: 8, color: '#36d399' },
];

const formatters = {};
const partsIn = (zone, time) => {
  formatters[zone] ??= new Intl.DateTimeFormat('en-US', {
    timeZone: zone, hourCycle: 'h23', weekday: 'short', month: 'numeric', day: 'numeric', hour: 'numeric',
  });
  return Object.fromEntries(formatters[zone].formatToParts(time).map((p) => [p.type, p.value]));
};

// The forex week runs from Sunday 17:00 to Friday 17:00 in New York.
export const isMarketOpen = (time) => {
  const { weekday, month, day, hour } = partsIn('America/New_York', time);
  if ((month === '1' && day === '1') || (month === '12' && day === '25')) return false;
  if (weekday === 'Sat') return false;
  if (weekday === 'Sun') return +hour >= 17;
  if (weekday === 'Fri') return +hour < 17;
  return true;
};

const isSessionOpen = (session, time) => {
  if (!isMarketOpen(time)) return false;
  const { weekday, hour } = partsIn(session.zone, time);
  return weekday !== 'Sat' && weekday !== 'Sun' && +hour >= session.open && +hour < session.open + SESSION_HOURS;
};

// All four zones are whole hours from UTC, so every change lands on a full UTC hour.
const nextHour = (from, test) => {
  let time = Math.floor(from / HOUR) * HOUR + HOUR;
  for (let i = 0; i < 24 * 7 && !test(time); i++) time += HOUR;
  return time;
};

export const getSessions = (now) => SESSIONS.map((session) => {
  const open = isSessionOpen(session, now);
  const dayStart = Math.floor(now / (24 * HOUR)) * 24 * HOUR - HOUR;
  const start = nextHour(dayStart, (time) => +partsIn(session.zone, time).hour === session.open);
  return {
    ...session,
    open,
    start,
    end: start + SESSION_HOURS * HOUR,
    changesAt: nextHour(now, (time) => isSessionOpen(session, time) !== open),
  };
});
