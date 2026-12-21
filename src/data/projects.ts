// Estrutura dos projetos. Textos (título, resumo, corpo, funcionalidades, selo)
// ficam no i18n em `projects.<slug>`. A ordem do array é a ordem de exibição.

export type Project = {
  slug: string;
  org: string;
  year: number;
  featured: boolean;
  stack: string[];
  awarded?: boolean;
  mobile?: boolean;
  galleryOrder?: number[];
  /** Mostrado no lugar do link quando o projeto não tem link público. */
  access?: 'internal' | 'private';
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  { slug: 'blacktrunk', galleryOrder: [4, 2, 5, 1, 3, 0], org: 'BlackTrunk', year: 2026, featured: true, stack: ['Shopify Hydrogen', 'Remix', 'Supabase', 'React'], access: 'private' },
  { slug: 'forno', galleryOrder: [2, 3, 4, 1, 0], org: 'Forno', year: 2026, featured: true, stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { slug: 'suspredict', galleryOrder: [3, 2, 1, 4, 0], org: 'FIAP', year: 2026, featured: true, awarded: true, stack: ['React', 'Vite', 'Recharts', 'Python', 'PySUS', 'pandas'], links: [{ label: 'GitHub', href: 'https://github.com/Bieelx/SUS_Predict' }] },
  { slug: 'neurobalance', galleryOrder: [1, 2, 3, 4, 0], mobile: true, org: 'FIAP', year: 2025, featured: true, awarded: true, stack: ['React Native', 'Expo', 'Firebase', 'Gemini API'], links: [{ label: 'GitHub', href: 'https://github.com/Bieelx/NeuroBalance' }] },
  { slug: 'nexus', galleryOrder: [2, 3, 0, 1, 4], mobile: true, org: 'FIAP', year: 2025, featured: true, awarded: true, stack: ['Flutter', 'Firebase', 'Gemini'], links: [{ label: 'GitHub', href: 'https://github.com/Bieelx/Nexus' }] },
  { slug: 'innovate-it', galleryOrder: [1, 2, 3, 4, 0], org: 'FIAP', year: 2024, featured: true, awarded: true, stack: ['React', 'Bootstrap', 'Spring Boot', 'MySQL'], links: [{ label: 'GitHub', href: 'https://github.com/Bieelx/sistema_de_gestao' }] },
  { slug: 'oceansense', galleryOrder: [2, 1, 0, 3, 4], org: 'FIAP', year: 2024, featured: true, awarded: true, stack: ['React', 'JavaScript', 'CSS'], links: [{ label: 'GitHub', href: 'https://github.com/Bieelx/oceansense' }] },
  { slug: 'mondrian-charts', org: 'Claro', year: 2026, featured: false, stack: ['React', 'TypeScript', 'Vite', 'Apache ECharts'], access: 'internal' },
  { slug: 'monitor-de-lojas', org: 'Claro', year: 2026, featured: false, awarded: true, stack: ['Python', 'Scraping', 'SharePoint'], access: 'internal' },
];
