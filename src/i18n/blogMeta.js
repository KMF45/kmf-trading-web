import { useEffect, useState } from 'react';

const LOADERS = {
  ro: () => import('./blogTitles/ro.json'),
  de: () => import('./blogTitles/de.json'),
  fr: () => import('./blogTitles/fr.json'),
};

// Translated titles/descriptions by slug; empty until loaded or when the language has no articles.
export function useBlogTitles(lang) {
  const [state, setState] = useState({ lang: null, map: {} });
  useEffect(() => {
    let alive = true;
    LOADERS[lang]?.().then((m) => alive && setState({ lang, map: m.default })).catch(() => {});
    return () => { alive = false; };
  }, [lang]);
  return state.lang === lang ? state.map : {};
}

const CATEGORY = {
  ro: { psychology: 'Psihologie', 'risk-management': 'Managementul riscului', statistics: 'Statistică', improvement: 'Progres', discipline: 'Disciplină', 'app-reviews': 'Aplicații' },
  de: { psychology: 'Psychologie', 'risk-management': 'Risikomanagement', statistics: 'Statistik', improvement: 'Fortschritt', discipline: 'Disziplin', 'app-reviews': 'Apps' },
  fr: { psychology: 'Psychologie', 'risk-management': 'Gestion du risque', statistics: 'Statistiques', improvement: 'Progression', discipline: 'Discipline', 'app-reviews': 'Applications' },
  ru: { psychology: 'Психология', 'risk-management': 'Риск-менеджмент', statistics: 'Статистика', improvement: 'Развитие', discipline: 'Дисциплина', 'app-reviews': 'Приложения' },
  ja: { psychology: '心理', 'risk-management': 'リスク管理', statistics: '統計', improvement: '上達', discipline: '規律', 'app-reviews': 'アプリ' },
  zh: { psychology: '心理', 'risk-management': '风险管理', statistics: '统计', improvement: '提升', discipline: '纪律', 'app-reviews': '应用' },
};
export const categorySlug = (c) => c.toLowerCase().replace(/\s+/g, '-');
export const categoryName = (c, lang) => CATEGORY[lang]?.[categorySlug(c)] || c;

export const postDate = (date, lang) => {
  const d = new Date(`${date} 12:00`);
  return Number.isNaN(d.getTime()) ? date : d.toLocaleDateString(lang, { day: 'numeric', month: 'short', year: 'numeric' });
};
export const postTime = (readTime) => `${parseInt(readTime, 10)} min`;
