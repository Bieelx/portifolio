// Textos (cargo, time, período, descrição) no i18n em `experience.<id>`.

export type Experience = { id: string; company: string; current?: boolean };

export const experiences: Experience[] = [
  { id: 'claro-pleno', company: 'Claro', current: true },
  { id: 'claro-estagio', company: 'Claro' },
  { id: 'csn', company: 'CSN' },
];

// Rótulos dos grupos no i18n em `skills.<id>`.
export const skillGroups: { id: string; items: string[] }[] = [
  { id: 'frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Vite', 'Framer Motion'] },
  { id: 'designSystems', items: ['Componentização', 'tokens', 'theming', 'Apache ECharts'] },
  { id: 'backend', items: ['Python', 'SQL', 'Node.js', 'Rust', 'Spring Boot', 'Supabase', 'Firebase', 'MySQL', 'PostgreSQL', 'PySpark', 'Databricks'] },
  { id: 'product', items: ['GA4', 'GTM', 'VWO', 'CRO', 'A/B testing'] },
  { id: 'ai', items: ['Claude API', 'Claude Code', 'Gemini API', 'Ollama'] },
  { id: 'automation', items: ['Python', 'UiPath'] },
];

export const certifications: { name: string; issuer: string }[] = [
  { name: 'Claude 101', issuer: 'Anthropic' },
  { name: 'Claude Code 101', issuer: 'Anthropic' },
  { name: 'Building with the Claude API', issuer: 'Anthropic' },
  { name: 'UX Design', issuer: 'FIAP Nano' },
  { name: 'AWS Cloud Practitioner Essentials', issuer: 'AWS' },
  { name: 'Python', issuer: 'FIAP Nano' },
  { name: 'Python com Orientação a Objetos', issuer: 'Alura' },
  { name: 'UiPath Avançado', issuer: 'Practia' },
];
