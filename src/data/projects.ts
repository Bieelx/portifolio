// Estrutura dos projetos. Textos (título, resumo, corpo, funcionalidades, selo)
// ficam no i18n em `projects.<slug>`. A ordem do array é a ordem de exibição.
// Sem imports de imagem aqui: o vite.config.ts também lê este arquivo.

export type Project = {
  slug: string;
  org: string;
  year: number;
  featured: boolean;
  stack: string[];
  awarded?: boolean;
  /** Mostrado no lugar do link quando o projeto não tem link público. */
  access?: 'internal' | 'private';
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  { slug: 'blacktrunk', org: 'BlackTrunk', year: 2026, featured: true, stack: ['Shopify Hydrogen', 'Remix', 'Supabase', 'React'], access: 'private' },
  { slug: 'forno', org: 'Forno', year: 2026, featured: true, stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'] },
  { slug: 'suspredict', org: 'FIAP', year: 2026, featured: true, awarded: true, stack: ['React', 'Vite', 'Recharts', 'Python', 'PySUS', 'pandas'], access: 'private' },
  // TODO(pendência): link certo do repositório do NeuroBalance
  { slug: 'neurobalance', org: 'FIAP', year: 2025, featured: true, awarded: true, stack: ['React Native', 'Firebase', 'Gemini API'], access: 'private' },
  { slug: 'mondrian-charts', org: 'Claro', year: 2026, featured: false, stack: ['React', 'TypeScript', 'Vite', 'Apache ECharts'], access: 'internal' },
  { slug: 'monitor-de-lojas', org: 'Claro', year: 2026, featured: false, awarded: true, stack: ['Python', 'Scraping', 'SharePoint'], access: 'internal' },
  { slug: 'nexus', org: 'FIAP', year: 2025, featured: false, awarded: true, stack: ['Flutter', 'Firebase', 'Gemini'], links: [{ label: 'GitHub', href: 'https://github.com/Bieelx/Nexus' }] },
  { slug: 'innovate-it', org: 'FIAP', year: 2024, featured: false, awarded: true, stack: ['React', 'Node.js', 'Spring Boot', 'MySQL'], links: [{ label: 'GitHub', href: 'https://github.com/Mikael139/sistema_de_gestao' }] },
  { slug: 'oceansense', org: 'FIAP', year: 2024, featured: false, awarded: true, stack: ['Front-end'], links: [{ label: 'GitHub', href: 'https://github.com/Bieelx/oceansense' }] },
];
