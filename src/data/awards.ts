// Do mais recente pro mais antigo. Textos no i18n em `awards.items.<id>`.
// `project` liga o prêmio ao case correspondente.

export type Award = { id: string; project?: string };

export const awards: Award[] = [
  { id: 'fiap-next-2026', project: 'suspredict' },
  { id: 'claro-inovacao-2026', project: 'monitor-de-lojas' },
  { id: 'google-ambassador-2026' },
  { id: 'global-solution-2025', project: 'neurobalance' },
  { id: 'fiap-next-2025', project: 'nexus' },
  { id: 'global-solution-2024', project: 'oceansense' },
  { id: 'fiap-next-2024', project: 'innovate-it' },
];
