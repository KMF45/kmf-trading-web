// Tool identity (route, colour, icon, English name) is the same in every language.
export const TOOLS = [
  { id: 'lot', to: '/tools/lot-size-calculator', name: 'Lot Size Calculator', color: '#00C853', tag: 'risk', icon: 'M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z' },
  { id: 'ror', to: '/tools/risk-of-ruin', name: 'Risk of Ruin Calculator', color: '#FF5252', tag: 'risk', icon: 'M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z' },
  { id: 'matrix', to: '/tools/win-rate-rr-matrix', name: 'Win Rate vs R:R Matrix', color: '#4FC3F7', tag: 'stats', icon: 'M3 3h18v18H3V3zm2 2v14h14V5H5zm2 2h10v2H7V7zm0 4h10v2H7v-2zm0 4h7v2H7v-2z' },
  { id: 'compound', to: '/tools/compound-calculator', name: 'Compound Calculator', color: '#FFB300', tag: 'growth', icon: 'M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z' },
  { id: 'checklist', to: '/tools/pre-trade-checklist', name: 'Pre-Trade Checklist Builder', color: '#4FC3F7', tag: 'discipline', icon: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z' },
  { id: 'personality', to: '/tools/trader-personality-test', name: 'Trader Personality Test', color: '#CE93D8', tag: 'psychology', icon: 'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' },
];
